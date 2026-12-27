# the same measures with the cures in the program itself
for i in $(seq 1500); do [ -e /tmp/ready-3 ] && break; sleep 1; done
uptime
bash "$TOOLS/go.sh" phone -i hascost switchcost
VIEWS='covers|list|pictures covers|pictures list' SET=cure WAYS='as it is|nothing painted|no shadow|again' bash "$TOOLS/go.sh" phone scrollcost
bash "$TOOLS/go.sh" phone longs first home
uptime
touch /tmp/phone-done2
