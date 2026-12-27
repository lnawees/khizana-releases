. "$TOOLS/mac/mac.sh"
# macOS 27, whose web view holds a scrolled place by itself (overflow-anchor): is a page still where pages come in over it, and a list where rows do? What
# stands in the middle is followed from frame to frame: it may move only as far as the fingers move it
until_() { for i in $(seq ${2:-40}); do [ "$(echo "$1" | page)" = true ] && return 0; sleep 0.5; done; echo "NEVER: $1" | cut -c1-160; return 1; }
follow() { cat <<JS | page; }
window.kzOn = 0; await new Promise((r) => setTimeout(r, 80));
const sel = \`$1\`, X = $2, Y = $3; window.kzJ = []; window.kzM = 0; window.kzN = 0; window.kzOn = 1; let el = null, top = 0, box = null, st = 0, key = '';
const scroller = (e) => { for (let x = e; x && x !== document.body; x = x.parentElement) { const o = getComputedStyle(x).overflowY; if (/auto|scroll/.test(o) && x.scrollHeight > x.clientHeight + 4) return x; } return document.scrollingElement; };
const tick = () => {
  if (!window.kzOn) return;
  if (el?.isConnected) { const t = el.getBoundingClientRect().top, d = t - top, ds = box.scrollTop - st; kzN++; if (Math.abs(d) > kzM) kzM = Math.abs(d); if (Math.abs(d) > 130 || Math.abs(d + ds) > 40) kzJ.push([kzN, key, 'moved ' + Math.round(d), 'scrolled ' + Math.round(ds)].join(' ')); }
  else if (el) { kzN++; kzJ.push([kzN, key, 'gone', 'scrolled ' + Math.round(box.scrollTop - st)].join(' ')); }
  el = document.elementFromPoint(X, Y)?.closest(sel) || null;
  if (el) { top = el.getBoundingClientRect().top; box ||= scroller(el); st = box.scrollTop; key = (el.dataset.pidx || el.dataset.id || el.dataset.g || el.textContent.trim().slice(0, 14)); }
  requestAnimationFrame(tick);
};
requestAnimationFrame(tick); return 'overflow-anchor known: ' + CSS.supports('overflow-anchor', 'none');
JS
said() { echo "$1: $(echo 'kzOn = 0; return kzN + " frames, at most " + Math.round(kzM) + " px in one; to look at: " + kzJ.length + " " + kzJ.slice(0, 14).join(" · ")' | page)"; }
where() { echo 'const { S } = await import("/js/state.js"); return S.view + " idx " + S.reader?.idx + " top " + Math.round(document.querySelector(".main")?.scrollTop ?? 0) + " window " + Math.round(scrollY)' | page; }
APP="$DESK/app-41/Khizana.app"; ear; down; up; place 1440 860 > /dev/null; sleep 2
osascript -e 'tell application "System Events" to tell process "Khizana" to set frontmost to true' > /dev/null
echo 'const { S, store } = await import("/js/state.js"); S.dialog = null; store.set("firsts", { off: 1 }); store.set("scrollMode", true); S.scroll = true; const { api } = await import("/js/api.js"); const { openBook } = await import("/js/reader.js"); const at = await api("net_online_open", { book: "9", part: 0 }); await openBook(at.id, 0, 60); return S.reader.title + " of " + S.reader.total' | T=60 page; sleep 3; where
follow 'article[data-pidx]' 500 430; for k in 1 2 3 4 5 6 7 8; do hand swipe 500 460 0 420 14 1; sleep 0.9; done; sleep 1; said "a book, back through its pages"; where
follow 'article[data-pidx]' 500 430; for k in 1 2 3 4 5 6 7 8; do hand swipe 500 460 0 -420 14 1; sleep 0.9; done; sleep 1; said "and on"; where
follow 'article[data-pidx]' 500 430; for k in 1 2 3 4 5 6; do hand swipe 500 460 0 520 8 1; done; sleep 2.5; said "back, thrown"; where; shot 1-book
echo 'const { S } = await import("/js/state.js"); S.libList = true; const { actions } = await import("/js/actions.js"); await actions.klib(document.createElement("button")); return S.view' | page; until_ 'return document.querySelectorAll(".kcv").length > 5' 60; sleep 2; where
follow '.kcv, .krow, [data-row]' 700 460; for k in 1 2 3 4 5 6 7 8; do hand swipe 700 460 0 -700 8 1; sleep 0.5; done; sleep 2; said "«الكتب», down"; where
follow '.kcv, .krow, [data-row]' 700 460; for k in 1 2 3 4 5 6; do hand swipe 700 460 0 600 8 1; sleep 0.5; done; sleep 2; said "«الكتب», up"; where; shot 2-books
date -u +%T
