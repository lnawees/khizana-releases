# every screen opened and left as it is, then with no shadow anywhere: which of them pays for one
uptime
export ONLY='the side menu|«كتبي»|«الكتب»|«ملاحظاتي»|«الإعدادات»|«إضافة كتاب»|الفهرس|«Aa»|«عن الكتاب»|«النوافذ»|home page'
bash "$TOOLS/go.sh" phone frames
CSS='*, *::before, *::after { box-shadow: none !important; }' bash "$TOOLS/go.sh" phone frames
uptime
