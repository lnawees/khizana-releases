# iPadOS 27.2 with PR 399: when the rows come (against t27/a-011, a-013), its start, the pinches, two quick taps, a PDF written on, at rest
for i in $(seq 700); do [ -e /tmp/ready-4 ] && break; sleep 3; done; [ -e /tmp/ready-4 ] || exit 1
bash "$TOOLS/go.sh" pad -i shift start pinches
bash "$TOOLS/go.sh" pad shift pdfwrite beside idle
