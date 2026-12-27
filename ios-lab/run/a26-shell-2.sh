# The memory the widgets are drawn in: the copy Ali has (f1e3040), then each step after it, on the same iPad's same home screen
U=$(cat /tmp/pad.udid); xcrun simctl boot $U; xcrun simctl bootstatus $U -b | tail -1
for v in f1e3040f572385e544cd0d3fb8ebb73934922cee 03bcee491561489499095b7be8e98e0864e90c73 269dd0f67b342830055a139a1647fb920d857c01; do
  echo "== $v"; SRC=/tmp/kw-$v; git -C "$KZ" fetch -q --depth=1 origin $v && git -C "$KZ" worktree add -q -f --detach "$SRC" $v || exit 1
  export SRC; bash "$TOOLS/shell.sh" | tail -1; n=${v:0:4}
  xcrun simctl uninstall $U org.khizanalibrary.app; xcrun simctl install $U /tmp/shell/out/Release-iphonesimulator/Shell.app; xcrun simctl ui $U appearance light
  bash "$TOOLS/heavy.sh" "$OUT/heavy-$n.txt" $(cut -c1-4 /tmp/pad.udid) & H=$!
  xcrun simctl launch $U org.khizanalibrary.app; sleep 6; xcrun simctl terminate $U org.khizanalibrary.app
  bash "$TOOLS/icons.sh" pad "adiya:large adiya:large pins:large adiya:medium read:medium adiya:small read:small"; sleep 15
  for m in dark light; do xcrun simctl ui $U appearance $m; sleep 5; xcrun simctl io $U screenshot --type=jpeg "$OUT/pad-$n-$m.jpg"; done
  xcrun simctl launch $U org.khizanalibrary.app; sleep 12; xcrun simctl terminate $U org.khizanalibrary.app
  kill $H; echo "at most:"; grep -oE 'peak: .*' "$OUT/heavy-$n.txt" | sort | uniq -c | sort -k3 -n | tail -4
done
xcrun simctl shutdown $U
