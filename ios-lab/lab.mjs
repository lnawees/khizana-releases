// The lab: a Mac of GitHub's that runs what is pushed to ios-lab/run/ and pushes back what it wrote.
//   ios-lab/run/<labs>-<lane>-<number>.sh  one lane runs one after the other, two lanes at the same time; <labs>: «x26», «x26.i15»,
//                                          or «all»
//   ios-lab/out/<lab>/<lane>-<number>/     log.txt, exit.txt and whatever the script left in $OUT
//   ios-lab/run/<lab>-stop                 ends it
// (a script writes outside the repository's copy, which git takes away and puts back under it; what it wrote is copied in)
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const LAB = process.argv[2], BRANCH = 'claude/project-thread-6phqo4';
const ROOT = process.env.LAB_ROOT || process.cwd(), KZ = path.join(ROOT, 'kz'), REL = '/tmp/lab/rel', DESK = '/tmp/lab/out';
const END = Date.now() + 5.4 * 3600e3;
fs.mkdirSync(DESK, { recursive: true });
if (!fs.existsSync(REL)) fs.cpSync(path.join(ROOT, 'rel'), REL, { recursive: true });
const RUN = path.join(REL, 'ios-lab/run'), OUT = path.join(REL, 'ios-lab/out', LAB);
const nap = (ms) => new Promise((r) => { setTimeout(r, ms); });
/** Git, with whatever it started itself, for two minutes at most (its helper held a lost connection for ever, and the lab with it). */
const git = (...a) => new Promise((ok, no) => {
  const c = spawn('git', ['-c', 'http.lowSpeedLimit=1', '-c', 'http.lowSpeedTime=40', ...a], { cwd: REL, stdio: ['ignore', 'pipe', 'pipe'], detached: true });
  let out = '', err = '', ended = false;
  const end = (e) => { if (ended) return; ended = true; clearTimeout(t); if (e) no(Object.assign(e, { stderr: err })); else ok(out); };
  const t = setTimeout(() => { try { process.kill(-c.pid, 'SIGKILL'); } catch { /* gone */ } end(new Error(`git ${a[0]}: too long`)); }, 120e3);
  c.stdout.on('data', (d) => { out += d; });
  c.stderr.on('data', (d) => { err += d; });
  c.on('error', end);
  c.on('exit', (code) => { setTimeout(() => end(code ? new Error(`git ${a[0]}: ${code}`) : null), 30); });
});
await git('config', 'gc.auto', '0');
await git('config', 'maintenance.auto', 'false');
await git('config', 'user.name', 'khizana lab');
await git('config', 'user.email', 'build@khizana.invalid');
await git('rebase', '--abort').catch(() => { /* none was on */ });
await git('fetch', '-q', 'origin', BRANCH);
await git('checkout', '-q', '-f', '-B', 'lab', 'FETCH_HEAD');

const lanes = new Map(), began = new Set();
let dirty = false, pushed = 0;

/** What the scripts wrote, in the repository: a long log's last part. */
function bring() {
  for (const id of fs.readdirSync(DESK)) {
    const to = path.join(OUT, id);
    fs.mkdirSync(to, { recursive: true });
    for (const f of fs.readdirSync(path.join(DESK, id))) {
      const a = path.join(DESK, id, f), b = path.join(to, f), s = fs.statSync(a);
      if (!s.isFile() || s.size > 20e6 || (fs.existsSync(b) && fs.statSync(b).mtimeMs >= s.mtimeMs)) continue;
      const t = fs.readFileSync(a);
      fs.writeFileSync(b, f.endsWith('.txt') && t.length > 400e3 ? t.subarray(t.length - 400e3) : t);
    }
  }
}
/** What was pushed since, and what was written here, joined. */
async function sync(all) {
  fs.rmSync(path.join(REL, '.git/index.lock'), { force: true });     // (one git at a time here: a lock found is one that was ended)
  try {
    if (all) {
      dirty = false;     // (a script that ends meanwhile asks for the next one)
      bring();
      await git('add', '-A', 'ios-lab/out');
      if ((await git('status', '--porcelain', 'ios-lab/out')).trim()) await git('commit', '-q', '-m', `lab ${LAB}: ${[...lanes.values()].map((x) => x.id).join(' ') || 'done'}`);
    }
    await git('fetch', '-q', 'origin', BRANCH);
    const same = async () => (await git('rev-parse', 'HEAD')) === (await git('rev-parse', 'FETCH_HEAD'));
    if (!await same()) await git('rebase', '-q', 'FETCH_HEAD');
    if (all) { if (!await same()) await git('push', '-q', 'origin', `HEAD:${BRANCH}`); pushed = Date.now(); }
    return true;
  } catch (e) {
    console.log(`sync: ${String(e.stderr || e.message).split('\n').slice(0, 3).join(' ').slice(0, 300)}`);
    await git('rebase', '--abort').catch(() => { /* none was on */ });
    if (all) dirty = true;
    return false;
  }
}

function start(file, id, lane) {
  const out = path.join(DESK, id);
  fs.mkdirSync(out, { recursive: true });
  const log = fs.openSync(path.join(out, 'log.txt'), 'w');
  const t0 = Date.now();
  // (a copy of the script and its tools: the repository's own change under a script that runs)
  const mine = `/tmp/lab/bin/${id}`;
  fs.cpSync(path.join(REL, 'ios-lab/tools'), path.join(mine, 'tools'), { recursive: true });
  fs.cpSync(path.join(REL, 'ios-lab/steps'), path.join(mine, 'steps'), { recursive: true });
  fs.copyFileSync(path.join(RUN, file), path.join(mine, 'run.sh'));
  const child = spawn('bash', [path.join(mine, 'run.sh')], { cwd: ROOT, stdio: ['ignore', log, log], detached: true,
    env: { ...process.env, LAB, KZ, OUT: out, TOOLS: path.join(mine, 'tools'), STEPS: path.join(mine, 'steps') } });
  lanes.set(lane, { id, child });
  began.add(id);
  console.log(`${id} began`);
  child.on('exit', (code, sig) => {
    fs.closeSync(log);
    fs.writeFileSync(path.join(out, 'exit.txt'), `${code ?? sig} ${Math.round((Date.now() - t0) / 1000)}s\n`);
    lanes.delete(lane);
    dirty = true;
    console.log(`${id} ended: ${code ?? sig}`);
  });
}

while (Date.now() < END) {
  await sync(dirty || (lanes.size > 0 && Date.now() - pushed > 20e3));
  const files = fs.existsSync(RUN) ? fs.readdirSync(RUN).sort() : [];
  if (files.includes(`${LAB}-stop`) || files.includes('all-stop')) break;
  for (const f of files) {
    const m = f.match(/^([\w.]+?)-(\w+)-(\d+)\.sh$/);
    if (!m || (m[1] !== 'all' && !m[1].split('.').includes(LAB))) continue;
    const id = `${m[2]}-${m[3]}`;
    if (lanes.has(m[2]) || began.has(id) || fs.existsSync(path.join(OUT, id))) continue;
    start(f, id, m[2]);
    dirty = true;
  }
  await nap(3000);
}
for (const l of lanes.values()) { try { process.kill(-l.child.pid, 'SIGTERM'); } catch { /* gone */ } }
await nap(2000);
for (let i = 0; i < 5 && !await sync(true); i++) await nap(3000);
process.exit(0);
