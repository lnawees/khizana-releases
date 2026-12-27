# iPadOS 27.2, the same build: a book opened from far down a long «كتبي» (a thousand books) and from far down «الكتب», and back from far down, upright and on its side
bash "$TOOLS/go.sh" pad up
PART='كتبي|رجوع|الكتب|Khizana|as it was' bash "$TOOLS/go.sh" pad -i opening
PART='كتبي|رجوع|الكتب|Khizana|as it was|on its side|upright' bash "$TOOLS/go.sh" pad side opening up
uptime
