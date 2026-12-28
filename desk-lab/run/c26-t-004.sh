# the files the iPhone's exports saved; the sign on what was tapped, answers late
export TOOLS=$TOOLS/i/tools; export STEPS=$(dirname "$TOOLS")/steps
U=$(cat /tmp/phone.udid); R=$(dirname "$(dirname "$(dirname "$(dirname "$(xcrun simctl get_app_container "$U" org.khizanalibrary.app data)")")")")
n=0; find "$R" \( -name "*.pdf" -o -name "*.docx" \) -path "*File Provider Storage*" 2>/dev/null | while read -r f; do n=$((n+1)); ls -la "$f" | cut -c20-60; e="${f##*.}"; cp "$f" "$OUT/saved-$n.$e"; echo "saved-$n.$e $(basename "$f")"; done
bash "$TOOLS/go.sh" phone sign | grep -v '^2[0-9]:'
