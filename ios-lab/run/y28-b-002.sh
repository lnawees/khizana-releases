# … the notes under the system's own hands: words pasted over a word, and one step back (khizana PR 429 at 9880184d)
[ -e /tmp/ready-1 ] || exit 1
grep -E "^khizana|^with" /tmp/build-a.txt
bash "$TOOLS/go.sh" pad notemenu
uptime
