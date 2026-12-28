for t in "$DESK"/bin/*/tools/i/steps; do [ -e "$t/rest.mjs" ] && cp "$TOOLS/i/steps/rest.mjs" "$t/rest.mjs"; done; ls "$DESK/bin"; tail -3 /tmp/build-1.txt 2>/dev/null | cut -c1-200
