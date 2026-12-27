# still iPadOS 26.5, then 16.4: which pages come back to have their rows late, and which cure takes it away: what scrolls sideways is no layer of its own for the first
# half second («land»); the home page's tiles cut nothing («open», a tablet's side)
export WAYS='{"asis":"","land":"html.kzland .hrow { overflow-x: hidden !important; }"}'
bash "$TOOLS/go.sh" pad up late
PART='كتبي|Khizana|as it was' bash "$TOOLS/go.sh" pad opening
id=$(cat /tmp/pad.udid); ( xcrun simctl shutdown "$id" & p=$!; for i in $(seq 40); do kill -0 $p 2>/dev/null || break; sleep 1; done; kill $p 2>/dev/null )
cat /tmp/pad16.udid > /tmp/pad.udid; xcrun simctl boot "$(cat /tmp/pad.udid)"; xcrun simctl bootstatus "$(cat /tmp/pad.udid)" -b | tail -1
export WAYS='{"asis":"","land":"html.kzland .hrow { overflow-x: hidden !important; }","landopen":"html.kzland .hrow { overflow-x: hidden !important; } .hm-tile { overflow: visible !important; }"}'
mkdir -p /tmp/lab/out/a-017/n26; mv /tmp/lab/out/a-017/*.mp4 /tmp/lab/out/a-017/n26/ 2>/dev/null
bash "$TOOLS/go.sh" pad up late
PART='كتبي|Khizana|as it was' bash "$TOOLS/go.sh" pad opening
mkdir -p /tmp/lab/out/a-017/up16; mv /tmp/lab/out/a-017/*.mp4 /tmp/lab/out/a-017/up16/ 2>/dev/null
bash "$TOOLS/go.sh" pad side late up
uptime
