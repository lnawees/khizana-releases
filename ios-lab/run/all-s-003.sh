uptime; sysctl -n vm.swapusage
ps -Ao pcpu,pmem,etime,command -r | head -7 | cut -c1-150
tail -12 /tmp/lab/loop.txt 2>/dev/null
for d in "$KZ"/target/*/release/deps "$KZ"/app/src-tauri/target/*/release/deps; do [ -d "$d" ] && echo "$d $(ls "$d" | grep -c '\.rlib$') rlibs"; done
