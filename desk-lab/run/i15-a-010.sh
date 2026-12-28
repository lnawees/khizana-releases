# the page of sources as PDF alone, Khizana begun anew, «Save» pressed once the system's window stands still
export STEPS=$TOOLS/ios/steps; export TOOLS=$TOOLS/ios OUT; xcrun simctl terminate booted org.khizanalibrary.app; bash "$TOOLS/go.sh" phone sources
