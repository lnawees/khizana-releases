# the iPad while the hands are walked: does the text's column hold the pages after the first?
for i in 1 2 3; do
bash "$TOOLS/peek.sh" pad "const { S } = await import('/js/state.js'), r = S.reader, f = r?.flow, m = document.querySelector('[data-keep=main]'), k = Object.fromEntries(Object.keys(localStorage).map((x) => [x, String(localStorage[x]).slice(0, 80)])); return { view: S.view, scroll: S.scroll, fit: S.fitPage, idx: r?.idx, part: r?.part, seq: r?.loadSeq, flow: f && { part: f.part, from: f.from, to: f.to, n: f.pages.size, busy: !!f.busy, over: f.over, under: f.under }, count: r?.detail?.parts?.[r.part]?.pages, main: m && [m.scrollHeight, m.clientHeight, Math.round(m.scrollTop)], arts: [...document.querySelectorAll('[data-keep=main] article[data-pidx]')].map((a) => [a.dataset.pidx, a.offsetHeight]), kept: k }"
sleep 9
done
