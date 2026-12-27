awk '$2 >= "08:59:04.980" && $2 <= "08:59:05.420"' /tmp/then.txt | grep -E "Khizana\[|WebContent|backboardd|SpringBoard|GPU|WebDriverAgent|kbd|InputUI|TextInput" | cut -c12-520 | head -230
echo ----; grep -E " (Khizana|SpringBoard|com.apple.WebKit.WebContent)\[" /tmp/then.txt | awk '$2 >= "08:59:03.900" && $2 <= "08:59:04.980"' | cut -c12-300 | head -60
