# iPadOS 17.5 on the same machine: do the rows of covers come with the home page as it is come back to, or a tenth of a second after it, as on 16.4 (a-014)?
xcrun simctl list runtimes | grep iOS
id=$(cat /tmp/pad.udid); echo "16.4: $id"; echo "$id" > /tmp/pad16.udid
( xcrun simctl shutdown "$id" & p=$!; for i in $(seq 40); do kill -0 $p 2>/dev/null || break; sleep 1; done; kill $p 2>/dev/null )
xcrun simctl list devices | grep -E "Old17|Old16|Booted"
bash "$TOOLS/boot.sh" pad Old17 17.5
bash "$TOOLS/go.sh" pad -i home marks
uptime
