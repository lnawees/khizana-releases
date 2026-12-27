# the tools under a finger: does the first tap open them? on iPadOS 16.4, then on 17.5; then a finger at random again, on its side
u=$(cat /tmp/pad.udid); echo "the pad now: $(xcrun simctl list devices | grep "$u")"
bash "$TOOLS/go.sh" pad tooltap
(xcrun simctl shutdown "$u" & P=$!; sleep 25; kill $P 2>/dev/null)
case "$(xcrun simctl list devices | grep "$u")" in *Old17*) ;; *) bash "$TOOLS/boot.sh" pad Old17 17.5 ;; esac
bash "$TOOLS/go.sh" pad tooltap
SEED=43 COUNT=160 bash "$TOOLS/go.sh" pad monkey
SEED=44 COUNT=160 bash "$TOOLS/go.sh" pad monkey
uptime
