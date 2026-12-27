# Put away by the reader (Khizana's card thrown out of the list): with nothing going on, and while books download
until [ -f "$DESK/out/l-004/exit.txt" ]; do sleep 1; done
A=$ANDROID_HOME/platform-tools/adb; export OUT; $A logcat -c
cat > /tmp/a8.mjs <<'JS'
import { execFileSync } from 'node:child_process';
const { start, link, js, soft, sh, nap, say, shot, step, until, parts, touch, press, PKG, calm, pid } = await import(`${process.env.TOOLS}/droid/droid.mjs`);
const where = () => js(`const { S } = await import('/js/state.js'), r = S.reader; return JSON.stringify({ view: S.view, book: r?.id ?? r?.book, idx: r?.idx, dlg: S.dialog?.kind, history: S.history?.length, w: innerWidth, h: innerHeight, bar: Math.round(document.querySelector('header, .bar, .rbar')?.getBoundingClientRect().height || 0) })`);
const ready = () => until('return !!document.querySelector("#app")?.children.length && document.readyState === "complete"', 40000);
const book = (t) => js(`const { api } = await import('/js/api.js'); return (await api('books')).find((b) => b.title.includes('${t}'))?.id`);
const tasks = () => (soft('dumpsys activity recents').match(/\* Recent #\d+: Task\{[^}]*khizana[^}]*\}/g) || []).length;
/** Khizana's card in the list of open programs, drawn up and let go; else by the system's own word. */
const away = async () => {
  sh('input keyevent 187'); await nap(2500); shot('list'); const n = tasks();
  sh('input motionevent DOWN 540 1300; input motionevent MOVE 540 1150; input motionevent MOVE 540 900; input motionevent MOVE 540 600; input motionevent MOVE 540 300; input motionevent MOVE 540 60; input motionevent UP 540 40'); await nap(2500); shot('list-after');
  let how = 'by the finger'; if (tasks()) { const id = soft('dumpsys activity recents').match(/\* Recent #\d+: Task\{\S+ #(\d+)[^}]*khizana/)?.[1]; how = `by the system: ${id} ${soft(`am stack remove ${id}`).trim()}`; await nap(2000); }
  return [how, 'tasks', n, tasks(), 'process', pid() || 'ended']; };
const back = async (name) => { start(); for (let i = 0; i < 4; i++) { shot(`${name}-${i}`); await nap(300); } await link(); await ready(); await nap(3500); shot(`${name}-there`); return where(); };
await step('opens', async () => { soft(`am force-stop ${PKG}`); await nap(1000); start(); await link(); await ready(); await calm(); await nap(2500); return where(); });
const short = await book('كفاية');
await step('put away: the home page after', async () => { await js(`const { openBook } = await import('/js/reader.js'); await openBook(${short}, 0, 11); return 1`); await nap(2500); const o = await away(); return [o, await back('away')]; });
const poll = `const { pollDownloads } = await import('/js/downloads.js'); await pollDownloads(); const { S } = await import('/js/state.js'); const n = {}; for (const j of S.dl.jobs) n[j.state] = (n[j.state] || 0) + 1; return JSON.stringify(n)`;
const alive = () => [pid() || 'ended', soft(`dumpsys activity services ${PKG} | grep -E "ServiceRecord|isForeground" | head -4`).trim().replace(/\s+/g, ' ').slice(0, 200), soft('dumpsys notification --noredact | grep -A60 "pkg=org.khizanalibrary.app.test" | grep -E "android.title=|android.text=" | head -4').trim().replace(/\s+/g, ' ')];
await step('put away while books download, opened again', async () => {
  await js(`const { api } = await import('/js/api.js'); await api('net_add_many', { site: 'khizana', ids: Array.from({ length: 260 }, (_, i) => String(i + 400)) }); return 1`, 90000); await nap(5000); say('downloading', await js(poll), JSON.stringify(alive())); shot('downloading');
  say('put away', JSON.stringify(await away())); for (let i = 0; i < 3; i++) { say(`then`, JSON.stringify(alive())); await nap(3000); }
  sh('cmd statusbar expand-notifications'); await nap(1500); shot('notice'); sh('cmd statusbar collapse'); await nap(800);
  const w = await back('dl-back'); return [w, await js(poll), alive()]; });
await step('… and what Khizana does there: its bars, a file chosen', async () => { await js(`const { openBook } = await import('/js/reader.js'); await openBook(${short}, 0, 11); return 1`); await nap(2500); shot('dl-book'); await js(`const { actions } = await import('/js/actions.js'); if (!(await import('/js/state.js')).S.night) actions.night(); return 1`); await nap(1500); shot('dl-dark'); await js(`const { actions } = await import('/js/actions.js'); actions.night(); return 1`);
  await js(`const { actions } = await import('/js/actions.js'); actions.bulk(); return 1`); await nap(1000); await press('[data-act="bulkpick"]'); await nap(3500); shot('dl-choose'); const at = parts()[0]?.pkg; for (let i = 0; i < 4 && parts()[0]?.pkg !== PKG; i++) { sh('input keyevent 4'); await nap(900); } return at; });
await step('called off', () => js(`const { api } = await import('/js/api.js'); return await api('net_act_all', { action: 'cancel' })`));
process.exit(0);
JS
node /tmp/a8.mjs
$A logcat -d -t 9000 2>/dev/null | grep -E "AndroidRuntime|FATAL|hizana" | tail -80 > "$OUT/logcat.txt"; true
