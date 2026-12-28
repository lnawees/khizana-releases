# The phone's settings changed while Khizana is open; put away by the reader; put away while books download; saving left; the long book
until [ -f "$DESK/out/b-004/exit.txt" ]; do sleep 1; done
A=$ANDROID_HOME/platform-tools/adb; export OUT; $A install -r /tmp/khizana.apk; $A logcat -c
cat > /tmp/a7.mjs <<'JS'
import { execFileSync } from 'node:child_process';
const { start, link, js, soft, sh, nap, say, shot, step, until, parts, touch, press, PKG, calm, pid } = await import(`${process.env.TOOLS}/droid/droid.mjs`);
const where = () => js(`const { S } = await import('/js/state.js'), r = S.reader; return JSON.stringify({ view: S.view, book: r?.id ?? r?.book, idx: r?.idx, dlg: S.dialog?.kind, y: Math.round(document.scrollingElement.scrollTop), history: S.history?.length, w: innerWidth, h: innerHeight, dpr: devicePixelRatio, letters: getComputedStyle(document.querySelector('p, .page, main')).fontSize, bar: Math.round(document.querySelector('header, .bar, .rbar')?.getBoundingClientRect().height || 0) })`);
const ready = () => until('return !!document.querySelector("#app")?.children.length && document.readyState === "complete"', 40000);
const book = (t) => js(`const { api } = await import('/js/api.js'); return (await api('books')).find((b) => b.title.includes('${t}'))?.id`);
await step('opens', async () => { soft(`am force-stop ${PKG}`); await nap(1000); start(); await link(); await ready(); await calm(); await nap(2500); return where(); });
const long = await book('طويل'), short = await book('كفاية'); say('books', long, short);
await step('a book at its page 321', async () => { await js(`window.mine = 'the same page'; const { openBook } = await import('/js/reader.js'); await openBook(${long}, 0, 320); return 1`); await nap(2500); await js('window.scrollTo(0, 420); return 1'); await nap(1200); shot('book'); return where(); });
const same = () => js('return window.mine || "ANOTHER PAGE"');
const change = async (name, on, off) => { await step(name, async () => { const p = pid(); on(); await nap(3500); shot(`${name.split(' ')[0]}-on`); const a = [await same(), await where(), pid() === p]; off(); await nap(3000); shot(`${name.split(' ')[0]}-off`); return [...a, await same(), await where()]; }); };
await change('letters larger, Khizana in front', () => soft('settings put system font_scale 1.3'), () => soft('settings put system font_scale 1.0'));
await change('size of everything on the screen', () => soft('wm density 540'), () => soft('wm density reset'));
await change('language Arabic for Khizana', () => say(soft(`cmd locale set-app-locales ${PKG} --locales ar-IQ`)), () => say(soft(`cmd locale set-app-locales ${PKG} --locales ''`)));
await change('bold letters', () => soft('settings put secure font_weight_adjustment 300'), () => soft('settings put secure font_weight_adjustment 0'));
await change('dark phone', () => soft('cmd uimode night yes'), () => soft('cmd uimode night no'));
await step('letters changed out of its sight, as a reader does', async () => { sh('input keyevent 3'); await nap(1500); soft('settings put system font_scale 1.15'); await nap(2000); start(); await nap(2500); shot('behind-on'); const o = [await same(), await where()]; soft('settings put system font_scale 1.0'); await nap(2000); return [...o, await where()]; });
await step('its boxes and windows after that: a file chosen, left', async () => { await js(`const { actions } = await import('/js/actions.js'); const el = document.createElement('button'); el.dataset.id = ${short}; await actions.editbook(el); return 1`); await nap(1800); await press('label.btn', 'صوّر الغلاف'); await nap(4000); shot('camera-after'); const at = parts()[0]?.pkg; for (let i = 0; i < 4 && parts()[0]?.pkg !== PKG; i++) { sh('input keyevent 4'); await nap(900); } return [at, await same()]; });
/** Khizana's card in the list of open programs, thrown up. */
const away = async () => { sh('input keyevent 187'); await nap(2200); shot('list'); const t = soft('dumpsys activity recents | grep -E "Recent #0|realActivity" | head -3').trim(); sh('input touchscreen swipe 540 1300 540 -200 260'); await nap(2500); shot('list-after'); return [t.slice(0, 160), pid() || 'ended', soft('dumpsys activity recents | grep -c khizanalibrary').trim()]; };
await step('put away by the reader: the home page', async () => { await js(`const { openBook } = await import('/js/reader.js'); await openBook(${short}, 0, 11); return 1`); await nap(2500); const o = await away(); start(); for (let i = 0; i < 4; i++) { shot(`away-${i}`); await nap(300); } await link(); await ready(); await nap(3000); shot('away-there'); return [o, await where()]; });
const poll = `const { pollDownloads } = await import('/js/downloads.js'); await pollDownloads(); const { S } = await import('/js/state.js'); const n = {}; for (const j of S.dl.jobs) n[j.state] = (n[j.state] || 0) + 1; return JSON.stringify(n)`;
const alive = () => [pid() || 'ended', soft(`dumpsys activity services ${PKG} | grep -E "ServiceRecord|isForeground" | head -4`).trim().replace(/\s+/g, ' ').slice(0, 300), soft('dumpsys notification --noredact | grep -A25 "pkg=org.khizanalibrary.app.test" | grep -E "android.title=|android.text=" | head -4').trim().replace(/\s+/g, ' ')];
await step('put away while books download, opened again', async () => {
  await js(`const { api } = await import('/js/api.js'); await api('net_add_many', { site: 'khizana', ids: Array.from({ length: 160 }, (_, i) => String(i + 1)) }); return 1`, 90000); await nap(6000); say('downloading', await js(poll), alive()); shot('downloading');
  say('put away', await away()); for (let i = 0; i < 3; i++) { await nap(4000); say(`${4 * (i + 1)} s later`, alive()); }
  sh('cmd statusbar expand-notifications'); await nap(1500); shot('notice'); sh('cmd statusbar collapse'); await nap(800);
  start(); for (let i = 0; i < 4; i++) { shot(`dl-back-${i}`); await nap(400); } await link(); await ready(); await nap(4000); shot('dl-back-there'); return [await where(), await js(poll), alive()]; });
await step('… and what Khizana does there: its bars, a file chosen', async () => { await js(`const { openBook } = await import('/js/reader.js'); await openBook(${short}, 0, 11); return 1`); await nap(2500); shot('dl-book'); await js(`const { actions } = await import('/js/actions.js'); if (!(await import('/js/state.js')).S.night) actions.night(); return 1`); await nap(1500); shot('dl-dark'); await js(`const { actions } = await import('/js/actions.js'); actions.night(); return 1`);
  await js(`const { actions } = await import('/js/actions.js'); actions.bulk(); return 1`); await nap(1000); await press('[data-act="bulkpick"]'); await nap(3500); shot('dl-choose'); const at = parts()[0]?.pkg; for (let i = 0; i < 4 && parts()[0]?.pkg !== PKG; i++) { sh('input keyevent 4'); await nap(900); } return at; });
await step('called off', () => js(`const { api } = await import('/js/api.js'); return await api('net_act_all', { action: 'cancel' })`));
process.exit(0);
JS
node /tmp/a7.mjs
$A logcat -d -t 8000 2>/dev/null | grep -E "AndroidRuntime|FATAL|hizana" | tail -60 > "$OUT/logcat.txt"; true
