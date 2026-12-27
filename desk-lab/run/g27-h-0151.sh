. "$TOOLS/mac/mac.sh"
# macOS 27: a PDF's pages turned by two fingers: which page after each (build 24)
ear; down; APP="$DESK/app-41/Khizana.app"; up; place > /dev/null; sleep 2
osascript -e 'tell application "System Events" to tell process "Khizana" to set frontmost to true'; sleep 1
for i in 1 2 3 4 5 6 7 8; do [ "$(echo 'return document.querySelectorAll(".wtab").length' | page)" -gt 1 ] && { hand key cmd+w; sleep 0.7; }; done
echo 'const { S, store } = await import("/js/state.js"); S.dialog = null; store.set("firsts", { off: 1 }); const { api } = await import("/js/api.js"); const { openBook } = await import("/js/reader.js"); const l = await api("books", {}), b = (Array.isArray(l) ? l : l.books).find((x) => /المهر/.test(x.title)); S.scroll = false; await openBook(b.id, 0, 8); await new Promise((r) => setTimeout(r, 1500)); const { actions } = await import("/js/actions.js"); if (!document.querySelector(".pdfpane")) await actions.pdf(); window.kzW = []; addEventListener("wheel", (e) => kzW.push([Math.round(e.timeStamp), Math.round(performance.now()), Math.round(e.deltaX), Math.round(e.deltaY)].join("/")), { capture: true, passive: true }); return document.querySelector(".pdfpane")?.innerText.slice(0, 160) ?? "no pane"' | page; sleep 1
# (its print is not on this machine yet)
echo 'const b = [...document.querySelectorAll(".pdfpane button")].find((x) => /نزّل/.test(x.innerText)); b?.click(); return b ? "asked for" : "there already"' | page
for i in $(seq 90); do [ "$(echo 'return !!document.querySelector(".pdfpages canvas, .pdfpages img")' | page)" = true ] && break; sleep 0.6; done; sleep 3; shot pdf-first
pdf() { echo 'const b = document.querySelector(".pdfbody"), t = b.getBoundingClientRect().top; return document.querySelector(".pdfpane input").value + " | " + [...document.querySelectorAll(".pdfpages > *")].map((x) => [x.dataset.g ?? x.dataset.p ?? x.className, Math.round(x.getBoundingClientRect().top - t)].join(":")).join(" ") + " | top " + Math.round(b.scrollTop) + " | text " + (document.querySelector(".pgbar input, .pager input")?.value ?? "")' | page | cut -c1-260; }
echo "at first: $(pdf)"
for k in 1 2 3 4 5; do hand swipe 250 400 220 0 12 1; sleep 2.2; echo "next $k: $(pdf)"; done
echo "  $(echo 'const w = kzW.join(" "); return w.slice(-900)' | page)"
for k in 1 2 3 4 5; do hand swipe 250 400 -220 0 12 1; sleep 2.2; echo "back $k: $(pdf)"; done
# quickly, one after the other: each begun in the glide of the one before
hand swipe 250 400 220 0 8 0; hand swipe 250 400 220 0 8 0; hand swipe 250 400 220 0 8 1; sleep 2.6; echo "three quickly: $(pdf)"
# down the PDF, and the arrows and a swipe right after; enlarged, two fingers move it sideways
hand swipe 250 400 0 -200 10 1; sleep 2; echo "down: $(pdf)"; hand swipe 250 400 -220 0 12 1; sleep 2.2; echo "back: $(pdf)"
shot pdf; down; date -u +%T
