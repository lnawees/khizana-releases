# the first walk is ended: its made finger never rested; the cure's walk comes in its place
ps -axo pid,command | grep -v grep | grep -E "s26-t-001|go\.(sh|mjs) .*phone|go.mjs phone" | cut -c1-160
pkill -f "s26-t-001.sh"; pkill -f "tools/go.sh phone"; pkill -f "tools/go.mjs phone"; sleep 1; pkill -INT -f "recordVideo"; ls -la /tmp/ready*; uptime
