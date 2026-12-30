# the iPad upright, with the app just built: pages and new tabs; a book's window, the reader, the night; the report closed and sent
ONLY="^(books|newtab|tools)$" bash "$KZ/tools/ios-try/run.sh" moves
ONLY="^(book|reader|night)$" bash "$KZ/tools/ios-try/run.sh" moves
ONLY="^(report|thanks)$" bash "$KZ/tools/ios-try/run.sh" moves
