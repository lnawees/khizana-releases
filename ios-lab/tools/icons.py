#!/usr/bin/env python3
"""The simulator's home screen with Khizana's widgets on it, page by page (as SpringBoard itself keeps it).   icons.py <IconState.plist> "adiya:medium read:medium|search:medium app" """
import plistlib, sys, uuid
f, pages = sys.argv[1], sys.argv[2]
new = lambda: str(uuid.uuid4()).upper()
def one(w):
    if ':' not in w: return 'org.khizanalibrary.app'
    kind, size = w.split(':')
    return dict(allowsExternalSuggestions=False, allowsSuggestions=False, bundleIdentifier='org.khizanalibrary.app.widgets', containerBundleIdentifier='org.khizanalibrary.app', displayIdentifier=new(), elementType='widget', gridSize=size, iconType='custom', uniqueIdentifier=new(), widgetIdentifier=kind)
s = plistlib.load(open(f, 'rb'))
rest = [i for l in s['iconLists'] for i in l if isinstance(i, str) and i != 'org.khizanalibrary.app']
s['iconLists'] = [[one(w) for w in p.split()] for p in pages.split('|')] + [rest]
s['listUniqueIdentifiers'] = [new() for _ in s['iconLists']]
s['today'] = []
plistlib.dump(s, open(f, 'wb'))
print([len(l) for l in s['iconLists']])
