# iPadOS 26.5: an iPad on its side, «كتبي» and «الكتب» gone back to far down, with the ground behind the page as it is and as the page's own (khizana, iPadOS 16.4 showed them empty)
id=$(cat /tmp/phone.udid); ( xcrun simctl shutdown "$id" & p=$!; for i in $(seq 45); do kill -0 $p 2>/dev/null || break; sleep 1; done; kill $p 2>/dev/null )
bash "$TOOLS/boot.sh" pad "iPad (A16)" 26.5 || xcrun simctl list devices available | grep -i ipad
unset WAYS PLACES MERGE
bash "$TOOLS/go.sh" pad -i first home
bash "$TOOLS/go.sh" pad side
export PLACES="mine all" WAYS='{"asis":"","ground":"body.has-rail:not(.phone) .app::before { content: none !important } body.has-rail:not(.phone) { background: var(--bg) !important }"}'
bash "$TOOLS/go.sh" pad late
unset WAYS PLACES
uptime
