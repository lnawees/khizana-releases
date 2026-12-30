# an iPhone (the iPad put to sleep: two of them are too much for this Mac)
xcrun simctl shutdown "$(cat /tmp/pad.udid)"; bash "$TOOLS/boot.sh" phone "iPhone 17" > /tmp/boot-phone.log 2>&1; grep -E "^phone|real|no " /tmp/boot-phone.log | head -4
K=phone PUT=-i ONLY="^(books|tools)$" bash "$KZ/tools/ios-try/run.sh" moves
K=phone ONLY="^(book|reader|night)$" bash "$KZ/tools/ios-try/run.sh" moves
K=phone ONLY="^(report|thanks)$" bash "$KZ/tools/ios-try/run.sh" moves
