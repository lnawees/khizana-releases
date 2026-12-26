ps -axo pid=,comm= | grep -i "sim\|backboardd\|khizana" | grep -v "/bin/sh\|node" | cut -c1-160 | tail -20
BACK=1 bash "$TOOLS/go.sh" pad pdfsample
