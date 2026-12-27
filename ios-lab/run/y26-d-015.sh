# the same first step, by what altool says; and how the sending answers a file it cannot take
export RUNNER_TEMP=/tmp/rt; mkdir -p $RUNNER_TEMP; ASC_KEY_ID=ABCDE12345 ASC_ISSUER_ID=00000000-0000-0000-0000-000000000000
mkdir -p ~/.appstoreconnect/private_keys; P8=~/.appstoreconnect/private_keys/AuthKey_$ASC_KEY_ID.p8
openssl ecparam -name prime256v1 -genkey -noout | openssl pkcs8 -topk8 -nocrypt > "$P8"
(bash -e <<'S'
          xcrun altool --list-apps --filter-bundle-id org.khizanalibrary.app --api-key "$ASC_KEY_ID" --api-issuer "$ASC_ISSUER_ID" > "$RUNNER_TEMP/said.txt" 2>&1 || true
          if grep "ERROR" "$RUNNER_TEMP/said.txt" | grep -v logKpi > "$RUNNER_TEMP/errors.txt"; then cut -c1-200 "$RUNNER_TEMP/errors.txt" | head -5; echo "::error::the key does not open App Store Connect"; exit 1; fi
          echo "not here"
S
); echo "-> $?"
export ASC_KEY_ID ASC_ISSUER_ID; mkdir -p /tmp/rt/Payload; cp -R "$(cat /tmp/app.path)" /tmp/rt/Payload/; (cd /tmp/rt && zip -qr x.ipa Payload); export IPA=/tmp/rt/x.ipa
(bash -e <<'S'
          apple() {
            xcrun altool "$@" --api-key "$ASC_KEY_ID" --api-issuer "$ASC_ISSUER_ID" > "$RUNNER_TEMP/said.txt" 2>&1 || echo "ERROR: altool ended with $?" >> "$RUNNER_TEMP/said.txt"
            cat "$RUNNER_TEMP/said.txt" | cut -c1-300 | head -30
            if grep "ERROR" "$RUNNER_TEMP/said.txt" | grep -qv logKpi; then echo "::error::Apple did not take it"; exit 1; fi
          }
          apple --validate-app "$IPA"
          echo "not here"
S
); echo "-> $?"; rm -f "$P8"
