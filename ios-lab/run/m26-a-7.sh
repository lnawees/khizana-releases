# the walk that has no ear ends; whether the player reads well; the app built anew
pgrep -f "go.mjs pad" | xargs kill 2>/dev/null
cd "$KZ" && git fetch -q --depth=1 origin claude/project-thread-fzphcq && git reset -q --hard FETCH_HEAD && git log -1 --format='khizana %h %s'
printf 'import UIKit\nextension UIColor { convenience init?(kz s: String?) { guard s != nil else { return nil }; self.init(white: 1, alpha: 1) } }\n' > /tmp/col.swift
xcrun swiftc -typecheck -sdk "$(xcrun --sdk iphonesimulator --show-sdk-path)" -target arm64-apple-ios15.0-simulator /tmp/col.swift app/ios/plugin/ios/Sources/Moves.swift 2>&1 | grep -v "^$" | head -60
xcrun swiftc -typecheck -sdk "$(xcrun --sdk iphonesimulator --show-sdk-path)" -target arm64-apple-ios15.0-simulator /tmp/col.swift app/ios/plugin/ios/Sources/Moves.swift >/dev/null 2>&1 && echo "reads well" && bash "$TOOLS/build.sh"
