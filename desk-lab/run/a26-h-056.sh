. "$TOOLS/mac/mac.sh"
# the way back by two fingers, a PDF's pages turned by them, «ما الجديد», and the wheel of a mouse right after: each once (build 23)
at() { echo "const e = [...document.querySelectorAll(\`$1\`)].find((x) => x.getBoundingClientRect().width), r = e?.getBoundingClientRect(); return r ? Math.round(r.x + r.width / 2) + ' ' + Math.round(r.y + r.height / 2 + 31) : 'none'" | page; }
now() { echo 'const { S } = await import("/js/state.js"); return S.view + " " + (S.reader ? S.reader.idx : "") + " top " + Math.round(document.querySelector(".main")?.scrollTop ?? 0) + " pdf " + (document.querySelector(".pdfpane .pdfpg input, .pdfpane input")?.value ?? "") + " guide " + (S.dialog?.kind === "guide" ? S.dialog.i || 0 : "-") + " depth " + (S.back?.length ?? S.history?.length ?? "")' | page; }
ear; down; APP="$DESK/app-23/Khizana.app"; up; place > /dev/null; sleep 2
osascript -e 'tell application "System Events" to tell process "Khizana" to set frontmost to true'; sleep 1
for i in 1 2 3 4 5 6 7 8; do [ "$(echo 'return document.querySelectorAll(".wtab").length' | page)" -gt 1 ] && { hand key cmd+w; sleep 0.7; }; done
echo 'const { S, store } = await import("/js/state.js"); S.dialog = null; store.set("firsts", { off: 1 }); const { api } = await import("/js/api.js"); const { openBook } = await import("/js/reader.js"); const l = await api("books", {}), b = (Array.isArray(l) ? l : l.books).find((x) => /المهر/.test(x.title)); S.scroll = false; await openBook(b.id, 0, 8); await new Promise((r) => setTimeout(r, 1500)); const { actions } = await import("/js/actions.js"); if (!document.querySelector(".pdfpane")) await actions.pdf(); return [...document.querySelectorAll(".pdfpane input")].map((x) => x.value).join("|")' | page; sleep 7
echo "the PDF's pages: $(now)"
pdf() { echo 'const b = document.querySelector(".pdfbody"), c = [...document.querySelectorAll(".pdfpages > *")], t = b.getBoundingClientRect().top; const i = c.findIndex((x) => x.getBoundingClientRect().bottom > t + 40); return "pdf page " + (i + 1) + " offset " + Math.round(c[i].getBoundingClientRect().top - t)' | page; }
for k in 1 2 3; do hand swipe 250 400 220 0 12 1; sleep 2.6; pdf; done
for k in 1 2 3; do hand swipe 250 400 -220 0 12 1; sleep 2.6; pdf; done
echo "a mouse's wheel over the page right after a swipe"
now; hand swipe 760 420 260 0 14 1; hand notch 760 420 -3 3; sleep 1.5; now
hand swipe 760 420 -260 0 14 1; sleep 1.5; now
echo "the way back: from the book in the way of reading one page after another"
echo 'const { S } = await import("/js/state.js"); S.scroll = true; const { render } = await import("/js/app.js"); render(); return 1' | page; sleep 1.5; now
hand swipe 760 420 0 -300 12 1; sleep 1.5; now
hand swipe 760 420 -90 0 12 0; sleep 1.2; echo "too short: $(now)"
hand swipe 760 420 -260 0 14 1; sleep 2; echo "back: $(now)"
hand swipe 500 420 -260 0 14 1; sleep 2; echo "once more: $(now)"
echo 'const { actions } = await import("/js/actions.js"); actions.whatsnew(); return 1' | page; sleep 1.5; now
g=$(at '.gd-page'); echo "guide at $g"; for k in 1 2 3; do hand swipe $g 200 0 12 1; sleep 1.6; now; done; hand swipe $g -200 0 12 1; sleep 1.6; now
shot guide; down; date -u +%T
