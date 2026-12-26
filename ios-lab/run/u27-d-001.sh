uptime; vm_stat | head -6; ps -Ao pcpu,pmem,etime,comm -r | head -16 | cut -c1-170; tail -3 /tmp/lab/desk/*/log.txt 2>/dev/null | tail -5
