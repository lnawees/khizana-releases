for i in $(seq 400); do [ -f /tmp/lab/out/try-3/exit.txt ] && break; sleep 3; done
xcrun simctl shutdown "$(cat /tmp/phone.udid)"; sleep 3
bash "$TOOLS/boot.sh" pad "iPad (A16)" || bash "$TOOLS/boot.sh" pad "iPad (11th generation)" || { xcrun simctl list devices available | grep iPad; exit 1; }
REF=352db9901d521781a5b0c01ee9fc010341ddf9a2 bash "$TOOLS/widget.sh" pad
bash "$TOOLS/go.sh" pad -i seed
bash "$TOOLS/icons.sh" pad "adiya:medium read:medium pins:medium search:medium adiya:small read:small app|adiya:large pins:large"
bash "$TOOLS/go.sh" pad pages padpress
