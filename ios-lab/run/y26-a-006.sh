until [ -f /tmp/lab/out/e-004/exit.txt ]; do sleep 3; done
bash "$TOOLS/go.sh" pad turn killsize killed own pdf
bash "$TOOLS/kept.sh" pad
bash "$TOOLS/go.sh" pad pdfdraw slide monkey
bash "$TOOLS/kept.sh" pad
# (what of the system the program names: some of these ask for a sentence in Info.plist when it is sent to Apple)
A=$(cat /tmp/app.path); B=$A/$(plutil -extract CFBundleExecutable raw "$A/Info.plist"); echo "$B"
nm -u "$B" 2>/dev/null | grep -iE "AVCapture|AVAudio|CLLocation|CNContact|EKEvent|CMMotion|SFSpeech|PHPhoto|PHAsset|CBCentral|LAContext|HKHealth|ATTracking|ASIdentifier|NFC|NSUserDefaults" | sort -u | head -40
otool -L "$B" | head -60
plutil -p "$A/Info.plist" | head -120; ls -la "$A" | head -40
strings - "$B" | grep -E "^(CLLocationManager|AVCaptureDevice|CNContactStore|CBCentralManager|CMMotionManager|PHPhotoLibrary|EKEventStore|SFSpeechRecognizer|NSUserDefaults|systemUptime|NSFileCreationDate)$" | sort | uniq -c
