#!/bin/bash
# What Khizana keeps on the device, how big, and what of it stays out of iCloud's copy.   kept.sh phone|pad
D=$(xcrun simctl get_app_container "$(cat /tmp/$1.udid)" org.khizanalibrary.app data) && cd "$D/Library" || exit 1
du -sh ./*/* 2>/dev/null | sort -rh | head -14
cd "$D/Library/Application Support/Khizana" && ls -la . pdfs 2>/dev/null | cut -c1-140
for f in library.idx library.sqlite online.sqlite pdfs/*; do echo "$f: $(xattr "$f" 2>/dev/null | tr '\n' ' ')"; done
