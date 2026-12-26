. "$TOOLS/mac/mac.sh"
# files opened with Khizana from Finder, a book's link, the clipboard's rich copy, the notifications
ear; pgrep -x Khizana > /dev/null || up; place > /dev/null
W="$HOME/Documents/كتب للتجربة"; mkdir -p "$W"; python3 - "$W" <<'P'
import sys, zipfile
d = sys.argv[1]
t = 'كتاب للتجربة من الملفات\n\n' + '\n'.join('هذه فقرة رقم %d من كتاب كُتب للتجربة، وفيها كلام يكفي ليُقرأ في صفحة.' % i for i in range(1, 60))
open(d + '/كتاب نصي.txt', 'w', encoding='utf-8').write(t)
P
printf 'كتاب Word للتجربة\n\nهذه فقرة من ملف (Word).\nوهذه فقرة أخرى منه.\n' > /tmp/w.txt; textutil -convert docx -inputencoding UTF-8 -output "$W/كتاب وورد.docx" /tmp/w.txt; ls -la "$W"
open -a "$APP" "$W/كتاب نصي.txt" "$W/كتاب وورد.docx"; sleep 3
echo 'const { S } = await import("/js/state.js"); return [S.dialog, S.view]' | page; shot 1-files
echo 'document.querySelector("[data-act=sharein][data-v=books]")?.click(); await new Promise((r) => setTimeout(r, 6000)); const { S } = await import("/js/state.js"); return [S.view, S.dialog?.kind, S.dialog?.text, document.querySelector(".page, main")?.textContent.trim().slice(0, 400)]' | page; shot 2-taken
echo 'const { S } = await import("/js/state.js"); S.dialog = null; const { render } = await import("/js/app.js"); render(); return "shut"' | page
open "khizana://book/1"; sleep 5; echo 'const { S } = await import("/js/state.js"); return [S.view, S.dialog?.kind, S.dialog?.text, JSON.stringify(S.dialog).slice(0, 300)]' | page; shot 3-link
echo 'const { S } = await import("/js/state.js"); S.dialog = null; const { render } = await import("/js/app.js"); render(); const { copyRich } = await import("/js/api.js"); await copyRich("نص للتجربة(١)\n\n(١) حاشية.", "{\\rtf1\\ansi\\uc1 \\u1606?\\u1589? test}"); return "copied"' | page
osascript -e 'clipboard info'; LANG=en_US.UTF-8 pbpaste; echo
echo 'const { macAskNotes } = await import("/js/api.js"); await macAskNotes(); return "asked"' | page; sleep 2.5; shot 4-asked
osascript -e 'tell application "System Events" to get name of every process whose background only is false' ; osascript -e 'tell application "System Events" to tell process "NotificationCenter" to get {position, size, description} of windows' 2>&1 | head -5
log show --last 1m --style compact --predicate 'eventMessage CONTAINS "org.khizanalibrary.app"' 2>/dev/null | grep -i "notif\|usernoted\|authoriz" | tail -8 | cut -c1-260
cat /tmp/page-mac.log | tail -5 | cut -c1-300
