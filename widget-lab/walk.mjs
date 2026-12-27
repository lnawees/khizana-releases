// The walk of the widgets on one Android system: before Khizana was ever opened, after, in many sizes, pressed, at night, in the system's own list.
import { execFileSync, execSync } from 'node:child_process';
import fs from 'node:fs';
const PKG = 'org.khizanalibrary.app.test', OUT = 'out', api = +process.argv[2];
const sh = (...a) => execFileSync('adb', ['shell', a.join(' ')], { encoding: 'utf8', timeout: 90000, maxBuffer: 3e7 });
const soft = (...a) => { try { return sh(...a); } catch (e) { return `! ${String(e.stderr || e.message).slice(0, 300)}`; } };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const say = (...a) => console.log(new Date().toISOString().slice(11, 19), ...a);
const shot = (n) => { fs.writeFileSync(`${OUT}/${n}.png`, execFileSync('adb', ['exec-out', 'screencap', '-p'], { maxBuffer: 6e7, timeout: 60000 })); say('shot', n); };
const part = async (n, f) => { try { await f(); say('ok:', n); } catch (e) { say('FAILED:', n, String(e.stack || e).slice(0, 600)); try { shot(`fail-${n}`); } catch { /* the next one */ } } };

let ws = null, seq = 0; const wait = new Map();
async function link() {
  try { ws?.close(); } catch { /* gone */ }
  for (let i = 0; i < 60; i++) {
    const pid = soft('pidof', PKG).trim();
    if (/^\d+$/.test(pid)) {
      try {
        execSync('adb forward --remove-all; adb forward tcp:9222 localabstract:webview_devtools_remote_' + pid, { stdio: 'ignore' });
        const l = await (await fetch('http://127.0.0.1:9222/json')).json(), p = l.find((x) => x.type === 'page');
        if (p) {
          ws = new WebSocket(p.webSocketDebuggerUrl.replace(/localhost|127\.0\.0\.1:?\d*/, '127.0.0.1:9222'));
          await new Promise((ok, no) => { ws.onopen = ok; ws.onerror = () => no(new Error('ws')); });
          ws.onmessage = (m) => { const j = JSON.parse(m.data); wait.get(j.id)?.(j); wait.delete(j.id); };
          return;
        }
      } catch { /* not yet */ }
    }
    await sleep(1000);
  }
  throw new Error('no page to talk to');
}
async function js(expression) {
  const id = ++seq;
  const r = await Promise.race([new Promise((ok) => { wait.set(id, ok); ws.send(JSON.stringify({ id, method: 'Runtime.evaluate', params: { expression: `(async()=>{${expression}})()`, awaitPromise: true, returnByValue: true } })); }), sleep(60000).then(() => { throw new Error('js took too long'); })]);
  if (r.result?.exceptionDetails) throw new Error(r.result.exceptionDetails.exception?.description || 'js');
  return r.result?.result?.value;
}
const where = () => (api < 31 ? soft('dumpsys activity activities').match(/mResumedActivity.*/)?.[0] || 'nothing' : js(`return { head: [...document.querySelectorAll('h1,h2,.rt')].map((e)=>e.textContent.trim()).filter(Boolean).slice(0,3), focus: document.activeElement?.tagName, text: document.body.innerText.replace(/\\s+/g,' ').slice(0,160) }`));
const start = () => soft('monkey -p', PKG, '-c android.intent.category.LAUNCHER 1');
let at = {};
async function home(w, fresh = true) {
  if (w) { soft('am force-stop org.khizana.host'); execSync('adb logcat -c'); }
  sh('am start -n org.khizana.host/.Host', w ? `--es w ${w} --es pkg ${PKG} --ez fresh ${fresh}` : '');
  await sleep(4000);
  if (w) { const bad = execSync('adb logcat -d', { encoding: 'utf8', maxBuffer: 9e7 }).split('\n').filter((l) => /Error inflating|RemoteViews.*(Exception|exceed)|AndroidRuntime|AppWidgetHostView: [a-z]+\.|KhizanaWidgets/.test(l)); if (bad.length) say('THE PHONE SAYS', bad.slice(0, 6).join('\n')); }
  if (w) { at = {}; for (const m of execSync('adb logcat -d -s KZHOST', { encoding: 'utf8' }).matchAll(/(at|bound)? ?(\w+Widget):(\d+)x(\d+) (bound \w+|\d+ \d+ \d+ \d+)/g)) { if (/bound/.test(m[5])) say(m[2], m[3], m[4], m[5]); else { const [x, y, ww, hh] = m[5].split(' ').map(Number); at[m[2]] = { x, y, w: ww, h: hh }; } } }
}
let top = 0; // (what stands over the host's page: the status bar)
const press = async (name, fx, fy) => { const p = at[name]; sh('input tap', Math.round(p.x + p.w * fx), Math.round(top + p.y + p.h * fy)); await sleep(4500); };
const SETS = {
  four: 'AdiyaWidget:387x200,ReadWidget:387x130,PinsWidget:387x210,SearchWidget:387x60',
  small: 'AdiyaWidget:187x200,ReadWidget:187x200,PinsWidget:187x200,SearchWidget:187x200,AdiyaWidget:120x110,SearchWidget:240x110,AdiyaWidget:187x90,ReadWidget:187x90',
  large: 'AdiyaWidget:387x400,PinsWidget:387x330', wide: 'SearchWidget:387x170,ReadWidget:387x210,AdiyaWidget:387x300',
};
say('Android', soft('getprop ro.build.version.release').trim(), soft('getprop ro.build.type').trim(), soft('wm size').trim(), soft('wm density').trim());
execSync('adb root', { stdio: 'inherit' }); await sleep(3000); execSync('adb wait-for-device');
soft('settings put global window_animation_scale 0; settings put global transition_animation_scale 0; settings put global animator_duration_scale 0');
soft('settings put system screen_off_timeout 1800000; svc power stayon true; setprop persist.sys.timezone Asia/Baghdad; cmd alarm set-timezone Asia/Baghdad; settings put global auto_time 0; input keyevent 82');
execSync('adb install -r -g apk/khizana.apk', { stdio: 'inherit', timeout: 240000 }); execSync('adb install -r -g host.apk', { stdio: 'inherit' });
say('bind', soft('appwidget grantbind --package org.khizana.host --user 0'));
say('providers', soft('dumpsys appwidget').split('\n').filter((l) => /khizanalibrary/.test(l)).slice(0, 8).join('\n'));

