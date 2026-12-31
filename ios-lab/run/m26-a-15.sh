# the iPhone begun anew (a film left half-made keeps the next ones from beginning), its welcome page pressed through, then its films
xcrun simctl shutdown "$(cat /tmp/phone.udid)"; bash "$TOOLS/boot.sh" phone "iPhone 17" > /tmp/boot-phone.log 2>&1; grep -E "^phone|real|no " /tmp/boot-phone.log | head -4
K=phone bash "$KZ/tools/ios-try/run.sh" wel
K=phone ONLY="^(books|tools)$" bash "$KZ/tools/ios-try/run.sh" moves
K=phone ONLY="^(book|reader|night)$" bash "$KZ/tools/ios-try/run.sh" moves
K=phone ONLY="^(report|thanks|newtab)$" bash "$KZ/tools/ios-try/run.sh" moves
