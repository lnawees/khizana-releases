import { spawn, execFileSync } from 'node:child_process'; import fs from 'node:fs'; import path from 'node:path';
const q = await import('./both.mjs'), OUT = process.env.OUT, TMP = process.env.RUNNER_TEMP;
const nap = (ms) => new Promise((r) => setTimeout(r, ms)), say = (...a) => console.log(new Date().toISOString().slice(11, 19), ...a);
const step = async (name, f) => { const t = Date.now(); try { const v = await f(); say(`ok   ${name}: ${typeof v === 'string' ? v : JSON.stringify(v)} (${Date.now() - t} ms)`); } catch (e) { say(`FAIL ${name}: ${String(e.stack || e).slice(0, 700)}`); } };
const LAB = process.env.KZ_LAB; fs.rmSync(LAB, { recursive: true, force: true }); fs.mkdirSync(LAB, { recursive: true });
let over = ''; if (process.env.EXE) { const p = spawn(process.env.EXE, [], { detached: true, stdio: 'ignore' }); p.on('error', (e) => { over = String(e); say(over); }); p.on('exit', (c) => { over = `the program ended (${c})`; say(over); }); p.unref(); }
// (what the page is asked goes by files, and the page looks for them: ear.py)
let seq = 0;
const js = async (code, most = 180000) => {
  const id = ++seq, back = path.join(LAB, `out-${id}.json`); fs.writeFileSync(path.join(LAB, 'ask.tmp'), JSON.stringify({ id, code })); fs.renameSync(path.join(LAB, 'ask.tmp'), path.join(LAB, 'ask.json'));
  for (const t = Date.now(); !fs.existsSync(back); await nap(150)) if (over || Date.now() - t > most) { fs.rmSync(path.join(LAB, 'ask.json'), { force: true }); throw new Error(over || 'the page does not answer'); }
  const r = JSON.parse(fs.readFileSync(back, 'utf8')); if (r.err) throw new Error(r.err); return r.ok;
};
const shot = (n) => { try { execFileSync('powershell', ['-NoProfile', '-Command', `Add-Type -AssemblyName System.Windows.Forms, System.Drawing; $b = [System.Windows.Forms.Screen]::PrimaryScreen.Bounds; $m = New-Object System.Drawing.Bitmap $b.Width, $b.Height; [System.Drawing.Graphics]::FromImage($m).CopyFromScreen(0, 0, 0, 0, $b.Size); $m.Save('${path.join(OUT, `${n}.png`)}')`]); } catch (e) { say(`no picture ${n}: ${String(e.message).slice(0, 200)}`); } };
const mem = () => { try { return execFileSync('powershell', ['-NoProfile', '-Command', `$all = Get-CimInstance Win32_Process; $ids = @(($all | ? Name -eq 'KhizanaTest.exe').ProcessId); do { $n = $ids.Count; $ids = @($ids + ($all | ? { $ids -contains $_.ParentProcessId }).ProcessId | select -Unique) } while ($ids.Count -ne $n); [math]::Round((Get-Process -Id $ids -ErrorAction SilentlyContinue | Measure-Object PrivateMemorySize64 -Sum).Sum / 1MB)`], { encoding: 'utf8' }).trim(); } catch { return '?'; } };
let own, lib;
await step('opens', async () => {
  try { await js('return 1', 120000); } catch (e) { shot('not-open'); throw e; }
  await js(`const { GUIDE_ID } = await import('/js/guide.js'); for (const [k, v] of Object.entries({ usage: { off: true }, welcomed: true, firsts: { off: true }, guide: GUIDE_ID })) localStorage.setItem('khizana.' + k, JSON.stringify(v)); setTimeout(() => location.reload(), 1500); return 1`);
  await nap(6000); const r = await js('return navigator.userAgent.split(" ").pop() + " " + innerWidth + "x" + innerHeight', 60000); shot('open'); return r;
});
await step('a long book of one\'s own', async () => { const r = await js(q.book(path.join(process.env.SEED, 'long.txt'))); own = JSON.parse(r)[0]; return r; });
await step('a book of the library', () => js(q.fetched));
await step('marks', async () => { lib = await js(q.marks); return lib; });
await step('the list', () => js(q.redraw));
const make = (name, id, kind, pages) => step(name, async () => {
  const to = path.join(TMP, `${name}.${kind}`), m0 = mem(); await js(q.ask(id, kind)); await nap(400); if (name === 'library-pdf') shot('window');
  // (the window that asks for a place is the system's own: its answer is given for it)
  const t = Date.now(); await js(`window.__TAURI__.dialog.save = async () => ${JSON.stringify(to)}; const { actions } = await import('/js/actions.js'); window.at = actions.doexport(document.createElement('button')); return 1`);
  let seen = '', r; for (let i = 0; !r && Date.now() - t < 6e5; i++) { await nap(1000); if (i % 4 === 1) seen += `${Math.round((Date.now() - t) / 1000)}s ${mem()} · `; if (i === 3 && kind === 'pdf') shot(`${name}-at-work`); r = await js(`const { S } = await import('/js/state.js'); const D = S.dialog; return D && !D.busy && (D.done || D.text) ? JSON.stringify([D.kind, D.done || D.text]) : null`); }
  say(`${Date.now() - t} ms; memory (MB) before ${m0}: ${seen}`); if (kind === 'pdf') say(execFileSync('python', [path.join(import.meta.dirname, 'pages.py'), to, path.join(OUT, name), ...pages.map(String)], { encoding: 'utf8' })); return { r, size: fs.statSync(to).size };
});
await make('library-pdf', lib, 'pdf', [1, 2, 3, 8, 11, 12, 200, 540]); await make('library-word', lib, 'docx'); await make('own-pdf', own, 'pdf', [1, 2, 3, 300]);
await step('left behind', () => fs.readdirSync(process.env.TEMP).filter((n) => /book-\d|press/.test(n)).join(' '));
process.exit(0);
