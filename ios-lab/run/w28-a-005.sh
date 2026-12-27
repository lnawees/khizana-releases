# the tools under a finger on iPadOS 16.4, once more
u=$(cat /tmp/pad.udid)
(xcrun simctl shutdown "$u" & P=$!; sleep 25; kill $P 2>/dev/null)
xcrun simctl list devices | grep -E "Old1[67]"
bash "$TOOLS/boot.sh" pad Old16 16.4
bash "$TOOLS/go.sh" pad tooltap
SEED=42 COUNT=160 bash "$TOOLS/go.sh" pad monkey
uptime
