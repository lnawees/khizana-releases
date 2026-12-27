. "$TOOLS/mac/mac.sh"
# the keys after the whole screen is left (build 27): do they still reach the page, untouched by the mouse
now() { echo "$1: $(echo 'const { S } = await import("/js/state.js"); return ["idx " + S.reader?.idx, "calm " + !!S.calm, "focus " + document.hasFocus(), "on " + document.activeElement?.tagName].join(" | ")' | page)"; }
front() { osascript -e "tell application \"System Events\" to tell process \"$1\" to set frontmost to true" > /dev/null; }
APP="$DESK/app-27/Khizana.app"; ear; down; up; sleep 2; front Khizana
echo 'const { S } = await import("/js/state.js"); const { api } = await import("/js/api.js"); const { openBook } = await import("/js/reader.js"); if (S.view !== "reader") { const at = await api("net_online_open", { book: "3442", part: 0 }); await openBook(at.id, 0, 4); } return S.view' | T=60 page; sleep 2
now "opened"; hand key left; sleep 1.5; now "← pressed"
hand key ctrl+cmd+f; sleep 3; now "whole"; hand key left; sleep 1.5; now "← pressed"
hand key ctrl+cmd+f; sleep 3; now "back"; hand key left; sleep 1.5; now "← pressed"
hand click 700 500; sleep 0.8; now "clicked"; hand key left; sleep 1.5; now "← pressed"
date -u +%T
