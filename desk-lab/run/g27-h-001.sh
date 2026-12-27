. "$TOOLS/mac/mac.sh"
# macOS 27: the first minutes of Khizana on a new Mac (PLAT-19: no name is typed), by hand, as one who looks at it for the store: the name, the home page, «الكتب», a book's window,
# its text read and turned, a word looked for, the book downloaded, Khizana ended and opened again (build 31, nothing kept from before)
until_() { for i in $(seq ${2:-40}); do [ "$(echo "$1" | page)" = true ] && return 0; sleep 0.5; done; echo "NEVER: $1" | cut -c1-160; return 1; }
now() { echo "$1: $(echo 'const { S } = await import("/js/state.js"); return [S.view, "window " + (S.dialog?.kind ?? "-"), "reader " + (S.reader ? S.reader.title + " idx " + S.reader.idx + " of " + S.reader.total : "-"), "tabs " + document.querySelectorAll(".wtab").length, "says " + ([...document.querySelectorAll(".toast, [role=alert], .err")].map((e) => e.innerText.trim()).filter(Boolean).join(" / ").slice(0, 120) || "-"), "keys " + document.hasFocus(), innerWidth + "x" + innerHeight].join(" | ")' | page)"; }
at() { echo "const e = [...document.querySelectorAll(\`$1\`)].find((x) => { const r = x.getBoundingClientRect(); return r.width && r.top > 0 && r.top + r.height / 2 < innerHeight - 6 }), r = e?.getBoundingClientRect(); return r ? Math.round(r.x + r.width / 2) + ' ' + Math.round(r.y + r.height / 2) : 'none'" | page; }
press() { local p; p=$(at "$1"); [ "$p" = none ] && { echo "nothing there: $1"; return 1; }; set -- $p; hand click $1 $(($2 + 31)); }
# skip: the tips of a page read for the first time, put away by hand
skip() { sleep 1.2; [ "$(echo 'return !!document.querySelector(".fst-skip")' | page)" = true ] && { press .fst-skip; sleep 0.8; echo "(tips put away)"; }; }
for i in $(seq 900); do [ -e "$DESK/built-40" ] && break; sleep 3; done; sleep 2
[ -x "$DESK/screen" ] || swiftc -O -o "$DESK/screen" "$TOOLS/mac/screen.swift" 2>&1 | grep error; "$DESK/screen" 1920 1080; sleep 1
APP="$DESK/app-41/Khizana.app"; ear; down; sleep 1; mkdir -p "$DESK/aside3"
for d in "Library/Application Support/Khizana" "Library/Application Support/org.khizanalibrary.app" Library/WebKit Library/Preferences/org.khizanalibrary.app.plist; do [ -e "$BOX/$d" ] && mv "$BOX/$d" "$DESK/aside3/$(basename "$d")-$RANDOM" && echo "put aside: $d"; done; killall cfprefsd 2>/dev/null; sleep 1
up; sleep 2; osascript -e 'tell application "System Events" to tell process "Khizana" to set frontmost to true' > /dev/null; win; place 1440 860; sleep 1; now "opened for the first time"; shot 1-first
echo "$(echo 'const w = document.querySelector(".welcome-ov"); return w ? w.innerText.replace(/\s+/g, " ") : "no first screen"' | page)"; press '.welshare summary'; sleep 0.8; shot 2-what; press '.welshare summary'; sleep 0.4; press '[data-act="welgo"]'; sleep 3; now "the home page"; shot 3-home
for k in 1 2 3 4; do press .fst-next; sleep 0.9; done; now "four tips"; shot 3b-tips; press .fst-skip; sleep 1; now "tips skipped"
press '[data-act="klib"]'; until_ 'return document.querySelectorAll(".kcv img, .kcv .cvb").length > 5' 60; sleep 2; skip; now "«الكتب»"; shot 4-books
echo 'document.querySelector(".kcv").scrollIntoView({ block: "center" }); return 1' | page; sleep 0.8; press '.kcv'; sleep 1.2; cov() { echo "$1: $(echo 'return document.querySelector(".bigcov .bc-t")?.textContent ?? "no cover"' | page)"; }
cov "a cover pressed"; shot 5-cover; screencapture -x -v -V 5 -R "0,31,1440,860" "$OUT/turn.mov" & sleep 1.8; hand swipe 700 450 300 0 12 1; wait; cov "next by two fingers"
for k in 1 2; do hand swipe 700 450 300 0 12 1; sleep 1.4; cov "next"; done; hand swipe 700 450 -300 0 12 1; sleep 1.4; cov "back"; hand key left; sleep 0.8; cov "←"; hand key right; sleep 0.8; cov "→"; hand key esc; sleep 0.8; cov "Esc"
press '.kcv'; sleep 1.2; press '.bigcov .bc-open'; sleep 2.5; skip; now "the book's window"; shot 6-window
press '[data-act="onreadbook"]'; until_ 'const { S } = await import("/js/state.js"); return S.view === "reader" && !!document.querySelector("article.paper")' 60; sleep 2; skip; now "read online"; shot 7-reader
for k in 1 2 3; do hand swipe 700 500 300 0 12 1; sleep 1.2; done; now "three swipes"; hand key left; sleep 0.8; now "←"
hand key cmd+f; sleep 1; hand text "الله"; sleep 0.4; hand key return; sleep 3; now "a word looked for"; shot 8-find
hand key esc; sleep 0.8; hand key cmd+,; sleep 2; skip; now "⌘,"; shot 9-settings
hand key cmd+q; sleep 3; pgrep -x Khizana > /dev/null && echo "still running" || echo "ended"
up; sleep 3; osascript -e 'tell application "System Events" to tell process "Khizana" to set frontmost to true' > /dev/null; now "opened again"; shot 10-again
log show --last 6m --predicate 'process == "Khizana" AND (messageType == error OR messageType == fault)' --style compact 2>/dev/null | cut -c1-200 | awk '{ $1=""; $2=""; print }' | sort | uniq -c | sort -rn | head -12
ls -t ~/Library/Logs/DiagnosticReports 2>/dev/null | grep -i khizana | head -3
date -u +%T
