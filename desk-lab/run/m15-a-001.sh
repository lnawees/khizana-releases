. "$TOOLS/mac/mac.sh"; . "$TOOLS/mac/walk.sh"
# «ملاحظاتي» of 1.1.1 (ANN-15 … ANN-21) with a real keyboard and a real mouse: written, given a look, taken back, copied, words of a book put in it, kept at the end
until [ -f "$DESK/out/b-001/exit.txt" ]; do sleep 5; done; [ -f "$DESK/built" ] || exit 1
defaults write com.apple.universalaccess reduceMotion -bool false; APP=$(cat "$DESK/app.path"); echo "$APP"
lines() { echo "== $1: $(echo 'const { api } = await import("/js/api.js"); const L = (await api("mynotes")).notes; return JSON.stringify([document.activeElement?.className, [...document.querySelectorAll(".ned > .nb")].map((b) => b.dataset.t + (b.dataset.done ? "+" : "") + ":" + b.innerHTML), L.map((n) => n.title)])' | page | cut -c1-900)"; }
at_() { echo "const l = [...document.querySelectorAll('$1')].filter((e) => e.getClientRects().length && e.getBoundingClientRect().width), e = l[${2:-0}]; if (!e) return ''; const r = e.getBoundingClientRect(); return Math.round(r.x + r.width / 2) + ' ' + Math.round(r.y + r.height / 2 + 31)" | page; }
mclick() { local p; p=$(at_ "$1" "$2"); [ -n "$p" ] && hand click $p || echo "NOT SEEN $1"; sleep 0.6; }
ear; down; books; up; quiet; down; up; place; front; sleep 1
echo 'const { actions } = await import("/js/actions.js"); await actions.notes(document.createElement("button")); return 1' | page; sleep 1; shot 01-notes
mclick '.ntbar [data-act=notenew]'; sleep 0.5; lines "a new note"
hand text 'درس اليوم'; hand key return; hand text 'قال الأستاذ '; hand key cmd+b; hand text 'إنه حجة'; hand key cmd+b; hand text ' مطلقًا'; hand key return; hand text '* الأول'; hand key return; hand text 'الثاني'; hand key return; hand key return; hand text 'السطر الأخير'; sleep 1; lines "written"; shot 02-written
for i in 1 2 3; do hand key cmd+z; sleep 0.3; done; lines "taken back three times"; for i in 1 2 3; do hand key cmd+shift+z; sleep 0.3; done; lines "done again"
hand key up; hand key up; hand key end; hand key return; hand text 'بين السطرين'; hand key delete; sleep 0.6; lines "a line between, its last letter taken"
hand key cmd+a; sleep 0.3; hand key cmd+c; sleep 0.3; echo "copied: $(pbpaste | head -c 300 | tr '\n' '|')"; hand key right; hand key cmd+n; sleep 1; lines "cmd+n"; state "cmd+n"
echo 'const { S } = await import("/js/state.js"); return S.view' | page
mclick '.ntbar [data-act=notenew]'; hand key cmd+v; sleep 1; lines "pasted in another"; shot 03-pasted
printf 'نص من برنامج آخر\nسطر ثانٍ' | pbcopy; hand key cmd+v; sleep 0.8; lines "plain words of another program"
echo "######## words of a book"
echo 'const { openBook } = await import("/js/reader.js"); await openBook(2, 0, 5); return 1' | page; sleep 1.5
P=$(echo 'const w = document.createTreeWalker(document.querySelector("main .page, main article, main"), NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) if (n.data.trim().length > 60) break; const r = document.createRange(); r.setStart(n, 3); r.setEnd(n, 4); const a = r.getBoundingClientRect(); r.setStart(n, 24); r.setEnd(n, 25); const b = r.getBoundingClientRect(); return [a.right - 1, a.y + a.height / 2 + 31, b.left + 1, b.y + b.height / 2 + 31].map(Math.round).join(" ")' | page); echo "words at $P"
hand drag $P 500; sleep 0.8; shot 04-chosen; set -- $P; hand right $3 $4; sleep 0.8; shot 05-menu; mclick '[data-act=ctxtonote]'; sleep 0.8; shot 06-window; echo 'const { S } = await import("/js/state.js"); return JSON.stringify([S.dialog?.kind, [...document.querySelectorAll(".dialog button, .sheet button, [role=dialog] button")].map((b) => b.dataset.act + ":" + b.innerText.trim().slice(0, 30))])' | page
hand key escape; sleep 0.4
echo "######## closed right after the last word"
echo 'const { actions } = await import("/js/actions.js"); await actions.notes(document.createElement("button")); return 1' | page; sleep 1; mclick '.ntbar [data-act=notenew]'; hand text 'آخر ما كُتب قبل الإغلاق'; hand key cmd+q; sleep 3; pgrep -x Khizana || echo "closed"; up; sleep 1
echo 'const { api } = await import("/js/api.js"); return JSON.stringify((await api("mynotes")).notes.map((n) => [n.title, (n.body || []).length]))' | page; shot 07-again; state "again"
faults 12m 15
