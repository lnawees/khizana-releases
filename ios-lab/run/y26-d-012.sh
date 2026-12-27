# the words the sending is written with, as this Xcode knows them
xcodebuild -version
xcrun altool --help 2>&1 | grep -nE -A3 "api-?key|api-?issuer|--wait|upload-package|upload-app|validate-app" | head -70
xcodebuild -help 2>&1 | grep -nE "allowProvisioningUpdates|authenticationKey" | head
