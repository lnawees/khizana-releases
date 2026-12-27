# every screen opened and left with no shadow anywhere: which of them still pays for one
export ONLY='the side menu|«كتبي»|«الكتب»|«ملاحظاتي»|«الإعدادات»|«إضافة كتاب»|الفهرس|«Aa»|«عن الكتاب»|«النوافذ»|home page'
CSS='*, *::before, *::after { box-shadow: none !important; }' bash "$TOOLS/go.sh" phone frames
uptime
touch /tmp/phone-done7
