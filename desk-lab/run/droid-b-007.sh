# why the build before this one failed
sed 's/\x1b\[[0-9;]*m//g' /tmp/build6.txt | grep -aE -A14 "^ *(error|panicked)|No space|could not compile" | head -80; df -h / | tail -1; tail -5 "$KZ/app/src-tauri/src/lib.rs"
