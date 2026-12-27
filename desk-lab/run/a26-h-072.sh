. "$TOOLS/mac/mac.sh"
# build 30: a cover shown whole and turned, a tool's page in the whole screen turned by two fingers, a PDF's window in it
now() { echo "$1: $(echo 'const { S } = await import("/js/state.js"); return [S.view, "calm " + !!S.calm, "full " + document.body.classList.contains("macfull"), innerWidth + "x" + innerHeight, "cover " + (document.querySelector(".bigcov .bc-t")?.textContent ?? "-"), "page " + (document.querySelector(".shr-pageno, .calmbar, .pager")?.textContent.replace(/\s+/g, " ").trim().slice(0, 60) ?? "-"), "keys " + document.hasFocus()].join(" | ")' | page)"; }
at() { echo "const e = [...document.querySelectorAll(\`$1\`)].find((x) => x.getBoundingClientRect().width), r = e?.getBoundingClientRect(); return r ? Math.round(r.x + r.width / 2) + ' ' + Math.round(r.y + r.height / 2) : 'none'" | page; }
press() { set -- $(at "$1"); [ "$1" = none ] && { echo "nothing there"; return 1; }; hand click $1 $(($2 + 31)); }
APP="$DESK/app-30/Khizana.app"; ear; down; up; sleep 1.5; osascript -e 'tell application "System Events" to tell process "Khizana" to set frontmost to true' > /dev/null; place 1440 860; sleep 1
echo 'const { S, store } = await import("/js/state.js"); store.set("firsts", { off: 1 }); S.dialog = null; const { act } = await import("/js/actions.js").catch(() => ({})); return [...document.querySelectorAll(".main [data-act]")].map((e) => e.dataset.act).filter((x, i, a) => a.indexOf(x) === i).join(" ")' | page
shot home; now "home"
date -u +%T
