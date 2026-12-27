. "$TOOLS/mac/mac.sh"; . "$TOOLS/mac/walk.sh"
# «مكان الحفظ» (STO-*): a folder, a disk that goes and comes back, one with another name, places it does not take, PDFs alone, home again
until [ -f "$DESK/out/b-002/exit.txt" ]; do sleep 5; done; pkill -x Khizana; sleep 2; rm -rf "$BOX/Library/Application Support/Khizana" "$HOME/مكتبتي"
APP=$(cat "$DESK/app.path"); echo "$APP"; L="$BOX/Library/Application Support/Khizana"
again() { sleep 4; for i in $(seq 60); do echo 'const { S } = await import("/js/state.js"); return !!S.books && document.readyState === "complete"' | T=3 page 2>/dev/null | grep -q true && break; sleep 0.5; done; sleep 1; }
window() { front; echo 'const { S } = await import("/js/state.js"); S.dialog = null; const { actions } = await import("/js/actions.js"); await actions.placedlg({ dataset: { v: "'${1:-library}'" } }); return S.dialog?.kind' | page; sleep 0.8; }
check() { until_ 'const { S } = await import("/js/state.js"); return !!(S.dialog?.check && !S.dialog.checking)' 60; echo "== $1: $(echo 'const { S } = await import("/js/state.js"); return JSON.stringify([S.dialog.pick, S.dialog.check, document.querySelector(".dialog .notice, [role=dialog] .notice")?.innerText.replace(/\s+/g, " "), document.querySelector("[data-act=placego]")?.disabled ? "OFF" : "on"])' | page)"; }
ear; down; books; up; quiet; down; up; place > /dev/null; sleep 1
echo 'const { actions } = await import("/js/actions.js"); await actions.settings(document.createElement("button")); await new Promise((r) => setTimeout(r, 1200)); const b = document.querySelector("[data-act=placedlg]"); b?.scrollIntoView({ block: "center" }); return b ? b.closest(".setrow")?.innerText.replace(/\s+/g, " ") : "NO ROW"' | page; sleep 0.6; shot 01-row; where "at first"
echo "######## a folder of the reader's"
A="$HOME/مكتبتي"; mkdir -p "$A"; window; shot 02-window; press "[data-act=placepick]"; chosen "$A" 03-choosing; check "$A"; shot 04-checked
P0=$(pgrep -x Khizana); press "[data-act=placego]"; sleep 0.7; shot 05-moving; again; echo "was $P0"; where "after the move"; now "after the move"; shot 06-after; find "$A" -maxdepth 2 | head -20
down; up; where "the next start"; now "the next start"
echo 'const { openBook } = await import("/js/reader.js"); await openBook(2, 0, 5); const { api } = await import("/js/api.js"); await api("add_annotation", { book: 2, part: 0, page: 5, start: 10, end: 40, kind: "highlight", colour: "yellow" }); return "a mark made"' | page
echo "######## a disk"
hdiutil create -quiet -size 2g -fs APFS -volname "قرص الكتب" "$DESK/disk.dmg"; hdiutil attach "$DESK/disk.dmg" | tail -1; mkdir -p "/Volumes/قرص الكتب/كتب"
place > /dev/null; window; press "[data-act=placepick]"; chosen "/Volumes/قرص الكتب/كتب"; check "the disk"; shot 07-disk; press "[data-act=placego]"; again; where "on the disk"; now "on the disk"; echo "left in the folder before: $(find "$A" -type f | head -5 | tr '\n' ' ')"
down; sleep 1; hdiutil detach "/Volumes/قرص الكتب" 2>&1 | tail -1; ls /Volumes; up; sleep 2; place > /dev/null; now "without its disk"; shot 08-missing; press "[data-act=placeretry]"; sleep 2; now "asked again, still without it"
hdiutil attach "$DESK/disk.dmg" | tail -1; sleep 1; press "[data-act=placeretry]"; again; where "the disk is back"; now "the disk is back"; shot 09-back
down; sleep 1; diskutil rename "/Volumes/قرص الكتب" "قرص آخر" | tail -1; ls /Volumes; up; sleep 1; where "the disk has another name"; now "the disk has another name"
echo 'const { api } = await import("/js/api.js"); const m = await api("page", { book: 2, part: 0, idx: 5 }); return JSON.stringify(m.marks).slice(0, 200)' | page
echo "######## places it does not take"
hdiutil create -quiet -size 200m -fs "MS-DOS FAT32" -volname FATDISK "$DESK/fat.dmg"; hdiutil attach "$DESK/fat.dmg" | tail -1; hdiutil create -quiet -size 60m -fs APFS -volname READDISK "$DESK/ro.dmg"; hdiutil attach -readonly "$DESK/ro.dmg" | tail -1
mkdir -p "$HOME/Library/CloudStorage/Dropbox/كتب" "$HOME/Library/Mobile Documents/com~apple~CloudDocs/كتب" "$HOME/Library/CloudStorage/OneDrive-Personal/كتب"
for x in /Volumes/FATDISK /Volumes/READDISK "$HOME/Library/CloudStorage/Dropbox/كتب" "$HOME/Library/CloudStorage/OneDrive-Personal/كتب" "$HOME/Library/Mobile Documents/com~apple~CloudDocs/كتب"; do window; press "[data-act=placepick]"; chosen "$x"; check "$x"; done; shot 10-refused
echo "######## the PDFs alone"
window pdfs; press "[data-act=placepick]"; chosen /Volumes/FATDISK; check "PDFs to a FAT32 disk"; press "[data-act=placego]"; sleep 4; now "PDFs moved"; where "PDFs moved"; shot 11-pdfs
echo "######## home again"
window; press "[data-act=placehome]"; check "home"; shot 12-home; press "[data-act=placego]"; again; where "home"; now "home"; shot 13-home; down; up; where "home, the next start"; now "home, the next start"; ls -la "$L" "/Volumes/قرص آخر/كتب"
faults 20m 20
