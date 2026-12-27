# (the iPad again in place of the iPhone, for the walks that wait)
for p in $(ps ax -o pid,command | grep -E 'b-00[67]' | grep -v grep | awk '{print $1}'); do [ "$p" = "$$" ] || kill "$p" 2>/dev/null; done
for p in $(ps ax -o pid,command | grep -E 'go\.(sh|mjs)' | grep -v grep | awk '{print $1}'); do kill "$p" 2>/dev/null; done
rm -f /tmp/ready-4
xcrun simctl shutdown all; sleep 3
bash "$TOOLS/boot.sh" pad "iPad (A16)" 26.5; xcrun simctl list devices booted | grep -i boot; uptime
