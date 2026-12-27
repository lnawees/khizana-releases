G=$(xcrun simctl get_app_container "$(cat /tmp/phone.udid)" org.khizanalibrary.app groups | awk '{print $2}' | head -1); echo "$G"; find "$G" -name state.json | while read f; do ls -la "$f"; python3 -c "
import json,sys; s=json.load(open(sys.argv[1])); print({k:(len(v) if hasattr(v,'__len__') else v) for k,v in s.items()}); 
a=s.get('adiya') or s
print(json.dumps({k:(v[:3] if isinstance(v,list) else v) for k,v in a.items()}, ensure_ascii=False)[:1800])" "$f"; done
