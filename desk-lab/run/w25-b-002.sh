rm -f "$DESK/pkg/ready" "$DESK/pkg/site.exe" "$DESK"/pkg/*.msix
# The website's installer and the Store's package, both from khizana's branch as it is now
set -e
export CARGO_TERM_COLOR=never
cd "$KZ"; git fetch -q --depth=1 origin claude/project-thread-miel2a; git reset -q --hard FETCH_HEAD; git log -1 --format='khizana %h %s'
cd app; npm ci --no-audit --no-fund
echo '{"bundle":{"createUpdaterArtifacts":false}}' > "$DESK/no-update.json"
time npx tauri build --bundles nsis --config "$(cygpath -w "$DESK/no-update.json")"
mkdir -p "$DESK/pkg"; cp ../target/release/bundle/nsis/*.exe "$DESK/pkg/site.exe"
node windows-store/pack.mjs ../target/release/Khizana.exe "$DESK/pkg" 0
env -u PSModulePath powershell -NoProfile -ExecutionPolicy Bypass -File "$(cygpath -w "$TOOLS/win-sign.ps1")" -Folder "$(cygpath -w "$DESK/pkg")"
ls -la "$DESK/pkg"; touch "$DESK/pkg/ready"
