# how the first step of ios.yml answers a key that opens nothing (one made here, nobody's) and none at all
export RUNNER_TEMP=/tmp/rt; mkdir -p $RUNNER_TEMP; ASC_KEY_ID=ABCDE12345 ASC_ISSUER_ID=00000000-0000-0000-0000-000000000000
step() {
  case "$KEY" in *"BEGIN PRIVATE KEY"*) ;; *) echo "::error::No APPLE_API_KEY secret here, or it is not the text of the .p8 file"; return 1 ;; esac
  mkdir -p ~/.appstoreconnect/private_keys
  P8=~/.appstoreconnect/private_keys/AuthKey_$ASC_KEY_ID.p8
  (umask 077; printf '%s\n' "$KEY" | tr -d '\r' > "$P8")
  xcrun altool --list-apps --filter-bundle-id org.khizanalibrary.app --api-key "$ASC_KEY_ID" --api-issuer "$ASC_ISSUER_ID" > "$RUNNER_TEMP/apps.txt" 2>&1 \
    || { grep -iE "error|status|title" "$RUNNER_TEMP/apps.txt" | head -5; echo "::error::the key does not open App Store Connect"; return 1; }
  grep -q org.khizanalibrary.app "$RUNNER_TEMP/apps.txt" || { echo "::error::the app has no page in App Store Connect yet (Apps › New App)"; return 1; }
}
KEY="" ; step; echo "-> $?"
KEY=$(openssl ecparam -name prime256v1 -genkey -noout | openssl pkcs8 -topk8 -nocrypt); step; echo "-> $?"; ls -la ~/.appstoreconnect/private_keys; rm -f "$P8"; echo ----; head -c 2500 "$RUNNER_TEMP/apps.txt"
