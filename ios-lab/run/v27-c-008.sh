# (what keeps this Mac so busy)
uptime; ps axo pcpu,pmem,etime,comm -r | head -25; vm_stat | head -12; xcrun simctl list devices booted
