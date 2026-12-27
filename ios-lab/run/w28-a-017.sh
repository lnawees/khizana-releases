# back to iPadOS 16.4: which pages have it, on its side and upright, and which cure takes it away: the tiles that cut nothing; the page's ground (a fixed layer under
# everything on a tablet's side, .app::before) painted another way
id=$(cat /tmp/pad.udid); ( xcrun simctl shutdown "$id" & p=$!; for i in $(seq 40); do kill -0 $p 2>/dev/null || break; sleep 1; done; kill $p 2>/dev/null )
cat /tmp/pad16.udid > /tmp/pad.udid; xcrun simctl boot "$(cat /tmp/pad.udid)"; xcrun simctl bootstatus "$(cat /tmp/pad.udid)" -b | tail -1
export WAYS='{"asis":"","open":".hm-tile { overflow: visible !important; }","ground":"body.has-rail:not(.phone) .app::before { display: none !important; } body.has-rail:not(.phone) .app { background: var(--bg); }"}'
bash "$TOOLS/go.sh" pad side late
uptime
