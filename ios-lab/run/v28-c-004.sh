# what is left of «ended» fails for the one cause already seen: let the next one begin
pgrep -fl node | head; pkill -f "node.*ended" ; sleep 1; pgrep -fl node | head
