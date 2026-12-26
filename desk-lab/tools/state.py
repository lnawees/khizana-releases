"""Sets where the look for «الإشعارات» asks, in the state the program keeps: state.py <address>; what rang is forgotten."""
import json, os, sys
f = os.path.join(os.environ['APPDATA'], 'Khizana', 'news-state.json'); s = json.load(open(f, encoding='utf-8'))
s['url'] = sys.argv[1]; s['noted'] = []; json.dump(s, open(f, 'w', encoding='utf-8'), ensure_ascii=False); print(s)
