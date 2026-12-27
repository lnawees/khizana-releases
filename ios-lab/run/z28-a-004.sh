# iPadOS 27.2: a real book at the end of a long «كتبي» (the walk before tapped one that was made up), upright and on its side, twice
bash "$TOOLS/go.sh" pad up
PART='كتبي|Khizana|as it was' bash "$TOOLS/go.sh" pad -i opening
mkdir -p "$OUT/up"; mv "$OUT"/*.mp4 "$OUT/up/" 2>/dev/null
PART='كتبي|Khizana|as it was|on its side|upright' bash "$TOOLS/go.sh" pad side opening up
uptime
