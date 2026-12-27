uptime; sysctl -n vm.swapusage
ps -Ao pcpu,pmem,etime,command -r | head -9 | cut -c1-210
ls -d "$KZ"/target/*/release "$KZ"/app/src-tauri/target/*/release 2>/dev/null
for d in "$KZ"/target/*/release/deps "$KZ"/app/src-tauri/target/*/release/deps; do [ -d "$d" ] && echo "$d $(ls "$d" | grep -c '\.rlib$') rlibs, newest $(ls -t "$d" | head -2 | tr '\n' ' ')"; done
cat /tmp/app.path 2>/dev/null
xcrun simctl list devices | grep -v Shutdown | grep "(" | head
