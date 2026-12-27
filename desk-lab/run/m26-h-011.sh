. "$TOOLS/mac/mac.sh"; . "$TOOLS/mac/walk.sh"
# the system's keeper of icons never answers on this Mac: since when, over what, and once it is started again
ps ax -o pid,etime,pcpu,command | grep -i "[i]conservices" | cut -c1-160
for P in $(pgrep -f iconservices); do echo "-- $P $(ps -o comm= -p $P)"; sudo sample "$P" 1 -mayDie > "$DESK/s.txt" 2>/dev/null; sed -n '/Call graph/,/Total number/p' "$DESK/s.txt" | sed -E 's/ \+ [0-9,]+ +\[0x.*//' | grep -vE "workq|wqthread|^ *$" | head -70 | cut -c1-200; done
log show --last 45m --style compact --predicate 'process CONTAINS "iconservices" AND (messageType == error OR messageType == fault OR eventMessage CONTAINS[c] "hizana")' 2>/dev/null | cut -c1-260 | awk 'NR<=12{print} {l[NR]=$0} END{print "…"; for(i=(NR>24?NR-12:13);i<=NR;i++) print l[i]}'
sudo pkill -9 -f iconservices; sleep 2; ps ax -o pid,etime,command | grep -i "[i]conservices" | cut -c1-140
pkill -x Khizana; pkill -f openAndSavePanelService; sleep 1; ear; up; place > /dev/null; front; sleep 1.5
echo 'const { saveFile } = await import("/js/api.js"); window.t0 = Date.now(); window.said = null; saveFile("تجربة.pdf", [{ name: "PDF", extensions: ["pdf"] }]).then((p) => { window.said = [p, Date.now() - window.t0]; }, (e) => { window.said = [String(e)]; }); return "asked"' | page
for i in $(seq 30); do "$DESK/windows" | grep -vE "^(Dock|Window Server|Wallpaper|Control Center|Finder)" > "$DESK/w.txt"; [ "$(wc -l < "$DESK/w.txt")" -gt 1 ] && break; sleep 0.5; done; echo "after $i halves of a second"; cat "$DESK/w.txt"; sleep 1; shot after
