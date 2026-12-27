#!/bin/bash
# iPadOS 26's windows on or off, and the iPad started anew.   windowed.sh on|off
id=$(cat /tmp/pad.udid); v=$([ "$1" = on ] && echo true || echo false)
for w in SBChamoisWindowingEnabled SBMedusaMultitaskingEnabled; do xcrun simctl spawn "$id" defaults write com.apple.springboard $w -bool $v; done
sleep 3; xcrun simctl shutdown "$id"; xcrun simctl boot "$id"; xcrun simctl bootstatus "$id" -b | tail -1
xcrun simctl spawn "$id" defaults read com.apple.springboard SBChamoisWindowingEnabled
for i in $(seq 40); do L=$(sysctl -n vm.loadavg | awk '{print int($2)}'); [ "$L" -lt 12 ] && break; sleep 5; done
SIMCTL_CHILD_USE_PORT=8101 xcrun simctl launch "$id" com.facebook.WebDriverAgentRunner.xctrunner
for i in $(seq 40); do curl -s -m 3 http://127.0.0.1:8101/status > /tmp/wda-pad.json && break; sleep 1.5; done
head -c 200 /tmp/wda-pad.json; echo
