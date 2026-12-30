# the app with the cure built in (the first picture of what came waits for the glass); then the same walk on it
cd "$KZ" && git fetch -q --depth=1 origin claude/project-thread-fzphcq && git reset -q --hard FETCH_HEAD && git log -1 --format='khizana %h %s'
printf 'import UIKit\nextension UIColor { convenience init?(kz s: String?) { guard s != nil else { return nil }; self.init(white: 1, alpha: 1) } }\n' > /tmp/col.swift
xcrun swiftc -typecheck -sdk "$(xcrun --sdk iphonesimulator --show-sdk-path)" -target arm64-apple-ios15.0-simulator /tmp/col.swift app/ios/plugin/ios/Sources/Moves.swift 2>&1 | grep -v "^$" | head -60
xcrun swiftc -typecheck -sdk "$(xcrun --sdk iphonesimulator --show-sdk-path)" -target arm64-apple-ios15.0-simulator /tmp/col.swift app/ios/plugin/ios/Sources/Moves.swift >/dev/null 2>&1 && echo "reads well" && bash "$TOOLS/build.sh" && SIDE=1 ONLY="^way$" bash "$KZ/tools/ios-try/run.sh" moves
