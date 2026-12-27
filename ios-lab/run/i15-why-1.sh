# WID-8: why the gallery does not open here, and where the desktop's widgets are kept
ls -t ~/Library/Logs/DiagnosticReports | head; f=$(ls -t ~/Library/Logs/DiagnosticReports/NotificationCenter* 2>/dev/null | head -1)
[ -n "$f" ] && python3 - "$f" <<'P'
import json,sys
t=open(sys.argv[1]).read().split('\n',1)[1]; d=json.loads(t); print(d.get('exception'), d.get('termination'), d.get('asi'))
for fr in (d.get('lastExceptionBacktrace') or [])[:14]: print('  x', d['usedImages'][fr['imageIndex']].get('name'), fr.get('symbol'))
for fr in d['threads'][d.get('faultingThread',0)]['frames'][:22]: print(d['usedImages'][fr['imageIndex']].get('name'), fr.get('symbol'))
P
sw_vers; pgrep -fl NotificationCenter
sudo find ~/Library/Containers/com.apple.notificationcenterui ~/Library/Group\ Containers/group.com.apple.chronod ~/Library/Preferences -mmin -12 -type f 2>/dev/null | sed "s#$HOME#~#" | head -40
defaults read ~/Library/Containers/com.apple.notificationcenterui/Data/Library/Preferences/com.apple.notificationcenterui.plist 2>&1 | cut -c1-260 | head -80
