for i in $(seq 60); do L=$(sysctl -n vm.loadavg | awk '{print int($2)}'); [ "$L" -lt 12 ] && break; sleep 5; done; uptime
time bash "$TOOLS/go.sh" pad first home turn
