. "$TOOLS/mac/mac.sh"; . "$TOOLS/mac/walk.sh"
# what the window that saves waits for: is it the folder shared with the widgets, which a copy not signed by Apple has to ask for?
uptime; log show --last 5m --style compact --predicate 'process == "tccd" OR process == "openAndSavePanelService" OR process CONTAINS "openAndSave"' 2>/dev/null | grep -iE "hizana|AppData|group|prompt|deny|denied|error|openAndSave" | grep -v "Spotlight" | tail -40 | cut -c1-330
echo "-- a copy without that folder"
down; B="$DESK/app-bare"; rm -rf "$B"; mkdir -p "$B"; ditto "$APP" "$B/Khizana.app"; cp "$KZ/app/macos/Khizana.entitlements" "$DESK/bare.entitlements"; plutil -remove com\\.apple\\.security\\.application-groups "$DESK/bare.entitlements"; rm -rf "$B/Khizana.app/Contents/PlugIns"; codesign --force --sign - --entitlements "$DESK/bare.entitlements" "$B/Khizana.app"; codesign -d --entitlements - "$B/Khizana.app" 2>&1 | grep Key
APP="$B/Khizana.app"; up; place > /dev/null; front
ask() { echo 'const { saveFile } = await import("/js/api.js"); window.asked = Date.now(); window.said = null; saveFile("'"$1"'.pdf", [{ name: "PDF", extensions: ["pdf"] }]).then((p) => { window.said = [p, Date.now() - window.asked]; }, (e) => { window.said = [String(e), Date.now() - window.asked]; }); return "asked"' | page; }
for n in 1 2; do ask "تجربة $n"; S0=$(date +%s); saved "$n-bare"; sleep 3; echo "after $(( $(date +%s) - S0 )) s: $(echo 'return JSON.stringify(window.said)' | page) | $(pgrep -x Khizana)"; pgrep -x Khizana > /dev/null || { up; place > /dev/null; front; }; done
