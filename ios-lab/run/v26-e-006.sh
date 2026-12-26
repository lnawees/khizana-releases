# the iPad's simulator is let go while the iPhone is measured
uptime; xcrun simctl shutdown "$(cat /tmp/pad.udid)"; pgrep -fl "bin/[a-e]-0" | cut -c1-160; ps -Ao pid,pcpu,comm -r | head -12; uptime
