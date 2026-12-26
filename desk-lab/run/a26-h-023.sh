. "$TOOLS/mac/mac.sh"
# the ten pictures of build 9: every notice read, a trackpad's scroll bars
APP="$DESK/app-9/Khizana.app"; X=$(tail -1 "$DESK/sharp.txt" | sed 's/.* at //; s/ .*//'); pgrep -x sharp || echo "no sharp screen"
defaults read -g AppleShowScrollBars 2>&1; defaults write -g AppleShowScrollBars -string WhenScrolling
ear; down
L="$BOX/Library/Application Support/Khizana"; find "$L" -maxdepth 1 -name "library.sqlite*" -exec mv -f {} "$DESK/aside/" \;; cp "$DESK/rel/desk-lab/files/shots.sqlite" "$L/library.sqlite"
up; echo 'localStorage["lab.noimg"] = "1"; return 1' | page
echo 'const n = JSON.parse(localStorage["khizana.news"] || "{}"), l = JSON.parse(localStorage["khizana.newsLocal"] || "[]"); const ids = [...(n.items || []), ...(n.accepted || []), ...(n.added || []), ...l].map((x) => x.id).filter((x) => x != null); localStorage["khizana.newsRead"] = JSON.stringify([...new Set([...JSON.parse(localStorage["khizana.newsRead"] || "[]"), ...ids])]); return ids.length + " " + document.querySelector(".bell, [data-act=news]")?.innerText' | page
down; up
echo 'for (let i = 0; i < 80; i++) { if (document.querySelector(".hm-klib .hm-tile")) break; await new Promise((r) => setTimeout(r, 1000)); } return document.querySelectorAll(".hm-tile").length + " " + (document.querySelector("[data-act=news]")?.innerText || "no number")' | T=90 page
osascript -e "tell application \"System Events\" to tell process \"Khizana\" to set position of window 1 to {$((X + 80)), 50}" -e 'tell application "System Events" to tell process "Khizana" to set size of window 1 to {1440, 900}'; sleep 1; win
node "$TOOLS/mac/shots.mjs" "$OUT" "$HAND" "$DESK/windowid" "home,search,read,chosen,kifaya,mushaf,qiraat,lexicon,adiya,press"; date -u +%T
