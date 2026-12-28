#!/bin/bash
# Khizana from its branch as it is now, packed for the Store and signed with a certificate of this machine's own.
#   BUILD=1 win-build.sh   a package newer by one
set -e
export CARGO_TERM_COLOR=never
cd "$KZ"
git fetch -q --depth=1 origin claude/project-thread-miel2a
git reset -q --hard FETCH_HEAD
git log -1 --format='khizana %h %s'
cd app
[ -d node_modules/@tauri-apps/cli ] || npm ci --no-audit --no-fund
npx tauri build --no-bundle
node windows-store/pack.mjs ../target/release/Khizana.exe "$DESK/pkg" "${BUILD:-0}"
# (the workflow's own PowerShell is the newer one, and leaves the older its modules)
env -u PSModulePath powershell -NoProfile -ExecutionPolicy Bypass -File "$(cygpath -w "$TOOLS/win-sign.ps1")" -Folder "$(cygpath -w "$DESK/pkg")"
ls -la "$DESK/pkg"
