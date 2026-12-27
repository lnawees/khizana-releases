. "$TOOLS/mac/mac.sh"
# the same movements (h-050 left the book for the first page): in the book itself, with a Mac's usual motion and then with less of it, to tell what the motion costs
at() { echo "const e = [...document.querySelectorAll(\`$1\`)].find((x) => x.getBoundingClientRect().width), r = e?.getBoundingClientRect(); return r ? Math.round(r.x + r.width / 2) + ' ' + Math.round(r.y + r.height / 2 + 31) : 'none'" | page; }
mv_() { local n="$1" ms="$2"; shift 2
  echo "window.kzF = []; let l = performance.now(); const t0 = l, f = (n) => { kzF.push([Math.round(n - t0), Math.round((n - l) * 10) / 10]); l = n; if (n - t0 < $ms) requestAnimationFrame(f); }; requestAnimationFrame(f); return 1" | page > /dev/null
  "$@"; sleep "$(python3 -c "print($ms/1000 + .3)")"
  echo "$n: $(echo 'const F = kzF.slice(1), late = F.filter((x) => x[1] > 25); return F.length + " frames, late " + late.length + ", longest " + Math.max(...F.map((x) => x[1])) + " ms" + (late.length ? " (at " + late.slice(0, 8).map((x) => x[0] + ": " + x[1]).join(", ") + ")" : "")' | page)"; }
click_() { local p; p=$(at "$1"); [ "$p" = none ] && { echo "no $1"; return; }; hand click $p; }
ear; APP="$DESK/app-20/Khizana.app"
for LESS in false true; do
  down; defaults write com.apple.universalaccess reduceMotion -bool $LESS; sleep 1; up; place > /dev/null; sleep 2
  echo "=== $(echo 'return "less motion: " + matchMedia("(prefers-reduced-motion: reduce)").matches' | page)"
  osascript -e 'tell application "System Events" to tell process "Khizana" to set frontmost to true'; sleep 1
  echo 'const { S } = await import("/js/state.js"); S.dialog = null; window.kzErr = []; addEventListener("error", (e) => kzErr.push(e.message)); addEventListener("unhandledrejection", (e) => kzErr.push("promise: " + (e.reason?.message || e.reason))); return 1' | page > /dev/null
  for i in 1 2 3 4 5 6 7 8; do [ "$(echo 'return document.querySelectorAll(".wtab").length' | page)" -gt 1 ] && { hand key cmd+w; sleep 0.7; }; done
  echo 'const { api } = await import("/js/api.js"); const { openBook } = await import("/js/reader.js"); const l = await api("books", {}), b = (Array.isArray(l) ? l : l.books).find((x) => /المهر/.test(x.title)); await openBook(b.id, 0, 8); return 1' | page > /dev/null; sleep 2; state "the book"
  mv_ "nothing at all" 900 true
  mv_ "فهرس folded" 1100 click_ ".side-toggle"; mv_ "فهرس opened" 1100 click_ ".side-toggle"; mv_ "فهرس folded" 1100 click_ ".side-toggle"; mv_ "فهرس opened" 1100 click_ ".side-toggle"
  mv_ "a page on, by the key" 1100 hand key left; mv_ "a page back" 1100 hand key right
  mv_ "two fingers turn a page" 1400 hand swipe 420 380 260 0 14 1; state "after it"; mv_ "and back" 1400 hand swipe 420 380 -260 0 14 1; state "after that"
  mv_ "the PDF opened" 2600 click_ '[data-act="pdf"]'; mv_ "‹ (next)" 1100 click_ '.pdfpane [data-p="next"]'; mv_ "› (last)" 1100 click_ '.pdfpane [data-p="prev"]'; shot "pdf-$LESS"; mv_ "the PDF closed" 1200 click_ '.pdfpane [data-p="close"]'
  mv_ "new tab" 1500 hand key cmd+t; mv_ "to the book's tab" 1100 hand key cmd+1; mv_ "to the new tab" 1100 hand key cmd+2; mv_ "a third tab" 1500 hand key cmd+t; mv_ "closed" 1100 hand key cmd+w; mv_ "the second closed" 1100 hand key cmd+w; state "back in"
  if [ $LESS = false ]; then
    screencapture -x -v -V 9 -R "0,31,1024,674" "$OUT/tabs.mov" & sleep 2.2; hand key cmd+t; sleep 1.4; hand key cmd+t; sleep 1.4; hand key cmd+w; sleep 1.2; hand key cmd+w; wait
    screencapture -x -v -V 8 -R "0,31,1024,674" "$OUT/fold.mov" & sleep 2.2; hand click $(at ".side-toggle"); sleep 1.4; hand click $(at ".side-toggle"); wait
    screencapture -x -v -V 8 -R "0,31,1024,674" "$OUT/turn.mov" & sleep 2.2; hand swipe 420 380 260 0 14 1; sleep 1.6; hand swipe 420 380 -260 0 14 1; wait
  fi
  echo "errors: $(echo 'return JSON.stringify(kzErr)' | page)"
done
defaults write com.apple.universalaccess reduceMotion -bool false
down; ls -l "$OUT" | awk '{print $5, $9}'; date -u +%T
