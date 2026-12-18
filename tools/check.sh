#!/bin/sh
# usage: tools/check.sh level-1.html [query]
CH="/c/Program Files/Google/Chrome/Application/chrome.exe"
ROOT="$(cd "$(dirname "$0")/.." && pwd -W)"
"$CH" --headless=new --disable-gpu --virtual-time-budget=8000 --dump-dom "file:///$ROOT/$1$2" 2>/dev/null > /tmp/dom.html
head -c 400 /tmp/dom.html | grep -o 'data-[a-z]*="[^"]*"'
echo "sections: $(grep -o '<section' /tmp/dom.html | wc -l)  mcq: $(grep -o 'class="mcq"' /tmp/dom.html | wc -l)  diagrams: $(grep -o 'class="diagram"' /tmp/dom.html | wc -l)  widgets: $(grep -o 'class="widget"' /tmp/dom.html | wc -l)  errors-in-labs: $(grep -o 'Lab could not start[^<]*' /tmp/dom.html | head -3)"
