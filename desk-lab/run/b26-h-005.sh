. "$TOOLS/mac/mac.sh"
# build 31: a tool's page in the whole screen, turned by two fingers; a cover shown whole, and its keys
until_() { for i in $(seq ${2:-40}); do [ "$(echo "$1" | page)" = true ] && return 0; sleep 0.5; done; echo "NEVER: $1" | cut -c1-160; return 1; }
now() { echo "$1: $(echo 'const { S } = await import("/js/state.js"); return [S.view, "calm " + !!S.calm, "full " + document.body.classList.contains("macfull"), innerWidth + "x" + innerHeight, "cover " + (document.querySelector(".bigcov .bc-t")?.textContent ?? "-"), "page " + (document.querySelector("[data-in=shrpageno]")?.value ?? "-") + " top " + (S.shr?.top ?? S.shr?.from ?? "-"), "leaves " + document.querySelectorAll(".shr-leaf").length, "keys " + document.hasFocus()].join(" | ")' | page)"; }
at() { echo "const e = [...document.querySelectorAll(\`$1\`)].find((x) => x.getBoundingClientRect().width), r = e?.getBoundingClientRect(); return r ? Math.round(r.x + r.width / 2) + ' ' + Math.round(r.y + r.height / 2) : 'none'" | page; }
press() { local p; p=$(at "$1"); [ "$p" = none ] && { echo "nothing there: $1"; return 1; }; set -- $p; hand click $1 $(($2 + 31)); }
A='const act = async (n, d = {}) => { const { actions } = await import("/js/actions.js"); const el = document.createElement("button"); Object.assign(el.dataset, d); await actions[n](el); };'
APP="$DESK/app-31/Khizana.app"; ear
osascript -e 'tell application "System Events" to tell process "Khizana" to set frontmost to true' > /dev/null
echo "$A await act('home').catch(() => {}); await new Promise((r) => setTimeout(r, 900)); await act('soon', { v: 'tools' }); await new Promise((r) => setTimeout(r, 1200)); await act('shuruh', { v: '194' }); return 1" | page; until_ 'return !!document.querySelector(".shr-use, .shr-pk, .shr-resume")' 60; now "opened"; shot tool-first
echo "$A if (document.querySelector('.shr-use')) await act('shruse', { v: 'online' }); return 1" | page; until_ 'return !!document.querySelector(".shr-pk, .shr-resume, .shr-full")' 40
echo "$A if (document.querySelector('.shr-pk')) await act('shrpickgo'); return 1" | page; until_ 'return !!document.querySelector(".shr-resume, .shr-full")' 40; sleep 1; now "chosen"; shot tool-second
echo 'return !!document.querySelector(".shr-resume")' | page | grep -q true && press .shr-resume; until_ 'return !!document.querySelector(".shr-full")' 60; sleep 2; now "the tool"
press .shr-full; sleep 3.5; now "whole"; shot tool-whole
for k in 1 2 3; do hand swipe 900 500 300 0 12 1; sleep 1.6; now "next"; done; hand swipe 900 500 -300 0 12 1; sleep 1.6; now "last"; hand key left; sleep 1.2; now "← pressed"
hand key esc; sleep 3; now "left"; hand key left; sleep 1; now "← pressed"
date -u +%T
