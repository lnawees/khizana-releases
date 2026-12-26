# how the Mac stands, and how far its first build is
uptime; sysctl -n hw.ncpu hw.memsize vm.swapusage; vm_stat | head -8
ps aux -r | head -14 | cut -c1-200
ls "$KZ/app/src-tauri/gen/apple" 2>/dev/null; ls "$KZ/app/src-tauri/gen/apple/build" 2>/dev/null
which xcodegen; xcodegen --version
cat /tmp/app.path 2>/dev/null
