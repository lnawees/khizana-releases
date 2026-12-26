uptime; date -u
ps -Ao pid,pcpu,pmem,etime,command -r | head -25 | cut -c1-200
vm_stat | head -8; sysctl vm.swapusage
ls -la /tmp/lab/rel/ios-lab/out/x26/a-040/ | head -4; ls /tmp/lab/out
pgrep -fl "simctl|go.sh|boot.sh|go.mjs" | cut -c1-200
