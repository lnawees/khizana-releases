xcrun simctl list devices available | grep -E "iPhone|iPad|--" | head -40
time bash "$TOOLS/boot.sh" phone "iPhone 16" 18.6
vm_stat | head -5; sysctl vm.swapusage
