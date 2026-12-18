HV.register({
  level: 3, title: "Think, Challenge & Lead with AI", tagline: "Analyse. Create. Innovate. Make Responsible Decisions.", ages: "11–13", classes: "6–8", weeks: "10–12 weeks", badge: "AI Innovator",
  intro: {
    welcome: "Welcome, future innovator! I’m <b>Havi</b>. In this workbook you’ll stop just <i>using</i> AI and start <b>thinking like an AI designer and leader</b>. You’ll question AI claims, define real problems, work with data, train a real machine-learning model, measure fairness, run an AI agent with safety guardrails, make decisions with a weighted matrix and pitch your own responsible AI solution. Ready to lead?",
    outcomes: [
      "Break a real-world problem into smaller, understandable parts.",
      "Use AI to generate options while independently evaluating evidence and trade-offs.",
      "Explain datasets, features, model training and testing.",
      "Recognise bias, uncertainty, privacy, safety and environmental considerations.",
      "Describe automation and the basic idea of an AI agent.",
      "Plan, prototype and present a responsible AI-assisted solution."
    ],
    overview: "Students develop higher-order thinking by using AI to explore problems, compare options, test ideas and design solutions. They learn the foundations of data, machine learning, automation and AI agents without assuming advanced coding knowledge.",
    prereq: "Students should be comfortable with basic AI concepts and prompting, ideally after Levels 1 and 2. Basic computer literacy is recommended.",
    teacherNotes: [
      "Keep projects age-appropriate and use synthetic, public or teacher-provided data. Never collect sensitive data about students.",
      "Students should not make consequential decisions about real people using AI.",
      "Any tool that takes actions should be demonstrated in a sandbox with adult supervision and human approval. The agent simulator in Chapter 7 is a safe, offline sandbox.",
      "The machine-learning lab (Chapter 4) runs a real k-nearest-neighbour model in the browser. Encourage students to break it with unbalanced data.",
      "Assess reasoning: problem definition, evidence, trade-offs and safeguards matter more than a working app. A paper prototype is fully acceptable."
    ]
  },
  schedule: [["Weeks 1–2", "Chapters 1–2", "Critical thinking and problem definition"], ["Weeks 3–4", "Chapters 3–5", "Data, model training, testing and fairness"], ["Weeks 5–6", "Chapters 6–7", "Generative AI, automation and agents"], ["Weeks 7–8", "Chapters 8–10", "Decision-making, ethics and leadership"], ["Weeks 9–12", "Capstone project", "Prototype, test, improve and present"]],
  chapters: [
    /* 1 */
    {
      title: "Think Critically with AI", bigQuestion: "How do I know whether an AI suggestion is actually good?", time: "2 sessions", mood: "think",
      goals: ["Examine claims, evidence, assumptions and consequences.", "Use the Claim–Evidence–Question method on AI responses.", "Find hidden assumptions in suggested solutions."],
      story: { title: "Case file: Ban all paper?", text: "The eco-club asked an AI: <i>“How can our school reduce waste?”</i> It confidently answered: <b>“Ban all paper.”</b> 📄🚫 It sounded bold and simple. But Priya asked: <i>“What about students who can’t use screens for long? What about art class? Exam papers? Does a tablet have its own environmental cost?”</i> The club realised the AI had made <b>hidden assumptions</b>. They chose a smarter plan: double-sided printing, scrap-paper trays and digital homework where it made sense." },
      learn: [
        { h: "What is critical thinking?", p: "<p><b>Critical thinking</b> means examining ideas carefully before accepting them. It doesn’t mean being negative; it means being <b>careful and fair</b>. Critical thinkers look at:</p><ul><li>📣 <b>Claims:</b> what is being said?</li><li>📊 <b>Evidence:</b> what supports it?</li><li>🫥 <b>Assumptions:</b> what is taken for granted without being said?</li><li>🌊 <b>Consequences:</b> who could be affected, and how?</li></ul>" },
        { h: "Four power questions for any AI answer", p: "<ol><li><b>Is this true?</b> Can I verify it?</li><li><b>What evidence supports it?</b> Is the evidence reliable and relevant?</li><li><b>What is missing?</b> Which viewpoints, people or facts are left out?</li><li><b>Who could be affected?</b> Are there unfair or harmful consequences?</li></ol>", analogy: "Think like a detective in a mystery novel: the first suspect who “looks guilty” isn’t always the culprit. Good detectives test every clue." },
        { h: "Hidden assumptions", p: "<p>An <b>assumption</b> is something treated as true without being stated or checked. “Ban all paper” assumes: everyone can use screens, screens have no environmental cost, and no subject needs paper. Spotting assumptions is one of the most powerful thinking skills you can have.</p>" },
        { h: "AI is a brainstorming partner, not a judge", p: "<p>AI is good at quickly generating options. But it has no knowledge of <b>your</b> school, your community or your values unless you provide it, and it can be confidently wrong. Your job is to <b>evaluate</b>.</p>" }
      ],
      diagram: { type: "flow", title: "The Claim–Evidence–Question method", steps: [{ i: "📣", t: "Claim", s: "“Ban all paper”" }, { i: "📊", t: "Evidence", s: "What supports it?" }, { i: "🫥", t: "Assumptions", s: "What’s taken for granted?" }, { i: "❓", t: "Questions", s: "Who is affected? What’s missing?" }, { i: "⚖️", t: "Judgement", s: "accept, adapt or reject" }] },
      diagram2: { type: "compare", title: "AI suggestion vs. critical evaluation", left: { i: "🤖", t: "AI said", items: ["Ban all paper", "Simple and bold", "No evidence given", "Ignores some students’ needs"] }, right: { i: "🧠", t: "Students decided", items: ["Double-sided printing", "Scrap-paper trays", "Digital where it makes sense", "Measured waste before & after"] } },
      examples: [
        { i: "🏥", t: "Medicine", p: "Doctors evaluate AI suggestions against patient history and test results before deciding.", how: "Evidence-based judgement" },
        { i: "📰", t: "Fact-checkers", p: "Journalists question viral claims, look for original sources and check who benefits.", how: "Claim–evidence" },
        { i: "⚖️", t: "Courts", p: "Judges weigh evidence from both sides, not just the most confident speaker.", how: "Weighing evidence" },
        { i: "🔬", t: "Science", p: "Scientists test assumptions with experiments before accepting a theory.", how: "Testing assumptions" }
      ],
      dyk: "People tend to trust information more when it’s written confidently and fluently, even if it’s wrong. AI text is usually very fluent, so critical thinking matters even more!",
      keywords: [["Critical thinking", "Carefully examining ideas, evidence and assumptions before accepting them."], ["Claim", "A statement presented as true."], ["Evidence", "Facts or data that support or contradict a claim."], ["Assumption", "Something taken as true without being stated or checked."], ["Consequence", "A result or effect of an action."]],
      lab: {
        title: "Assumption Hunter", time: "40 min", kind: "Screen + worksheet", group: "Pairs",
        goal: "Analyse AI-suggested solutions using Claim–Evidence–Question, and uncover hidden assumptions.",
        steps: ["Read the AI suggestion below about improving school lunches. Click every sentence that contains a weak claim or hidden assumption.", "Press <b>Check</b> and compare with the expert notes.", "Complete the Claim–Evidence–Question table for one AI response your teacher provides.", "Identify one assumption and rewrite the suggestion to fix it.", "Share your improved version with another pair."],
        widget: { type: "spotError", title: "Find weak claims & assumptions", aiName: "AI suggestion: improving the school canteen", intro: "Click sentences that contain a weak claim, missing evidence or a hidden assumption.", sentences: [["The best way to reduce food waste is to serve smaller portions to everyone.", true, "Assumes everyone needs the same amount. Growing students and athletes may need more. Evidence?"], ["Waste can be measured by weighing leftover food each day for two weeks.", false], ["Students obviously prefer pizza, so the menu should be mostly pizza.", true, "No evidence (no survey). Also ignores nutrition, dietary needs and cultural or religious food choices."], ["Asking students for feedback could help find which dishes are often left uneaten.", false], ["Everyone can afford to bring a lunch from home instead.", true, "Hidden assumption about family income. Some students rely on school meals."], ["A pilot trial with one class before changing everything would reduce risk.", false]] },
        record: { title: "Claim – Evidence – Question", cols: ["Claim from AI", "Evidence (is there any?)", "My question", "Hidden assumption"], rows: 3 },
        reflect: ["Which assumption would have caused the most harm if nobody noticed it?", "How can you write a prompt that reduces hidden assumptions? (Hint: give context!)"],
        lookFor: "Students identify the portion, pizza and affordability sentences and explain who could be disadvantaged."
      },
      worksheet: [
        { type: "match", title: "Critical-thinking vocabulary", pairs: [["Claim", "A statement presented as true"], ["Evidence", "Facts that support or contradict a claim"], ["Assumption", "Something taken for granted without checking"], ["Consequence", "A result or effect of an action"]] },
        { type: "sort", title: "Claim, evidence or assumption?", cats: ["Claim", "Evidence", "Assumption"], items: [["“Online classes are better than school.”", 0], ["“A survey of 120 students found 70% prefer morning PE.”", 1], ["“Everyone has fast internet at home.”", 2], ["“Uniforms improve behaviour.”", 0], ["“Waste dropped from 12 kg to 8 kg after the trial.”", 1], ["“All students walk to school.”", 2]] },
        { type: "short", title: "Ask the four power questions", items: ["An AI suggests: “Our school should replace all textbooks with tablets.” Write one question for each: Is it true? What evidence? What is missing? Who is affected?"], lines: 6 }
      ],
      mcq: [
        { q: "Critical thinking means…", o: ["Disagreeing with everything", "Carefully examining claims, evidence and assumptions", "Trusting confident answers", "Never using AI"], a: 1, why: "It’s careful and fair evaluation, not negativity." },
        { q: "“Everyone has a tablet at home” in a plan is…", o: ["Evidence", "A hidden assumption", "A consequence", "A fact"], a: 1, why: "It’s taken for granted without checking, and may be false." },
        { q: "Which is evidence?", o: ["“Kids love screens.”", "“Waste dropped from 12 kg to 8 kg after the trial.”", "“This is the best plan.”", "“Obviously true.”"], a: 1, why: "Measured data supports or contradicts a claim." },
        { q: "Why is AI text especially in need of critical thinking?", o: ["It is always wrong", "It is fluent and confident even when wrong", "It is too short", "It has no words"], a: 1, why: "Fluency can make people trust it too easily." },
        { q: "Which question checks consequences?", o: ["Who could be affected?", "How long is the answer?", "What colour is it?", "Which font?"], a: 0, why: "Consequences are about effects on people and the world." }
      ],
      challenge: { t: "Debate both sides", p: "Ask AI (with your teacher) for the strongest argument FOR and AGAINST a school policy (e.g. no homework on weekends). Evaluate which side has better evidence, then write your own conclusion." },
      remember: ["Examine claims, evidence, assumptions and consequences.", "Ask: Is it true? What evidence? What’s missing? Who’s affected?", "AI generates options. You evaluate them."]
    },
    /* 2 */
    {
      title: "Problem Identification and Design Thinking", bigQuestion: "How do innovators find the RIGHT problem to solve?", time: "2 sessions",
      goals: ["Learn the five stages of design thinking.", "Interview users with non-sensitive questions.", "Write a “How might we…?” problem statement."],
      story: { title: "Case file: The crowded library desk", text: "Every lunchtime, a long queue formed at the library return desk. 📚 The first idea was “buy a robot librarian!” But when students <b>interviewed</b> classmates, they discovered the real problem: everyone came at the same 10 minutes because the bell rang late. The solution? A simple <b>book-return drop box</b> and staggered visit times. No robot needed! <b>Defining the problem correctly saved time and money.</b>" },
      learn: [
        { h: "Start with the problem, not the technology", p: "<p>Great innovations solve a <b>clearly defined problem</b> for <b>real people</b>. Starting with “Let’s use AI!” is like buying a hammer and then looking for something to hit. First ask: <b>Who</b> has the problem? <b>What</b> causes it? What would <b>success</b> look like?</p>" },
        { h: "The 5 stages of design thinking", p: "<ol><li>💛 <b>Empathise:</b> understand the people affected. Observe and interview.</li><li>🎯 <b>Define:</b> write a clear problem statement.</li><li>💡 <b>Ideate:</b> brainstorm many possible solutions (AI can help here!).</li><li>🛠️ <b>Prototype:</b> build a quick, cheap version (paper, model, slides).</li><li>🧪 <b>Test:</b> try it with users, learn, and improve.</li></ol>" },
        { h: "“How might we…?” statements", p: "<p>A good problem statement starts with <b>“How might we…”</b>. It names the <b>user</b>, the <b>need</b> and the <b>goal</b>, without jumping to one solution.</p><div class=\"analogy\"><b>Weak:</b> “How might we build an app for the library?” (jumps to a solution)<br><b>Strong:</b> “How might we help students return books quickly at lunchtime so they have more time to eat and play?”</div>" },
        { h: "Interviewing respectfully", p: "<p>Ask <b>open questions</b> (“Tell me about the last time you…”) and avoid <b>sensitive</b> topics like health, family problems or money. Don’t record names unless people agree. Summarise <b>common needs</b>, not individual private details.</p>", analogy: "A doctor listens to symptoms before prescribing medicine. Design thinkers listen to users before designing solutions." }
      ],
      diagram: { type: "cycle", title: "Design thinking cycle", center: "Design<br>thinking", steps: [{ i: "💛", t: "Empathise", s: "understand users" }, { i: "🎯", t: "Define", s: "How might we…?" }, { i: "💡", t: "Ideate", s: "many ideas" }, { i: "🛠️", t: "Prototype", s: "quick & cheap" }, { i: "🧪", t: "Test", s: "learn & improve" }], caption: "It’s a cycle: testing often sends you back to empathise or define more clearly." },
      diagram2: { type: "layers", title: "Building a “How might we…?” statement", blocks: [{ i: "🙋", t: "How might we", s: "help…" }, { i: "👥", t: "User", s: "students returning library books" }, { i: "🧩", t: "Need", s: "return books quickly at lunchtime" }, { i: "🏁", t: "Goal", s: "so they have more time to eat and play?" }], result: "▶ How might we help students return library books quickly at lunchtime so they have more time to eat and play?" },
      examples: [
        { i: "🦯", t: "Accessible design", p: "Designers interviewed blind users and created apps that describe surroundings aloud.", how: "Empathise first" },
        { i: "🚲", t: "City bikes", p: "Cities tested bike-share prototypes in one area before expanding.", how: "Prototype & test" },
        { i: "💧", t: "Water filters", p: "Engineers watched how families carried water before designing rolling water containers.", how: "Observe users" },
        { i: "🏫", t: "School apps", p: "Student teams redesign timetables after surveying classmates’ needs.", how: "Define the real need" }
      ],
      dyk: "Design thinking is used by companies, hospitals and governments worldwide. The 5-stage model was popularised by design schools in the early 2000s.",
      keywords: [["Design thinking", "A people-centred process for solving problems: empathise, define, ideate, prototype, test."], ["User", "The person who experiences the problem and would use the solution."], ["Problem statement", "A clear description of the user, need and goal."], ["Prototype", "A quick, simple model of an idea for testing."], ["Open question", "A question that can’t be answered with just yes or no."]],
      lab: {
        title: "Problem Statement Studio", time: "50 min", kind: "Interviews + screen", group: "Teams of 3",
        goal: "Interview classmates about a school problem and write a strong “How might we…?” statement.",
        materials: ["Interview sheet", "Sticky notes"],
        steps: ["Choose a school problem (crowded corridors, lost property, lunch queues, noisy library…).", "Write 4 open, non-sensitive interview questions. Interview 3 classmates.", "Put each answer on a sticky note. Group similar notes to find <b>common needs</b>.", "Use the builder below to write your “How might we…?” statement.", "Check: does it name a user, a need and a goal, without forcing one solution?"],
        widget: { type: "template", title: "How-might-we builder", score: true, outTitle: "🎯 Problem statement", fields: [{ k: "user", label: "User", i: "👥", ph: "Class 7 students" }, { k: "need", label: "Need", i: "🧩", ph: "find their lost water bottles quickly" }, { k: "goal", label: "Goal / why", i: "🏁", ph: "they don’t waste money or miss lessons" }, { k: "cause", label: "Cause (from interviews)", i: "🔍", ph: "lost property is stored in 3 different places" }], template: "How might we help {user} {need} so that {goal}? (Insight from interviews: {cause}.)" },
        record: { title: "Interview summary", cols: ["Question", "Common answers", "Need discovered"], rows: 4 },
        reflect: ["Did interviews change your idea of what the problem was?", "Why should a problem statement avoid naming a solution?"]
      },
      worksheet: [
        { type: "match", title: "Design thinking stages", pairs: [["Empathise", "Interview and observe users"], ["Define", "Write a How-might-we statement"], ["Ideate", "Brainstorm many ideas"], ["Prototype", "Build a quick model"], ["Test", "Try it with users and improve"]] },
        { type: "sort", title: "Good interview question?", cats: ["Good (open, safe)", "Avoid (closed or sensitive)"], items: [["Tell me about the last time you lost something at school.", 0], ["Do you like the library? (yes/no)", 1], ["How much money does your family earn?", 1], ["What is the hardest part of lunchtime for you?", 0], ["What medical conditions do you have?", 1], ["If you could change one thing about the corridor, what would it be?", 0]] },
        { type: "short", title: "Fix the problem statement", items: ["Rewrite this so it focuses on the need, not a solution: “How might we build an AI robot to pick up litter?”"], lines: 3 }
      ],
      mcq: [
        { q: "What is the FIRST stage of design thinking?", o: ["Prototype", "Empathise", "Test", "Sell"], a: 1, why: "Understand users before designing." },
        { q: "Which is the best problem statement?", o: ["How might we build an app?", "How might we help students return books quickly so they have more time at lunch?", "Make a robot", "Libraries are bad"], a: 1, why: "It names user, need and goal without forcing a solution." },
        { q: "A prototype is…", o: ["The final expensive product", "A quick, simple model for testing", "A survey", "A type of AI"], a: 1, why: "Prototypes are cheap ways to test ideas." },
        { q: "Which interview question should be avoided?", o: ["What’s the hardest part of your morning?", "What is your family’s income?", "Tell me about using the library.", "What would make lunch better?"], a: 1, why: "Avoid sensitive personal topics." },
        { q: "At which stage can AI be most helpful for brainstorming?", o: ["Ideate", "Empathise", "None", "Only Test"], a: 0, why: "AI can quickly generate many ideas, which you then evaluate." }
      ],
      challenge: { t: "Problem tree", p: "Draw a problem tree: the problem is the trunk, causes are roots, effects are branches. Use it for your school problem. Which root cause is the best one to tackle?" },
      remember: ["Start with people and the problem, not the technology.", "Empathise → Define → Ideate → Prototype → Test.", "“How might we…” = user + need + goal."]
    },
    /* 3 */
    {
      title: "Data, Patterns and Evidence", bigQuestion: "What can data tell us, and what can’t it?", time: "2 sessions",
      goals: ["Understand datasets: rows, columns, labels and missing values.", "Make a chart and find patterns.", "Know that data shows patterns but doesn’t explain causes by itself."],
      story: { title: "Case file: The book-borrowing mystery", text: "The class tracked library books borrowed each week. 📊 Week 5 dropped to almost nothing! Someone said, <i>“Students stopped liking reading!”</i> But the librarian checked her calendar: <b>week 5 was exam week</b>. The data showed a <b>pattern</b>; the explanation needed <b>more evidence</b>. And week 4’s number was <b>missing</b> because the record sheet got lost." },
      learn: [
        { h: "Data and datasets", p: "<p><b>Data</b> is collected information. A <b>dataset</b> is an organised collection of examples, usually in a table:</p><ul><li>➡️ Each <b>row</b> is one example (one week, one plant, one survey answer).</li><li>⬇️ Each <b>column</b> is one feature (date, height, colour, number of books).</li><li>🏷️ A <b>label</b> is the answer column we may want an AI to predict.</li><li>❓ A <b>missing value</b> is an empty cell where data wasn’t recorded.</li></ul>" },
        { h: "Patterns and charts", p: "<p>Charts help us see <b>patterns</b>: trends going up or down, peaks, dips and outliers (unusual values). But a pattern is not an explanation. Two things happening together doesn’t mean one <b>causes</b> the other.</p>", analogy: "Ice-cream sales and sunburns both go up in summer. Ice cream doesn’t cause sunburn; hot sunny weather causes both!" },
        { h: "Good data is relevant and representative", p: "<ul><li><b>Relevant:</b> it actually relates to your question.</li><li><b>Representative:</b> it includes all the groups and situations you care about. Surveying only the football team about “favourite sport” isn’t representative of the whole school!</li><li><b>Complete:</b> few missing values, and you know why values are missing.</li><li><b>Private:</b> avoid collecting personal or sensitive information.</li></ul>" }
      ],
      diagram: { type: "grid", title: "Anatomy of a dataset", cols: ["Week (row)", "Books borrowed", "Weather", "Event"], rows: [["Week 1", "42", "Sunny", "—"], ["Week 2", "38", "Rainy", "—"], ["Week 3", "45", "Rainy", "Book fair"], ["Week 4", "?", "Sunny", "—"], ["Week 5", "12", "Sunny", "Exams"]], marks: { "3,1": "lo", "4,1": "lo", "2,1": "hi" }, caption: "Rows = examples (weeks). Columns = features. The “?” is a missing value. The low value in week 5 has an explanation in another column." },
      diagram2: { type: "bars", title: "Books borrowed per week", data: [["Wk 1", 42], ["Wk 2", 38], ["Wk 3", 45], ["Wk 4", null], ["Wk 5", 12], ["Wk 6", 40]], caption: "The chart shows a dip in week 5 and a missing value in week 4. The chart alone can’t tell you WHY." },
      examples: [
        { i: "🌦️", t: "Weather", p: "Weather stations record temperature, rain and wind every hour, creating huge datasets.", how: "Data for prediction" },
        { i: "🏏", t: "Sports analytics", p: "Cricket teams analyse data on every ball bowled to plan strategy.", how: "Finding patterns" },
        { i: "🦠", t: "Public health", p: "Health agencies track illness patterns to spot outbreaks early.", how: "Trends + evidence" },
        { i: "🛒", t: "Shops", p: "Stores look at sales data to decide what to stock, but must protect customer privacy.", how: "Data + privacy" }
      ],
      dyk: "Every day, people create enormous amounts of data, far more than the world produced in entire decades before the internet.",
      keywords: [["Dataset", "An organised collection of examples, usually a table."], ["Row / column", "One example / one feature of every example."], ["Feature", "A measurable property, like height or colour."], ["Missing value", "A gap where data wasn’t recorded."], ["Representative", "Including all the groups and situations that matter."], ["Correlation vs. causation", "Things happening together vs. one actually causing the other."]],
      lab: {
        title: "Data Detective: Chart & Investigate", time: "45 min", kind: "Screen + discussion", group: "Pairs",
        goal: "Build a live chart from a dataset, find a missing value and discuss how it affects conclusions.",
        steps: ["Look at the dataset in the lab below. Which value is missing?", "Watch the chart and statistics update. What is the average with the missing value left out?", "Try filling the missing value with 0, then with 40. How does the average change? Which is more honest?", "Identify the lowest week. Write two possible explanations and what evidence you would need.", "Discuss: should you guess a missing value, or report that it is missing?"],
        widget: { type: "dataChart", title: "Live dataset → chart", intro: "Edit any number and watch the chart update. Leave a cell empty to make it a missing value.", cols: ["Week", "Books borrowed"], rows: [["Wk 1", 42], ["Wk 2", 38], ["Wk 3", 45], ["Wk 4", ""], ["Wk 5", 12], ["Wk 6", 40], ["Wk 7", 44]] },
        record: { title: "My findings", cols: ["Question", "My answer"], rows: [["Average (missing left out)"], ["Average (missing = 0)"], ["Lowest week & possible reason"], ["Evidence I’d need"]] },
        reflect: ["Why does replacing a missing value with 0 give a misleading average?", "What data would you collect to explain the dip?"],
        lookFor: "Students see that filling with 0 lowers the average unfairly; reporting “missing” is more honest. They separate pattern (dip) from cause (needs evidence)."
      },
      worksheet: [
        { type: "fill", title: "Dataset vocabulary", items: [["Each ___ in a dataset is one example.", "row"], ["Each ___ is one feature.", "column"], ["An empty cell is a ___ value.", "missing"], ["Data that includes all important groups is ___.", "representative"]] },
        { type: "tf", title: "Correlation or causation?", items: [["If two things happen together, one must cause the other.", false], ["A chart can show a pattern without explaining why.", true], ["Surveying only the chess club represents the whole school.", false], ["Missing values can change the conclusions we draw.", true]] },
        { type: "short", title: "Design a dataset", items: ["Design a small, non-sensitive dataset to investigate “Which plants grow fastest in our school garden?” List the columns (features) you would record.", "Explain one way your data might be unrepresentative."], lines: 3 }
      ],
      mcq: [
        { q: "In a dataset table, each row usually represents…", o: ["One feature", "One example", "The label name", "A chart"], a: 1, why: "Rows are examples; columns are features." },
        { q: "Ice-cream sales and sunburn rise together. This shows…", o: ["Ice cream causes sunburn", "Correlation, possibly caused by a third factor (sunny weather)", "Sunburn causes ice cream", "Nothing"], a: 1, why: "Correlation is not causation." },
        { q: "Replacing a missing value with 0 can…", o: ["Make the average misleadingly low", "Always fix the data", "Make data private", "Remove all errors"], a: 0, why: "A fake 0 pulls the average down." },
        { q: "Which dataset is most representative of a school’s favourite sports?", o: ["Only the football team", "A random sample from every class", "Only teachers", "Only Class 6"], a: 1, why: "Random samples from all groups represent the population better." },
        { q: "Which should NOT be collected in a class dataset?", o: ["Number of books borrowed", "Plant heights", "Classmates’ medical records", "Daily temperature"], a: 2, why: "Sensitive personal data must be avoided." }
      ],
      challenge: { t: "Misleading chart", p: "Charts can mislead, e.g. by starting the y-axis at 35 instead of 0. Draw the same data two ways (honest and misleading) and explain the difference." },
      remember: ["Datasets: rows = examples, columns = features, labels = answers.", "Charts show patterns; explanations need more evidence.", "Good data is relevant, representative, complete and private."]
    },
    /* 4 */
    {
      title: "How Machine Learning Models Are Trained", bigQuestion: "What really happens when a machine “learns”?", time: "2–3 sessions", mood: "think",
      goals: ["Explain labelled data, training and test sets.", "Understand generalisation and why unbalanced data causes failures.", "Train and test a real k-nearest-neighbour model."],
      story: { title: "Case file: The model that was afraid of the dark", text: "A team trained a model to recognise bicycles using 5,000 photos, almost all taken on <b>bright sunny days</b>. 🚲☀️ It scored 98% in testing… on sunny photos. At dusk, it failed again and again. It hadn’t “understood” bicycles; its training examples just <b>didn’t cover enough situations</b>. The fix: add photos taken at night, in rain, and from different angles." },
      learn: [
        { h: "Machine learning in one sentence", p: "<p><b>Machine learning (ML)</b> is a way of building AI where a computer <b>learns patterns from examples</b> instead of following rules written by a programmer.</p>" },
        { h: "Labelled data, features and the model", p: "<p>In <b>supervised learning</b>, every training example has <b>features</b> (inputs like size, colour, shape) and a <b>label</b> (the expected answer, like “cat” or “dog”). Training adjusts the model’s internal settings so its predictions match the labels as closely as possible.</p>" },
        { h: "Training set vs. test set", p: "<p>We split the data:</p><ul><li>🏋️ <b>Training set</b> (e.g. 70–80%): the model learns from these.</li><li>🧪 <b>Test set</b> (e.g. 20–30%): kept <b>separate</b>, used only to check performance on unseen examples.</li></ul><p>If you test on the same examples you trained on, it’s like giving students the exact exam questions to memorise. A high score wouldn’t prove they understand!</p>", analogy: "Training data is homework practice; test data is the surprise quiz. The quiz shows whether learning generalises." },
        { h: "Generalisation and its enemies", p: "<p><b>Generalisation</b> means working well on new, unseen examples. Enemies of generalisation:</p><ul><li>📉 <b>Too little data:</b> not enough examples to learn real patterns.</li><li>⚖️ <b>Unbalanced data:</b> lots of one class, very few of another.</li><li>🌗 <b>Missing situations:</b> only sunny photos, only one accent, only one age group.</li></ul>" },
        { h: "How k-nearest-neighbours (k-NN) works", p: "<p>One simple ML method: to classify a new example, find the <b>k</b> closest training examples and take a <b>vote</b>. If 2 of the 3 nearest neighbours are 🍊 oranges, predict 🍊. You’ll train this exact model in the lab!</p>" }
      ],
      diagram: { type: "flow", title: "The machine-learning pipeline", steps: [{ i: "🗃️", t: "Dataset", s: "labelled examples" }, { i: "✂️", t: "Split", s: "train 70% / test 30%" }, { i: "🏋️", t: "Train", s: "learn patterns" }, { i: "🧪", t: "Test", s: "unseen examples" }, { i: "📊", t: "Evaluate", s: "accuracy, errors" }, { i: "🔁", t: "Improve", s: "better/more data" }] },
      diagram2: { type: "scatter", title: "k-NN: classify by nearest neighbours", xLabel: "Size →", yLabel: "Orange-ness of colour →", classes: [{ i: "🍎", t: "apple" }, { i: "🍊", t: "orange" }], points: [[2, 2, 0], [3, 1.5, 0], [2.5, 3, 0], [4, 2.5, 0], [3.5, 3.5, 0], [6, 7, 1], [7, 8, 1], [6.5, 6, 1], [8, 7.5, 1], [7.5, 8.8, 1], [5.5, 8, 1]], test: [[4.8, 5.2], [3, 2.2]], line: [1.5, 8.5, 8.5, 1.5], caption: "Each fruit is placed by its features. A new example (❓) is labelled by its nearest neighbours. The line shows roughly where the model switches its answer." },
      examples: [
        { i: "📧", t: "Spam detection", p: "Trained on millions of emails labelled spam/not spam; tested on new emails.", how: "Supervised learning" },
        { i: "🌾", t: "Crop disease", p: "Models trained on leaf photos from many regions, seasons and cameras generalise better.", how: "Variety for generalisation" },
        { i: "🎤", t: "Speech recognition", p: "Systems improved for more people once trained on more accents and ages.", how: "Representative data" },
        { i: "🚗", t: "Self-driving research", p: "Cars are tested in rain, fog and night, not just sunny days.", how: "Testing new situations" }
      ],
      dyk: "Testing on your training data is such a common mistake that ML experts have a name for it: “data leakage”.",
      keywords: [["Machine learning", "Building AI that learns patterns from examples."], ["Supervised learning", "Learning from examples that have labels."], ["Training set / test set", "Data used to learn / separate data used to check."], ["Generalisation", "Performing well on new, unseen examples."], ["Unbalanced data", "Far more examples of some classes than others."], ["k-NN", "Classifies by a vote of the k nearest training examples."]],
      lab: {
        title: "Train & Test a Real ML Model", time: "50 min", kind: "Screen + unplugged cards", group: "Pairs",
        goal: "Train a k-nearest-neighbour classifier, measure test accuracy and see what unbalanced data does.",
        materials: ["Training/test card set (unplugged warm-up)"],
        steps: ["<b>Unplugged warm-up:</b> sort the picture cards into a training pile and a test pile (about 70/30). Why must they be separate?", "On screen, load <b>Balanced data</b>. Press <b>Make test set</b>. Record the test accuracy.", "Try k = 1, 3 and 5. Which works best? Record results.", "Load <b>Unbalanced data</b> (very few 🍊). Make a test set. Compare accuracy for each class.", "Click to add more 🍊 training examples. Does the model improve for oranges?"],
        widget: {
          type: "knnLab", title: "k-NN classifier", xLabel: "Size →", yLabel: "Orange-ness →",
          classes: [{ i: "🍎", t: "apple", bg: "rgba(255,107,107,.18)" }, { i: "🍊", t: "orange", bg: "rgba(255,169,77,.25)" }],
          presets: {
            "Balanced data": [[2, 2, 0], [3, 1.5, 0], [2.5, 3, 0], [4, 2.5, 0], [3.5, 3.5, 0], [1.5, 4, 0], [4.5, 1.2, 0], [3, 4.5, 0], [5, 3.5, 0], [2, 1, 0], [6, 7, 1], [7, 8, 1], [6.5, 6, 1], [8, 7.5, 1], [7.5, 8.8, 1], [5.5, 8, 1], [8.5, 6, 1], [6, 9, 1], [7, 5.5, 1], [9, 8, 1], [4.8, 5.2, 0], [5.5, 5, 1]],
            "Unbalanced data": [[2, 2, 0], [3, 1.5, 0], [2.5, 3, 0], [4, 2.5, 0], [3.5, 3.5, 0], [1.5, 4, 0], [4.5, 1.2, 0], [3, 4.5, 0], [5, 3.5, 0], [2, 1, 0], [5.5, 5.5, 0], [6, 4.5, 0], [4.5, 6, 0], [6.5, 5.5, 0], [7, 8, 1], [8, 7.5, 1], [6.5, 6.5, 1]]
          }
        },
        record: { title: "Experiment log", cols: ["Dataset", "k", "Test accuracy", "🍎 correct", "🍊 correct"], rows: [["Balanced", "1"], ["Balanced", "3"], ["Balanced", "5"], ["Unbalanced", "3"], ["Unbalanced + my new 🍊", "3"]] },
        reflect: ["Why can overall accuracy look good even if one class is often wrong?", "How is this like the bicycle model that failed at night?"],
        lookFor: "Students notice orange accuracy drops with unbalanced data and recovers when more orange examples are added; they explain why train/test must be separate."
      },
      worksheet: [
        { type: "match", title: "ML vocabulary", pairs: [["Label", "The expected answer for an example"], ["Training set", "Examples the model learns from"], ["Test set", "Separate examples used to check the model"], ["Generalisation", "Working well on unseen examples"], ["Unbalanced data", "Many examples of one class, few of another"]] },
        { type: "tf", title: "True or False?", items: [["It’s fine to test a model on its training examples.", false, "That hides whether it generalises."], ["A model trained only on bright photos may fail in dim light.", true], ["More varied data usually improves generalisation.", true], ["A model “understands” objects the way people do.", false]] },
        { type: "short", title: "Predict the failure", items: ["A voice model is trained only on adult voices. Predict how it might fail, and suggest a fix.", "Explain in your own words why training and test data must be separate."], lines: 3 }
      ],
      mcq: [
        { q: "Why must training and test data be separate?", o: ["To save space", "To check the model works on unseen examples", "Tests are optional", "Because labels differ"], a: 1, why: "Separate test data measures generalisation honestly." },
        { q: "A model trained mostly on sunny photos fails at night because…", o: ["It is afraid of the dark", "Its training data didn’t cover enough situations", "Night photos are illegal", "It needs a torch"], a: 1, why: "Missing situations in training lead to poor generalisation." },
        { q: "In k-NN with k = 3, a new point’s nearest neighbours are 🍊🍊🍎. Prediction?", o: ["🍎", "🍊", "Both", "Neither"], a: 1, why: "Majority vote: 2 oranges vs 1 apple." },
        { q: "Labelled data means…", o: ["Data with stickers", "Each example includes the expected answer", "Data without features", "Encrypted data"], a: 1, why: "Labels are the answers used in supervised learning." },
        { q: "With unbalanced data, a model may…", o: ["Perform poorly on the rare class", "Always be perfect", "Refuse to train", "Delete data"], a: 0, why: "Few examples of a class means weak patterns for it." }
      ],
      challenge: { t: "Break the model", p: "In the k-NN lab, try to create a dataset where k = 1 gets a worse test accuracy than k = 5. Explain why a single neighbour can be misleading (hint: noisy points)." },
      remember: ["ML learns patterns from labelled examples.", "Train on one set, test on a separate set to measure generalisation.", "Too little, unbalanced or narrow data causes failures."]
    },
    /* 5 */
    {
      title: "Predictions, Accuracy and Fairness", bigQuestion: "Can a model be 90% accurate and still be unfair?", time: "2 sessions",
      goals: ["Calculate accuracy from a test.", "Understand false positives and false negatives.", "Discover how overall accuracy can hide unfair errors for a group."],
      story: { title: "Case file: The recycling sorter", text: "The eco-club tested a smart bin that sorts <b>recycling</b> from <b>rubbish</b>. Overall it was 80% accurate. 🎉 But when they looked closer, it got <b>every plastic bottle right</b> and kept putting <b>clean paper</b> in the rubbish! Paper was a smaller group in the test, so the overall score hid the problem. <b>One number isn’t the whole story.</b>" },
      learn: [
        { h: "A prediction is not a guarantee", p: "<p>A model’s prediction is its <b>best guess</b> based on patterns. It may come with a confidence score, but even “95% confident” can be wrong. We measure models with <b>tests</b>.</p>" },
        { h: "Accuracy", p: "<p><b>Accuracy = correct predictions ÷ total predictions.</b> If a model gets 16 out of 20 right, accuracy = 16 ÷ 20 = 80%. Accuracy is useful, but only for that particular test, and it can hide important details.</p>" },
        { h: "Two kinds of mistakes", p: "<ul><li>🚩 <b>False positive:</b> the model says “yes” when the answer is really “no” (it flags clean paper as rubbish).</li><li>🙈 <b>False negative:</b> the model says “no” when the answer is really “yes” (it misses a recyclable bottle).</li></ul><p>Which is worse depends on the situation. A smoke alarm with false positives is annoying; one with false negatives is <b>dangerous</b>.</p>", analogy: "A goalkeeper who dives at every ball (false positives) vs one who never dives (false negatives). Neither is great. It depends on the match!" },
        { h: "The confusion matrix", p: "<p>A <b>confusion matrix</b> is a table that counts correct answers and each kind of mistake. It shows <i>where</i> a model gets confused.</p>" },
        { h: "Fairness: look at groups", p: "<p>Always check accuracy <b>for each group</b>, not just overall. If one group is smaller or under-represented in the training data, the model may do worse for it, and the overall number can hide this. That can disadvantage real people: for example, a face-unlock system that works less well for some skin tones, or a voice assistant that struggles with certain accents.</p>" }
      ],
      diagram: { type: "grid", title: "Confusion matrix: recycling sorter", cols: ["", "AI said ♻️ Recycle", "AI said 🗑️ Rubbish"], rows: [["Really ♻️ Recycle", "✅ 10 correct", "🙈 4 false negatives"], ["Really 🗑️ Rubbish", "🚩 0 false positives", "✅ 6 correct"]], marks: { "0,1": "hi", "1,2": "hi", "0,2": "lo", "1,1": "lo" }, caption: "Accuracy = (10 + 6) ÷ 20 = 80%. But all 4 mistakes were recyclable paper put in the rubbish. Per-group checks reveal this." },
      diagram2: { type: "bars", title: "Accuracy by group (same model)", data: [["Overall", 80], ["Plastic", 100], ["Cans", 100], ["Paper", 33]], caption: "The overall score looks fine, but paper items are mostly wrong. Unfair errors hide inside averages." },
      examples: [
        { i: "🔥", t: "Smoke alarms", p: "Designed to accept some false alarms so they almost never miss a real fire.", how: "Choosing which error matters more" },
        { i: "🩺", t: "Medical screening", p: "Screening tests aim for few false negatives; follow-up tests check positives.", how: "Error trade-offs" },
        { i: "📱", t: "Face unlock", p: "Researchers found some face systems were less accurate for certain groups, leading to improvements.", how: "Per-group fairness" },
        { i: "📧", t: "Spam filters", p: "A false positive can hide an important email from your teacher.", how: "Cost of mistakes" }
      ],
      dyk: "In 2018, a well-known study called “Gender Shades” showed some commercial face-analysis systems had much higher error rates for darker-skinned women than for lighter-skinned men, prompting companies to improve their systems.",
      keywords: [["Accuracy", "Correct predictions ÷ total predictions."], ["False positive", "Predicting “yes” when the true answer is “no”."], ["False negative", "Predicting “no” when the true answer is “yes”."], ["Confusion matrix", "A table counting correct predictions and each type of error."], ["Fairness", "Making sure a system works well for all groups and doesn’t disadvantage some."]],
      lab: {
        title: "Audit the Recycling Sorter", time: "45 min", kind: "Screen + maths", group: "Pairs",
        goal: "Count predictions into a confusion matrix, calculate accuracy and uncover hidden unfairness.",
        steps: ["Look at the 20 test items. Each shows the truth and what the AI said.", "Count and fill in the confusion matrix. Press <b>Check my counts</b>.", "Read the overall accuracy and the accuracy for each material group.", "Which group is disadvantaged? What might have caused it?", "Write two recommendations to make the sorter fairer."],
        widget: { type: "confusion", title: "Recycling sorter audit", intro: "Each card shows an item, its true category and the AI’s prediction.", labels: ["♻️ Recycle", "🗑️ Rubbish"], items: [["🧴 bottle", 0, 0, "Plastic"], ["🧴 bottle", 0, 0, "Plastic"], ["🧴 bottle", 0, 0, "Plastic"], ["🧴 bottle", 0, 0, "Plastic"], ["🥫 can", 0, 0, "Cans"], ["🥫 can", 0, 0, "Cans"], ["🥫 can", 0, 0, "Cans"], ["🥫 can", 0, 0, "Cans"], ["📄 clean paper", 0, 1, "Paper"], ["📄 clean paper", 0, 1, "Paper"], ["📰 newspaper", 0, 0, "Paper"], ["📦 cardboard", 0, 0, "Paper"], ["📄 clean paper", 0, 1, "Paper"], ["📄 notebook page", 0, 1, "Paper"], ["🍌 banana peel", 1, 1, "Food"], ["🍎 apple core", 1, 1, "Food"], ["🧻 used tissue", 1, 1, "Paper"], ["🍕 greasy box", 1, 1, "Paper"], ["🍌 banana peel", 1, 1, "Food"], ["🥡 food tray", 1, 1, "Food"]], insight: "Paper items are mostly misclassified even though overall accuracy is 80%. Maybe the training data had few photos of clean paper, or paper looked like tissues. Fix: collect more varied paper examples and report accuracy per group." },
        record: { title: "My audit report", cols: ["Measure", "Value"], rows: [["Overall accuracy"], ["Group with lowest accuracy"], ["Most common error type"], ["Recommendation 1"], ["Recommendation 2"]] },
        reflect: ["Would you approve this sorter for the whole school? Why?", "Who decides which mistake is worse?"]
      },
      worksheet: [
        { type: "fill", title: "Calculate", items: [["A model gets 18 of 20 right. Accuracy = ___%.", "90"], ["A model gets 15 of 25 right. Accuracy = ___%.", "60"], ["A smoke alarm beeps when there is no fire. This is a false ___.", "positive"], ["A test misses a real illness. This is a false ___.", "negative"]] },
        { type: "sort", title: "False positive or false negative?", cats: ["False positive", "False negative"], items: [["Spam filter blocks your teacher’s email", 0], ["Spam filter lets a scam email into your inbox", 1], ["Face unlock opens for a stranger", 0], ["Face unlock doesn’t open for the owner", 1], ["Rain predicted, but it stays sunny", 0], ["No rain predicted, but it pours", 1]] },
        { type: "short", title: "Which mistake matters more?", items: ["For a school fire alarm, which is worse: a false positive or a false negative? Explain.", "Why should we check accuracy for each group, not just overall?"], lines: 3 }
      ],
      mcq: [
        { q: "A model gets 45 of 50 predictions correct. Accuracy?", o: ["45%", "90%", "50%", "95%"], a: 1, why: "45 ÷ 50 = 0.9 = 90%." },
        { q: "A spam filter blocks a real email from your teacher. This is…", o: ["A false negative", "A false positive", "Correct", "A label"], a: 1, why: "It said “spam” (positive) when it wasn’t." },
        { q: "How can a model with high overall accuracy still be unfair?", o: ["It can’t", "It may perform badly for a smaller group, hidden by the average", "Accuracy is always fair", "Only if it’s slow"], a: 1, why: "Averages can hide poor performance for some groups." },
        { q: "A confusion matrix shows…", o: ["Only the overall score", "Counts of correct predictions and each type of error", "Training time", "The model’s code"], a: 1, why: "It reveals where the model gets confused." },
        { q: "For a smoke alarm, which error is more dangerous?", o: ["False positive (beeps with no fire)", "False negative (silent during a fire)", "Both equal", "Neither"], a: 1, why: "Missing a real fire can put lives at risk." }
      ],
      challenge: { t: "Design the trade-off", p: "You’re designing a model that flags library books that might be damaged. Would you rather have more false positives or more false negatives? Justify your answer considering librarians’ time and students’ experience." },
      remember: ["Accuracy = correct ÷ total, for that test only.", "False positives and false negatives have different costs.", "Check accuracy per group. Averages can hide unfairness."]
    },
    /* 6 */
    {
      title: "Generative AI and Creativity", bigQuestion: "How can AI boost creativity without replacing it?", time: "2 sessions",
      goals: ["Understand how generative AI creates new text, images and audio.", "Evaluate AI ideas against project criteria.", "Create original work with a fact-check list and clear permissions."],
      story: { title: "Case file: The water-saving campaign", text: "The class asked AI for campaign ideas to save water. It suggested: <i>“1. A ‘Turn off the tap’ superhero. 2. A school water-use leaderboard. 3. Showers shorter than 30 seconds.”</i> 💧 Idea 3 was unrealistic. Idea 1 was fun but generic. The class <b>combined</b> ideas 1 and 2, checked the water facts with the municipal website and designed an <b>original</b> mascot called “Drip Detective”. The AI sparked; the students created." },
      learn: [
        { h: "What is generative AI?", p: "<p><b>Generative AI</b> creates <b>new</b> content (text, images, audio, video or code) based on patterns learned from huge amounts of training data. A text generator predicts likely next words; an image generator builds a picture that matches your description.</p>" },
        { h: "Generative ≠ knowing", p: "<p>Generated text can sound expert but contain <b>factual errors</b> or <b>invented details</b>. Generated images can look real but show <b>things that never happened</b>. Generation is about producing <i>plausible</i> content, not <i>true</i> content.</p>", analogy: "Generative AI is like an extremely well-read improviser. It can make up a convincing speech on any topic, but improvisation isn’t research." },
        { h: "Four checks for generative work", p: "<ul><li>🔎 <b>Factual accuracy:</b> verify every claim.</li><li>✨ <b>Originality:</b> is the final product your own creative work? Did you transform the ideas?</li><li>©️ <b>Permissions:</b> are you allowed to use it? Does it copy someone’s style, characters or work too closely?</li><li>🎭 <b>Misleading risk:</b> could someone believe a generated image or quote is real? Label it.</li></ul>" },
        { h: "Using AI well in creative work", p: "<p>Use AI for <b>ideation</b> (many ideas quickly) and <b>prototyping</b> (rough drafts). Then apply <b>criteria</b> to choose, and add your own research, voice and design. Keep a record of what came from AI.</p>" }
      ],
      diagram: { type: "flow", title: "Creative workflow with AI", steps: [{ i: "🎯", t: "Brief & criteria", s: "goal, audience, rules" }, { i: "🤖", t: "AI ideates", s: "many rough ideas" }, { i: "⚖️", t: "Evaluate", s: "score vs criteria" }, { i: "🎨", t: "Create", s: "original, student-made" }, { i: "🔎", t: "Check", s: "facts, permissions, labels" }] },
      diagram2: { type: "grid", title: "Scoring AI ideas against criteria (1–5)", cols: ["Idea", "Realistic", "Engaging", "Evidence-based", "Total"], rows: [["Tap superhero", "5", "4", "2", "11"], ["Water leaderboard", "4", "4", "5", "13"], ["30-second showers", "1", "2", "2", "5"], ["Combined: Drip Detective + leaderboard", "4", "5", "5", "14"]], marks: { "3,4": "win", "2,4": "lo" }, caption: "Criteria turn “I like it” into a fair, explainable choice. The best option was a human combination of AI ideas." },
      examples: [
        { i: "🎮", t: "Game design", p: "Designers use AI to generate rough level ideas, then hand-craft the final levels.", how: "Ideation" },
        { i: "🏛️", t: "Architecture", p: "Architects explore many building shapes with generative tools before engineers check safety.", how: "Prototyping + checking" },
        { i: "🎵", t: "Music", p: "Musicians sometimes use AI for a melody seed, then compose and perform the piece.", how: "Spark, not replacement" },
        { i: "📢", t: "Campaigns", p: "Health campaigns test slogans with audiences before launching.", how: "Criteria + testing" }
      ],
      dyk: "Courts and copyright offices in several countries have been debating whether purely AI-generated works can be protected by copyright, and many have said significant human creativity is needed.",
      keywords: [["Generative AI", "AI that creates new text, images, audio, video or code."], ["Plausible", "Sounds or looks believable, but may not be true."], ["Criteria", "Standards used to judge and compare options."], ["Originality", "The quality of being new and your own."], ["Permission", "Being allowed to use someone’s work."]],
      lab: {
        title: "Idea Arena: Judge the AI’s Ideas", time: "45 min", kind: "Screen + design", group: "Teams of 3",
        goal: "Compare AI-generated campaign ideas using criteria, then design an original campaign with a fact-check list.",
        steps: ["Set your criteria (e.g. realistic, engaging, evidence-based, low-cost).", "Use the decision matrix below to score three AI ideas for a water-saving campaign.", "Change a criterion’s importance. Does the winner change?", "Combine and transform the best ideas into an original campaign design.", "Make a fact-check list for every claim on your poster and verify it."],
        widget: { type: "decisionMatrix", title: "Idea scoring matrix", options: ["Tap superhero mascot", "School water leaderboard", "30-second shower challenge"], criteria: ["Realistic", "Engaging", "Evidence-based", "Low cost"], weights: [3, 3, 3, 2], scores: [[5, 4, 2, 5], [4, 4, 5, 3], [1, 2, 2, 5]] },
        record: { title: "Fact-check list", cols: ["Claim on our poster", "Source", "Verified ✔/✘"], rows: 3 },
        reflect: ["Which parts of your final design are original?", "How would you label any AI-generated elements?"]
      },
      worksheet: [
        { type: "match", title: "Four checks", pairs: [["Factual accuracy", "Verify every claim"], ["Originality", "Transform ideas into your own work"], ["Permissions", "Make sure you’re allowed to use it"], ["Misleading risk", "Label generated content so nobody is fooled"]] },
        { type: "tf", title: "True or False?", items: [["Generative AI only produces true information.", false], ["AI is useful for producing many rough ideas quickly.", true], ["A realistic generated photo should be labelled as AI-made.", true], ["Copying an artist’s characters with AI is always fine.", false]] },
        { type: "short", title: "Transform an idea", items: ["AI suggests “a poster saying SAVE WATER”. Transform it into an original, engaging campaign idea. Explain what you changed and why."], lines: 5 }
      ],
      mcq: [
        { q: "Generative AI…", o: ["Only sorts data", "Creates new content from learned patterns", "Is always factual", "Can’t make images"], a: 1, why: "It generates text, images, audio and more." },
        { q: "“Plausible” means…", o: ["Definitely true", "Believable, but not necessarily true", "Illegal", "Original"], a: 1, why: "Generated content is often plausible, not guaranteed true." },
        { q: "Why use criteria to compare AI ideas?", o: ["To make choices fair and explainable", "To make AI faster", "Criteria are not useful", "To copy ideas"], a: 0, why: "Criteria turn opinions into reasoned decisions." },
        { q: "A realistic AI image of a real event that never happened should…", o: ["Be shared as real", "Not be created or be clearly labelled, considering harm", "Be printed in the newspaper", "Be hidden"], a: 1, why: "Unlabelled realistic fakes can mislead people." },
        { q: "What makes AI-assisted creative work original?", o: ["Copying the AI output", "Transforming ideas with your own research, voice and design", "Using a longer prompt", "Adding a filter"], a: 1, why: "Human transformation and decisions create originality." }
      ],
      challenge: { t: "Style ethics", p: "Discuss: is it fair to ask an AI to create art “in the style of” a living artist? Consider the artist, the user and the audience. Write your conclusion with reasons." },
      remember: ["Generative AI creates plausible new content, not guaranteed truth.", "Use it for ideation and prototypes; evaluate with criteria.", "Check facts, originality, permissions and misleading risk."]
    },
    /* 7 */
    {
      title: "Automation and AI Agents", bigQuestion: "What happens when AI can take actions, not just answer?", time: "2 sessions",
      goals: ["Distinguish automation, chatbots and AI agents.", "Draw a flowchart for an automated process.", "Decide which steps need human approval (guardrails)."],
      story: { title: "Case file: The over-eager library helper", text: "A school tested an AI <b>library helper agent</b>. It could answer questions about opening hours using an approved information sheet. 📚 Then someone suggested: <i>“Let it send overdue reminders automatically!”</i> In the test sandbox, the agent misread a list and drafted reminders to <b>every student</b>, including those with no books! Luckily a librarian had to <b>approve</b> messages first. <b>Guardrails and human oversight saved the day.</b>" },
      learn: [
        { h: "Automation", p: "<p><b>Automation</b> means using technology to perform a sequence of tasks with little human effort. A washing machine program, an automatic school bell or a rule like “if a form is submitted, send a thank-you email” are automations. Many follow <b>fixed rules</b>. No AI is needed.</p>" },
        { h: "Chatbot vs. AI agent", p: "<ul><li>💬 A <b>chatbot</b> responds to your messages. It talks.</li><li>🤖 An <b>AI agent</b> uses a model, instructions and sometimes <b>tools</b> (search, calendar, email, databases) to work toward a <b>goal</b> in <b>multiple steps</b>. It plans and acts.</li></ul><p>Not every chatbot is an agent. An agent might: read a request → plan steps → look something up → draft a message → (ask for approval) → send it.</p>", analogy: "A chatbot is like a helpful guide at an information desk. An agent is like an assistant who can also make phone calls and book things for you, so you’d want to check before they spend your money!" },
        { h: "Boundaries and human oversight", p: "<p>Because agents can <b>act</b>, mistakes can have real effects. Good agent design includes:</p><ul><li>🧱 <b>Boundaries:</b> what the agent is allowed and not allowed to do (read opening hours ✔, change student records ✘).</li><li>⏸️ <b>Human approval</b> before risky actions (sending messages, deleting, spending, changing records).</li><li>📜 <b>Logs:</b> a record of what the agent did, so humans can review.</li><li>🛑 <b>Stop button:</b> a way to halt the agent.</li></ul>" }
      ],
      diagram: { type: "flow", title: "An AI agent at work (with a guardrail)", steps: [{ i: "🎯", t: "Goal", s: "“Remind students with overdue books”" }, { i: "🧠", t: "Plan", s: "break into steps" }, { i: "🔧", t: "Use tool", s: "read loans list" }, { i: "✍️", t: "Draft", s: "reminder messages" }, { i: "⏸️", t: "Human approval", s: "librarian checks", c: "#f59f00" }, { i: "📨", t: "Act", s: "send approved messages" }] },
      diagram2: { type: "compare", title: "Chatbot vs. AI agent", left: { i: "💬", t: "Chatbot", items: ["Answers messages", "One step at a time", "Doesn’t take actions", "Example: “When is the library open?”"] }, right: { i: "🤖", t: "AI agent", items: ["Works toward a goal", "Plans multiple steps", "Uses tools to take actions", "Needs boundaries & human approval"] } },
      examples: [
        { i: "🏭", t: "Factories", p: "Robots automate repetitive assembly; humans supervise quality and safety.", how: "Automation + oversight" },
        { i: "✈️", t: "Autopilot", p: "Aircraft autopilot automates flying, but pilots monitor and take control when needed.", how: "Human in the loop" },
        { i: "📅", t: "Scheduling assistants", p: "Some AI assistants can propose meeting times and draft invitations for a person to approve.", how: "Agent with approval" },
        { i: "🛒", t: "Online shopping", p: "Payment steps require confirmation so nothing is bought by accident.", how: "Approval before risky action" }
      ],
      dyk: "Engineers use the phrase “human in the loop” for systems where a person must review or approve key decisions.",
      keywords: [["Automation", "Technology performing a sequence of tasks automatically."], ["AI agent", "A system that uses a model, instructions and tools to work toward a goal in multiple steps."], ["Tool (for agents)", "Something an agent can use to act, like search, calendar or email."], ["Guardrail", "A boundary or check that keeps a system safe."], ["Human in the loop", "A person reviews or approves important steps."]],
      lab: {
        title: "Agent Control Room", time: "45 min", kind: "Screen + flowchart", group: "Pairs",
        goal: "Run a simulated AI agent with and without guardrails, then design a safe automated process.",
        steps: ["Choose a goal in the agent simulator. Run it with <b>Guardrails ON</b>. Approve or reject the risky steps.", "Run the same goal with <b>Guardrails OFF</b>. What went wrong?", "Draw a flowchart for a simple reminder process (e.g. homework reminders).", "Mark each step: 🟢 safe to automate or 🟠 needs adult approval.", "Write three boundaries for your agent: things it must never do."],
        widget: { type: "agentSim", title: "Agent simulator (safe sandbox)", intro: "This sandbox simulates an AI agent. Nothing is really sent or changed.", tasks: [{ goal: "Send reminders to students with overdue library books", steps: [{ t: "Understanding the goal: find overdue books and remind borrowers." }, { t: "Reading the loans list from the library database", tool: true }, { t: "Found 12 overdue loans. (⚠️ A formatting error makes it look like 320.)" }, { t: "Drafting a polite reminder message" }, { t: "Send 320 reminder messages to students", tool: true, risky: true, why: "The count looks wrong! A human should check the list first." }, { t: "Mark all reminded loans as “contacted” in the database", tool: true, risky: true, why: "Changing records needs authorised review." }] }, { goal: "Answer a parent’s question about library opening hours", steps: [{ t: "Understanding the question: opening hours on Saturday." }, { t: "Reading the approved information sheet", tool: true }, { t: "Found: Saturday 9 am – 12 pm." }, { t: "Drafting the answer: “The library is open 9 am–12 pm on Saturdays.”" }, { t: "Replying to the parent with the drafted answer", tool: true, risky: true, why: "External messages from school accounts should be approved." }] }, { goal: "Order new books for the library", steps: [{ t: "Checking which books students requested most" }, { t: "Searching an online bookshop for prices", tool: true }, { t: "Adding 40 books to the cart (₹18,000)" }, { t: "Pay ₹18,000 with the school card", tool: true, risky: true, why: "Spending money must always need human approval." }] }] },
        record: { title: "My automated process", cols: ["Step", "What happens", "🟢 Automate / 🟠 Approval", "Why"], rows: 5 },
        reflect: ["Which actions should an agent NEVER do without approval?", "Why is a log of agent actions useful?"],
        lookFor: "Students identify sending messages, changing records and spending money as needing approval, and explain the 320-message error."
      },
      worksheet: [
        { type: "sort", title: "Automation, chatbot or agent?", cats: ["Simple automation", "Chatbot", "AI agent"], items: [["School bell rings at 9:00 every day", 0], ["Answers “What’s the homework?” in a chat", 1], ["Plans a trip, searches trains and drafts bookings for approval", 2], ["Washing machine runs its cycle", 0], ["Explains photosynthesis when asked", 1], ["Reads emails, sorts them and drafts replies for a person to approve", 2]] },
        { type: "sort", title: "Automate or ask an adult?", cats: ["Safe to automate", "Needs adult approval"], items: [["Showing library opening hours", 0], ["Sending messages to all parents", 1], ["Changing a student’s grades", 1], ["Reminding me of my own homework", 0], ["Spending money on supplies", 1], ["Sorting my own notes into folders", 0]] },
        { type: "draw", title: "Flowchart", prompt: "Draw a flowchart for a homework-reminder process. Use ⬭ start/end, ▭ steps, ◇ decisions. Mark steps needing approval with 🟠.", height: 260 }
      ],
      mcq: [
        { q: "What makes an AI agent different from a chatbot?", o: ["It is more colourful", "It can plan multiple steps and use tools to act toward a goal", "It can’t use language", "Nothing"], a: 1, why: "Agents plan and take actions with tools." },
        { q: "Which action should require human approval?", o: ["Reading opening hours", "Sending messages to every student", "Showing a calendar", "Counting books"], a: 1, why: "Mass messaging can cause harm if wrong." },
        { q: "A guardrail is…", o: ["A fence on a road only", "A boundary or check that keeps a system safe", "A type of data", "A prompt"], a: 1, why: "Guardrails limit what systems can do or require checks." },
        { q: "An automatic school bell is an example of…", o: ["An AI agent", "Simple automation", "Generative AI", "A chatbot"], a: 1, why: "It follows a fixed rule. No AI needed." },
        { q: "“Human in the loop” means…", o: ["A human is trapped", "A person reviews or approves important steps", "No humans needed", "Humans write all code"], a: 1, why: "People oversee key decisions." }
      ],
      challenge: { t: "Agent rulebook", p: "Write a one-page rulebook for a school AI agent: its goal, allowed tools, forbidden actions, approval steps and how to stop it." },
      remember: ["Automation runs task sequences; many need no AI.", "AI agents plan and act with tools toward goals.", "Agents need boundaries, approvals, logs and a stop button."]
    },
    /* 8 */
    {
      title: "Decision-Making with AI", bigQuestion: "Can AI decide for me? Should it?", time: "2 sessions",
      goals: ["Use AI to organise options, criteria, pros and cons.", "Build a weighted decision matrix.", "See how values (weights) change decisions, and justify choices."],
      story: { title: "Case file: The energy-saving classroom", text: "Class 7B wanted to save energy. AI listed options: <b>LED bulbs</b>, <b>“lights off” monitors</b> and <b>solar panels</b>. ☀️ Solar sounded exciting! But when the class built a decision matrix with <b>cost</b>, <b>ease</b>, <b>safety</b> and <b>impact</b>, the student monitors scored highest: free, easy and safe. When they doubled the weight for “impact”, LEDs won instead. <b>The decision depended on what they valued most.</b>" },
      learn: [
        { h: "What AI can do in decisions", p: "<ul><li>📋 List <b>options</b> you might not have thought of.</li><li>⚖️ Suggest <b>criteria</b> and list <b>pros and cons</b>.</li><li>📑 Summarise <b>evidence</b> (which you must check!).</li></ul>" },
        { h: "What people must do", p: "<ul><li>🎯 Decide which <b>criteria</b> matter, and how much (weights).</li><li>🔎 <b>Check</b> the information.</li><li>💛 Consider <b>values</b> and <b>consequences</b> for people.</li><li>🙋 Take <b>responsibility</b> for the decision and explain it.</li></ul>" },
        { h: "The weighted decision matrix", p: "<p>A <b>decision matrix</b> compares options against criteria:</p><ol><li>List options (rows) and criteria (columns).</li><li>Score each option on each criterion (e.g. 1–5).</li><li>Give each criterion a <b>weight</b> (how important it is).</li><li>Total = sum of (score × weight). Highest total is the strongest option.</li></ol><p>Then <b>sanity-check</b>: does the result make sense? If not, maybe a criterion is missing.</p>", analogy: "Choosing a school club: one friend cares most about fun, another about learning, another about time. Same clubs, different weights, different “best” choice." }
      ],
      diagram: { type: "grid", title: "Weighted decision matrix: saving classroom energy", cols: ["Option", "Cost (×3)", "Ease (×2)", "Safety (×3)", "Impact (×2)", "Total"], rows: [["💡 LED bulbs", "3", "4", "5", "4", "9+8+15+8 = 40"], ["👀 Lights-off monitors", "5", "5", "5", "3", "15+10+15+6 = 46"], ["☀️ Solar panels", "1", "1", "4", "5", "3+2+12+10 = 27"]], marks: { "1,5": "win", "2,5": "lo" }, caption: "Each score is multiplied by its weight. Change the weights and the winner may change. That’s values in action." },
      diagram2: { type: "flow", title: "Responsible decision process", steps: [{ i: "🤖", t: "AI lists options", s: "and pros/cons" }, { i: "🎯", t: "People set criteria", s: "and weights" }, { i: "🔎", t: "Check evidence", s: "costs, facts" }, { i: "📊", t: "Score & total", s: "matrix" }, { i: "🧠", t: "Sanity check", s: "values, consequences" }, { i: "🙋", t: "Decide & explain", s: "take responsibility" }] },
      examples: [
        { i: "🏙️", t: "City planning", p: "Councils compare transport options by cost, pollution, safety and access before deciding.", how: "Multi-criteria decisions" },
        { i: "🏥", t: "Hospitals", p: "AI can summarise treatment research, but doctors and patients decide together.", how: "Human values" },
        { i: "🏫", t: "School trips", p: "Teachers weigh cost, safety, learning value and travel time.", how: "Weighted criteria" },
        { i: "🛒", t: "Buying a laptop", p: "Families compare price, battery, weight and reviews, each with different importance.", how: "Personal weights" }
      ],
      dyk: "Decision matrices are sometimes called “Pugh matrices” after engineer Stuart Pugh, who popularised them for comparing design concepts.",
      keywords: [["Option", "A possible choice."], ["Criterion (plural: criteria)", "A standard used to judge options."], ["Weight", "How important a criterion is."], ["Trade-off", "Giving up some of one thing to gain another."], ["Justify", "Give reasons for a decision."]],
      lab: {
        title: "The Decision Matrix Lab", time: "45 min", kind: "Screen + discussion", group: "Teams of 3",
        goal: "Build a weighted decision matrix and test how changing values changes the outcome.",
        steps: ["Look at the three options for making the classroom more energy-efficient.", "Discuss and adjust the scores (1–5) as a team. Use evidence where you can.", "Move the importance sliders. Find a setting where each option wins!", "Agree as a team on the weights you believe are fair. Record the winner.", "Write a 3-sentence justification of your choice, including one trade-off."],
        widget: { type: "decisionMatrix", title: "Energy-saving decision matrix", options: ["💡 LED bulbs", "👀 Lights-off monitors", "☀️ Solar panels"], criteria: ["Cost", "Ease", "Safety", "Impact"], weights: [3, 2, 3, 2], scores: [[3, 4, 5, 4], [5, 5, 5, 3], [1, 1, 4, 5]] },
        record: { title: "Weight experiments", cols: ["Weights (Cost/Ease/Safety/Impact)", "Winner", "Why it changed"], rows: 3 },
        reflect: ["Who should decide the weights in a real school decision?", "What could AI not know when suggesting these options?"]
      },
      worksheet: [
        { type: "fill", title: "Calculate a total", intro: "Scores: Cost 4, Ease 3, Impact 5. Weights: Cost ×2, Ease ×1, Impact ×3.", items: [["Cost: 4 × 2 = ___", "8"], ["Ease: 3 × 1 = ___", "3"], ["Impact: 5 × 3 = ___", "15"], ["Total = ___", "26"]] },
        { type: "table", title: "Build your own matrix", intro: "Choose a decision (e.g. a class trip destination). Add 3 options and 3 criteria.", cols: ["Option", "Criterion 1 (weight __)", "Criterion 2 (weight __)", "Criterion 3 (weight __)", "Total"], rows: 3 },
        { type: "short", title: "Justify", items: ["Explain your decision in 3 sentences. Include one trade-off you accepted."], lines: 4 }
      ],
      mcq: [
        { q: "In a weighted matrix, a criterion’s weight shows…", o: ["Its colour", "How important it is", "Its cost", "Its length"], a: 1, why: "Weights represent importance (values)." },
        { q: "Score 4 × weight 3 = ?", o: ["7", "12", "1", "43"], a: 1, why: "4 × 3 = 12." },
        { q: "Who should choose the criteria and weights?", o: ["Only the AI", "The people affected and responsible", "Nobody", "A random number"], a: 1, why: "Values and responsibility belong to people." },
        { q: "Changing weights changed the winner. This shows…", o: ["The matrix is broken", "Decisions depend on values and priorities", "AI is wrong", "Maths doesn’t work"], a: 1, why: "Different priorities lead to different choices." },
        { q: "A trade-off is…", o: ["Giving up some of one thing to gain another", "A type of AI", "A free gift", "A mistake"], a: 0, why: "E.g. accepting higher cost for more impact." }
      ],
      challenge: { t: "Missing criterion", p: "Add a fifth criterion to the energy matrix that AI didn’t mention (e.g. “students learn something”, “environmental cost of making it”). Does the winner change?" },
      remember: ["AI can list options, criteria and pros/cons; you check them.", "Weighted matrix: score × weight, then total.", "People choose the values and take responsibility for decisions."]
    },
    /* 9 */
    {
      title: "Ethics, Privacy, Bias and Digital Citizenship", bigQuestion: "What makes AI responsible, and what’s my role?", time: "2 sessions",
      goals: ["Explain fairness, privacy, transparency, accountability and safety.", "Analyse scenarios using Benefit–Risk–Safeguard.", "Draft a classroom AI code of conduct."],
      story: { title: "Case file: The “funny” fake photo", text: "Someone in Class 8 made a realistic AI image of a classmate in a silly costume and was about to post it on the class group. 📱 “It’s just a joke!” But the classmate hadn’t agreed, the image looked <b>real</b>, and once shared it could <b>never be fully deleted</b>. The class talked about <b>consent</b>, and why creating or sharing such images can mislead people and hurt someone." },
      learn: [
        { h: "Five pillars of responsible AI", p: "<ul><li>⚖️ <b>Fairness:</b> works well for everyone and doesn’t discriminate.</li><li>🔒 <b>Privacy:</b> protects personal data; collects only what’s needed, with consent.</li><li>🔍 <b>Transparency:</b> people know when AI is used and roughly how it works.</li><li>🙋 <b>Accountability:</b> a human or organisation is responsible for outcomes.</li><li>🛡️ <b>Safety:</b> avoids harm, is tested, and can be stopped.</li></ul>" },
        { h: "Today’s big issues", p: "<ul><li>🎭 <b>Deepfakes:</b> realistic fake images, audio or video of real people.</li><li>📰 <b>Misinformation:</b> false content spreading quickly, sometimes AI-generated.</li><li>👤 <b>Impersonation:</b> pretending to be someone using AI voice or text.</li><li>©️ <b>Copyright:</b> using creators’ work without permission.</li><li>✋ <b>Consent:</b> permission before using someone’s image, voice or data.</li><li>🏛️ <b>Automated decisions:</b> AI decisions about people (jobs, loans, school places) can be unfair. Sensitive decisions should not be handed to AI alone.</li><li>🌱 <b>Environment:</b> training and running large AI models uses significant electricity and water for data centres.</li></ul>" },
        { h: "Benefit – Risk – Safeguard", p: "<p>To analyse any AI use, ask three questions:</p><ol><li>✅ <b>Benefit:</b> who does it help and how?</li><li>⚠️ <b>Risk:</b> who could be harmed and how?</li><li>🛡️ <b>Safeguard:</b> what rule, check or design would reduce the risk?</li></ol>", analogy: "Cars bring huge benefits and real risks, so we added safeguards: seat belts, speed limits, driving tests. Responsible AI needs safeguards too." },
        { h: "Digital citizenship", p: "<p>Being a good <b>digital citizen</b> means using technology respectfully, safely and honestly, and standing up for others online. Think before you create, think before you share.</p>" }
      ],
      diagram: { type: "hub", title: "Pillars of responsible AI", center: { i: "🏛️", t: "Responsible AI" }, spokes: [{ i: "⚖️", t: "Fairness" }, { i: "🔒", t: "Privacy" }, { i: "🔍", t: "Transparency" }, { i: "🙋", t: "Accountability" }, { i: "🛡️", t: "Safety" }, { i: "🌱", t: "Sustainability" }] },
      diagram2: { type: "flow", title: "Benefit → Risk → Safeguard", steps: [{ i: "💡", t: "AI use", s: "e.g. face recognition at school gate" }, { i: "✅", t: "Benefit", s: "faster entry", c: "#2f9e44" }, { i: "⚠️", t: "Risk", s: "privacy, errors, consent", c: "#e03131" }, { i: "🛡️", t: "Safeguard", s: "opt-in, human check, delete data", c: "#1971c2" }, { i: "🤔", t: "Decide", s: "is it worth it?" }] },
      examples: [
        { i: "🎭", t: "Deepfake scams", p: "Criminals have used AI-cloned voices to trick people into sending money. Families can agree a secret code word.", how: "Safeguard against impersonation" },
        { i: "🏷️", t: "Labels", p: "Some platforms label AI-generated images and videos.", how: "Transparency" },
        { i: "📜", t: "Laws", p: "The EU AI Act (2024) sets rules for AI based on risk, with stricter rules for high-risk uses.", how: "Accountability" },
        { i: "🌍", t: "Green AI", p: "Researchers work on smaller, efficient models that use less energy.", how: "Sustainability" }
      ],
      dyk: "Many AI researchers recommend “data minimisation”: collecting only the data you truly need. Data you never collect can never leak!",
      keywords: [["Ethics", "Thinking about what is right and wrong."], ["Deepfake", "Realistic fake media of a real person made with AI."], ["Consent", "Clear permission to use someone’s image, voice or data."], ["Accountability", "Being responsible and answerable for outcomes."], ["Transparency", "Being open about when and how AI is used."], ["Digital citizenship", "Using technology respectfully, safely and responsibly."]],
      lab: {
        title: "Ethics Council", time: "50 min", kind: "Discussion + screen", group: "Teams of 4",
        goal: "Analyse AI scenarios with Benefit–Risk–Safeguard and draft a classroom AI code of conduct.",
        steps: ["Flip each scenario card and read the analysis.", "Your team gets one fictional scenario from the teacher. Complete the Benefit–Risk–Safeguard table.", "Present your analysis in 1 minute. Other teams suggest one more safeguard.", "As a class, draft a 6–8 rule AI code of conduct.", "Vote, sign and display your code of conduct."],
        widget: { type: "flipCards", title: "Scenario cards", intro: "Think about benefit, risk and safeguard for each scenario, then flip.", cards: [{ i: "📸", f: "A school uses face recognition for attendance.", b: "<b>Benefit:</b> saves time. <b>Risk:</b> privacy, errors for some groups, no consent. <b>Safeguard:</b> opt-in only, alternative method, delete data, human checks." }, { i: "🎭", f: "A student makes an AI video of a teacher “saying” silly things.", b: "<b>Benefit:</b> none worth the harm. <b>Risk:</b> impersonation, humiliation, misinformation. <b>Safeguard:</b> don’t create; school rules; report it." }, { i: "📝", f: "An AI tool grades essays automatically.", b: "<b>Benefit:</b> fast feedback. <b>Risk:</b> unfair scores, misses creativity. <b>Safeguard:</b> teacher reviews every grade; students can appeal." }, { i: "🗣️", f: "A voice assistant helps a visually impaired student read.", b: "<b>Benefit:</b> independence and access. <b>Risk:</b> recordings stored. <b>Safeguard:</b> privacy settings, approved tool, no sensitive info." }, { i: "🌱", f: "The school wants to use a huge AI model for every small task.", b: "<b>Benefit:</b> convenience. <b>Risk:</b> energy use, cost, over-reliance. <b>Safeguard:</b> use AI only where it adds value; choose efficient tools." }, { i: "📰", f: "An AI-generated “news” post says school is cancelled tomorrow.", b: "<b>Benefit:</b> none. <b>Risk:</b> misinformation, confusion. <b>Safeguard:</b> check the official school website; don’t share unverified posts." }] },
        record: { title: "Benefit – Risk – Safeguard", cols: ["Scenario", "Benefit", "Risk", "Safeguard"], rows: 2 },
        reflect: ["Which pillar of responsible AI is most important for students? Why?", "What should you do if you see a harmful deepfake of someone you know?"]
      },
      worksheet: [
        { type: "match", title: "Pillars of responsible AI", pairs: [["Fairness", "Works well for everyone; no discrimination"], ["Privacy", "Protects personal data"], ["Transparency", "People know when AI is used"], ["Accountability", "Someone is responsible for outcomes"], ["Safety", "Avoids harm and can be stopped"]] },
        { type: "sort", title: "Which issue is it?", cats: ["Deepfake / impersonation", "Privacy", "Copyright", "Misinformation"], items: [["An AI voice pretending to be your uncle asking for money", 0], ["An app collecting your location all the time without reason", 1], ["Using a famous character in your game without permission", 2], ["A fake AI news story spreading on chat groups", 3], ["Uploading classmates’ photos to an AI tool", 1], ["A fake video of a politician", 0]] },
        { type: "short", title: "My code of conduct", items: ["Write 6 rules for responsible AI use in your classroom."], lines: 8 }
      ],
      mcq: [
        { q: "A deepfake is…", o: ["A deep ocean photo", "Realistic fake media of a real person made with AI", "A strong password", "A type of chart"], a: 1, why: "Deepfakes imitate real people’s faces or voices." },
        { q: "Before using someone’s photo in an AI tool you need…", o: ["Nothing", "Their consent", "A faster computer", "A longer prompt"], a: 1, why: "Consent is essential for images, voice and data." },
        { q: "Which decision should NOT be handed to AI alone?", o: ["Sorting your own notes", "Deciding a student’s school admission", "Suggesting song titles", "Spell-checking"], a: 1, why: "Sensitive decisions about people need human responsibility." },
        { q: "Benefit–Risk–Safeguard helps you…", o: ["Analyse whether and how to use AI responsibly", "Make AI faster", "Avoid all technology", "Write prompts"], a: 0, why: "It structures ethical analysis." },
        { q: "Transparency means…", o: ["Glass computers", "Being open about when and how AI is used", "Hiding AI use", "Free AI"], a: 1, why: "People deserve to know when AI is involved." }
      ],
      challenge: { t: "Policy writer", p: "Research one real AI rule or law (e.g. the EU AI Act, or your country’s data protection law). Summarise in 5 bullet points what it requires and why." },
      remember: ["Responsible AI: fairness, privacy, transparency, accountability, safety (and sustainability).", "Consent before using anyone’s image, voice or data.", "Analyse uses with Benefit–Risk–Safeguard; keep humans responsible."]
    },
    /* 10 */
    {
      title: "Communicating and Leading an AI Project", bigQuestion: "How do I present an AI idea honestly and convincingly?", time: "2 sessions",
      goals: ["Structure a pitch: problem, users, solution, evidence, limitations, safeguards.", "Clearly separate what a prototype can and cannot do.", "Give and receive feedback using clear criteria."],
      story: { title: "Case file: The honest pitch", text: "Two teams pitched waste-sorting prototypes. Team A said: <i>“Our AI sorts ALL waste perfectly!”</i> The judges asked one question and the claim fell apart. Team B said: <i>“Our prototype sorts 3 categories. In tests with 30 items it was 83% accurate. It struggles with greasy paper, so when it’s unsure, it shows a ‘Please ask a teacher’ message.”</i> 🏆 Team B won, because <b>honesty about limits builds trust</b>." },
      learn: [
        { h: "The structure of a great AI pitch", p: "<ol><li>❗ <b>Problem:</b> what’s wrong, and why it matters (with evidence).</li><li>👥 <b>Users:</b> who has the problem, and what they told you.</li><li>💡 <b>Solution:</b> what your prototype does. Demo it!</li><li>📊 <b>Evidence:</b> how you tested it and the results.</li><li>🚧 <b>Limitations:</b> what it can’t do yet.</li><li>🛡️ <b>Safeguards:</b> how you handle mistakes, privacy and uncertainty.</li><li>🙏 <b>Ask:</b> what feedback or support you need.</li></ol>" },
        { h: "Can do vs. can’t do (yet)", p: "<p>Leaders are <b>honest</b>. Clearly separate what your prototype <b>actually does</b> from what you <b>hope</b> it will do. Explain what happens when the system is <b>uncertain</b>, e.g. asking a human or showing “not sure”.</p>", analogy: "A weather forecaster who says “70% chance of rain” is more trustworthy than one who says “It will definitely rain” and is often wrong." },
        { h: "Giving useful feedback", p: "<p>Use four criteria: <b>Clarity</b> (easy to understand?), <b>Usefulness</b> (solves a real problem?), <b>Evidence</b> (tested properly?), <b>Safety</b> (risks handled?). Be kind, specific and helpful: “I liked… I wonder… What if…?”</p>" },
        { h: "Leading a team", p: "<p>Good AI project leaders share roles (researcher, designer, tester, presenter), listen to every voice, keep a decision log and make sure the team follows responsible-use rules.</p>" }
      ],
      diagram: { type: "flow", title: "The 3-minute pitch", steps: [{ i: "❗", t: "Problem", s: "30 s" }, { i: "👥", t: "Users", s: "20 s" }, { i: "💡", t: "Solution + demo", s: "45 s" }, { i: "📊", t: "Evidence", s: "30 s" }, { i: "🚧", t: "Limits & safeguards", s: "30 s" }, { i: "🙏", t: "Ask", s: "15 s" }] },
      diagram2: { type: "compare", title: "Overclaiming vs. honest pitching", left: { i: "🎈", t: "Overclaiming", items: ["“It’s perfect!”", "No test results", "Hides limitations", "Ignores privacy", "Loses trust fast"] }, right: { i: "🏆", t: "Honest pitching", items: ["“83% on 30 test items”", "Shows how it was tested", "States what it can’t do", "Explains safeguards", "Builds trust"] } },
      examples: [
        { i: "🚀", t: "Science fairs", p: "Judges reward clear methods, honest results and awareness of limitations.", how: "Evidence + honesty" },
        { i: "💼", t: "Start-ups", p: "Investors ask about users, evidence and risks, not just exciting ideas.", how: "Structured pitch" },
        { i: "🏥", t: "Medical AI", p: "Medical tools must document testing, accuracy and limitations before approval.", how: "Transparency" },
        { i: "🏫", t: "School councils", p: "Student leaders present proposals with evidence and invite feedback.", how: "Leadership" }
      ],
      dyk: "Many AI companies publish “model cards”: short documents describing what a model is for, how it was tested and its known limitations.",
      keywords: [["Pitch", "A short, persuasive presentation of an idea."], ["Prototype", "An early version used to test an idea."], ["Limitation", "Something a system can’t do or does poorly."], ["Safeguard", "A protection against risks or mistakes."], ["Feedback", "Comments to help improve work."], ["Model card", "A document describing a model’s purpose, testing and limits."]],
      lab: {
        title: "Pitch Practice Arena", time: "50 min", kind: "Speaking + peer review", group: "Teams of 3",
        goal: "Prepare and rehearse a 3-minute pitch, then give and receive structured feedback.",
        steps: ["Fill in the pitch planner table for a prototype idea (it can be your capstone idea).", "Use the timer below to rehearse. Each section lights up in turn.", "Present to another team.", "Give feedback using the Clarity–Usefulness–Evidence–Safety form.", "Improve your pitch based on the feedback and rehearse once more."],
        widget: { type: "pitchTimer", title: "3-minute pitch timer", parts: [["❗ Problem", 30, "What’s wrong and why it matters, with one fact."], ["👥 Users", 20, "Who has the problem? What did interviews show?"], ["💡 Solution + demo", 45, "What your prototype does. Show it!"], ["📊 Evidence", 30, "How you tested it and the results."], ["🚧 Limits & safeguards", 40, "What it can’t do yet; what happens when unsure; privacy."], ["🙏 Ask", 15, "What feedback or help you need."]] },
        record: { title: "Peer feedback form", cols: ["Criterion", "Score 1–4", "I liked… / I wonder…"], rows: [["Clarity"], ["Usefulness"], ["Evidence"], ["Safety"]] },
        reflect: ["What was the hardest part of the pitch to explain?", "How did stating limitations change how people reacted?"]
      },
      worksheet: [
        { type: "sort", title: "Honest or overclaiming?", cats: ["Honest", "Overclaiming"], items: [["“It was 83% accurate on 30 test items.”", 0], ["“Our AI never makes mistakes.”", 1], ["“When unsure, it asks a teacher.”", 0], ["“It will work in every school in the world.”", 1], ["“It struggles with greasy paper.”", 0], ["“It understands rubbish like a human.”", 1]] },
        { type: "table", title: "Pitch planner", cols: ["Section", "What I will say"], rows: [["Problem"], ["Users"], ["Solution"], ["Evidence"], ["Limitations"], ["Safeguards"], ["Ask"]] },
        { type: "short", title: "Write a limitation statement", items: ["Write two honest sentences describing what your prototype cannot do yet and what happens when it is uncertain."], lines: 3 }
      ],
      mcq: [
        { q: "Why include limitations in a pitch?", o: ["It shows honesty and builds trust", "To lose the competition", "It’s not needed", "To confuse judges"], a: 0, why: "Honest limits make your evidence believable." },
        { q: "Which is the best evidence statement?", o: ["“It’s amazing.”", "“In tests with 30 items it was 83% accurate.”", "“Everyone loves it.”", "“It works.”"], a: 1, why: "Specific test results are evidence." },
        { q: "What should a system do when it’s uncertain?", o: ["Guess confidently", "Show uncertainty or ask a human", "Shut down forever", "Hide the result"], a: 1, why: "Safe design handles uncertainty transparently." },
        { q: "The four feedback criteria in this chapter are…", o: ["Colour, size, font, speed", "Clarity, usefulness, evidence, safety", "Cost, brand, price, length", "Who, what, when, where"], a: 1, why: "These help give fair, useful feedback." },
        { q: "A model card describes…", o: ["A playing card", "A model’s purpose, testing and limitations", "A greeting card", "The model’s price"], a: 1, why: "Model cards promote transparency." }
      ],
      challenge: { t: "Model card", p: "Write a mini model card for your prototype: purpose, intended users, how tested, results, limitations, safeguards, and who to contact for problems." },
      remember: ["Pitch: problem, users, solution, evidence, limitations, safeguards, ask.", "Separate “can do” from “can’t do yet”, and handle uncertainty.", "Feedback: clarity, usefulness, evidence, safety. Be kind and specific."]
    }
  ],
  project: {
    title: "Build a Responsible AI Solution", question: "How might we use AI responsibly to solve a real problem in our school or community?", time: "3–4 weeks", group: "Teams of 3–4",
    brief: "In a team, choose a school or community problem such as <b>reducing food waste</b>, <b>improving library access</b> or <b>saving water</b>. Define the user and problem, collect a <b>small non-sensitive dataset</b> or observations, brainstorm with AI, create a <b>paper or digital prototype</b>, test it with classmates, document <b>limitations</b> and present <b>safeguards</b>. A working AI model is optional; a well-reasoned prototype is fully acceptable.",
    diagram: { type: "cycle", title: "Project roadmap", center: "Responsible<br>AI solution", steps: [{ i: "💛", t: "Empathise", s: "interview users" }, { i: "🎯", t: "Define", s: "How might we…" }, { i: "📊", t: "Data", s: "small & safe" }, { i: "💡", t: "Ideate", s: "AI + team" }, { i: "🛠️", t: "Prototype", s: "paper/digital" }, { i: "🧪", t: "Test", s: "measure & fairness" }, { i: "🎤", t: "Pitch", s: "limits & safeguards" }] },
    steps: [{ t: "Team & roles", p: "Assign researcher, data lead, designer and presenter. Start a decision log." }, { t: "Empathise & define", p: "Interview 5+ users (non-sensitive questions). Write a How-might-we statement." }, { t: "Collect data", p: "Gather a small, non-sensitive dataset or observations (e.g. food waste per day for 2 weeks). Chart it." }, { t: "Ideate", p: "Brainstorm with your team, then with AI. Score ideas with a weighted decision matrix." }, { t: "Prototype", p: "Build a paper, slide or simple digital prototype. Optionally train a small model (e.g. with the k-NN lab or a teacher-approved tool)." }, { t: "Test", p: "Test with at least 5 classmates. Measure results (accuracy, time saved, user feedback). Check for unfair errors." }, { t: "Safeguards", p: "Complete Benefit–Risk–Safeguard. Decide what needs human approval." }, { t: "Pitch", p: "Present a 3-minute pitch with a mini model card. Invite feedback." }],
    example: "<b>Problem:</b> Lots of food is thrown away at lunch. <b>HMW:</b> How might we help Class 6–8 students take portions they’ll finish? <b>Data:</b> leftover weight for 10 days. <b>Prototype:</b> a paper “portion picker” poster + a simple predictor of busy days. <b>Test:</b> waste fell from 12 kg to 9 kg in a 1-week trial. <b>Limitation:</b> only one canteen, one week. <b>Safeguard:</b> no names collected; staff decide portions.",
    planner: [
      { type: "table", title: "Team roles & decision log", cols: ["Name / role", "Responsibility", "Key decision made", "Date"], rows: 4 },
      { type: "short", title: "Problem definition", items: ["Our How-might-we statement:", "What our user interviews showed (3 common needs):"], lines: 3 },
      { type: "table", title: "Our dataset (non-sensitive)", cols: ["Day / item", "Measurement", "Notes (missing values?)"], rows: 6 },
      { type: "table", title: "Idea decision matrix", cols: ["Idea", "Criterion 1 (×__)", "Criterion 2 (×__)", "Criterion 3 (×__)", "Total"], rows: 3 },
      { type: "table", title: "Test results", cols: ["Test", "Result", "Any group doing worse?", "Change we made"], rows: 3 },
      { type: "table", title: "Benefit – Risk – Safeguard", cols: ["Benefit", "Risk", "Safeguard"], rows: 3 },
      { type: "short", title: "Mini model card / AI-use statement", items: ["Purpose, users, how tested, results, limitations, safeguards, and how AI was used in our project:"], lines: 6 }
    ],
    evidence: ["Problem statement and user interview summary", "Team decision log showing our own ideas and decisions", "AI prompts and outputs used (as permitted)", "Dataset/observations with a chart", "Prototype (paper, slides, model or digital)", "Test results including a fairness check", "Benefit–Risk–Safeguard table and limitations", "3-minute pitch with mini model card"]
  },
  assessment: ["Explain why training data and test data should be separate.", "Give an example of how biased data can affect a model.", "Distinguish simple automation from an AI agent.", "Use a decision matrix to compare two or more solutions (show your working).", "Identify privacy, fairness and safety safeguards for a proposed project."],
  assessmentAnswers: ["Test data must be unseen so it measures whether the model generalises; testing on training data hides overfitting/memorising.", "e.g. a voice model trained mostly on adult voices works poorly for children; a sorter trained on few paper photos misclassifies paper.", "Automation follows a fixed sequence of tasks (a bell, a washing machine). An AI agent uses a model, instructions and tools to plan and act toward a goal in multiple steps, and needs boundaries and human oversight.", "Award marks for options, criteria, weights, correct score × weight totals, and a justified conclusion.", "Privacy: collect no names/sensitive data, consent. Fairness: test per group, balanced data. Safety: human approval for risky actions, uncertainty handling, a stop mechanism."]
});
