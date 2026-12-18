#!/bin/sh
# Regenerates all printable PDFs with headless Chrome. Run from the repo root: sh tools/build-pdfs.sh
CH="${CHROME:-/c/Program Files/Google/Chrome/Application/chrome.exe}"
ROOT="$(pwd -W 2>/dev/null || pwd)"
pdf() { "$CH" --headless=new --disable-gpu --no-pdf-header-footer --virtual-time-budget=12000 --print-to-pdf="$ROOT/pdf/$2" "file:///$ROOT/$1" 2>/dev/null; echo "built pdf/$2"; }
pdf "level-1.html?print=1" Level-1-Learn-to-AI-Workbook.pdf
pdf "level-2.html?print=1" Level-2-Use-AI-Workbook.pdf
pdf "level-3.html?print=1" Level-3-Think-Challenge-Lead-Workbook.pdf
pdf "level-4.html?print=1" Level-4-Build-and-Shape-AI-Workbook.pdf
for n in 1 2 3 4; do pdf "level-$n.html?print=1&key=1" Level-$n-Teacher-Answer-Key.pdf; done
pdf "certificate.html?all=1&print=1" Certificates-All-Levels.pdf
