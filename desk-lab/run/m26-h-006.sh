. "$TOOLS/mac/mac.sh"; . "$TOOLS/mac/walk.sh"
# what the window that saves waits for: every window on the screen, what the system asks of its keeper of permissions, where Khizana stands meanwhile
swiftc -O -o "$DESK/windows" "$TOOLS/mac/windows.swift" 2>&1 | grep error
ask() { echo 'const { saveFile } = await import("/js/api.js"); window.asked = Date.now(); window.said = null; saveFile("'"$1"'.pdf", [{ name: "PDF", extensions: ["pdf"] }]).then((p) => { window.said = [p, Date.now() - window.asked]; }, (e) => { window.said = [String(e), Date.now() - window.asked]; }); return "asked"' | page; }
try_() { # name
  pkill -x Khizana; sleep 1.5; ear; up; place > /dev/null; front; sleep 2; date +%H:%M:%S; ask "$1"; sleep 9; shot "$1"; "$DESK/windows" | grep -vE "^(Dock|Window Server|Wallpaper)" | head -30
  ps ax -o pid,etime,command | grep -iE "[o]penAndSave|[K]hizana.app/Con" | cut -c1-170
  sample Khizana 1 -mayDie 2>/dev/null | sed -n '/Call graph/,/Total number/p' | grep -vE "^\s*$" | head -60 | cut -c1-200
  P=$(pgrep -f openAndSavePanelService | tail -1); [ -z "$P" ] || sample "$P" 1 -mayDie 2>/dev/null | sed -n '/Call graph/,/Total number/p' | head -40 | cut -c1-180
  log show --last 25s --style compact --predicate 'process == "tccd" OR process == "sandboxd" OR process CONTAINS "openAndSave" OR process == "containermanagerd" OR process == "Khizana" OR process == "UserNotificationCenter"' 2>/dev/null | grep -iE "service=|PROMPT|deny|group|error|fault|semaphore|bridge|panel" | grep -vE "hosted-compute|Spotlight|intents|SafeBrowsing" | cut -c1-560 | tail -${2:-40}
}
echo "######## as it is built"; try_ asis
echo "######## without the shared folder and the widgets"
B="$DESK/app-bare"; [ -d "$B/Khizana.app" ] || { mkdir -p "$B"; ditto "$APP" "$B/Khizana.app"; cp "$KZ/app/macos/Khizana.entitlements" "$DESK/bare.entitlements"; plutil -remove com\\.apple\\.security\\.application-groups "$DESK/bare.entitlements"; rm -rf "$B/Khizana.app/Contents/PlugIns"; codesign --force --sign - --entitlements "$DESK/bare.entitlements" "$B/Khizana.app"; }
APP="$B/Khizana.app"; try_ bare 25
echo 'return JSON.stringify(window.said)' | page
