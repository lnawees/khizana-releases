# the program itself with the shadows as pictures: the lists, then every screen opened and left
for i in $(seq 1500); do [ -e /tmp/ready-4 ] && break; sleep 1; done
uptime
VIEWS='list|pictures list|pictures covers|covers' SET=edge WAYS='as it is|no shadow|again' LOOK=1 bash "$TOOLS/go.sh" phone -i scrollcost
bash "$TOOLS/go.sh" phone longs first home
ONLY='the side menu|«كتبي»|«الكتب»|«ملاحظاتي»|«الإعدادات»|«إضافة كتاب»|الفهرس|«Aa»|«عن الكتاب»|«النوافذ»|home page' bash "$TOOLS/go.sh" phone frames
uptime
touch /tmp/phone-done6
