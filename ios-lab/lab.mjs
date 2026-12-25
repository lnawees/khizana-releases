// The lab: a Mac of GitHub's that runs what is pushed to ios-lab/cmd/ and pushes back what it wrote.
//   ios-lab/cmd/<lab>-<lane>-<number>.sh   one lane runs one after the other, two lanes at the same time («all-…» for every lab)
//   ios-lab/out/<lab>/<name>/              log.txt, exit.txt and whatever the script left in $OUT
//   ios-lab/cmd/<lab>-stop                 ends it
import { execFileSync, spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const LAB = process.argv[2], BRANCH = 'claude/project-thread-6phqo4';
const ROOT = process.cwd(), REL = path.join(ROOT, 'rel'), KZ = path.join(ROOT, 'kz');
const END = Date.now() + 5.6 * 3600e3;
const CMD = path.join(REL, 'ios-lab/cmd'), OUT = path.join(REL, 'ios-lab/out', LAB);
const git = (...a) => execFileSync('git', a, { cwd: REL, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], timeout: 90e3 });
const nap = (ms) => new Promise((r) => { setTimeout(r, ms); });
git('config', 'user.name', 'khizana lab');
git('config', 'user.email', 'build@khizana.invalid');
fs.mkdirSync(OUT, { recursive: true });

const lanes = new Map();
let dirty = false, pushed = 0;

/** What was pushed since, and what was written here, joined. */
function sync(all) {
  try {
    git('fetch', '-q', 'origin', BRANCH);
    if (all) {
      git('add', '-A', 'ios-lab/out');
      if (git('status', '--porcelain', 'ios-lab/out').trim()) git('commit', '-q', '-m', `lab ${LAB}: ${[...lanes.values()].map((x) => x.id).join(' ') || 'done'}`);
    }
    if (git('rev-parse', 'HEAD') !== git('rev-parse', 'FETCH_HEAD')) git('rebase', '-q', '--autostash', 'FETCH_HEAD');
    if (all) { git('push', '-q', 'origin', `HEAD:${BRANCH}`); dirty = false; pushed = Date.now(); }
    return true;
  } catch (e) {
    console.log(`sync: ${String(e.stderr || e.message).split('\n')[0].slice(0, 200)}`);
    try { git('rebase', '--abort'); } catch { /* none was on */ }
    return false;
  }
}

function start(file, id, lane) {
  const out = path.join(OUT, id);
  fs.mkdirSync(out, { recursive: true });
  const log = fs.openSync(path.join(out, 'log.txt'), 'w');
  const t0 = Date.now();
  const child = spawn('bash', [path.join(CMD, file)], { cwd: ROOT, stdio: ['ignore', log, log], detached: true,
    env: { ...process.env, LAB, KZ, REL, OUT: out, TOOLS: path.join(REL, 'ios-lab/tools') } });
  lanes.set(lane, { id, child });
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
  sync(dirty || (lanes.size > 0 && Date.now() - pushed > 40e3));
  const files = fs.existsSync(CMD) ? fs.readdirSync(CMD).sort() : [];
  if (files.includes(`${LAB}-stop`) || files.includes('all-stop')) break;
  for (const f of files) {
    const m = f.match(/^(\w+?)-(\w+)-(\d+)\.sh$/);
    if (!m || (m[1] !== LAB && m[1] !== 'all')) continue;
    const id = `${m[2]}-${m[3]}`;
    if (lanes.has(m[2]) || fs.existsSync(path.join(OUT, id))) continue;
    start(f, id, m[2]);
    dirty = true;
  }
  await nap(3000);
}
for (const l of lanes.values()) { try { process.kill(-l.child.pid, 'SIGTERM'); } catch { /* gone */ } }
await nap(2000);
for (let i = 0; i < 5 && !sync(true); i++) await nap(3000);
process.exit(0);
