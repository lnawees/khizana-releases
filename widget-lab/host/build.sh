set -e
cd "$(dirname "$0")"; B=$(ls -d $ANDROID_HOME/build-tools/* | sort -V | tail -1); J=$(ls $ANDROID_HOME/platforms/android-3[4-9]/android.jar | tail -1)
mkdir -p o; javac --release 11 -cp $J -d o Host.java; $B/d8 --lib $J --min-api 24 --output o $(find o -name "*.class")
$B/aapt2 link -I $J --manifest AndroidManifest.xml -o o/h.apk; (cd o && zip -q h.apk classes.dex); $B/zipalign -f 4 o/h.apk o/h2.apk
keytool -genkeypair -keystore o/k.jks -storepass android -keypass android -alias k -keyalg RSA -validity 9999 -dname CN=k 2>/dev/null
$B/apksigner sign --ks o/k.jks --ks-pass pass:android --out ../../host.apk o/h2.apk
