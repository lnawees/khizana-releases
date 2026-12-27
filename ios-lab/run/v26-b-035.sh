# that app: the words the same dots, a long list left for another screen with a window, the boxes and the keyboard, every list, a PDF
for i in $(seq 700); do [ -e /tmp/ready-7 ] && break; sleep 3; done; [ -e /tmp/ready-7 ] || { echo "no app"; exit 1; }
bash "$TOOLS/go.sh" pad -i wordsame ghost
ls "$STEPS" | tr '\n' ' '
bash "$TOOLS/go.sh" pad longs sheets wins glass
uptime
