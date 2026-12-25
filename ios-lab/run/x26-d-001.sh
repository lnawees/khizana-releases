xcrun simctl spawn "$(cat /tmp/phone.udid)" log show --style compact --last 2m --predicate 'eventMessage CONTAINS "KZE"' | sed 's/^[^ ]* //' | cut -c1-200 | head -150
