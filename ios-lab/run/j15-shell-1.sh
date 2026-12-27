# WID-7: the widgets on an iPhone's and an iPad's home screen, light and dark, and the memory they are drawn in
cd "$KZ"; git fetch -q --depth=1 origin 269dd0f67b342830055a139a1647fb920d857c01; git reset -q --hard FETCH_HEAD; git log -1 --format='khizana %h'
bash "$TOOLS/shell.sh" &
one() {   # one phone|pad <device> <pages of the home screen, each shown first>…
  k=$1; U=$(xcrun simctl list devices available | grep -m1 "$2 (" | grep -oE '[0-9A-F-]{36}'); echo "$2 $U"; echo $U > /tmp/$k.udid; shift 2
  xcrun simctl boot $U; xcrun simctl bootstatus $U -b | tail -1
  for i in $(seq 100); do [ -d /tmp/shell/out/Release-iphonesimulator/Shell.app/PlugIns/KhizanaWidgets.appex ] && grep -q "BUILD SUCC" /tmp/shell/log.txt && break; sleep 3; done
  xcrun simctl install $U /tmp/shell/out/Release-iphonesimulator/Shell.app; xcrun simctl ui $U appearance light
  xcrun simctl launch $U org.khizanalibrary.app; sleep 6; xcrun simctl terminate $U org.khizanalibrary.app; n=0
  for p in "$@"; do n=$((n+1)); bash "$TOOLS/icons.sh" $k "$p"; sleep 12; for m in light dark light; do xcrun simctl ui $U appearance $m; sleep 5; xcrun simctl io $U screenshot --type=jpeg "$OUT/$k-$n-$m.jpg"; done; done
  xcrun simctl shutdown $U
}
bash "$TOOLS/heavy.sh" "$OUT/heavy.txt" & H=$!
one pad "iPad (A16)" "adiya:large pins:large adiya:medium read:medium adiya:small read:small" "adiya:large adiya:large pins:medium search:medium"
one phone "iPhone 17" "adiya:large pins:medium" "adiya:medium read:medium search:medium" "pins:large adiya:small read:small"
kill $H
