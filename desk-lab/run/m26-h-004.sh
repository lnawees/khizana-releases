. "$TOOLS/mac/mac.sh"; . "$TOOLS/mac/walk.sh"
# the window that saves, a second and a third time: how long it takes to come on this Mac
pkill -f bin/m26-a-001; pkill -f bin/a-001; sleep 1; pkill -f bin/a-002; uptime; ps ax -o pid,etime,command | grep -i "[o]penAndSave" | cut -c1-160
ear; pgrep -x Khizana > /dev/null || up; place > /dev/null; front
ask() { echo 'const { saveFile } = await import("/js/api.js"); window.asked = Date.now(); window.said = null; saveFile("'"$1"'.pdf", [{ name: "PDF", extensions: ["pdf"] }]).then((p) => { window.said = [p, Date.now() - window.asked]; }, (e) => { window.said = [String(e), Date.now() - window.asked]; }); return "asked"' | page; }
for n in 1 2 3; do ask "تجربة $n"; S0=$(date +%s); saved "$n-panel"; sleep 3; echo "after $(( $(date +%s) - S0 )) s: $(echo 'return JSON.stringify(window.said)' | page) | $(pgrep -x Khizana)"; pgrep -x Khizana > /dev/null || { up; place > /dev/null; front; }; done
log show --last 4m --style compact --predicate 'process == "Khizana" AND subsystem == "com.apple.AppKit" AND category == "OpenSavePanels"' 2>/dev/null | tail -20 | cut -c1-240; uptime
