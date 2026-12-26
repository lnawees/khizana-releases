. "$TOOLS/mac/mac.sh"
# the Mac App Store's ten pictures, from the program itself on a sharp screen (build 8: hook.js keeps printed covers out)
for i in $(seq 500); do [ -f "$DESK/app-8/Khizana.app/Contents/_CodeSignature/CodeResources" ] && grep -q app-8 "$DESK/app.path" && break; sleep 3; done; APP=$(cat "$DESK/app.path"); echo "$APP"; date -u +%T
P=$(pgrep -x sharp) && kill $P; sleep 2
(nohup "$DESK/sharp" 1600 1000 "$DESK/sharp.txt" > "$OUT/sharp.log" 2>&1 &); sleep 7; tail -1 "$DESK/sharp.txt"
X=$(tail -1 "$DESK/sharp.txt" | sed 's/.* at //; s/ .*//')
swiftc -O -o "$DESK/windowid" "$TOOLS/mac/windowid.swift" 2>&1 | grep error
ear; down
L="$BOX/Library/Application Support/Khizana"; mkdir -p "$L" "$DESK/aside"
find "$L" -maxdepth 1 -name "library.sqlite*" -exec mv -f {} "$DESK/aside/" \;
cp "$DESK/rel/desk-lab/files/shots.sqlite" "$L/library.sqlite"; ls -la "$L"
up
echo 'localStorage["lab.noimg"] = "1"; localStorage["khizana.night"] = "false"; localStorage["khizana.firsts"] = JSON.stringify({ off: true }); localStorage["khizana.guide"] = "\"1.1\""; localStorage["khizana.usage"] = JSON.stringify({ off: true }); const { store } = await import("/js/state.js"); store.set("welcomed", true); store.set("notifAsked", true); return Object.keys(localStorage).join(" ")' | page
down; up; date -u +%T
echo 'for (let i = 0; i < 80; i++) { if (document.querySelector(".hm-klib .hm-tile")) break; await new Promise((r) => setTimeout(r, 1000)); } return document.querySelectorAll(".hm-tile").length + " " + document.querySelector("meta[http-equiv]")?.content' | T=90 page
osascript -e "tell application \"System Events\" to tell process \"Khizana\" to set position of window 1 to {$((X + 80)), 50}" -e 'tell application "System Events" to tell process "Khizana" to set size of window 1 to {1440, 900}'; sleep 2; win
"$DESK/windowid" "$(pgrep -x Khizana | head -1)"
echo 'return innerWidth + "x" + innerHeight + " dpr " + devicePixelRatio + " " + document.body.className' | page
screencapture -x -D 2 -t jpg "$OUT/second.jpg"
node "$TOOLS/mac/shots.mjs" "$OUT" "$HAND" "$DESK/windowid" "${PAGES:-home,search,read,chosen,kifaya,mushaf,qiraat,lexicon,adiya,press}"
date -u +%T; ls -la "$OUT"; tail -5 "$DESK/ear.log"
