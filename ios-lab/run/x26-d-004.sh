mkdir -p /tmp/films; mv /tmp/lab/out/d-003/*.mp4 /tmp/films/; rm -f /tmp/lab/out/a-012/phone-down.mp4 /tmp/lab/out/a-012/phone-up.mp4
which ffmpeg; ls -la /tmp/films
for f in down up; do avconvert --preset Preset640x480 --source /tmp/films/$f.mp4 --output "$OUT/$f.mp4" --replace 2>&1 | tail -1; done
ls -la "$OUT"
