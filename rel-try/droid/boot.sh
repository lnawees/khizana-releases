#!/bin/bash
# An Android system with nothing in it, on.   boot.sh 35 [pixel_6|pixel_tablet]
api=${1:-35}; dev=${2:-pixel_6}
SM=$(ls $ANDROID_HOME/cmdline-tools/*/bin/sdkmanager | tail -1); IMG="system-images;android-$api;google_apis;x86_64"
export ANDROID_AVD_HOME=$HOME/avd; mkdir -p "$ANDROID_AVD_HOME"
yes | $SM --licenses > /dev/null 2>&1 || true
$SM --install emulator platform-tools "$IMG" > /dev/null
echo no | $(dirname $SM)/avdmanager create avd -f -n "kz$api" -k "$IMG" -d $dev
nohup $ANDROID_HOME/emulator/emulator -avd "kz$api" -no-window -no-audio -no-boot-anim -gpu swiftshader_indirect -no-snapshot -no-metrics -memory 4096 -cores 3 > /tmp/emulator.txt 2>&1 &
sleep 8; grep -q "Unknown AVD" /tmp/emulator.txt && { cat /tmp/emulator.txt; exit 1; }
A=$ANDROID_HOME/platform-tools/adb
timeout 300 $A wait-for-device shell 'while [ "$(getprop sys.boot_completed)" != 1 ]; do sleep 2; done'
$A root; sleep 3; $A wait-for-device
$A shell 'settings put global window_animation_scale 0; settings put global transition_animation_scale 0; settings put global animator_duration_scale 0; settings put system screen_off_timeout 1800000; svc power stayon true; input keyevent 82'
$A shell 'getprop ro.build.version.release; wm size; dumpsys package com.google.android.webview | grep versionName | head -1; dumpsys webviewupdate | grep -m2 -i "current"'
