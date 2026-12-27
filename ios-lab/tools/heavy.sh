#!/bin/bash
# How much memory the widgets' own small program takes, and at its most (a phone ends it at about 30 MB): twice a second until told to stop, with the
# first letters of the simulator it runs on.   heavy.sh <file> [<those letters>]
while :; do for p in $(pgrep -f "Devices/$2.*KhizanaWidgets.appex/KhizanaWidgets"); do echo "$(date +%T) $p $(ps -o command= -p "$p" | grep -oE 'Devices/[0-9A-F]{4}' | cut -c9-) $(footprint "$p" 2>/dev/null | grep -E 'phys_footprint' | tr -s ' ' | tr '\n' ' ')"; done; sleep .5; done > "$1"
