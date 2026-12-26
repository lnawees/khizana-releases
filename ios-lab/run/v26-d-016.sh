# PERF-2, PERF-4: which part of a drawn cover costs, how the rows stand beside each other, and what holds «كتبي» as its look is changed
uptime
SET=parts bash "$TOOLS/go.sh" phone scrollcost
bash "$TOOLS/go.sh" phone switchcost
SET=parts AT=480 WAYS='as it is|a plain block|nothing painted|nothing painted, tiles apart' bash "$TOOLS/go.sh" phone scrollcost
uptime
