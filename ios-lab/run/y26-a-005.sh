export NOTES=1
time bash "$TOOLS/build.sh" > /tmp/build.txt 2>&1 || { grep -E "error(:|\[)" /tmp/build.txt | head -20; tail -40 /tmp/build.txt; exit 1; }
grep khizana /tmp/build.txt | head -2; tail -3 /tmp/build.txt
bash "$TOOLS/app.sh" give
bash "$TOOLS/go.sh" pad -i slowtap turn killsize killed own pdf
bash "$TOOLS/kept.sh" pad
bash "$TOOLS/go.sh" pad pdfdraw slide monkey
bash "$TOOLS/kept.sh" pad
# (what of the system the program names: some of these ask for a sentence in Info.plist when it is sent to Apple)
A=$(cat /tmp/app.path); B=$A/$(plutil -extract CFBundleExecutable raw "$A/Info.plist"); echo "$B"
nm -u "$B" 2>/dev/null | grep -iE "AVCapture|AVAudio|CLLocation|CNContact|EKEvent|CMMotion|SFSpeech|PHPhoto|PHAsset|CBCentral|LAContext|HKHealth|ATTracking|ASIdentifier|NFC|NSUserDefaults" | sort -u | head -40
otool -L "$B" | head -60
plutil -p "$A/Info.plist" | head -120; ls -la "$A" | head -40
strings - "$B" | grep -E "^(CLLocationManager|AVCaptureDevice|CNContactStore|CBCentralManager|CMMotionManager|PHPhotoLibrary|EKEventStore|SFSpeechRecognizer|NSUserDefaults|systemUptime|NSFileCreationDate)$" | sort | uniq -c
