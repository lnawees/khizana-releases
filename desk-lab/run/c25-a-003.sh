# The first minutes of the Store's Khizana on a new Windows, by hand: the name, the tips, «الكتب», a cover, a book's window, its text read, a word
# looked for, the settings, ended and opened again; nothing kept from before
export PYTHONIOENCODING=utf-8
w() { echo "--- $*"; bash "$TOOLS/win.sh" "$@"; }
js() { printf '%s' "$1" > "$DESK/js.js"; node "$(cygpath -w "$TOOLS/page.mjs")" 9333 "$(cygpath -w "$DESK/js.js")"; }
now() { echo "== $1: $(js 'const { S } = await import("/js/state.js"); return [S.view, "window " + (S.dialog?.kind ?? "-"), "over " + (document.querySelector(".welcome-ov") ? "the first question" : document.querySelector(".fst-layer") ? "a tip" : document.querySelector(".bigcov") ? "a cover" : "-"), "page " + (S.reader?.idx ?? "-"), "tabs " + document.querySelectorAll(".wtab").length, "says " + ([...document.querySelectorAll(".toast, [role=alert], .err")].map((e) => e.innerText.trim()).filter(Boolean).join(" / ").slice(0, 120) || "-"), "keys " + document.hasFocus(), innerWidth + "x" + innerHeight].join(" | ")')"; }
until_() { for i in $(seq ${2:-40}); do [ "$(js "$1" | tr -d '\r')" = true ] && return 0; sleep 0.5; done; echo "NEVER: $1" | cut -c1-160; return 1; }
press() {
  local p; p=$(js "const e = [...document.querySelectorAll(\`$1\`)].find((x) => { const r = x.getBoundingClientRect(); return r.width && r.top > 0 && r.top + r.height / 2 < innerHeight - 6 }); if (!e) return 'none'; const r = e.getBoundingClientRect(), o = await window.__TAURI__.window.getCurrentWindow().innerPosition(), k = devicePixelRatio; return Math.round(o.x + (r.x + r.width / 2) * k) + ' ' + Math.round(o.y + (r.y + r.height / 2) * k)" | tr -d '\r"')
  [ "$p" = none ] && { echo "nothing there: $1"; return 1; }; w click $p > /dev/null; }
skip() { sleep 1.5; js 'return !!document.querySelector(".fst-skip")' | grep -q true && { press .fst-skip; sleep 1; echo "(tips put away)"; }; }
P=$(ls "$DESK"/pkg/*-9-store.msix | head -1); w uninstall; mkdir -p "$DESK/aside"
for d in "$APPDATA/Khizana" "$APPDATA/org.khizanalibrary.app" "$LOCALAPPDATA/org.khizanalibrary.app"; do [ -e "$d" ] && mv "$d" "$DESK/aside/$(basename "$d")-$RANDOM-$(date +%s)" && echo "put aside: $(basename "$d")"; done
w screen 1920 1080; w install "$(cygpath -w "$P")"; w open; sleep 8; now "opened for the first time"; w look 1-first
w type "Sam"; sleep 1; w look 2-name; w key '{ENTER}'; sleep 1.2; js 'return !!document.querySelector(".welcome-ov")' | grep -q true && press '[data-act="welgo"]'; sleep 3.5; now "the home page"; w look 3-home
for k in 1 2 3 4; do press .fst-next; sleep 0.8; done; w look 3b-tips; skip; now "the tips"
press '[data-act="klib"]'; until_ 'return document.querySelectorAll(".kcv img, .kcv .cvb").length > 5' 60; sleep 1.5; skip; now "«الكتب»"; w look 4-books
js 'document.querySelector(".kcv").scrollIntoView({ block: "center" }); return 1'; sleep 1; press .kcv; sleep 1.5; now "a cover pressed"; w look 5-cover; w key '{LEFT}'; sleep 0.8; js 'return document.querySelector(".bigcov .bc-t")?.textContent'
press '.bigcov .bc-open'; sleep 3; skip; now "the book's window"; w look 6-window
press '[data-act="onreadbook"]'; until_ 'const { S } = await import("/js/state.js"); return S.view === "reader" && !!document.querySelector("article.paper")' 60; sleep 2; skip; now "read online"; w look 7-reader
w key '{LEFT}'; sleep 1; w key '{LEFT}'; sleep 1; now "← twice"; w key '^f'; sleep 1; w type "الله"; sleep 0.5; w key '{ENTER}'; sleep 3; now "a word looked for"; w look 8-find; w key '{ESC}'; sleep 1
press '[data-act="settings"]'; sleep 2; now "the settings"; w look 9-settings; w key '%{F4}'; sleep 3; w who; w open; sleep 7; now "opened again"; w look 10-again
