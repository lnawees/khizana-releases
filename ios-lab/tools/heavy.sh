#!/bin/bash
# How much memory the widgets' own small program takes, and at its most (a phone ends it at about 30 MB): every second until told to stop.   heavy.sh <file>
while :; do for p in $(pgrep -f 'KhizanaWidgets.appex/KhizanaWidgets'); do echo "$(date +%T) $p $(footprint "$p" 2>/dev/null | grep -E 'phys_footprint' | tr -s ' ' | tr '\n' ' ')"; done; sleep 1; done > "$1"
