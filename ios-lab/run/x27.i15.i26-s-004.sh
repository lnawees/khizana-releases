uptime; sysctl -n vm.swapusage
ps -Ao pcpu,pmem,etime,command -r | head -9 | cut -c1-190
for d in "$KZ"/target/*/release/deps "$KZ"/app/src-tauri/target/*/release/deps; do [ -d "$d" ] && echo "$d $(ls "$d" | grep -c '\.rlib$') rlibs, newest $(ls -t "$d" | head -2 | tr '\n' ' ')"; done
cat /tmp/app.path
