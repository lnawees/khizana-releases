# build 20: a Mac led to a PDF's page step by step, and nothing put right in the search box; and the Mac as a new one is: with its usual motion and glass
defaults write com.apple.universalaccess reduceMotion -bool false; defaults write com.apple.Accessibility ReduceMotionEnabled -int 0
defaults write com.apple.universalaccess reduceTransparency -bool false; defaults write com.apple.Accessibility EnhancedBackgroundContrastEnabled -int 0
swift "$DESK/motion.swift"
BUILD=20 bash "$TOOLS/mac/build.sh"
date -u +%T
