# PLAT-10: Khizana swiped out of the open apps and opened again at once, after 0 to 5 seconds, the hard ones three times, and while books download; its own new start (STO-5); left by «رجوع»
until [ -f "$DESK/out/b-006/exit.txt" ]; do sleep 1; done
A=$ANDROID_HOME/platform-tools/adb; export OUT; $A shell pm grant org.khizanalibrary.app.test android.permission.POST_NOTIFICATIONS; $A logcat -c
cat > /tmp/a10.mjs <<'JS'
const { start, link, js, soft, sh, nap, say, shot, step, until, parts, press, PKG, calm, pid } = await import(`${process.env.TOOLS}/droid/droid.mjs`);
const where = () => js(`const { S } = await import('/js/state.js'), r = S.reader; return JSON.stringify({ view: S.view, book: r?.id ?? r?.book, idx: r?.idx, dlg: S.dialog?.kind, h: innerHeight, bar: Math.round(document.querySelector('header, .bar, .rbar')?.getBoundingClientRect().height || 0) })`);
const ready = () => until('return !!document.querySelector("#app")?.children.length && document.readyState === "complete"', 40000);
const book = (t) => js(`const { api } = await import('/js/api.js'); return (await api('books')).find((b) => b.title.includes('${t}'))?.id`);
const ends = (n = 3) => (soft(`dumpsys activity exit-info ${PKG}`).match(/reason=\d+ \([^)]*\)[^\n]*status=-?\d+|reason=\d+[^\n]*/g) || []).slice(0, n).map((x) => x.replace(/\s+/g, ' ').slice(0, 90));
const front = () => /khizana/.test(soft('dumpsys activity activities | grep -m1 topResumedActivity'));
const OPEN = `am start -n ${PKG}/.MainActivity -a android.intent.action.MAIN -c android.intent.category.LAUNCHER -f 0x10200000`;
const task = () => soft('dumpsys activity recents').match(/\* Recent #\d+: Task\{\S+ #(\d+)[^}]*khizana/)?.[1];
/** The card taken out of the list of open programs and Khizana opened `wait` ms later, in one go on the phone; what is there every 300 ms after. */
const again = async (name, wait) => {
  const was = pid(); sh('input keyevent 187'); await nap(2200); const id = task(); if (!id) throw new Error('no card of Khizana in the list');
  soft(`am stack remove ${id}; ${wait ? `sleep ${wait / 1000}; ` : ''}${OPEN}`);
  const seen = []; for (let i = 0; i < 12; i++) { const s = `${pid() || 'ended'}${front() ? '' : ' (not in front)'}`; if (seen.at(-1)?.s !== s) seen.push({ i, s }); await nap(300); }
  shot(name); await link(); await ready(); await nap(2500); shot(`${name}-there`); if (!front()) throw new Error(`gone: ${JSON.stringify(seen)}`);
  return [`was ${was}`, seen.map((x) => `${x.i}: ${x.s}`).join(' → '), await where(), ends(2)]; };
await step('opens', async () => { soft(`am force-stop ${PKG}`); await nap(1000); start(); await link(); await ready(); await calm(); await nap(2500); return where(); });
const short = await book('كفاية');
for (const ms of [0, 300, 700, 1000, 1000, 1000, 1500, 3000, 4000, 5000]) await step(`put away and opened again after ${ms} ms`, async () => { await js(`const { openBook } = await import('/js/reader.js'); await openBook(${short}, 0, 11); return 1`); await nap(2000); return again(`after-${ms}`, ms); });
await step('Khizana starting again by itself', async () => { const was = pid(); await js(`const { openBook } = await import('/js/reader.js'); await openBook(${short}, 0, 11); return 1`); await nap(1500); js(`window.__TAURI__.core.invoke('plugin:khizana|restart'); return 1`, 4000).catch(() => 0); await nap(1500); const now = pid(); await link(); await ready(); await nap(2500); shot('restarted'); return [was, now, pid(), front(), await where(), ends(1)]; });
await step('put away, a file opened with Khizana at once', async () => { sh('input keyevent 187'); await nap(2200); const id = task(); soft('content insert --uri content://media/external/file 2>/dev/null; echo "تجربة" > /sdcard/Download/try.txt');
  soft(`am stack remove ${id}; am start -a android.intent.action.SEND -t text/plain --es android.intent.extra.TEXT "https://khizanalibrary.org/book/194" -n ${PKG}/.MainActivity -f 0x10000000`); await nap(4500); await link(); await ready(); await nap(2500); shot('sent'); return [front(), await where(), await js("return document.body.innerText.replace(/\\s+/g, ' ').slice(0, 200)")]; });
await step('left by «رجوع», opened again at once', async () => { const was = pid(); soft(`input keyevent 4; ${OPEN}`); await nap(3000); shot('back'); await link(); await ready(); await nap(2000); shot('back-there'); return [was, pid(), front(), await where(), ends(1)]; });
await step('the phone\'s letters changed, then put away and opened again', async () => { const was = pid(); soft('settings put system font_scale 1.3'); await nap(3000); const one = pid() === was; soft('settings put system font_scale 1.0'); await nap(2500); return [one, await again('after-letters', 0)]; });
const poll = `const { pollDownloads } = await import('/js/downloads.js'); await pollDownloads(); const { S } = await import('/js/state.js'); const n = {}; for (const j of S.dl.jobs) n[j.state] = (n[j.state] || 0) + 1; return JSON.stringify(n)`;
await step('put away while books download, opened again at once', async () => { await js(`const { api } = await import('/js/api.js'); await api('net_add_many', { site: 'khizana', ids: Array.from({ length: 200 }, (_, i) => String(i + 900)) }); return 1`, 90000); await nap(5000); const b = await js(poll); shot('downloading'); const r = await again('dl', 0); await nap(3000); return [b, r, await js(poll)]; });
await step('… its bars, a book, the phone\'s window that chooses', async () => { await js(`const { openBook } = await import('/js/reader.js'); await openBook(${short}, 0, 11); return 1`); await nap(2500); shot('book'); await js(`const { actions } = await import('/js/actions.js'); if (!(await import('/js/state.js')).S.night) actions.night(); return 1`); await nap(1500); shot('dark'); await js(`const { actions } = await import('/js/actions.js'); actions.night(); return 1`);
  await js(`const { actions } = await import('/js/actions.js'); actions.bulk(); return 1`); await nap(1000); await press('[data-act="bulkpick"]'); await nap(3500); shot('choose'); const at = parts()[0]?.pkg; for (let i = 0; i < 4 && parts()[0]?.pkg !== PKG; i++) { sh('input keyevent 4'); await nap(900); } return [at, await where()]; });
await step('called off', () => js(`const { api } = await import('/js/api.js'); return await api('net_act_all', { action: 'cancel' })`));
say('ends', JSON.stringify(ends(14)));
process.exit(0);
JS
node /tmp/a10.mjs
echo "== faults in the phone's log"; $A logcat -d 2>/dev/null | grep -E "FORTIFY|Fatal signal|FATAL EXCEPTION|UnsatisfiedLink|Force removing|has died: (fg|vis)" | cut -c1-220 | tail -40; true
