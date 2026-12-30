# the films of b-11 that were not made small, and why; then the report window on its side and upright, a book and its page upright
df -h /tmp | tail -1
cd /tmp/lab/out/b-11 && ls -la | grep mp4
for f in pad-side-way*.mp4; do
  case "$f" in *-s.mp4) continue;; esac
  echo "== $f"; avconvert --preset Preset960x540 --source "$f" --output "${f%.mp4}-s.mp4" --replace 2>&1 | tail -4
  [ -s "${f%.mp4}-s.mp4" ] && rm "$f"
done
ls -la | grep mp4
SIDE=1 ONLY="^report$" bash "$KZ/tools/ios-try/run.sh" moves
ONLY="^(report|book|reader)$" bash "$KZ/tools/ios-try/run.sh" moves
