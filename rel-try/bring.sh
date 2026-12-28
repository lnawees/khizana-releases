# What was seen, in rel-try/out/<machine>/ of this branch
set -e
cd rel; rm -rf "rel-try/out/$1"; mkdir -p "rel-try/out/$1"; cp ../out/* "rel-try/out/$1/" || true
git config user.name github-actions; git config user.email github-actions@users.noreply.github.com; git config core.autocrlf false
git add "rel-try/out/$1"; git commit -q -m "rel-try: what was seen ($1)"
git reset -q --hard # (Windows' line ends in the other files would stop the pull)
for i in 1 2 3 4 5 6; do git pull -q --rebase origin claude/project-thread-n8bs41 && git push -q origin HEAD:claude/project-thread-n8bs41 && exit 0; sleep $((i * 4)); done; exit 1
