#!/bin/bash
# What a walk saw, kept on this branch.
git config user.name "khizana try"; git config user.email "try@khizana.invalid"
git add "try/out/$1"; git commit -q -m "try: $1" || exit 0
for i in 1 2 3 4 5; do git pull -q --rebase origin claude/project-thread-8pppcx && git push -q origin HEAD:claude/project-thread-8pppcx && exit 0; sleep 5; done; exit 1
