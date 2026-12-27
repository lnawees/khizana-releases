# … the notes under the system's own hands: words pasted over a word, and one step back (khizana PR 429 at 9880184d)
[ -e /tmp/ready-4 ] || exit 1
grep -E "^khizana|^with" /tmp/build-b.txt
bash "$TOOLS/go.sh" phone notemenu
uptime
