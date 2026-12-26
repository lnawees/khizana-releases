sw_vers; uname -m; sysctl -n hw.model hw.ncpu; xcodebuild -version; system_profiler SPDisplaysDataType | grep -i "resolution\|main"
defaults read -g AppleLanguages; defaults read com.apple.universalaccess reduceMotion 2>/dev/null
BUILD=1 bash "$TOOLS/mac/build.sh"
