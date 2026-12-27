# … and what is changed on the home page a moment after it was come back to
cat > /tmp/marks2.js <<'J'
const { S, home } = await import('/js/state.js'), { actions } = await import('/js/actions.js'); const nap = (ms) => new Promise((r) => setTimeout(r, ms)); const act = (n, x = {}) => { const b = document.createElement('button'); Object.assign(b.dataset, x); return actions[n](b); };
S.dialog = null; home({ ask: false }); await nap(900); scrollTo(0, 420); await nap(500); await act('sources'); await nap(900);
const L = [], t0 = performance.now(); let on = true;
const mo = new MutationObserver((l) => { const t = Math.round(performance.now() - t0); for (const r of l) L.push(t + ' ' + r.type + ' ' + (r.attributeName || '') + ' ' + r.target.nodeName + '.' + String(r.target.className?.baseVal ?? r.target.className ?? '').slice(0, 40) + ' +' + r.addedNodes.length + '-' + r.removedNodes.length + (r.attributeName ? ' «' + String(r.oldValue).slice(0, 50) + '» > «' + String(r.target.getAttribute?.(r.attributeName)).slice(0, 50) + '»' : '')); }); mo.observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeOldValue: true });
const f = () => { if (!on) return; L.push(Math.round(performance.now() - t0) + ' f'); requestAnimationFrame(f); }; requestAnimationFrame(f);
document.querySelector('[data-act="back"]').click(); L.push('clicked'); await nap(500); on = false; mo.disconnect(); return [L.length, L.slice(-60)];
J
bash "$TOOLS/peek.sh" pad "$(cat /tmp/marks2.js)" | cut -c1-9000
