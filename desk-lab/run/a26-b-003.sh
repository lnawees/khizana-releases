. "$TOOLS/mac/mac.sh"
ear
tabs='const { S } = await import("/js/state.js"); return ["tabs", document.querySelectorAll(".wtab").length, [...document.querySelectorAll(".wtab")].map((x) => x.textContent.trim()).join(" | "), S.view, document.activeElement?.tagName]'
hand click 512 382; sleep 0.4; hand text "علي حسن"; sleep 0.5; echo 'return ["name", document.querySelector("[data-in=welname]")?.value]' | page; shot 1-name
hand click 512 450; sleep 2; shot 2-after; echo "$tabs" | page
echo 'return [...document.querySelectorAll(".overlay, .fst-layer, .dialog")].map((x) => x.className + ": " + x.textContent.trim().slice(0, 200))' | page
hand click 766 53; sleep 1; echo "$tabs" | page; shot 3-plus
hand drag 300 50 340 90; sleep 0.8; win
hand drag 340 90 300 50; sleep 0.8; win
hand click 300 50 2; sleep 1.5; win; shot 4-twice
hand click 300 50 2; sleep 1.5; win
hand key cmd+t; sleep 0.8; echo "$tabs" | page
hand key cmd+w; sleep 0.8; echo "$tabs" | page
hand key cmd+shift+t; sleep 0.8; echo "$tabs" | page
hand key cmd+,; sleep 1.2; echo "$tabs" | page; shot 5-settings
hand key cmd+f; sleep 0.8; echo "$tabs" | page
hand key cmd+w; sleep 0.6; hand key cmd+w; sleep 0.6; echo "$tabs" | page
hand key cmd+w; sleep 1.2; win; echo "front: $(osascript -e 'tell application "System Events" to name of first process whose frontmost is true')"; shot 6-away
open -a "$APP"; sleep 1.5; win; shot 7-back
