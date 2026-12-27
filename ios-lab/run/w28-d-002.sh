# a cover's small mark came two frames after its cover as the home page was come back to (filmed): is it in the page's first frame?
cat > /tmp/marks.js <<'J'
const { S, home, back } = await import('/js/state.js'), { actions } = await import('/js/actions.js'); const nap = (ms) => new Promise((r) => setTimeout(r, ms)); const act = (n, x = {}) => { const b = document.createElement('button'); Object.assign(b.dataset, x); return actions[n](b); };
S.dialog = null; home({ ask: false }); await nap(900); scrollTo(0, 420); await nap(500); await act('sources'); await nap(900);
const L = [], t0 = performance.now(); let on = true;
const see = (w) => { const m = [...document.querySelectorAll('.hm-klib .owncov')]; L.push([Math.round(performance.now() - t0), w, S.view, document.querySelectorAll('.hm-klib img').length, m.length, m[0] ? JSON.stringify(m[0].getBoundingClientRect().toJSON()).slice(0, 60) : '', m[0] ? getComputedStyle(m[0]).opacity + getComputedStyle(m[0]).visibility : '', document.getElementById('app').className + ' ' + (document.getElementById('app').dataset.enter || '')].join(' ')); };
const mo = new MutationObserver((r) => see('drawn ' + r.length)); mo.observe(document.getElementById('app'), { childList: true, subtree: true, attributes: true });
const f = () => { if (!on) return; see('f'); requestAnimationFrame(f); }; requestAnimationFrame(f);
(document.querySelector('[data-act="back"]') || {}).click?.(); see('clicked'); await nap(400); on = false; mo.disconnect(); return L.slice(0, 40);
J
bash "$TOOLS/peek.sh" pad "$(cat /tmp/marks.js)" | cut -c1-6000
