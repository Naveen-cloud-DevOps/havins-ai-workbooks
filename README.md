# Havins AI Workbooks: Student Workbooks for Ages 9–15

Complete, original AI student workbooks for the **Havins AI Education Programme**, built from the Level 1–3 syllabuses (in `syllabus/`) plus a **Level 4 extension** so the series covers ages 9 to 15.

| Level | Title | Ages / Classes | Badge | Chapters |
|---|---|---|---|---|
| 1 | Learn to AI | 9–11 / Classes 4–6 | AI Explorer | 9 |
| 2 | Use AI | 10–12 / Classes 5–7 | AI Creator | 10 |
| 3 | Think, Challenge & Lead with AI | 11–13 / Classes 6–8 | AI Innovator | 10 |
| 4 | Build & Shape AI *(extension)* | 13–15 / Classes 8–10 | AI Architect | 8 |

## 📄 Printable PDFs (`pdf/`)
- `Level-N-…-Workbook.pdf`: full-colour A4 student workbooks (cover, safety promise, teacher notes, chapters, project, final test, certificate checklist)
- `Level-N-Teacher-Answer-Key.pdf`: answers and explanations for every worksheet and quiz
- `Certificates-All-Levels.pdf`: blank printable certificates (A4 landscape)

## 🎬 Interactive version (animations + live AI labs)
Open `index.html` in any browser (works offline, no install). Every chapter contains:
- **Story hook** with Havi the robot mascot, plus clear teaching with analogies
- **Animated diagrams** (flows, cycles, sorters, charts, neural networks), replayable
- **Real-world examples**, key words and "Did you know?"
- **Hands-on AI Lab** with an unplugged version and an in-browser interactive version
- **Worksheets** (fill-in, match, sort, true/false, tables, drawing) with instant checking
- **5 MCQs** with explanations, challenge task, summary and confidence check
- Progress tracking, a capstone project planner with rubric, a final test and a **certificate maker**

### The in-browser AI labs (real algorithms, nothing leaves the device)
Fruit-spotting nearest-neighbour classifier · spam filter · robot programming · prompt-quality meter · Prompt Recipe builder · fact-check detective · study timetable planner · live dataset charts · k-NN train/test lab · confusion-matrix fairness audit · AI agent with guardrails · weighted decision matrix · pitch timer · learning decision tree · perceptron trainer · bigram language model · convolution filters · precision/recall threshold tuner.

## Project structure
```
index.html, level-1..4.html, certificate.html
assets/css/style.css     screen + A4 print styles
assets/js/diagrams.js    animated diagram library + mascot
assets/js/labs.js        interactive lab widgets
assets/js/app.js         workbook renderer (chapters, worksheets, quizzes, answer keys)
content/level1..4.js     all teaching content (edit here)
tools/build-pdfs.sh      regenerate PDFs with headless Chrome
syllabus/                source syllabuses
```

## Editing & rebuilding
Edit text in `content/levelN.js`, then run `sh tools/build-pdfs.sh` (needs Google Chrome) to regenerate the PDFs.

## Safety
Use only school-approved AI tools with adult supervision. Check age rules, privacy and terms before classroom use. Never enter personal student data into public AI systems. Level 4 is a proposed extension: review it before adopting.
