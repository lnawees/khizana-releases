# (the first labs' own loop lost its scripts' words: the mended one goes on in its place)
mkdir -p /tmp/lab
cp -R "$REL" /tmp/lab/rel
cd /tmp/lab/rel && git fetch -q origin claude/project-thread-6phqo4 && git checkout -q -f FETCH_HEAD -- ios-lab/lab.mjs
cp ios-lab/lab.mjs /tmp/lab/lab.mjs
LAB_ROOT=$(dirname "$REL") node /tmp/lab/lab.mjs "$LAB" > /tmp/lab/loop.txt 2>&1
tail -20 /tmp/lab/loop.txt
