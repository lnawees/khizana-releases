. "$TOOLS/mac/mac.sh"
# a library of three books, and a reader who has been here before
ear; down
L="$BOX/Library/Application Support/Khizana"; mkdir -p "$L"
cp "$TOOLS/../files/library.sqlite" "$L/library.sqlite"; ls -la "$L"
up
cat <<'J' | page
for (const [k, v] of Object.entries({ usage: { off: true }, welcomed: true, firsts: { off: true }, notifAsked: true })) localStorage.setItem('khizana.' + k, JSON.stringify(v));
const g = await import('/js/guide.js').catch((e) => null); localStorage.setItem('khizana.guide', JSON.stringify(g?.GUIDE_ID || 9)); return Object.keys(localStorage);
J
down; up; sleep 2; shot 1-home; win
cat <<'J' | page
const r = (q) => { const b = document.querySelector(q)?.getBoundingClientRect(); return b && [b.x, b.y, b.width, b.height].map(Math.round); };
return { size: [innerWidth, innerHeight, devicePixelRatio], cls: document.body.className, room: getComputedStyle(document.body).getPropertyValue('--macroom'), bar: r('.titlebar'), tab: r('.titlebar .tab, .tb-tab, [data-act=wintab]'), plus: r('[data-act=winnew]'), scroll: getComputedStyle(document.documentElement).colorScheme, books: document.querySelectorAll('.cover, .bookcard').length, bars: innerWidth - document.documentElement.clientWidth };
J
# the strip: a new tab by the hand, the window dragged by it, two clicks on it, full screen and back
osascript -e 'tell application "System Events" to tell process "Khizana" to get {position, size, subrole} of every button of window 1' 2>&1
cat /tmp/page-mac.log | tail -5