await part('before', async () => { await home(SETS.four); shot('0-before'); });
await part('seed', async () => {
  start(); await link(); await sleep(6000); shot('1-first-start');
  await js(`for (const [k,v] of Object.entries({usage:{off:true},welcomed:true,firsts:{off:true},guide:'9.9'})) localStorage.setItem('khizana.'+k, JSON.stringify(v)); return 1`);
  const B = [['القرآن الكريم', '', 3442], ['كفاية الأصول', 'الآخوند الخراساني', 194], ['فرائد الأصول', 'الشيخ مرتضى الأنصاري', 1529], ['وسائل الشيعة', 'الحر العاملي', 169], ['نهج البلاغة', 'الشريف الرضي', 204], ['غرر الأصول', '', 8991], ['المكاسب', 'الشيخ مرتضى الأنصاري', 193], ['معارج الأفهام إلى علم الكلام في شرح تجريد الاعتقاد وبيان مذاهب المتكلمين', 'الشيخ علي بن حسين الموسوي', 0], ['رسالة في الطهارة', 'السيد محمد باقر الصدر', 0]];
  const own = soft(`stat -c %u:%g /data/data/${PKG}`).trim();
  sh(`mkdir -p /data/data/${PKG}/cache/seed`);
  for (const [i, [t]] of B.entries()) { fs.writeFileSync('/tmp/b.txt', Array.from({ length: i ? 12 : 604 }, (_, p) => `ص ${p + 1}\nبسم الله الرحمن الرحيم. الحمد لله رب العالمين، نص الصفحة ${p + 1} من الكتاب.\n`).join('\n')); execSync(`adb push /tmp/b.txt /data/data/${PKG}/cache/seed/b${i}.txt`, { stdio: 'ignore' }); }
  sh(`chown -R ${own} /data/data/${PKG}/cache/seed; restorecon -R /data/data/${PKG}/cache/seed`);
  for (const [i, [t, a, n]] of B.entries()) {
    const cover = n ? { image: 'data:image/jpeg;base64,' + fs.readFileSync(`widget-lab/covers/${n}.jpg`).toString('base64') } : null;
    await js(`const api=(cmd,args={})=>window.__TAURI__.core.invoke('api',{cmd,args}); return JSON.stringify(await api('add_book',${JSON.stringify({ book: { title: t, authors: a ? [a] : [], editors: [], category: 'الفقه', also: [], publisher: null, year: null, edition: null, remarks: null, cover }, paths: [`/data/data/${PKG}/cache/seed/b${i}.txt`] })}))`);
  }
  say(await js(`const api=(cmd,args={})=>window.__TAURI__.core.invoke('api',{cmd,args}); const ids=(await api('books')).map((b)=>[b.id,b.title]);
    for (const [id] of ids.slice(3).concat(ids.slice(0,1))) await api('pin',{kind:'book',ref:String(id),id,on:true});
    for (const i of [2,7,1]) { await api('set_position',{book:ids[i][0],part:0,idx:3+i}); await new Promise((r)=>setTimeout(r,1100)); }
    return JSON.stringify([ids, await api('widget_books')])`));
  soft('am force-stop', PKG); start(); await link(); await sleep(16000); shot('2-khizana');
  say('files', soft(`ls -la /data/data/${PKG}/files | head -30; find /data/data/${PKG} -path "*widget*" | head -40`));
});
if (api < 31) await part('given', async () => {
  // this system's page engine (of 2020) can't draw Khizana's page: what the page would have handed over is put in its place
  const own = soft(`stat -c %u:%g /data/data/${PKG}`).trim(), d = `/data/data/${PKG}/files/widgets`;
  execSync(`adb push widget-lab/mac/state.json ${d}/state.json`); for (const f of fs.readdirSync('widget-lab/mac/covers')) execSync(`adb push widget-lab/mac/covers/${f} ${d}/${f}`, { stdio: 'ignore' });
  sh(`chown -R ${own} ${d}; restorecon -R ${d}`); soft('am force-stop', PKG);
});
await part('four', async () => { await home(); await sleep(1500); shot('3-four-live'); await home(SETS.four); shot('3-four'); const s = soft('dumpsys window displays | grep -m1 -oE "mStatusBar.*|statusBars.*frame=\\[[^]]*\\]\\[[^]]*\\]"'); say('bars', s.trim()); });
await part('sizes', async () => { for (const s of ['small', 'large', 'wide']) { await home(SETS[s]); shot(`4-${s}`); } });
// WID-7: the phone's own dark mode, turned on and off with Khizana closed; Khizana's «الوضع الليلي» changes nothing
const mode = async (d) => { say('dark mode', soft('cmd uimode night', d ? 'yes' : 'no').trim()); await sleep(3500); };
const running = () => (/^\d+$/.test(soft('pidof', PKG).trim()) ? 'yes' : 'no');
await part('dark', async () => {
  for (const s of ['four', 'small', 'large', 'wide']) {
    await home(SETS[s]); await sleep(1500); soft('am kill', PKG); await sleep(1200); const was = running(); await mode(true); say('DARK', s, 'Khizana running:', was, '→', running()); shot(`7-${s}-dark`);
    if (s === 'four') { await mode(false); shot('7-four-light-again'); say('LIGHT', 'Khizana running:', running()); }
    else await mode(false);
  }
  await mode(true); await home(SETS.four); shot('7-put-in-the-dark'); await mode(false); shot('7-put-in-the-dark-light');
});
await mode(true);
await part('ui', async () => { sh('uiautomator dump /sdcard/u.xml'); const x = sh('cat /sdcard/u.xml'); fs.writeFileSync(`${OUT}/ui.txt`, x.replace(/></g, '>\n<')); });
await part('presses', async () => {
  // where the page under the status bar begins
  await home(SETS.four); sh('uiautomator dump /sdcard/u.xml'); const u = sh('cat /sdcard/u.xml');
  const b = u.match(/resource-id="android:id\/content"[^>]*bounds="\[(\d+),(\d+)\]/); top = b ? +b[2] : 0; say('top', top);
  for (const [n, w, x, y] of [['adiya-wall', 'AdiyaWidget', .75, .5], ['adiya-first', 'AdiyaWidget', .25, .2], ['adiya-button', 'AdiyaWidget', .25, .88], ['read', 'ReadWidget', .6, .5], ['pin', 'PinsWidget', .88, .3], ['search', 'SearchWidget', .5, .5]]) {
    await home(); await press(w, x, y); if (api > 30) await link(); await sleep(1500); say('PRESS', n, JSON.stringify(await where())); shot(`5-${n}`);
  }
});
await mode(false);
await part('cold', async () => {
  for (const [n, w, x, y] of [['cold-button', 'AdiyaWidget', .25, .88], ['cold-search', 'SearchWidget', .5, .5]]) {
    await home(SETS.four); await sleep(1500); soft('am kill', PKG); await sleep(1500); say('running', /^\d+$/.test(soft('pidof', PKG).trim()) ? 'yes' : 'no'); await press(w, x, y); if (api > 30) await link(); await sleep(6000); say('COLD', n, JSON.stringify(await where())); shot(`6-${n}`);
  }
});
if (api === 34) await part('brought back', async () => {
  // started by a press, left at its first page, closed by the system, opened by its icon: at the first page, not at the pressed place again
  await home(SETS.four); soft('am force-stop', PKG); await sleep(1500); await press('AdiyaWidget', .25, .88); await link(); await sleep(6000); say('STARTED', JSON.stringify(await where()));
  await js(`const { S } = await import('/js/state.js'); S.view = 'library'; (await import('/js/app.js')).render(); return 1`).catch((e) => say(String(e))); await sleep(5000); say('LEFT', JSON.stringify(await where()));
  sh('input keyevent HOME'); await sleep(2500); soft('am kill', PKG); await sleep(1500); say('running', /^\d+$/.test(soft('pidof', PKG).trim()) ? 'yes' : 'no');
  start(); await link(); await sleep(6000); say('BACK', JSON.stringify(await where())); shot('6-back');
  // a notification of Khizana's pressed while it is closed: the page is told which
  sh('input keyevent HOME'); await sleep(2500); soft('am kill', PKG); await sleep(1500);
  say(soft(`am start -n ${PKG}/.MainActivity --el khizana.news 1 -f 0x20000000`)); await link(); await sleep(7000); say('NEWS', JSON.stringify(await where())); shot('6-news');
});
await mode(true);
await part('list', async () => {
  // the system's own list of widgets: a long press on the home screen, «Widgets», Khizana's
  sh('input keyevent HOME'); await sleep(3000);
  const size = soft('wm size').match(/(\d+)x(\d+)/).slice(1).map(Number), find = (re) => { sh('uiautomator dump /sdcard/u.xml'); const m = [...sh('cat /sdcard/u.xml').matchAll(/<node [^>]*>/g)].map((n) => n[0]).find((n) => re.test((n.match(/ text="([^"]*)"/)?.[1] || '') + '|' + (n.match(/content-desc="([^"]*)"/)?.[1] || ''))); const b = m?.match(/bounds="\[(\d+),(\d+)\]\[(\d+),(\d+)\]"/)?.slice(1).map(Number); return b && [(b[0] + b[2]) / 2, (b[1] + b[3]) / 2]; };
  sh(`input swipe ${size[0] / 2} ${Math.round(size[1] * .4)} ${size[0] / 2} ${Math.round(size[1] * .4)} 1500`); await sleep(2500); shot('8-menu');
  const w = find(/^Widgets/i); if (!w) throw new Error('no «Widgets»'); sh('input tap', ...w.map(Math.round)); await sleep(4000); shot('8-list');
  for (let i = 0; i < 12; i++) { const k = find(/خزانة|Khizana/); if (k) { sh('input tap', ...k.map(Math.round)); await sleep(3500); shot('8-khizana'); sh(`input swipe ${size[0] / 2} ${Math.round(size[1] * .8)} ${size[0] / 2} ${Math.round(size[1] * .35)} 600`); await sleep(2500); shot('8-khizana-2'); sh(`input swipe ${size[0] / 2} ${Math.round(size[1] * .8)} ${size[0] / 2} ${Math.round(size[1] * .35)} 600`); await sleep(2500); shot('8-khizana-3'); return; } sh(`input swipe ${size[0] / 2} ${Math.round(size[1] * .8)} ${size[0] / 2} ${Math.round(size[1] * .45)} 500`); await sleep(1500); }
  throw new Error('Khizana not in the list');
});
await mode(false);
await part('evening', async () => {
  // Khizana closed; the clock two minutes before مغرب, then past it: the widget turns by itself
  await home(SETS.four); soft('am force-stop org.none');
  say('alarms', soft('dumpsys alarm').split('\n').filter((l) => /khizanalibrary/.test(l)).slice(0, 10).join('\n'));
  sh('date 122716502026.00; am broadcast -a android.intent.action.TIME_SET -p', PKG); await sleep(5000); shot('9-before-maghrib'); say(soft('date'));
  sh('date 122717302026.00; am broadcast -a android.intent.action.TIME_SET -p', PKG); await sleep(5000); shot('9-after-maghrib'); say(soft('date'));
  sh('date 010117302027.00; am broadcast -a android.intent.action.TIME_SET -p', PKG); await sleep(5000); shot('9-next-friday'); say(soft('date'));
});
say('done'); process.exit(0);
