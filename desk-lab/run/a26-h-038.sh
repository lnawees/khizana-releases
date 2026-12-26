. "$TOOLS/mac/mac.sh"
# build 16 (the final look on a Mac): its ten places again on the sharp screen, as the store's pictures were taken; then the home page with the printed covers, by day and by night
APP="$DESK/app-16/Khizana.app"; X=$(tail -1 "$DESK/sharp.txt" | sed 's/.* at //; s/ .*//'); pgrep -x sharp || echo "no sharp screen"
ear; down
L="$BOX/Library/Application Support/Khizana"; find "$L" -maxdepth 1 -name "library.sqlite*" -exec mv -f {} "$DESK/aside/" \;; cp "$DESK/rel/desk-lab/files/shots.sqlite" "$L/library.sqlite"
up; sleep 2; named | cut -c1-200
echo 'localStorage["lab.noimg"] = "1"; const n = JSON.parse(localStorage["khizana.news"] || "{}"), l = JSON.parse(localStorage["khizana.newsLocal"] || "[]"); const ids = [...(n.items || []), ...(n.accepted || []), ...(n.added || []), ...l].map((x) => x.id).filter((x) => x != null); localStorage["khizana.newsRead"] = JSON.stringify([...new Set([...JSON.parse(localStorage["khizana.newsRead"] || "[]"), ...ids])]); return ids.length + " news"' | page
down; up
echo 'for (let i = 0; i < 80; i++) { if (document.querySelector(".hm-klib .hm-tile")) break; await new Promise((r) => setTimeout(r, 1000)); } return document.querySelectorAll(".hm-tile").length + " " + (document.querySelector("[data-act=news]")?.innerText || "no number")' | T=90 page
osascript -e "tell application \"System Events\" to tell process \"Khizana\" to set position of window 1 to {$((X + 80)), 50}" -e 'tell application "System Events" to tell process "Khizana" to set size of window 1 to {1440, 900}'; sleep 1; win
node "$TOOLS/mac/shots.mjs" "$OUT" "$HAND" "$DESK/windowid" "home,search,read,chosen,kifaya,mushaf,qiraat,lexicon,adiya,press"; date -u +%T
mkdir -p "$OUT/real"; echo 'delete localStorage["lab.noimg"]; return 1' | page; down; up; sleep 6
osascript -e "tell application \"System Events\" to tell process \"Khizana\" to set position of window 1 to {$((X + 80)), 50}" -e 'tell application "System Events" to tell process "Khizana" to set size of window 1 to {1440, 900}'; sleep 1
node "$TOOLS/mac/shots.mjs" "$OUT/real" "$HAND" "$DESK/windowid" "home"
echo 'const { S, store } = await import("/js/state.js"); const { actions } = await import("/js/actions.js"); await actions.home(document.createElement("button")); S.night = true; document.body.classList.add("night"); return document.body.className' | page
sleep 2; W=$("$DESK/windowid" "$(pgrep -x Khizana | head -1)" | cut -d" " -f1); screencapture -x -o -l "$W" "$OUT/real/night.png"
find "$OUT" -name "*.png" -exec sips -Z 1440 -s format jpeg -s formatOptions 82 {} --out {}.jpg \; > /dev/null; find "$OUT" -name "*.png" -delete; ls -l "$OUT" "$OUT/real"
down; date -u +%T
