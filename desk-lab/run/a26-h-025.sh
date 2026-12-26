. "$TOOLS/mac/mac.sh"
# the ten pictures of build 11 (PLAT-19, proposed: no «قريباً», no «الإصدار التجريبي»), after its first screen was tried by hand
for i in $(seq 500); do [ -f "$DESK/app-11/Khizana.app/Contents/_CodeSignature/CodeResources" ] && grep -q app-11 "$DESK/app.path" && break; sleep 3; done
APP="$DESK/app-11/Khizana.app"; X=$(tail -1 "$DESK/sharp.txt" | sed 's/.* at //; s/ .*//'); pgrep -x sharp || echo "no sharp screen"
defaults read -g AppleShowScrollBars 2>&1; defaults write -g AppleShowScrollBars -string WhenScrolling
ear; down
L="$BOX/Library/Application Support/Khizana"; find "$L" -maxdepth 1 -name "library.sqlite*" -exec mv -f {} "$DESK/aside/" \;; cp "$DESK/rel/desk-lab/files/shots.sqlite" "$L/library.sqlite"
up; echo 'const u = JSON.parse(localStorage["khizana.usage"] || "{}"); window.kzName = u.name; delete u.name; localStorage["khizana.usage"] = JSON.stringify(u); localStorage["khizana.welcomed"] = "false"; return "the first start again"' | page
down; up; sleep 2; osascript -e 'tell application "System Events" to tell process "Khizana" to set position of window 1 to {0, 31}' > /dev/null; sleep 1; shot first
echo 'const b = document.querySelector("[data-act=welgo]").getBoundingClientRect(); return JSON.stringify({ x: Math.round(b.x + b.width / 2), y: Math.round(b.y + b.height / 2), on: !document.querySelector("[data-act=welgo]").disabled, sw: !!document.querySelector(".welshare .switch") })' | page | tee "$DESK/wel.json"
PX=$(python3 -c "import json;d=json.load(open('$DESK/wel.json'));print(d['x'],d['y']+31)"); hand click $PX; sleep 1.5
echo 'const { S } = await import("/js/state.js"); return JSON.stringify({ welcome: S.welcome, welcomed: localStorage["khizana.welcomed"], off: JSON.parse(localStorage["khizana.usage"]).off, soon: /قريباً|التجريبي/.test(document.body.innerText) })' | page; shot first-after
echo 'localStorage["lab.noimg"] = "1"; return 1' | page
echo 'const n = JSON.parse(localStorage["khizana.news"] || "{}"), l = JSON.parse(localStorage["khizana.newsLocal"] || "[]"); const ids = [...(n.items || []), ...(n.accepted || []), ...(n.added || []), ...l].map((x) => x.id).filter((x) => x != null); localStorage["khizana.newsRead"] = JSON.stringify([...new Set([...JSON.parse(localStorage["khizana.newsRead"] || "[]"), ...ids])]); return ids.length + " " + document.querySelector(".bell, [data-act=news]")?.innerText' | page
down; up
echo 'for (let i = 0; i < 80; i++) { if (document.querySelector(".hm-klib .hm-tile")) break; await new Promise((r) => setTimeout(r, 1000)); } return document.querySelectorAll(".hm-tile").length + " " + (document.querySelector("[data-act=news]")?.innerText || "no number")' | T=90 page
osascript -e "tell application \"System Events\" to tell process \"Khizana\" to set position of window 1 to {$((X + 80)), 50}" -e 'tell application "System Events" to tell process "Khizana" to set size of window 1 to {1440, 900}'; sleep 1; win
node "$TOOLS/mac/shots.mjs" "$OUT" "$HAND" "$DESK/windowid" "home,search,read,chosen,kifaya,mushaf,qiraat,lexicon,adiya,press"; date -u +%T
