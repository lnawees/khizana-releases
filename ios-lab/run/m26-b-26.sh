# the app built anew (the word for the end of a movement: Moves.swift), while the iPhone is filmed
cd "$KZ" && git fetch -q --depth=1 origin claude/project-thread-fzphcq && git reset -q --hard FETCH_HEAD && git log -1 --format='khizana %h %s'
printf 'import UIKit\nextension UIColor { convenience init?(kz s: String?) { guard s != nil else { return nil }; self.init(white: 1, alpha: 1) } }\n' > /tmp/col.swift
xcrun swiftc -typecheck -sdk "$(xcrun --sdk iphonesimulator --show-sdk-path)" -target arm64-apple-ios15.0-simulator /tmp/col.swift app/ios/plugin/ios/Sources/Moves.swift 2>&1 | grep -v "^$" | head -60
bash "$TOOLS/build.sh" > /tmp/build-b26.log 2>&1; tail -3 /tmp/build-b26.log | cut -c1-300; grep -E "error:|BUILD" /tmp/build-b26.log | tail -5 | cut -c1-300
touch /tmp/built-b26
