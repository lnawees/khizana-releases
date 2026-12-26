uptime; ps -Ao pcpu,pmem,rss,comm -r | head -16; vm_stat | head -8; sysctl vm.swapusage; memory_pressure | tail -2
