// UPD-5 (docs/rules/program.md in lnawees/khizana): the updates are downloaded from Cloudflare R2,
// at https://files.khizanalibrary.org/app/ (app/test/ for «نسخة المطوّر»), not from GitHub (Ali,
// 2026-12-08: «Downloading from GitHub isn't the smoothest»; chose «keep last 2, GitHub backup»).
// The files reach R2 through the library Worker (server/library, /r2/app/), which accepts this
// repository's SOURCE_TOKEN because that key can read the private program repository.
//
//   node .github/r2.mjs put <file> <key>        → prints the public address, or nothing if it failed
//   node .github/r2.mjs prune <prefix> [keep]   → keeps the newest <keep> (2) versions under <prefix>
//   node .github/r2.mjs feed <out> <version> <notes-file> <github-base> <r2-prefix> <exe> [apk] [apk-arm64] [app-apk] [app-apk-arm64]
//        (the last two: ID-2, the new app's own files, as «app-android…»; with no [apk] and OLD_APP_FEED=<the live
//        latest.json>, «android…» is carried over from it: the old name's last update)
//        → latest.json: each platform's url on R2 when the file is there, else GitHub's;
//          `github` beside `platforms` names GitHub's copy (Android tries it when R2 fails)
// Needs SOURCE_TOKEN in the environment (put, prune). Never fails the build: GitHub is the way back.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { basename } from 'node:path';

const WORKER = process.env.KHIZANA_LIBRARY || 'https://api.khizanalibrary.org';
const PUBLIC = process.env.KHIZANA_FILES || 'https://files.khizanalibrary.org/';
const auth = () => ({ Authorization: `Bearer ${process.env.SOURCE_TOKEN || ''}`, 'User-Agent': 'khizana-releases' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function put(file, key) {
  const body = readFileSync(file);
  for (let i = 0; i < 4; i++) {
    try {
      const r = await fetch(`${WORKER}/r2/${key}`, { method: 'PUT', headers: { ...auth(), 'Content-Type': 'application/octet-stream' }, body });
      const j = await r.json().catch(() => ({}));
      if (r.ok && j.size === body.length) {
        // read it back from the public address: only an address that answers goes in latest.json
        const h = await fetch(PUBLIC + key, { headers: { Range: 'bytes=0-0' } });
        if (h.status === 206 || h.status === 200) return PUBLIC + key;
        console.error(`::warning::${key}: the public address answered ${h.status}`);
      } else console.error(`::warning::${key}: R2 answered ${r.status} ${JSON.stringify(j)}`);
    } catch (e) { console.error(`::warning::${key}: ${e.message}`); }
    await sleep(5000 * (i + 1));
  }
  return '';
}

const vkey = (name) => (name.match(/(\d+)\.(\d+)\.(\d+)(?:-test\.(\d+))?/) || []).slice(1).map((x) => Number(x || 0));
const cmp = (a, b) => { for (let i = 0; i < 4; i++) if ((a[i] || 0) !== (b[i] || 0)) return (a[i] || 0) - (b[i] || 0); return 0; };

async function prune(prefix, keep = 2) {
  const r = await fetch(`${WORKER}/r2/app/`, { headers: auth() });
  if (!r.ok) { console.error(`::warning::listing R2 app/ answered ${r.status}`); return; }
  const files = (await r.json()).files.map((f) => f.key).filter((k) => k.startsWith(prefix) && !k.slice(prefix.length).includes('/'));
  const versions = [...new Map(files.map((k) => { const v = vkey(basename(k)); return [v.join('.'), v]; })).values()].filter((v) => v.length).sort(cmp);
  const kept = new Set(versions.slice(-keep).map((v) => v.join('.')));
  for (const k of files) {
    if (kept.has(vkey(basename(k)).join('.'))) continue;
    const d = await fetch(`${WORKER}/r2/${k}`, { method: 'DELETE', headers: auth() });
    console.log(`removed ${k} (${d.status})`);
  }
  console.log(`R2 ${prefix}: kept ${[...kept].join(', ') || 'nothing'}`);
}

async function feed(out, version, notesFile, ghBase, r2Prefix, exe, apk, arm64, appApk, appArm64) {
  const platforms = {}, github = {};
  const one = async (platform, file, signature) => {
    const name = basename(file), gh = ghBase + name;
    const r2 = await put(file, r2Prefix + name);
    platforms[platform] = { signature, url: r2 || gh };
    github[platform] = gh;
    console.log(`${platform}: ${r2 || gh + ' (R2 failed: GitHub)'}`);
  };
  await one('windows-x86_64', exe, readFileSync(exe + '.sig', 'utf8').trim());
  // UPD-8: read by Khizana on Android; Windows only reads its own entry
  if (apk && existsSync(apk)) await one('android', apk, '');
  if (arm64 && existsSync(arm64)) await one('android-arm64', arm64, '');
  // ID-2 (lnawees/khizana, Ali 2026-12-17): the new app's own files, while the old apps take their last update above
  if (appApk && existsSync(appApk)) await one('app-android', appApk, '');
  if (appArm64 && existsSync(appArm64)) await one('app-android-arm64', appArm64, '');
  // ID-2 (Ali, 2026-12-22: the old name's last update is the last thing built for it): with no file for «android…» in
  // this build, the old apps keep the last update they were given: its entries are carried over from the feed that is
  // live (OLD_APP_FEED), on GitHub's copy (R2 keeps two versions only), each with the version it is, so an old app that
  // has it is not offered it again (lib.rs apk_check reads an entry's own `version`). Should that fail, the old apps
  // are offered the new app, as before the move had a build of its own (the app handles that).
  if (!platforms.android && process.env.OLD_APP_FEED) {
    try {
      const live = await (await fetch(process.env.OLD_APP_FEED)).json();
      for (const p of ['android', 'android-arm64']) {
        const url = live.github?.[p] || '';
        if (!/-move(-arm64)?\.apk$/.test(url)) continue;
        platforms[p] = { signature: '', url, version: live.platforms?.[p]?.version || live.version };
        github[p] = url;
        console.log(`${p}: the old name's last update kept (${platforms[p].version}): ${url}`);
      }
    } catch (e) { console.error(`::warning::the old name's last update was not carried over: ${e.message}`); }
    if (!platforms.android && platforms['app-android']) {
      console.error('::warning::no last update of the old name in the live feed: the old apps are offered the new app');
      for (const p of ['android', 'android-arm64']) if (platforms[`app-${p}`]) { platforms[p] = platforms[`app-${p}`]; github[p] = github[`app-${p}`]; }
    }
  }
  writeFileSync(out, JSON.stringify({ version, notes: readFileSync(notesFile, 'utf8').trim(), pub_date: new Date().toISOString(), platforms, github }, null, 2));
}

const [cmd, ...a] = process.argv.slice(2);
if (cmd === 'put') console.log(await put(a[0], a[1]));
else if (cmd === 'prune') await prune(a[0], Number(a[1] || 2)).catch((e) => console.error(`::warning::prune: ${e.message}`));
else if (cmd === 'feed') await feed(...a);
else { console.error('put | prune | feed'); process.exit(2); }
