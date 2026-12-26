. "$TOOLS/mac/mac.sh"
# build 8 (e61caf8): a link that starts Khizana stands beside the windows left open (LINK-1, WIN-5); a notice's link; its names and icon
APP="$DESK/app-8/Khizana.app"
ear; down
L="$BOX/Library/Application Support/Khizana"; find "$L" -maxdepth 1 -name "library.sqlite*" -exec mv -f {} "$DESK/aside/" \;; cp "$DESK/rel/desk-lab/files/shots.sqlite" "$L/library.sqlite"
up; echo 'delete localStorage["lab.noimg"]; return "covers again"' | page; down; up; sleep 1
osascript -e 'tell application "System Events" to tell process "Khizana" to set position of window 1 to {0, 31}' > /dev/null; place > /dev/null
now() { echo "$1: $(echo 'const { S } = await import("/js/state.js"); return JSON.stringify({ view: S.view, book: S.reader?.detail?.summary?.title, part: S.reader?.part, idx: S.reader?.idx, dlg: S.dialog?.kind, menu: S.menu, tabs: [...document.querySelectorAll(".wtab")].map((x) => (x.classList.contains("on") ? "*" : "") + x.innerText.replace(/\s+/g, " ").trim().slice(0, 30)) })' | page)"; }
go() { echo "const { S } = await import('/js/state.js'); S.dialog = null; const { api } = await import('/js/api.js'); const { openBook } = await import('/js/reader.js'); const l = await api('books', {}), b = (Array.isArray(l) ? l : l.books)[$1]; await openBook(b.id, 0, $2); await new Promise((r) => setTimeout(r, 700)); return b.title" | page; }
go 0 3; hand key cmd+t; sleep 1; go 1 2; sleep 1.5; now "1 two books open"
echo "-- ended, then started by a book's link"
down; open "khizana://book/1513/1/10"; sleep 10; now "2 the link's book beside them"; shot 2-link
echo "-- the same link again, Khizana open"; open "khizana://book/1513/1/10"; sleep 4; now "3 again"
echo "-- ended, then started from the Dock"; down; up; sleep 2; now "4 opened by itself"; shot 4
echo "-- ended, then started by a notice's link"
ID=$(echo 'const n = JSON.parse(localStorage["khizana.news"] || "{}"); return String((n.items || [])[0]?.id || "")' | page); echo "notice $ID"
down; open "khizana://news/$ID"; sleep 9; now "5 the notice over the windows"; shot 5-notice
echo "-- a link to a tool, Khizana ended"; echo 'const { S } = await import("/js/state.js"); S.dialog = null; return 1' | page; down; open "khizana://tool/lexicon"; sleep 9; now "6 a tool's link"; shot 6
echo "-- names"
for l in en ar; do /usr/libexec/PlistBuddy -c "Print" "$APP/Contents/Resources/$l.lproj/InfoPlist.strings" 2>/dev/null; done; mdls -name kMDItemDisplayName "$APP"; osascript -e "tell application \"Finder\" to get displayed name of (POSIX file \"$APP\" as alias)"
mkdir -p "$DESK/show"; ln -sfn "$APP" "$DESK/show/link"; sips -s format png "$APP/Contents/Resources/icon.icns" --out "$OUT/icns.png" > /dev/null; ls "$APP/Contents/Resources"
swift - "$APP" "$OUT/icon-as-shown.png" <<'S'
import AppKit
let a = CommandLine.arguments, i = NSWorkspace.shared.icon(forFile: a[1]); i.size = NSSize(width: 512, height: 512)
let r = NSBitmapImageRep(bitmapDataPlanes: nil, pixelsWide: 512, pixelsHigh: 512, bitsPerSample: 8, samplesPerPixel: 4, hasAlpha: true, isPlanar: false, colorSpaceName: .deviceRGB, bytesPerRow: 0, bitsPerPixel: 0)!
NSGraphicsContext.saveGraphicsState(); NSGraphicsContext.current = NSGraphicsContext(bitmapImageRep: r); i.draw(in: NSRect(x: 0, y: 0, width: 512, height: 512)); NSGraphicsContext.restoreGraphicsState()
try! r.representation(using: .png, properties: [:])!.write(to: URL(fileURLWithPath: a[2])); print("icon drawn")
S
ls ~/Library/Logs/DiagnosticReports 2>/dev/null | grep -i khizana; date -u +%T
