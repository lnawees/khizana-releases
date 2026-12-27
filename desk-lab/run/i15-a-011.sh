# (with the copy of b-004) the long book and the sources as PDF, filmed: does the screen ever go white?
until [ -f "$DESK/out/b-004/exit.txt" ]; do sleep 1; done; [ -f /tmp/ready ] || exit 1
export STEPS=$TOOLS/ios/steps; export TOOLS=$TOOLS/ios OUT; xcrun simctl terminate booted org.khizanalibrary.app
xcrun simctl io booted recordVideo --codec h264 --force /tmp/film.mov > /tmp/film.txt 2>&1 & F=$!
bash "$TOOLS/go.sh" phone -i sources
kill -INT $F; wait $F; ls -la /tmp/film.mov; which ffmpeg && ffmpeg -v error -i /tmp/film.mov -vf "scale=300:-2,fps=15" -c:v libx264 -crf 30 -y "$OUT/film.mp4" || { avconvert --source /tmp/film.mov --preset PresetLowQuality --output "$OUT/film.mp4" 2>&1 | tail -2; }; ls -la "$OUT"
