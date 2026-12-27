# iPadOS 27.2, whose pages hold their own place as others come in over them: is anything moved twice now that ours are held by hand?
bash "$TOOLS/calm.sh"
bash "$TOOLS/wda.sh"; uptime
bash "$TOOLS/boot.sh" pad "iPad (A16)" 27.2
for i in $(seq 900); do [ -e /tmp/ready-1 ] && break; sleep 3; done; [ -e /tmp/ready-1 ] || exit 1
bash "$TOOLS/go.sh" pad -i first home longs liststay reader comeback
bash "$TOOLS/go.sh" pad placebeside turnglide turnevents
bash "$TOOLS/go.sh" pad wins boxes pressbox side boxes up
uptime
