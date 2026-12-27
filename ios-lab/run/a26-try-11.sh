# WID-7: the widgets by the phone's own light and dark mode, turned with Khizana closed; and the memory they are drawn in
for i in $(seq 900); do [ -f /tmp/lab/out/app-11/exit.txt ] && [ -f /tmp/lab/out/finger-10/exit.txt ] && break; sleep 3; done
both() {   # both phone|pad
  U=$(cat /tmp/$1.udid); xcrun simctl ui "$U" appearance light
  bash "$TOOLS/go.sh" $1 -i seed
  bash "$TOOLS/icons.sh" $1 "$2"
  xcrun simctl terminate "$U" org.khizanalibrary.app; sleep 3
  bash "$TOOLS/go.sh" $1 pages
  xcrun simctl ui "$U" appearance dark; sleep 4; pgrep -f 'Khizana.app/Khizana' > /dev/null && echo "Khizana is running" || echo "Khizana is closed"
  mkdir -p /tmp/light-$1; mv "$OUT"/$1-*page*.jpg /tmp/light-$1/; bash "$TOOLS/go.sh" $1 pages; for f in "$OUT"/$1-*page*.jpg; do mv "$f" "${f%.jpg}-dark.jpg"; done; mv /tmp/light-$1/* "$OUT/"
}
bash "$TOOLS/heavy.sh" "$OUT/heavy.txt" & H=$!
both phone "adiya:medium read:medium pins:medium|adiya:small read:small search:medium app|adiya:large search:medium|pins:large"
bash "$TOOLS/go.sh" phone press
xcrun simctl shutdown "$(cat /tmp/phone.udid)"; sleep 3
bash "$TOOLS/boot.sh" pad "iPad (A16)" && both pad "adiya:medium read:medium pins:medium search:medium adiya:small read:small app|adiya:large pins:large"
kill $H
