# the long lists on an iPhone, then the walks of every day on that program
for i in $(seq 3000); do [ -e /tmp/ready-2 ] && break; sleep 1; done; [ -e /tmp/ready-2 ] || exit 1
bash "$TOOLS/go.sh" phone -i longs first home reader sheets
touch /tmp/phone-done
