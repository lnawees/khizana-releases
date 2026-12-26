#!/bin/bash
# A Mac fresh from its image is busy with itself for half an hour (macOS 27 above all): what a simulator has no need of is put to rest.
csrutil status; uptime; sysctl vm.swapusage
sudo mdutil -a -i off > /dev/null 2>&1
U=$(id -u)
rest() {
  for s in $(launchctl list | awk '{print $3}' | grep -iE "photo|mediaanalysis|siri|suggest|knowledge|parsec|assistant|intelligence|proactive|news|home|weather|stocks|cloudd|bird|shortcut|voice|biome|spotlight|translation|maps|podcast|music|itunes|tips|screentime|family|game|safari|findmy|icloud|calendar|reminder|contacts|mail|sharing|triald|donation|gamed|ap\.|adprivacy|amp|book|wallpaper"); do launchctl bootout "gui/$U/$s" 2>/dev/null; launchctl disable "gui/$U/$s" 2>/dev/null; done
}
rest
for s in com.apple.metadata.mds com.apple.photoanalysisd com.apple.spindump com.apple.tailspind com.apple.softwareupdated com.apple.mobileassetd com.apple.triald.system com.apple.analyticsd com.apple.duetexpertd; do sudo launchctl bootout "system/$s" 2>/dev/null; done
sleep 10; uptime; ps -Ao pcpu,pmem,etime,comm -r | head -12 | cut -c1-160
