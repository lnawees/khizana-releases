# a finger at random on iPadOS 16.4, then on 17.5: errors, lost taps, empty or too wide pages
[ -e /tmp/pad.udid ] || exit 1
SEED=41 COUNT=160 bash "$TOOLS/go.sh" pad monkey
SEED=42 COUNT=160 bash "$TOOLS/go.sh" pad monkey
(xcrun simctl shutdown "$(cat /tmp/pad.udid)" & P=$!; sleep 25; kill $P 2>/dev/null)
bash "$TOOLS/boot.sh" pad Old17 17.5
SEED=43 COUNT=160 bash "$TOOLS/go.sh" pad monkey
SEED=44 COUNT=160 bash "$TOOLS/go.sh" pad monkey
uptime
