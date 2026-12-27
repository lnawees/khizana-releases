import sys, re, collections
f=sys.argv[1]; pct=float(sys.argv[2]) if len(sys.argv)>2 else 2
t=open(f,errors='replace').read().split('\n')
s=next(i for i,x in enumerate(t) if re.match(r'^ {4}\d+ Thread_.*(Main Thread|main-thread)',x))
e=next((i for i in range(s+1,len(t)) if re.match(r'^ {4}\d+ Thread_',t[i])),len(t))
tot=int(re.search(r'\d+',t[s]).group())
nodes=[]; 
for x in t[s+1:e]:
    m=re.match(r'^( {4}[+!:| ]*)(\d+) (.*)$',x)
    if not m: continue
    d=len(m.group(1)); n=int(m.group(2)); name=re.sub(r'  \(in ([^)]*)\).*$',r' [\1]',m.group(3)); nodes.append((d,n,name))
# inclusive per function (once per stack path), leaf self
incl=collections.Counter(); selfc=collections.Counter(); st=[]
kids=collections.Counter()
for i,(d,n,name) in enumerate(nodes):
    while st and st[-1][0]>=d: st.pop()
    if name not in [q[2] for q in st]: incl[name]+=n
    if st: kids[st[-1][3]]+=n
    st.append((d,n,name,i))
for i,(d,n,name) in enumerate(nodes): 
    s_=n-kids[i]
    if s_>0: selfc[name]+=s_
print('samples',tot)
if len(sys.argv)>3 and sys.argv[3]=='incl':
    for k,v in incl.most_common(int(sys.argv[4]) if len(sys.argv)>4 else 90): print(f'{v:6d} {100*v/tot:5.1f}% {k[:190]}')
elif len(sys.argv)>3 and sys.argv[3]=='self':
    for k,v in selfc.most_common(60): print(f'{v:6d} {100*v/tot:5.1f}% {k[:190]}')
else:
    # collapse chains
    prev=None
    for i,(d,n,name) in enumerate(nodes):
        if 100*n/tot<pct: continue
        nxt=nodes[i+1] if i+1<len(nodes) else None
        # skip a node with a single child of the same count
        if nxt and nxt[0]>d and nxt[1]==n: continue
        print(f'{" "*((d-6)//4)}{n} {name[:170]}')
