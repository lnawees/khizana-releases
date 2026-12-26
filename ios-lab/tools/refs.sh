# what the app asks of the system, by its binary: the classes Apple wants a purpose for, and the calls it wants a reason for
APP=$(cat /tmp/app.path); B="$APP/Khizana"; [ -f "$B" ] || B="$APP/$(plutil -extract CFBundleExecutable raw "$APP/Info.plist")"
echo "libraries:"; otool -L "$B" | tail -n +2 | awk '{print $1}' | sed 's#.*/##' | tr '\n' ' '
echo; echo "classes with a purpose of their own:"
nm -u "$B" | grep -E "OBJC_CLASS_\\$_(CL|AVCapture|AVAudioSession|PH|EK|CN|HK|CB|CM|LA|ATTracking|SFSpeech|MPMedia|NF|INP|HM|NSUserDefaults|UITextInputMode)" || echo none
strings - "$B" | grep -E "^(CLLocationManager|AVCaptureDevice|AVAudioSession|PHPhotoLibrary|EKEventStore|CNContactStore|HKHealthStore|CBCentralManager|CMMotionManager|LAContext|ATTrackingManager|SFSpeechRecognizer|MPMediaLibrary|NSUserDefaults|UITextInputMode)$" | sort | uniq -c
echo "calls with a reason:"
nm -u "$B" | grep -E " ?_(stat|fstat|fstatat|lstat|getattrlist|getattrlistbulk|fgetattrlist|getattrlistat|statfs|statvfs|fstatfs|fstatvfs|mach_absolute_time)(\\$|$)" | tr '\n' ' '
strings - "$B" | grep -E "^(creationDate|modificationDate|fileModificationDate|contentModificationDateKey|systemUptime|volumeAvailableCapacity.*|activeInputModes|systemFreeSize|NSFileSystemFreeSize|NSURLVolumeAvailable.*)$" | sort | uniq -c
echo "Info.plist:"; plutil -p "$APP/Info.plist" | grep -A6 -E "Orientation|UsageDescription|Encryption|RequiredDevice|BackgroundModes|MinimumOS|DeviceFamily|SDKName|DTXcode\"" 
