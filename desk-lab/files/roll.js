// «الكتب» opened and rolled 9,600 px, three times: how many frames came late, the longest wait, and how long the whole took
const { S } = await import('/js/state.js'); S.dialog = null; const { actions } = await import('/js/actions.js'), el = () => document.createElement('button');
const raf = () => new Promise((r) => { requestAnimationFrame(r); }), nap = (ms) => new Promise((r) => { setTimeout(r, ms); }), out = [];
localStorage.setItem('khizana.keepBack', JSON.stringify('close'));
for (let n = 0; n < 3; n++) {
  actions.drhome(el()); await nap(900); actions.klib(el()); await nap(3500);
  const box = document.querySelector('[data-keep="main"]'), roll = box && box.scrollHeight > box.clientHeight + 50 ? box : document.scrollingElement;
  roll.scrollTop = 0; await nap(300);
  let late = 0, worst = 0, last = performance.now(); const t = last;
  for (let i = 0; i < 240; i++) { roll.scrollTop += 40; await raf(); const now = performance.now(), d = now - last; if (d > 25) late++; worst = Math.max(worst, d); last = now; }
  out.push(`${late}/${Math.round(worst)}/${Math.round(last - t)}`);
}
actions.drhome(el()); return out.join(' ');
