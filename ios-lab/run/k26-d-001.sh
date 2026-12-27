xcodebuild -version
xcrun altool --help 2>&1 | grep -iE "upload|validate|api|deprecat" | head -40
xcodebuild -help 2>&1 | sed -n '/Available keys for -exportOptionsPlist/,$p' | head -120
