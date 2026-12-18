HV.register({
  level: 2, title: "Use AI", tagline: "Ask Better Questions. Create Better Work.", ages: "10–12", classes: "5–7", weeks: "10 weeks", badge: "AI Creator",
  intro: {
    welcome: "Welcome back, explorer! I’m <b>Havi</b>. You already know what AI is. Now it’s time to <b>use</b> it wisely. In this workbook you’ll learn to write powerful prompts with the <b>Prompt Recipe</b>, use AI as a study buddy, become a fact-checking detective, plan stories and posters, compare translations and organise your time. Most importantly, you’ll learn to stay the <b>author</b> of your own work. Let’s create!",
    outcomes: [
      "Write clear prompts with a goal, context and useful constraints.",
      "Use AI as a learning assistant without copying answers blindly.",
      "Summarise, organise and compare information, and verify it.",
      "Explore text, image, translation and presentation tools under supervision.",
      "Identify inaccurate outputs, bias, privacy risks and inappropriate use.",
      "Write an honest note explaining how AI was used in a school task."
    ],
    overview: "Students move from recognising AI to using teacher-approved AI tools for learning, research, writing, planning and creative work. The focus is on clear prompts, checking outputs and responsible collaboration.",
    prereq: "Students should know basic AI concepts and safety rules from Level 1, or complete the Level 1 readiness review (Level 1 Final Review Test).",
    teacherNotes: [
      "Use only school-approved tools with adult-supervised access. Check each service’s current age rules, privacy settings and terms before classroom use.",
      "If a tool is not suitable for student accounts, demonstrate it on the classroom screen and let students write the prompts on paper.",
      "The practice chatbot and prompt tools in this workbook are offline simulations: safe for any age, no accounts needed.",
      "Collect students’ AI-use notes with every assignment where AI was allowed. Reward honest notes.",
      "Grade the thinking (prompt quality, checking, improvements), not the polish of AI output."
    ]
  },
  schedule: [["Weeks 1–2", "Chapters 1–3", "Tool choice and prompt engineering"], ["Weeks 3–4", "Chapters 4–5", "Subject learning and verification"], ["Weeks 5–6", "Chapters 6–7", "Writing, images and presentations"], ["Weeks 7–8", "Chapters 8–10", "Translation, planning and responsible use"], ["Weeks 9–10", "Project & review", "Portfolio, presentation and assessment"]],
  chapters: [
    /* 1 */
    {
      title: "Choosing the Right AI Tool", bigQuestion: "Which AI tool is right for my task?", time: "1–2 sessions",
      goals: ["Know the main categories of AI tools and what each is good at.", "Match a school task to a suitable tool.", "Explain why a teacher or school must approve tools first."],
      story: { title: "Story time: The wrong tool", text: "Dev needed a poster about the solar system. He asked a <b>translation</b> app to “make a poster”. It just translated his sentence into French! 😅 His teacher explained: <i>“AI tools are like kitchen tools. You wouldn’t use a spoon to cut bread.”</i> Dev used a chat assistant to brainstorm facts, checked them in his textbook and then built the poster in a presentation tool." },
      learn: [
        { h: "Different tools, different jobs", p: "<ul><li>💬 <b>Chat assistants</b> explain ideas, answer questions, brainstorm and give feedback.</li><li>🌐 <b>Translation tools</b> help compare words and sentences in different languages.</li><li>🎨 <b>Image tools</b> create illustrations from a text description.</li><li>📊 <b>Presentation tools</b> help organise slides and layouts (some have AI design helpers).</li><li>🔊 <b>Speech tools</b> turn speech into text or read text aloud.</li></ul>" },
        { h: "Ask three questions before choosing", p: "<ol><li><b>What is my goal?</b> To understand something, create something or organise something?</li><li><b>What kind of output do I need?</b> Text, image, slides or audio?</li><li><b>Is the tool approved?</b> Has my teacher or school checked it?</li></ol>", analogy: "Choosing an AI tool is like choosing transport. A bicycle is great for going to a friend’s house, but you would take a train to another city. The best tool depends on the trip." },
        { h: "Why tools must be approved", p: "<p>Tool features, <b>age requirements</b> and <b>privacy rules</b> are different for every service. Many AI tools require users to be 13 or older. Some store what you type. Schools check these things to keep you safe. That’s why only <b>teacher- or school-approved</b> tools should be used.</p>" }
      ],
      diagram: { type: "sort", title: "Matching tasks to tools", machine: "🧰", startText: "Which tool?", bins: [{ i: "💬", t: "Chat assistant" }, { i: "🌐", t: "Translation" }, { i: "🎨", t: "Image tool" }, { i: "📊", t: "Presentation" }], items: [{ t: "Brainstorm science-fair topics", bin: 0 }, { t: "Compare a sentence in Hindi", bin: 1 }, { t: "Illustration of a rainforest", bin: 2 }, { t: "Organise my research into slides", bin: 3 }, { t: "Explain photosynthesis simply", bin: 0 }, { t: "Check a greeting in Telugu", bin: 1 }], caption: "Each task goes to the tool designed for that kind of output." },
      diagram2: { type: "flow", title: "Choosing a tool in 3 checks", steps: [{ i: "🎯", t: "Goal", s: "understand, create or organise?" }, { i: "📦", t: "Output", s: "text, image, slides, audio?" }, { i: "✅", t: "Approved?", s: "teacher/school checked" }, { i: "🧰", t: "Pick the tool", s: "and use it safely" }] },
      examples: [
        { i: "🔬", t: "Science fair", p: "Brainstorm topics with a chat assistant, then organise your own research in slides.", how: "Chat + presentation" },
        { i: "🎨", t: "Art project", p: "Generate a rough illustration idea, then draw your own final version.", how: "Image tool for inspiration" },
        { i: "🌏", t: "Pen-pal letter", p: "Compare translations of a greeting and ask a fluent speaker to check.", how: "Translation tool" },
        { i: "♿", t: "Read-aloud", p: "A student with dyslexia uses text-to-speech to listen to a chapter.", how: "Speech tool for accessibility" }
      ],
      dyk: "Many popular AI chat services set a minimum age of 13, and some require parent permission up to 18. Always check before using one.",
      keywords: [["Tool category", "A group of tools that do a similar job (chat, translation, image…)."], ["Output", "What the tool produces: text, image, audio, slides."], ["Age requirement", "The minimum age a service allows users to be."], ["Approved tool", "A tool a teacher or school has checked for safety and suitability."]],
      lab: {
        title: "Tool Matchmaker", time: "25 min", kind: "Screen + discussion", group: "Pairs",
        goal: "Match classroom tasks to the right tool category and explain why.",
        steps: ["Read each task card in the matchmaker below.", "Place it under the tool category that fits best.", "Press <b>Check</b>. For any mistakes, read the explanation.", "Discuss: why must the teacher or school approve the tool first?", "Write down one task from your own homework and which tool you would choose."],
        widget: { type: "cardSort", title: "Tool matchmaker", cats: [{ i: "💬", t: "Chat assistant" }, { i: "🌐", t: "Translation" }, { i: "🎨", t: "Image tool" }, { i: "📊", t: "Presentation" }], items: [["Explain fractions in a new way", 0], ["Find what “gracias” means", 1], ["Make a picture of a dragon for my story cover", 2], ["Arrange my volcano facts into 5 slides", 3], ["Give me 5 quiz questions on plants", 0], ["Compare “thank you” in Tamil and Hindi", 1], ["Create a background for my poster", 2], ["Choose a layout for my class presentation", 3]] },
        reflect: ["Which task could use two different tools?", "What might happen if you used an unapproved tool?"]
      },
      worksheet: [
        { type: "match", title: "Match the tool to its job", pairs: [["Chat assistant", "Explains ideas and brainstorms"], ["Translation tool", "Compares words in different languages"], ["Image tool", "Creates illustrations from text"], ["Presentation tool", "Organises slides and layouts"], ["Text-to-speech", "Reads text aloud"]] },
        { type: "tf", title: "True or False?", items: [["Every AI tool can do every job equally well.", false], ["Some AI tools have a minimum age requirement.", true], ["It’s OK to use any tool as long as it’s free.", false], ["A teacher should approve AI tools used for school.", true]] },
        { type: "short", title: "Choose and explain", items: ["You must make a 3-slide presentation about saving water. Which tools would you use for each step, and why?"], lines: 5 }
      ],
      mcq: [
        { q: "Which tool is best for brainstorming science-fair ideas?", o: ["Translation tool", "Chat assistant", "Calculator", "Image tool"], a: 1, why: "Chat assistants are good at brainstorming and explaining." },
        { q: "Why must a teacher approve an AI tool?", o: ["Tools have different age and privacy rules", "Teachers like apps", "All tools are the same", "It makes the tool faster"], a: 0, why: "Approval checks safety, age requirements and privacy." },
        { q: "You need a picture for your story cover. Which tool category?", o: ["Image tool", "Translation", "Spreadsheet", "Speech-to-text"], a: 0, why: "Image tools create illustrations from text." },
        { q: "What should you think about FIRST when choosing a tool?", o: ["Its colour", "Your goal", "Its price", "Its logo"], a: 1, why: "Start with your goal and the output you need." },
        { q: "A student who finds reading difficult listens to a chapter using…", o: ["Text-to-speech", "An image tool", "A spam filter", "A map"], a: 0, why: "Text-to-speech reads written text aloud, an accessibility tool." }
      ],
      challenge: { t: "Tool combo", p: "Plan a project that uses three different tool categories in the right order. Draw a flowchart showing which tool is used for each step and what YOU do in between." },
      remember: ["Different AI tools are built for different jobs.", "Check: goal → output → approved?", "Only use teacher- or school-approved tools."]
    },
    /* 2 */
    {
      title: "Prompt Engineering Basics", bigQuestion: "How do I ask AI for exactly what I need?", time: "2 sessions",
      goals: ["Understand what a prompt is.", "Turn vague prompts into specific prompts.", "Test how audience and format change an answer."],
      story: { title: "Story time: Space, the big topic", text: "Aanya typed: <i>“Tell me about space.”</i> She got 600 words about galaxies, black holes and rockets, none of which helped with her homework on Moon phases. Then she tried: <i>“Explain why the Moon has phases in five simple bullet points for a Class 6 student. Include one everyday analogy.”</i> 🌙 Perfect! Same AI, much better result. That’s <b>prompt engineering</b>." },
      learn: [
        { h: "What is a prompt?", p: "<p>A <b>prompt</b> is the instruction or question you give an AI system. The AI uses your words to decide what to produce. If your prompt is vague, the AI has to guess what you want, and its guess might be wrong.</p>" },
        { h: "Five ingredients of a useful prompt", p: "<ul><li>🎯 <b>Goal / task:</b> what should the AI do? (explain, list, compare, summarise)</li><li>📚 <b>Topic:</b> exactly what about? (Moon phases, not “space”)</li><li>👥 <b>Audience:</b> who is it for? (a Class 6 student, my grandmother)</li><li>📐 <b>Format:</b> what shape? (5 bullet points, a table, a short poem)</li><li>📏 <b>Limits:</b> how long, how simple? (under 100 words, simple language)</li></ul>", analogy: "A prompt is like ordering food. “Food, please” could get you anything. “A medium veg pizza with extra cheese, no olives” gets you exactly what you want." },
        { h: "Prompting is a conversation", p: "<p>You don’t have to get it perfect the first time. If the answer isn’t right, <b>refine</b> it: “Make it shorter”, “Use a cricket example”, “Explain step 3 again more simply”. Good prompters test, look and improve.</p>" }
      ],
      diagram: { type: "compare", title: "Weak vs. strong prompt", left: { i: "😕", t: "Weak prompt", items: ["“Tell me about space.”", "No audience", "No format", "No limits", "Result: long and off-topic"] }, right: { i: "🤩", t: "Strong prompt", items: ["“Explain why the Moon has phases…”", "…for a Class 6 student", "…in five bullet points", "…include one everyday analogy", "Result: exactly what you need"] } },
      diagram2: { type: "cycle", title: "The prompt improvement loop", center: "Better<br>prompts", steps: [{ i: "✍️", t: "Write", s: "first prompt" }, { i: "👀", t: "Read", s: "the answer" }, { i: "🤔", t: "Judge", s: "what’s missing?" }, { i: "🔧", t: "Refine", s: "add details" }], caption: "Prompting is a loop. Every round, you add what was missing." },
      examples: [
        { i: "🧮", t: "Maths help", p: "Weak: “Fractions.” Strong: “Explain adding fractions with different denominators using a pizza example, in 4 steps.”", how: "Specific task + format" },
        { i: "📖", t: "Book report", p: "Weak: “Summarise the book.” Strong: “Give 3 questions I should think about when writing a report on a mystery novel.”", how: "Keeps you the author" },
        { i: "🌿", t: "Science", p: "Weak: “Plants.” Strong: “List 5 things plants need to grow, one sentence each, for a 10-year-old.”", how: "Audience + limits" },
        { i: "🗓️", t: "Planning", p: "Weak: “Help me study.” Strong: “Make a 3-day revision checklist for my English test on adjectives.”", how: "Clear goal" }
      ],
      dyk: "Professional “prompt engineers” design and test prompts for companies, a job that hardly existed before 2020!",
      keywords: [["Prompt", "The instruction or question given to an AI system."], ["Vague", "Unclear, with too few details."], ["Audience", "The person or group the answer is for."], ["Format", "The shape of the answer: bullets, table, paragraph, poem…"], ["Refine", "To improve something by adding or changing details."]],
      lab: {
        title: "Prompt Power-Up", time: "35 min", kind: "Screen + writing", group: "Pairs",
        goal: "Use the prompt meter to transform vague prompts into strong ones.",
        steps: ["Type the vague prompt “Tell me about volcanoes.” into the meter and look at the score.", "Add an audience, a format and a limit. Watch the meter rise.", "Improve the five vague prompts in your worksheet table.", "With your teacher, test one weak and one strong version on an approved assistant. Compare the answers.", "Discuss: which ingredient made the biggest difference?"],
        widget: { type: "promptMeter", title: "Prompt meter", examples: ["Tell me about volcanoes.", "Explain how volcanoes erupt in 5 simple bullet points for a Class 6 student, using a fizzy drink analogy.", "Write a poem.", "Write a 4-line funny poem about my pet cat for my grandmother."] },
        record: { title: "Prompt power-up table", cols: ["Vague prompt", "My improved prompt", "Meter score"], rows: [["Tell me about rivers."], ["Help me with history."], ["Make a quiz."], ["Write a story."], ["Explain electricity."]] },
        reflect: ["How did adding an audience change the answer?", "Can a prompt be too long? When?"]
      },
      worksheet: [
        { type: "sort", title: "Which ingredient is it?", cats: ["Task", "Audience", "Format", "Limits"], items: [["“Explain…”", 0], ["“…for a Class 6 student”", 1], ["“…in a table”", 2], ["“…in under 80 words”", 3], ["“Compare…”", 0], ["“…for my little brother”", 1], ["“…as 5 bullet points”", 2], ["“…use simple words only”", 3]] },
        { type: "fill", title: "Complete the sentences", items: [["A ___ is the instruction or question given to an AI.", "prompt"], ["Saying who the answer is for adds an ___.", "audience"], ["“In 5 bullet points” describes the ___.", "format"], ["Improving a prompt after reading the answer is called ___ it.", "refining"]] },
        { type: "short", title: "Rewrite it", items: ["Rewrite this vague prompt so it is strong: “Tell me about the Taj Mahal.”", "Which ingredient do you think matters most? Explain."], lines: 3 }
      ],
      mcq: [
        { q: "What is a prompt?", o: ["The AI’s answer", "The instruction or question given to AI", "A computer part", "A password"], a: 1, why: "The prompt is your input to the AI." },
        { q: "Which prompt is strongest?", o: ["Space.", "Tell me about space.", "Explain why the Moon has phases in 5 bullet points for a Class 6 student.", "Moon?"], a: 2, why: "It has a task, topic, audience and format." },
        { q: "“For a Class 6 student” adds…", o: ["A format", "An audience", "A limit", "A topic"], a: 1, why: "It says who the answer is for." },
        { q: "The answer is too long. What should you do?", o: ["Give up", "Refine the prompt, e.g. “in under 50 words”", "Use a different computer", "Copy it anyway"], a: 1, why: "Prompting is a loop: refine and try again." },
        { q: "“Present it as a table” is an example of…", o: ["Audience", "Format", "Topic", "Goal"], a: 1, why: "Format describes the shape of the answer." }
      ],
      challenge: { t: "Prompt duel", p: "Write two prompts for the same topic: one designed for a 7-year-old and one for a teacher. Predict how the answers will differ, then test with your teacher." },
      remember: ["Prompt = your instruction to the AI.", "Strong prompts include task, topic, audience, format and limits.", "Prompting is a loop: write, read, judge, refine."]
    },
    /* 3 */
    {
      title: "The Prompt Recipe", bigQuestion: "Is there a formula for great prompts?", time: "2 sessions",
      goals: ["Learn the 5-part Prompt Recipe: Role + Task + Context + Format + Constraints.", "Build prompts with the recipe.", "Check a partner’s prompt for clarity."],
      story: { title: "Story time: Chef Havi’s secret recipe", text: "Havi opened a “Prompt Café” ☕. Every customer got a recipe card with five boxes: <b>Role</b>, <b>Task</b>, <b>Context</b>, <b>Format</b> and <b>Constraints</b>. Customers who filled in all five boxes got amazing answers. Those who wrote just one word got… a surprise. 🎁 Let’s learn the recipe!" },
      learn: [
        { h: "The 5-part Prompt Recipe", p: "<ol><li>🎭 <b>Role:</b> a viewpoint for the AI. “Act as a friendly science tutor.”</li><li>🎯 <b>Task:</b> what to do. “Explain evaporation.”</li><li>🌍 <b>Context:</b> background details. “to a Class 6 student, using a kitchen example.”</li><li>📐 <b>Output format:</b> the shape. “Give three bullet points and one question.”</li><li>📏 <b>Constraints:</b> limits and rules. “Keep the language simple.”</li></ol>" },
        { h: "Putting it together", p: "<p class=\"analogy\"><b>Full recipe prompt:</b> “Act as a friendly science tutor. Explain evaporation to a Class 6 student. Use a kitchen example. Give three bullet points and one question. Keep the language simple.”</p><p>Not every prompt needs every part. A quick question like “What is the capital of Japan?” doesn’t need a role. But for learning, writing and creative tasks, the recipe helps you be <b>specific</b>.</p>" },
        { h: "Roles are viewpoints, not real people", p: "<p>When you write “Act as a tutor”, the AI doesn’t become a real tutor. It just changes its <b>style</b>. Never ask AI to pretend to be a <b>real, specific person</b> (like a classmate or a celebrity) in a way that could mislead others.</p>", analogy: "The recipe is like the 5 W questions in a news story: who, what, where, when, why. Answer them and your message is complete." }
      ],
      diagram: { type: "layers", title: "Building a prompt, layer by layer", blocks: [{ i: "🎭", t: "Role", s: "Act as a friendly science tutor." }, { i: "🎯", t: "Task", s: "Explain evaporation" }, { i: "🌍", t: "Context", s: "to a Class 6 student, using a kitchen example." }, { i: "📐", t: "Format", s: "Give three bullet points and one question." }, { i: "📏", t: "Constraints", s: "Keep the language simple." }], result: "▶ Act as a friendly science tutor. Explain evaporation to a Class 6 student, using a kitchen example. Give three bullet points and one question. Keep the language simple.", caption: "Each layer adds information so the AI has to guess less." },
      examples: [
        { i: "📜", t: "History", p: "Role: museum guide. Task: describe the Indus Valley cities. Context: for a school trip. Format: 5 facts. Constraint: under 100 words.", how: "Full recipe" },
        { i: "🧪", t: "Science quiz", p: "Role: quiz master. Task: make 5 MCQs on magnets. Context: Class 6. Format: 4 options each. Constraint: mark answers at the end.", how: "Full recipe" },
        { i: "✍️", t: "Writing feedback", p: "Role: kind editor. Task: point out 3 unclear sentences in my paragraph. Constraint: don’t rewrite it for me.", how: "Keeps you the author" },
        { i: "🎤", t: "Speech practice", p: "Role: audience member. Task: ask me 3 questions about my talk on recycling.", how: "Practice partner" }
      ],
      dyk: "Changing just ONE word in a prompt, like “list” vs “explain”, can completely change the answer. Try it!",
      keywords: [["Role", "A viewpoint or style you ask the AI to use."], ["Context", "Background information that helps the AI understand your situation."], ["Output format", "The shape the answer should take."], ["Constraint", "A rule or limit, like length or difficulty."]],
      lab: {
        title: "Prompt Recipe Builder", time: "35 min", kind: "Screen + pair review", group: "Pairs",
        goal: "Build complete recipe prompts and test them with a partner.",
        steps: ["Fill each box of the recipe builder below for a topic you are studying.", "Watch the complete prompt assemble. Aim for a 100% recipe.", "Copy your prompt onto paper and swap with a partner.", "Your partner checks: is the task clear? Could the AI misunderstand anything?", "Improve your prompt using your partner’s feedback."],
        widget: { type: "template", title: "Recipe builder", score: true, outTitle: "📋 Your recipe prompt", fields: [{ k: "role", label: "Role", i: "🎭", ph: "a friendly science tutor" }, { k: "task", label: "Task", i: "🎯", ph: "Explain how rainbows form" }, { k: "ctx", label: "Context", i: "🌍", ph: "to a Class 6 student, using a garden hose example" }, { k: "fmt", label: "Format", i: "📐", ph: "Give 4 numbered steps and one fun fact" }, { k: "con", label: "Constraints", i: "📏", ph: "Keep it under 120 words and use simple language" }], template: "Act as {role}. {task} {ctx}. {fmt}. {con}." },
        record: { title: "Partner check", cols: ["Recipe part", "Clear? ✔/✘", "Suggestion"], rows: [["Role"], ["Task"], ["Context"], ["Format"], ["Constraints"]] },
        reflect: ["Which part of the recipe was hardest to write?", "When might you skip the Role?"]
      },
      worksheet: [
        { type: "match", title: "Label the recipe parts", intro: "Prompt: “Act as a sports coach. Create a warm-up plan for my football team of 11-year-olds. Use a table. Keep it to 10 minutes.”", pairs: [["“Act as a sports coach.”", "Role"], ["“Create a warm-up plan”", "Task"], ["“for my football team of 11-year-olds”", "Context"], ["“Use a table.”", "Output format"], ["“Keep it to 10 minutes.”", "Constraints"]] },
        { type: "table", title: "Build your own", cols: ["Role", "Task", "Context", "Format", "Constraints"], rows: 2 },
        { type: "tf", title: "True or False?", items: [["Every prompt must have all five parts.", false, "Simple questions may not need them all."], ["“Keep it under 100 words” is a constraint.", true], ["Asking AI to pretend to be a real classmate is fine.", false], ["Context helps the AI understand your situation.", true]] }
      ],
      mcq: [
        { q: "What are the five parts of the Prompt Recipe?", o: ["Who, What, When, Where, Why", "Role, Task, Context, Format, Constraints", "Start, Middle, End, Title, Picture", "Input, Output, Process, Data, Model"], a: 1, why: "Role + Task + Context + Output format + Constraints." },
        { q: "“Use simple language and under 80 words” is the…", o: ["Role", "Context", "Constraints", "Task"], a: 2, why: "Limits and rules are constraints." },
        { q: "“Act as a museum guide” is the…", o: ["Role", "Format", "Constraint", "Topic"], a: 0, why: "The role sets a viewpoint or style." },
        { q: "Why is a role useful?", o: ["It makes the AI a real person", "It changes the style and viewpoint of the answer", "It makes the AI always right", "It is required by law"], a: 1, why: "A role guides style. It doesn’t make the AI a real expert." },
        { q: "“…for a Class 6 student, using a kitchen example” is…", o: ["Context", "Role", "Format", "Constraint"], a: 0, why: "Background details about audience and situation are context." }
      ],
      challenge: { t: "Recipe remix", p: "Take one recipe prompt and change ONLY the role three times (e.g. tutor, poet, sports commentator). Predict how each answer would change." },
      remember: ["Recipe: Role + Task + Context + Format + Constraints.", "Not every prompt needs every part, but more detail means less guessing.", "Roles change style; they don’t make the AI a real expert or a real person."]
    },
    /* 4 */
    {
      title: "AI for Understanding School Subjects", bigQuestion: "Can AI be my study buddy?", time: "2 sessions",
      goals: ["Use AI to re-explain concepts, give examples and create practice.", "Compare AI explanations with class materials.", "Prove understanding by solving problems without AI."],
      story: { title: "Story time: Pizza fractions", text: "Rohan didn’t understand fractions. He asked an approved AI tutor: <i>“Explain fractions using pizza slices for a Class 5 student.”</i> 🍕 Suddenly it clicked: ½ = one of two equal slices! But his teacher said: <i>“Now solve two questions <b>without</b> AI.”</i> He did, and that’s how he knew he really understood." },
      learn: [
        { h: "Four ways AI can help you learn", p: "<ul><li>🔄 <b>Re-explain</b> a difficult concept in a different way.</li><li>🧩 <b>Give examples</b> from everyday life.</li><li>📝 <b>Create practice questions</b> to test yourself.</li><li>🗓️ <b>Make a study plan</b> for a test.</li></ul>" },
        { h: "Compare with class materials", p: "<p>AI explanations can be wrong or use methods different from your teacher’s. Always compare with your <b>textbook</b> and <b>class notes</b>. If the AI says something different from your teacher, <b>ask your teacher</b>.</p>" },
        { h: "Use AI to learn, not to skip learning", p: "<p>If AI does your homework, <b>you</b> don’t learn anything, and in the test, AI won’t be there! Use AI to understand, then practise on your own. The proof of learning is when you can explain or solve it <b>without</b> AI.</p>", analogy: "AI is like training wheels on a bicycle. They help you get started, but the goal is to ride on your own." }
      ],
      diagram: { type: "flow", title: "The smart study loop", steps: [{ i: "😕", t: "Stuck", s: "don’t understand" }, { i: "💬", t: "Ask AI", s: "explain another way" }, { i: "📘", t: "Compare", s: "with textbook/notes" }, { i: "✏️", t: "Practise alone", s: "solve without AI" }, { i: "🎉", t: "Understand", s: "can explain it myself" }], caption: "AI helps in step 2, but steps 3 and 4 are what turn an explanation into real learning." },
      diagram2: { type: "chat", title: "Two explanations of fractions", aiName: "Study buddy", userName: "Rohan", msgs: [{ who: "user", t: "Explain ¾ using pizza for a Class 5 student." }, { who: "ai", t: "🍕 Cut a pizza into 4 equal slices. Eat 3. You ate ¾ of the pizza: 3 parts out of 4 equal parts!" }, { who: "user", t: "Now explain ¾ using a number line." }, { who: "ai", t: "📏 Draw a line from 0 to 1. Split it into 4 equal jumps. ¾ is where you land after 3 jumps." }, { who: "note", t: "Two different explanations of the same idea. Which one helps you more?" }] },
      examples: [
        { i: "🔢", t: "Maths", p: "Ask for a step-by-step method, then try similar problems yourself.", how: "Re-explain + practise" },
        { i: "🌍", t: "Geography", p: "Ask for a memory trick for the order of planets or continents.", how: "Memory aid" },
        { i: "🗣️", t: "Languages", p: "Ask for 5 example sentences using a new word, then write your own.", how: "Examples" },
        { i: "🧪", t: "Science", p: "Ask for an everyday analogy for electricity, then check it with your teacher.", how: "Analogy + verify" }
      ],
      dyk: "Testing yourself (called “retrieval practice”) is one of the most effective ways to remember things, much better than just re-reading!",
      keywords: [["Concept", "An important idea you need to understand."], ["Analogy", "A comparison to something familiar that helps explain an idea."], ["Practice question", "A question to test whether you understand."], ["Retrieval practice", "Testing yourself to strengthen memory."]],
      lab: {
        title: "Explain It Two Ways", time: "40 min", kind: "Screen + independent practice", group: "Individual",
        goal: "Get two different AI explanations, compare them with your textbook, then prove you understand without AI.",
        steps: ["Choose a topic you find tricky from Maths, Science or English.", "In the practice chatbot, click both explanations of “area”. Which one helps you more?", "With your teacher, ask an approved AI for two explanations of YOUR topic (e.g. with a story and with a diagram).", "Compare both with your textbook. Note any differences.", "Write a 5-question revision quiz for your topic and answer it <b>without AI</b>."],
        widget: { type: "chatSim", title: "Study buddy", aiName: "Study buddy", prompts: [{ label: "Way 1", q: "Explain area for a Class 5 student using floor tiles.", a: "🟦 Imagine covering your bedroom floor with square tiles that are 1 metre on each side. If 3 rows of 4 tiles fit, you used 12 tiles. The area is 12 square metres. Area = how many squares cover a surface!", note: "Everyday example. Easy to picture." }, { label: "Way 2", q: "Explain area using a formula for a Class 5 student.", a: "📐 For a rectangle, Area = length × width. A rectangle 4 m long and 3 m wide has area 4 × 3 = 12 m². We write “m²” because we are counting squares.", note: "Formula method. Fast to use once you understand Way 1." }, { label: "Practice", q: "Give me 3 practice questions on area, answers at the end.", a: "1. A rectangle is 5 cm by 2 cm. What is its area? 2. A square has sides of 6 m. Area? 3. A garden is 8 m × 4 m. Area?<br><br><i>Answers: 10 cm², 36 m², 32 m²</i>", note: "Cover the answers, solve them yourself, then check!" }] },
        record: { title: "Compare the explanations", cols: ["Explanation", "What I liked", "Matches my textbook? ✔/✘"], rows: [["Way 1"], ["Way 2"]] },
        reflect: ["Which explanation helped you most? Why?", "How did you prove to yourself that you understood?"]
      },
      worksheet: [
        { type: "sort", title: "Learning or skipping learning?", cats: ["Helps me learn", "Skips my learning"], items: [["Asking AI to explain a concept differently", 0], ["Asking AI to write my whole essay", 1], ["Asking AI for practice questions", 0], ["Copying AI’s maths answers into homework", 1], ["Asking AI for an analogy, then checking with my teacher", 0], ["Asking AI to do my worksheet and submitting it", 1]] },
        { type: "short", title: "My study prompt", items: ["Write a recipe prompt asking AI to explain a topic you find difficult.", "How will you check that the AI’s explanation is correct?"], lines: 3 },
        { type: "table", title: "My 5-question revision quiz", intro: "Write questions on your topic. Answer them WITHOUT AI.", cols: ["Question", "My answer", "Correct? ✔/✘"], rows: 5 }
      ],
      mcq: [
        { q: "What is the best use of AI for learning?", o: ["Doing all homework", "Re-explaining a concept, then practising yourself", "Copying answers", "Avoiding the textbook"], a: 1, why: "Use AI to understand, then prove it yourself." },
        { q: "AI’s explanation differs from your teacher’s. What do you do?", o: ["Trust AI", "Ask your teacher", "Ignore both", "Pick one randomly"], a: 1, why: "Teachers can clarify. AI may be wrong or use a different method." },
        { q: "How do you know you truly understand a topic?", o: ["AI said so", "You can explain or solve it without AI", "You read it once", "You copied notes"], a: 1, why: "Independent explanation and practice show real learning." },
        { q: "An analogy is…", o: ["A comparison to something familiar", "A type of computer", "A test", "A wrong answer"], a: 0, why: "Analogies connect new ideas to familiar things." },
        { q: "Why is self-testing helpful?", o: ["It strengthens memory (retrieval practice)", "It is faster than learning", "It avoids teachers", "It isn’t helpful"], a: 0, why: "Retrieval practice is one of the best memory strategies." }
      ],
      challenge: { t: "Teach it back", p: "After learning a topic, record a 1-minute explanation (or explain to a family member) without notes. Then check it against your textbook." },
      remember: ["AI can re-explain, give examples, create practice and plan study.", "Compare with class materials and ask your teacher about differences.", "Prove understanding by working without AI."]
    },
    /* 5 */
    {
      title: "Research and Fact Checking", bigQuestion: "How can I tell if an AI fact is true?", time: "2 sessions", mood: "think",
      goals: ["Use AI to generate search terms, questions and notes.", "Spot factual claims and verify them.", "Recognise invented sources."],
      story: { title: "Story time: The book that didn’t exist", text: "Meera’s AI tool gave her a great quote and a source: <i>“The Complete Book of Moon Facts by J. Smith, 2019.”</i> Her librarian searched everywhere. The book <b>didn’t exist</b>! 📚❌ The AI had made it up. Meera learned that AI can help you <i>start</i> research, but <b>you</b> must check every important claim." },
      learn: [
        { h: "How AI can help research", p: "<ul><li>🔑 Suggest <b>search terms</b> and keywords.</li><li>❓ Suggest <b>questions</b> to investigate.</li><li>🗂️ Help <b>organise</b> your notes under headings.</li><li>📝 Summarise a text <b>you</b> provide.</li></ul>" },
        { h: "What is a factual claim?", p: "<p>A <b>claim</b> is a statement that says something is true, such as a number, a date, a name or a cause. “Saturn has many moons” is a claim. Every important claim must be checked. Numbers can change: astronomers keep discovering new moons, so an old answer can be <b>outdated</b>.</p>" },
        { h: "How to verify", p: "<ol><li>Highlight each claim in the AI answer.</li><li>Find it in a <b>trusted source</b>: your textbook, an encyclopedia, a museum or space-agency website, or a source your teacher chose.</li><li>Check that the source is <b>current</b> and <b>reliable</b>.</li><li>Record the claim and your evidence in a two-column table.</li></ol>", analogy: "Fact-checking is like being a judge: the AI is a witness. You don’t believe a witness without evidence!" },
        { h: "Watch out for invented sources", p: "<p>AI can produce <b>fake book titles, web links or quotes</b> that look real. Always check that a source actually exists before you use it.</p>" }
      ],
      diagram: { type: "flow", title: "From AI claim to verified fact", steps: [{ i: "🤖", t: "AI answer", s: "contains claims" }, { i: "🖍️", t: "Highlight", s: "each claim" }, { i: "📚", t: "Find source", s: "trusted & current" }, { i: "⚖️", t: "Compare", s: "same? different?" }, { i: "✅", t: "Verified", s: "or ❌ corrected" }] },
      diagram2: { type: "grid", title: "Claim → evidence table", cols: ["AI claim", "Trusted source", "Verdict"], rows: [["Whales are fish", "Science textbook p. 42", "❌ Mammals"], ["Water boils at 100 °C at sea level", "Encyclopedia", "✅ True"], ["Great Wall visible from space by eye", "Space agency website", "❌ Myth"], ["Book: “Moon Facts” by J. Smith", "Library catalogue", "❌ Doesn’t exist"]], marks: { "0,2": "lo", "1,2": "hi", "2,2": "lo", "3,2": "lo" }, rowHead: false, caption: "A two-column (or three-column) table makes checking organised and visible." },
      examples: [
        { i: "🪐", t: "Moon counts", p: "In 2025 astronomers announced over 100 newly found moons of Saturn. Older answers became outdated overnight!", how: "Check current sources" },
        { i: "📰", t: "News", p: "Journalists check claims with at least two independent sources before publishing.", how: "Professional fact-checking" },
        { i: "🏛️", t: "Museums", p: "Museum websites are reliable sources for history and science facts.", how: "Trusted source" },
        { i: "🔗", t: "Fake links", p: "AI sometimes gives web links that lead nowhere. Always open and check them.", how: "Invented sources" }
      ],
      dyk: "The myth that the Great Wall of China is visible from space with the naked eye has been corrected by astronauts, but it still appears in many places online!",
      keywords: [["Claim", "A statement that says something is true."], ["Verify", "To check that something is true using evidence."], ["Trusted source", "A reliable, checked source like a textbook or official website."], ["Evidence", "Information that shows whether a claim is true."], ["Invented source", "A fake reference that AI made up."]],
      lab: {
        title: "Claim Detective", time: "40 min", kind: "Screen + textbook/library", group: "Pairs",
        goal: "Find false claims and invented sources in an AI answer and verify every claim.",
        materials: ["Textbooks or teacher-selected websites", "Highlighter"],
        steps: ["Read the AI research answer below. Click every claim you think is false or suspicious.", "Press <b>Check</b> and read the corrections.", "Choose three claims and verify them in a trusted source. Fill in the claim/evidence table.", "Discuss: how could you tell the source might be invented?", "Write a tip for other students about fact-checking AI."],
        widget: { type: "spotError", title: "Find the false claims", aiName: "AI research answer: Amazing Earth facts", sentences: [["Mount Everest is the highest mountain above sea level.", false], ["The Great Wall of China is easy to see from the Moon with your eyes.", true, "Myth. It is far too narrow to see from the Moon."], ["Water boils at 100 °C at sea level.", false], ["Humans only use 10% of their brains.", true, "Myth. Brain scans show we use virtually all of the brain."], ["The Pacific is the largest ocean.", false], ["Lightning never strikes the same place twice.", true, "Myth. Tall buildings are struck many times every year."], ["Source: “The Complete Book of Earth Secrets” by J. Smith (2019).", true, "This book could not be found in any library catalogue. Treat unverified sources as suspicious."], ["Plants release oxygen during photosynthesis.", false]] },
        record: { title: "Claim → Evidence table", cols: ["AI claim", "Where I checked", "Verdict ✔/✘", "Correct fact"], rows: 3 },
        reflect: ["Why do myths keep appearing in AI answers?", "Why should a source be current as well as reliable?"]
      },
      worksheet: [
        { type: "sort", title: "Trusted source or not?", cats: ["Usually trusted", "Check carefully"], items: [["Your school textbook", 0], ["A random comment on a video", 1], ["A national space agency website", 0], ["A link an AI gave you that you haven’t opened", 1], ["A museum website", 0], ["A message forwarded many times on a chat app", 1]] },
        { type: "fill", title: "Fact-check vocabulary", items: [["A statement that says something is true is a ___.", "claim"], ["To ___ means to check with evidence.", "verify"], ["Information that has changed and is no longer true is ___.", "outdated"], ["A book or link that AI made up is an ___ source.", "invented/fake"]] },
        { type: "short", title: "Think like a researcher", items: ["List three search terms you would use to research “how bees make honey”.", "Why shouldn’t you copy an AI’s source list without checking it?"], lines: 3 }
      ],
      mcq: [
        { q: "What is a claim?", o: ["A question", "A statement that says something is true", "A picture", "A prompt"], a: 1, why: "Claims are statements that can be checked." },
        { q: "AI gives you a book title as a source. What should you do?", o: ["Use it immediately", "Check that the book actually exists", "Ignore all books", "Add more fake books"], a: 1, why: "AI can invent sources. Verify they exist." },
        { q: "Which is the most trusted source for a science fact?", o: ["An anonymous comment", "Your science textbook", "A forwarded message", "A guess"], a: 1, why: "Textbooks are checked by experts." },
        { q: "Why might an AI’s number of moons for Saturn be wrong?", o: ["Moons disappear", "New moons are discovered, so old data becomes outdated", "AI can’t count", "Saturn has no moons"], a: 1, why: "Scientific knowledge updates. Check current sources." },
        { q: "How can AI help with research?", o: ["Suggesting search terms and questions", "Replacing all sources", "Guaranteeing truth", "Writing fake quotes"], a: 0, why: "AI can help you start and organise research, but you verify." }
      ],
      challenge: { t: "Two-source rule", p: "Pick one claim and find it in TWO independent trusted sources. Do they agree? Write what you found." },
      remember: ["AI can suggest search terms, questions and organise notes.", "Highlight claims and verify each in a trusted, current source.", "AI can invent sources. Always check they exist."]
    },
    /* 6 */
    {
      title: "Writing, Editing and Storytelling", bigQuestion: "How can AI help me write, while I stay the author?", time: "2 sessions",
      goals: ["Use AI to brainstorm titles, plan stories and suggest vocabulary.", "Edit for clarity and decide which edits to accept.", "Keep your own voice and be honest about AI help."],
      story: { title: "Story time: Three endings", text: "Ishaan’s story about a lost kite had no ending. He asked an AI for <b>three possible endings</b>. One was sad, one was silly and one was boring. He liked a bit of the silly one, <b>changed it</b>, and wrote an ending where the kite lands in the school principal’s garden during a cricket match! 🪁 His teacher said it was the most original ending in the class." },
      learn: [
        { h: "Ways AI can help writers", p: "<ul><li>💡 Brainstorm <b>titles</b>, characters or settings.</li><li>🗺️ Help plan a story <b>outline</b>: beginning, problem, resolution.</li><li>📖 Suggest <b>vocabulary</b>: more interesting words than “nice” or “said”.</li><li>🔍 Point out <b>unclear sentences</b> in your draft.</li></ul>" },
        { h: "You are the author", p: "<p>The student remains the <b>author</b>. That means <b>you</b> choose the ideas, write the sentences and make the decisions. Submitting AI-generated work as entirely your own is <b>not honest</b>, and it means you miss the chance to grow as a writer.</p>", analogy: "A good editor or coach gives suggestions, but the athlete runs the race. AI can coach; you write the story." },
        { h: "Accept, change or reject", p: "<p>When AI suggests edits, treat each one as a choice:</p><ul><li>✅ <b>Accept</b> it if it makes your meaning clearer.</li><li>✏️ <b>Change</b> it to fit your voice.</li><li>❌ <b>Reject</b> it if it changes what you wanted to say.</li></ul><p>Keep a record of which edits you accepted. This makes your AI use transparent.</p>" }
      ],
      diagram: { type: "flow", title: "Story outline: the story mountain", steps: [{ i: "🌅", t: "Beginning", s: "characters & setting" }, { i: "⚡", t: "Problem", s: "something goes wrong" }, { i: "🧗", t: "Rising action", s: "attempts & challenges" }, { i: "🎯", t: "Resolution", s: "problem solved" }, { i: "🌙", t: "Ending", s: "how things changed" }] },
      diagram2: { type: "sort", title: "Accept, change or reject?", machine: "✍️", startText: "Reviewing AI edits…", bins: [{ i: "✅", t: "Accept" }, { i: "✏️", t: "Change" }, { i: "❌", t: "Reject" }], items: [{ t: "Fix spelling “recieve” → “receive”", bin: 0 }, { t: "Replace “nice” with “breathtaking”", bin: 1 }, { t: "Rewrite my whole ending", bin: 2 }, { t: "Split a very long sentence", bin: 0 }, { t: "Change my character’s name", bin: 2 }], caption: "You decide what happens to every suggestion. That’s what being the author means." },
      examples: [
        { i: "📚", t: "Authors", p: "Many professional writers use spell-checkers and editors, but the story and voice are theirs.", how: "Editing support" },
        { i: "📰", t: "School newsletter", p: "Students brainstorm headlines with AI, then pick and polish one.", how: "Brainstorming" },
        { i: "🎭", t: "Drama club", p: "AI suggests character names; the club writes the play together.", how: "Idea generation" },
        { i: "🌏", t: "Second-language learners", p: "AI can point out grammar mistakes so learners understand their errors.", how: "Feedback" }
      ],
      dyk: "The word “author” comes from Latin “auctor”, meaning “creator” or “one who makes something grow”.",
      keywords: [["Author", "The person who creates and is responsible for a piece of writing."], ["Outline", "A plan of the main parts of a story or essay."], ["Draft", "An early version of writing that will be improved."], ["Edit", "To improve writing by changing words or sentences."], ["Voice", "Your own personal style of writing."]],
      lab: {
        title: "Story Studio: Three Endings", time: "45 min", kind: "Screen + writing", group: "Individual",
        goal: "Plan a story, gather AI suggestions, then write an original ending and record your edit decisions.",
        steps: ["Plan a story with a beginning, problem and resolution in the outline table.", "Click the prompts in the practice chatbot to see AI title and ending suggestions.", "Choose ONE ending idea and <b>change</b> it to make it yours.", "Write your ending (6–8 sentences).", "Ask the practice bot for clarity feedback, then record which edits you accepted or rejected."],
        widget: { type: "chatSim", title: "Writing helper", aiName: "Writing helper", prompts: [{ q: "Suggest 3 titles for a story about a lost kite.", a: "1. The Kite That Ran Away 🪁 2. Up, Up and Gone! 3. The Great Kite Chase", note: "Pick one, combine two, or invent your own!" }, { q: "Give 3 possible endings for a story where a boy’s kite flies away.", a: "1. 😢 The kite is never found, but the boy builds a better one. 2. 😂 The kite lands on the school principal’s head during assembly. 3. 🙂 A neighbour finds it and they become friends.", note: "Don’t copy. Choose one spark and change it." }, { q: "Point out unclear sentences: “He ran and ran and then it was gone and he was sad and he went home and it was there.”", a: "This sentence joins too many ideas with “and”. It’s unclear what “it” means at the end. Try splitting it into 3 sentences and naming the kite.", note: "Notice: the helper explained the problem but didn’t rewrite it for you." }] },
        record: { title: "My story outline", cols: ["Beginning", "Problem", "Resolution"], rows: 1 },
        reflect: ["Which AI suggestion did you change most? How?", "Is your final story in your own voice? How do you know?"]
      },
      worksheet: [
        { type: "table", title: "Edit decision log", intro: "Record each AI suggestion and what you did with it.", cols: ["AI suggestion", "Accepted / Changed / Rejected", "Why?"], rows: 4 },
        { type: "tf", title: "True or False?", items: [["If AI writes my story, I am still the only author.", false], ["AI can help me find better vocabulary.", true], ["I must accept every edit AI suggests.", false], ["Keeping a record of AI edits makes my work transparent.", true]] },
        { type: "short", title: "Write an original ending", items: ["Write your own ending for the lost-kite story (6–8 sentences). Use one idea you changed from the AI suggestions."], lines: 8 }
      ],
      mcq: [
        { q: "Who is the author when you use AI to brainstorm?", o: ["The AI", "You: you choose, write and decide", "Nobody", "The computer company"], a: 1, why: "You remain the author by making the decisions and writing." },
        { q: "AI suggests rewriting your entire ending. Best response?", o: ["Accept without reading", "Reject or change it so it stays your idea", "Delete your story", "Copy it and hide that AI helped"], a: 1, why: "You keep control of your story’s ideas." },
        { q: "A story outline includes…", o: ["Beginning, problem, resolution", "Only a title", "Only pictures", "A list of words"], a: 0, why: "The story mountain: beginning, problem, resolution." },
        { q: "Which is an honest use of AI in writing?", o: ["Submitting an AI story as your own", "Asking for vocabulary ideas, then writing yourself", "Copying a friend’s AI story", "Hiding AI use"], a: 1, why: "Using AI for support while you write is honest, especially if you acknowledge it." },
        { q: "Your “voice” in writing means…", o: ["How loud you read", "Your own personal style", "The AI’s style", "Spelling"], a: 1, why: "Voice is your unique way of writing." }
      ],
      challenge: { t: "Voice detective", p: "Write two short paragraphs on the same topic: one in your own voice and one “AI-style” (very formal and general). Ask a friend to guess which is yours. What gave it away?" },
      remember: ["AI can help brainstorm, plan, suggest words and point out unclear sentences.", "You are the author: you choose, write and decide.", "Accept, change or reject each suggestion, and keep a record."]
    },
    /* 7 */
    {
      title: "Images, Posters and Presentations", bigQuestion: "How do I use AI images responsibly?", time: "2 sessions",
      goals: ["Write image prompts with subject, setting, style and purpose.", "Check generated visuals for errors, stereotypes and misleading details.", "Plan a poster with a title, key facts and one illustration."],
      story: { title: "Story time: The water cycle that went wrong", text: "Neha asked an image tool for a water-cycle poster. It looked beautiful! But the arrows went the <b>wrong way</b>, and the label said “evaporashun”. 🌧️ Her friend almost printed it. Neha’s rule now: <b>check every label, every arrow, every detail</b> before using a generated image." },
      learn: [
        { h: "How image generators work", p: "<p>Image generators learned from huge numbers of pictures and their descriptions. When you type a description, they create a <b>new</b> image that matches patterns in your words. They don’t understand science, so they can make spelling mistakes, wrong labels or impossible details.</p>" },
        { h: "The image prompt formula", p: "<ul><li>🧸 <b>Subject:</b> what is in the picture? (the water cycle)</li><li>🏞️ <b>Setting:</b> where? (mountains, sea and clouds)</li><li>🎨 <b>Style:</b> how should it look? (colourful, cartoon, simple shapes)</li><li>🎯 <b>Purpose:</b> what is it for? (an educational poster for Class 6)</li><li>🏷️ <b>Details:</b> labels for evaporation, condensation, precipitation</li></ul>" },
        { h: "Check before you use", p: "<p>Look carefully for:</p><ul><li>❌ <b>Mistakes:</b> wrong labels, spelling, extra fingers, impossible objects.</li><li>⚖️ <b>Stereotypes:</b> does it show only one kind of person for a job (e.g. all scientists as men)?</li><li>🎭 <b>Misleading details:</b> could someone think a made-up image is a real photo?</li></ul><p>Follow your school’s rules about generated images and always say when an image was AI-generated.</p>", analogy: "A generated image is like a sketch from an artist who has never been to school. It may look amazing, but you must check the facts!" }
      ],
      diagram: { type: "layers", title: "Building an image prompt", blocks: [{ i: "🧸", t: "Subject", s: "the water cycle" }, { i: "🏞️", t: "Setting", s: "mountains, a lake, the sun and clouds" }, { i: "🎨", t: "Style", s: "colourful, cartoon style, simple shapes" }, { i: "🎯", t: "Purpose", s: "an educational poster for Class 6" }, { i: "🏷️", t: "Details", s: "simple labels: evaporation, condensation, precipitation" }], result: "▶ Create a colourful, cartoon-style educational poster illustration of the water cycle with mountains, a lake, the sun and clouds, for Class 6, with simple labels for evaporation, condensation and precipitation." },
      diagram2: { type: "cycle", title: "The water cycle (check AI images against this!)", center: "💧 Water<br>cycle", steps: [{ i: "☀️", t: "Evaporation", s: "water → vapour" }, { i: "☁️", t: "Condensation", s: "vapour → clouds" }, { i: "🌧️", t: "Precipitation", s: "rain, snow" }, { i: "🏞️", t: "Collection", s: "rivers, lakes, sea" }], caption: "Use a correct diagram like this from your textbook to check every arrow and label on a generated poster." },
      examples: [
        { i: "🏫", t: "Class posters", p: "Generated backgrounds can decorate a poster, but facts and labels should be student-made.", how: "Decoration + student content" },
        { i: "🎲", t: "Board games", p: "Students design game cards with AI art, then check for stereotypes.", how: "Creative + critical" },
        { i: "📰", t: "News", p: "Some news sites label AI images clearly so readers aren’t misled.", how: "Transparency" },
        { i: "🎤", t: "Presentations", p: "AI layout helpers suggest slide designs; students write the content.", how: "Design support" }
      ],
      dyk: "Early image generators often drew hands with six or seven fingers, a famous clue that a picture was AI-made!",
      keywords: [["Generated image", "A new picture created by AI from a text description."], ["Stereotype", "An unfair, oversimplified idea about a group of people."], ["Misleading", "Giving a false idea of what is true."], ["Label", "Text on a diagram that names its parts."]],
      lab: {
        title: "Poster Planner + Image Checker", time: "45 min", kind: "Screen + design", group: "Pairs",
        goal: "Write a strong image prompt, plan a poster and check a generated visual for problems.",
        steps: ["Use the image prompt builder to write a prompt for an educational poster on your topic.", "Your teacher may generate the image on the class screen with an approved tool.", "Check the image using the checklist: labels, spelling, arrows, stereotypes, misleading details.", "Plan your poster: a title, three key facts YOU wrote and checked, and one illustration.", "Add a note: “Illustration generated with AI; facts written by me.”"],
        widget: { type: "template", title: "Image prompt builder", score: true, outTitle: "🎨 Your image prompt", fields: [{ k: "style", label: "Style", i: "🎨", ph: "colourful cartoon" }, { k: "purpose", label: "Purpose", i: "🎯", ph: "educational poster" }, { k: "subject", label: "Subject", i: "🧸", ph: "the life cycle of a butterfly" }, { k: "setting", label: "Setting", i: "🏞️", ph: "in a sunny garden with flowers" }, { k: "details", label: "Details / labels", i: "🏷️", ph: "simple labels for egg, caterpillar, chrysalis and butterfly" }], template: "Create a {style} {purpose} illustration of {subject}, {setting}, with {details}." },
        record: { title: "Image check", cols: ["Check", "OK? ✔/✘", "Problem found"], rows: [["Labels correct"], ["Spelling correct"], ["Arrows / order correct"], ["No stereotypes"], ["Not misleading"]] },
        reflect: ["What mistakes did the generated image have?", "Why should facts on a poster be written and checked by you?"]
      },
      worksheet: [
        { type: "match", title: "Image prompt parts", pairs: [["“a red panda”", "Subject"], ["“in a misty bamboo forest”", "Setting"], ["“watercolour style”", "Style"], ["“for a wildlife-protection poster”", "Purpose"]] },
        { type: "sort", title: "What’s the problem?", cats: ["Factual mistake", "Stereotype", "Misleading"], items: [["A water-cycle poster with arrows going backwards", 0], ["A picture where every doctor is shown as a man", 1], ["A realistic fake photo of the principal riding a dinosaur shared as real", 2], ["A label that says “condensashun”", 0], ["Showing only one kind of family as “normal”", 1]] },
        { type: "draw", title: "My poster plan", prompt: "Plan your poster: title at the top, three key facts, one illustration box, and a note about AI use.", height: 260 }
      ],
      mcq: [
        { q: "Which is the strongest image prompt?", o: ["Water.", "A picture.", "A colourful cartoon poster of the water cycle for Class 6 with labels for evaporation, condensation and precipitation.", "Make it nice."], a: 2, why: "It includes subject, style, purpose and details." },
        { q: "A generated poster has a misspelled label. You should…", o: ["Print it anyway", "Fix or replace the label before using it", "Blame the AI and ignore it", "Share it online"], a: 1, why: "Check and correct every detail." },
        { q: "An image shows all engineers as men. This is an example of…", o: ["A stereotype", "Good design", "Accurate data", "A label"], a: 0, why: "Stereotypes are unfair, oversimplified ideas about groups." },
        { q: "Why label AI-generated images?", o: ["So people aren’t misled", "To make them colourful", "It is never needed", "To hide mistakes"], a: 0, why: "Transparency prevents people thinking fake images are real." },
        { q: "Image generators create pictures by…", o: ["Taking real photos", "Using patterns learned from many images and descriptions", "Asking artists", "Copying one picture"], a: 1, why: "They generate new images from learned patterns." }
      ],
      challenge: { t: "Stereotype swap", p: "Write an image prompt for “a scientist at work” that avoids stereotypes. What words did you add to show variety?" },
      remember: ["Image prompt = subject + setting + style + purpose + details.", "Check for mistakes, stereotypes and misleading details.", "Follow school rules and label AI-generated images."]
    },
    /* 8 */
    {
      title: "Translation and Communication", bigQuestion: "Can AI translate exactly what I mean?", time: "1–2 sessions",
      goals: ["Use translation tools to compare words and phrases.", "Understand that meaning, tone and culture can be lost.", "Ask a fluent speaker to check important translations."],
      story: { title: "Story time: Raining cats and dogs", text: "Kiran told his new friend from Japan, <i>“It’s raining cats and dogs!”</i> His friend typed it into a translation app and looked worried. 🐱🐶 The app had translated it <b>word for word</b>, and his friend thought animals were falling from the sky! Kiran learned that some phrases (idioms) don’t translate literally." },
      learn: [
        { h: "How AI translation works", p: "<p>Translation AI learned from millions of sentences that people had already translated. It finds patterns between languages and predicts the most likely translation. It works well for simple sentences but can struggle with <b>idioms</b>, <b>tone</b>, <b>culture</b> and words with <b>several meanings</b>.</p>" },
        { h: "What can get lost", p: "<ul><li>🐱 <b>Idioms:</b> “break a leg” means “good luck”, not an injury!</li><li>🙏 <b>Tone and respect:</b> Many languages have a polite form for elders. In Hindi, “आप कैसे हैं?” (aap kaise hain) is respectful, while “तुम कैसे हो?” (tum kaise ho) is friendly. In Telugu, “మీరు ఎలా ఉన్నారు?” (meeru ela unnaru) is respectful.</li><li>🏦 <b>Multiple meanings:</b> “bank” can be a river bank or a money bank. “Bat” can be an animal or a cricket bat.</li><li>🌏 <b>Culture:</b> some ideas don’t exist in every culture.</li></ul>" },
        { h: "Check important translations", p: "<p>For anything important (a letter, a sign, a message to an elder), ask a <b>fluent speaker</b> or <b>teacher</b> to check that it sounds natural and respectful.</p>", analogy: "A translation app is like a helpful tourist phrasebook: great for simple things, but a local friend knows what people really say." }
      ],
      diagram: { type: "flow", title: "Safe translation steps", steps: [{ i: "✍️", t: "Write simply", s: "short, clear sentence" }, { i: "🌐", t: "Translate", s: "approved tool" }, { i: "🔁", t: "Back-translate", s: "translate it back. Same meaning?" }, { i: "🧑‍🏫", t: "Ask a speaker", s: "natural & respectful?" }, { i: "✅", t: "Use it", s: "with confidence" }], caption: "Back-translation is a handy trick: translate your result back into English and see if the meaning survived." },
      diagram2: { type: "compare", title: "Literal vs. real meaning", left: { i: "📖", t: "Word-for-word", items: ["“Raining cats and dogs” → animals falling 🐱🐶", "“Break a leg” → hurt yourself 🦵", "“Piece of cake” → a dessert 🍰"] }, right: { i: "💬", t: "What it really means", items: ["It’s raining very heavily 🌧️", "Good luck! 🍀", "Something very easy ✅"] } },
      examples: [
        { i: "🏥", t: "Hospitals", p: "Hospitals use trained human interpreters for medical conversations, because mistakes could be dangerous.", how: "Human check for important uses" },
        { i: "✈️", t: "Travel", p: "Tourists use translation apps for menus and directions: simple, low-risk tasks.", how: "Everyday translation" },
        { i: "🎬", t: "Subtitles", p: "AI drafts subtitles quickly; human translators fix jokes and idioms.", how: "AI + human" },
        { i: "👵", t: "Family", p: "A student translates a birthday wish into Telugu, then asks Grandma if it sounds right.", how: "Fluent speaker check" }
      ],
      dyk: "There are over 7,000 languages in the world, and India alone has 22 officially recognised languages in its Constitution!",
      keywords: [["Translation", "Changing words from one language into another."], ["Idiom", "A phrase whose meaning is different from its individual words."], ["Tone", "The feeling or attitude of words: polite, friendly, formal."], ["Back-translation", "Translating a result back to the original language to check meaning."], ["Fluent speaker", "Someone who speaks a language very well."]],
      lab: {
        title: "Lost in Translation", time: "35 min", kind: "Screen + family/teacher check", group: "Pairs",
        goal: "Discover what translation tools can and can’t do, and practise checking.",
        steps: ["Flip the cards below to find the real meanings of idioms and tricky words.", "With your teacher, translate a short greeting (e.g. “Good morning, how are you?”) into Telugu, Hindi or another language using an approved tool.", "Back-translate the result into English. Did the meaning change?", "Ask a fluent speaker (family member or teacher) whether it sounds natural and respectful.", "Compare two translations of the same sentence and note differences."],
        widget: { type: "flipCards", title: "Tricky phrases", intro: "Guess the real meaning, then flip!", cards: [{ i: "🐱🐶", f: "“It’s raining cats and dogs.”", b: "It’s raining very heavily. Word-for-word translation would confuse people!" }, { i: "🦵", f: "“Break a leg!”", b: "Good luck! (Often said before a performance.)" }, { i: "🍰", f: "“It’s a piece of cake.”", b: "It’s very easy." }, { i: "🏦", f: "“I sat by the bank.”", b: "Which bank? A river bank or a money bank? Context decides, and tools can guess wrongly." }, { i: "🙏", f: "Greeting your grandfather in Hindi", b: "Use the respectful form: “आप कैसे हैं?” (aap kaise hain), not the casual “तुम कैसे हो?”." }, { i: "🦇", f: "“The bat flew away.”", b: "An animal or a cricket bat? Usually an animal, but a tool may pick the wrong word in some languages." }] },
        record: { title: "Translation comparison", cols: ["English sentence", "Translation", "Back-translation", "Speaker’s comment"], rows: 2 },
        reflect: ["What surprised you about translation?", "When would you definitely ask a human to check?"]
      },
      worksheet: [
        { type: "match", title: "Idioms and meanings", pairs: [["Raining cats and dogs", "Raining very heavily"], ["Break a leg", "Good luck"], ["Piece of cake", "Very easy"], ["Under the weather", "Feeling a little sick"], ["Hit the books", "Study hard"]] },
        { type: "short", title: "Many meanings", items: ["Write two sentences using “light” with different meanings.", "Why might a translation tool choose the wrong meaning?"], lines: 2 },
        { type: "tf", title: "True or False?", items: [["Translation tools always understand idioms.", false], ["Back-translation can help check meaning.", true], ["Important translations should be checked by a fluent speaker.", true], ["Tone and respect never change between languages.", false]] }
      ],
      mcq: [
        { q: "What is an idiom?", o: ["A spelling mistake", "A phrase whose meaning differs from its words", "A type of robot", "A long word"], a: 1, why: "Idioms have non-literal meanings." },
        { q: "What is back-translation?", o: ["Translating backwards letters", "Translating the result back to the original language to check meaning", "Deleting a translation", "Reading right to left"], a: 1, why: "It checks whether meaning survived." },
        { q: "When is a human check most important?", o: ["Translating a menu item for fun", "A letter to an elder or a medical message", "Never", "Only for English"], a: 1, why: "Important or sensitive messages need fluent human review." },
        { q: "“Bank” can confuse translation tools because…", o: ["It’s too short", "It has more than one meaning", "It’s an idiom", "It’s not a real word"], a: 1, why: "Words with several meanings need context." },
        { q: "Respectful forms (like “aap” in Hindi) matter because…", o: ["Tone shows respect and can be lost in translation", "They are longer", "AI prefers them", "They are idioms"], a: 0, why: "Tone and respect are part of meaning." }
      ],
      challenge: { t: "Family phrase book", p: "Make a mini phrase book of five useful phrases in a language spoken in your family or community. Get each one checked by a fluent speaker." },
      remember: ["Translation AI predicts likely translations from patterns.", "Idioms, tone, culture and multiple meanings can be lost.", "Back-translate and ask a fluent speaker for important messages."]
    },
    /* 9 */
    {
      title: "Organising Information and Time", bigQuestion: "Can AI help me plan, and is the plan realistic?", time: "1–2 sessions",
      goals: ["Use AI to turn tasks into timetables, checklists and grouped notes.", "Give only non-sensitive information.", "Check that a plan is realistic and improve it."],
      story: { title: "Story time: The impossible timetable", text: "Zara asked for a study plan for her exams. It gave her <b>5 hours of study every day</b>, starting at 6 am, with no breaks for lunch! 😩 She laughed and told the AI: <i>“I have school until 3 pm and football on Tuesdays. Make 30-minute blocks with breaks.”</i> The new plan actually fit her life. <b>A plan only works if it’s realistic.</b>" },
      learn: [
        { h: "Ways AI can organise", p: "<ul><li>🗓️ Turn a list of tasks into a <b>timetable</b>.</li><li>✅ Create a <b>checklist</b> for a project.</li><li>🗂️ Group messy notes under <b>headings</b>.</li><li>📊 Put information into a <b>table</b> to compare.</li></ul>" },
        { h: "Share only non-sensitive information", p: "<p>To plan, AI only needs things like subjects, available time and deadlines. It does <b>not</b> need your full name, school, address, health information or family details. Keep it general: “I have 90 free minutes on weekdays.”</p>" },
        { h: "Is it realistic?", p: "<p>AI doesn’t know your life. Check the plan:</p><ul><li>⏰ Does it fit your <b>actual free time</b>?</li><li>☕ Are there <b>breaks</b>, meals, play and sleep?</li><li>⚖️ Are the hardest subjects given enough time?</li><li>🔄 Is it flexible if something changes?</li></ul>", analogy: "An AI plan is like a shoe from a shop: it might look great, but you must try it on to see if it fits!" }
      ],
      diagram: { type: "flow", title: "From messy list to realistic plan", steps: [{ i: "📝", t: "Task list", s: "Maths, Science, English" }, { i: "⏰", t: "Add real time", s: "90 min/day, breaks" }, { i: "🤖", t: "AI drafts plan", s: "timetable" }, { i: "🔍", t: "Reality check", s: "fits my life?" }, { i: "✅", t: "Improved plan", s: "I can follow it" }] },
      diagram2: { type: "grid", title: "A realistic 3-day revision plan", cols: ["Day", "Block 1 (30 min)", "Break", "Block 2 (30 min)", "Break", "Block 3 (30 min)"], rows: [["Mon", "Maths", "☕ 10", "Science", "☕ 10", "English"], ["Tue", "Science", "☕ 10", "English", "⚽ practice", "—"], ["Wed", "English", "☕ 10", "Maths", "☕ 10", "Mixed quiz"]], marks: { "1,5": "lo", "2,5": "hi" }, caption: "Notice Tuesday is shorter because of football practice. A realistic plan fits real life." },
      examples: [
        { i: "🎒", t: "Exam revision", p: "Turn a list of topics into short daily study blocks with breaks.", how: "Timetable" },
        { i: "🔬", t: "Science project", p: "Create a checklist: research, experiment, results, poster, practise talk.", how: "Checklist" },
        { i: "🗒️", t: "Messy notes", p: "Group notes about animals under headings: food, habitat, babies.", how: "Organising notes" },
        { i: "🎉", t: "Class event", p: "Plan a class party: tasks, who does what, deadlines.", how: "Planning" }
      ],
      dyk: "Studying in short focused blocks with breaks (some people use 25-minute blocks) helps many learners concentrate better than studying for hours without a break.",
      keywords: [["Timetable", "A plan showing what to do and when."], ["Checklist", "A list of tasks to tick off when done."], ["Realistic", "Possible to actually do in real life."], ["Non-sensitive information", "General information that doesn’t identify you or reveal private details."]],
      lab: {
        title: "Plan Maker + Reality Check", time: "35 min", kind: "Screen + planning", group: "Individual",
        goal: "Generate a study timetable, then make it realistic for YOUR week.",
        steps: ["Enter your subjects and free time in the planner below. A timetable is created automatically.", "Read the reality check. Is your free time really that long every day?", "Compare the plan with your actual week (school, clubs, meals, family time).", "Adjust the settings until the plan is realistic.", "Copy the improved plan into your weekly study checklist."],
        widget: { type: "timetable", title: "Study timetable planner" },
        record: { title: "My weekly study checklist", cols: ["Day", "Subject / task", "Time", "Done ✔"], rows: [["Mon"], ["Tue"], ["Wed"], ["Thu"], ["Fri"]] },
        reflect: ["What did you change to make the plan realistic?", "What information did you NOT need to share to make a plan?"]
      },
      worksheet: [
        { type: "sort", title: "OK to share for planning?", cats: ["OK to share", "Not needed / private"], items: [["My subjects: Maths, Science, English", 0], ["I have 60 free minutes after school", 0], ["My full name and home address", 1], ["My test is on Friday", 0], ["My medical condition", 1], ["My parents’ phone numbers", 1]] },
        { type: "short", title: "Reality check", items: ["An AI plan says: “Study 4 hours every evening from 5 pm to 9 pm.” Give two reasons this may not be realistic and suggest a better plan."], lines: 5 },
        { type: "fill", title: "Complete", items: [["A list of tasks to tick off is a ___.", "checklist"], ["A plan you can actually follow is ___.", "realistic"], ["Short study blocks should include ___.", "breaks"]] }
      ],
      mcq: [
        { q: "Which information does AI need to make a study plan?", o: ["Your address", "Your subjects and available time", "Your password", "Your parents’ names"], a: 1, why: "Only general, non-sensitive information is needed." },
        { q: "An AI plan has no breaks or meals. It is…", o: ["Perfect", "Unrealistic and should be improved", "Required", "Secret"], a: 1, why: "Plans must fit real life." },
        { q: "Which is a good way AI can organise notes?", o: ["Grouping them under headings", "Deleting them", "Sharing them publicly", "Making them longer"], a: 0, why: "Grouping by headings makes notes clearer." },
        { q: "Who knows best whether a plan fits your week?", o: ["The AI", "You (and your family)", "A stranger", "Nobody"], a: 1, why: "AI doesn’t know your life. You check realism." },
        { q: "Why use short study blocks with breaks?", o: ["Many learners concentrate better", "Breaks are useless", "It takes longer", "AI says so"], a: 0, why: "Short focused blocks help concentration." }
      ],
      challenge: { t: "Project manager", p: "Plan a 2-week class project with a checklist, deadlines and who is responsible for each task. Highlight which parts AI could help draft and which need human decisions." },
      remember: ["AI can turn tasks into timetables, checklists and organised notes.", "Share only non-sensitive information.", "Always check that the plan is realistic, and improve it."]
    },
    /* 10 */
    {
      title: "Responsible Use, Attribution and Reflection", bigQuestion: "How do I use AI honestly and fairly?", time: "2 sessions",
      goals: ["Know when AI help is allowed and how to acknowledge it.", "Recognise cheating, bullying, impersonation and misleading content.", "Write an AI-use note and reflect on your own learning."],
      story: { title: "Story time: Two projects", text: "Arav and Leela both used AI for their history projects. Arav copied an AI essay and said he wrote it. Leela used AI to brainstorm three titles and check her spelling, then wrote everything herself and added a note: <i>“I used an approved AI tool to brainstorm titles and check spelling.”</i> ✍️ When the teacher asked questions, Leela could explain everything. Arav couldn’t. <b>Honesty and real learning go together.</b>" },
      learn: [
        { h: "When is AI help allowed?", p: "<p>Different tasks have different rules. Your teacher decides. Some tasks allow AI for brainstorming but not for writing; tests usually allow no AI at all. If you’re not sure, <b>ask before you use it</b>.</p>" },
        { h: "How to acknowledge AI (attribution)", p: "<p>An <b>AI-use note</b> explains honestly how AI helped. Include:</p><ol><li>Which tool (approved by whom)</li><li>What you used it for</li><li>What you did yourself</li></ol><div class=\"analogy\"><b>Example:</b> “I used a teacher-approved AI tool to brainstorm three project titles. I selected and wrote the final content myself.”</div>" },
        { h: "Never use AI to…", p: "<ul><li>🚫 <b>Cheat:</b> submitting AI work as your own when it isn’t allowed.</li><li>🚫 <b>Bully:</b> creating mean messages, jokes or images about anyone.</li><li>🚫 <b>Impersonate:</b> pretending to be a real person (a teacher, classmate or celebrity).</li><li>🚫 <b>Mislead:</b> creating fake news, fake photos or false information.</li></ul>", analogy: "Citing AI is like thanking a friend who helped you carry a heavy box. It’s honest, and nobody thinks less of you!" },
        { h: "Reflect on your learning", p: "<p>Ask yourself: <b>What did I learn? What did I do myself? What did AI do? What would I do differently?</b> Reflection helps you grow as a learner and use AI more wisely.</p>" }
      ],
      diagram: { type: "sort", title: "Helpful, unfair or unsafe?", machine: "⚖️", startText: "Judging…", bins: [{ i: "✅", t: "Helpful", c: "#2f9e44" }, { i: "⚠️", t: "Unfair (cheating)", c: "#f59f00" }, { i: "⛔", t: "Unsafe / harmful", c: "#e03131" }], items: [{ t: "Brainstorm titles + AI note", bin: 0 }, { t: "AI writes my test answers", bin: 1 }, { t: "Fake photo of a classmate", bin: 2 }, { t: "Check my spelling", bin: 0 }, { t: "Message pretending to be the teacher", bin: 2 }, { t: "Submit an AI essay as mine", bin: 1 }] },
      diagram2: { type: "layers", title: "Anatomy of an AI-use note", blocks: [{ i: "🛠️", t: "Tool", s: "I used a teacher-approved AI tool…" }, { i: "🎯", t: "Purpose", s: "…to brainstorm three project titles and check spelling." }, { i: "🙋", t: "My work", s: "I selected the title, researched and wrote all the content myself." }, { i: "🔎", t: "Checking", s: "I verified three facts in my textbook." }], result: "📝 I used a teacher-approved AI tool to brainstorm three project titles and check spelling. I selected the title, researched and wrote all the content myself. I verified three facts in my textbook." },
      examples: [
        { i: "🎓", t: "Universities", p: "Many universities ask students to declare when and how AI tools were used in assignments.", how: "Attribution" },
        { i: "📰", t: "Journalism", p: "Some news organisations publish rules saying how they use AI and label AI content.", how: "Transparency" },
        { i: "🎨", t: "Art competitions", p: "Many contests now require artists to say whether AI was used.", how: "Honest disclosure" },
        { i: "🛡️", t: "Anti-bullying", p: "Schools include AI-generated images and messages in their anti-bullying rules.", how: "Safety" }
      ],
      dyk: "Some countries have introduced laws requiring certain AI-generated content (like deepfakes) to be clearly labelled.",
      keywords: [["Attribution", "Saying where help or ideas came from."], ["AI-use note", "A short statement explaining how AI was used in your work."], ["Impersonation", "Pretending to be someone else."], ["Academic honesty", "Being truthful about how your schoolwork was made."], ["Reflection", "Thinking about what you learned and how."]],
      lab: {
        title: "AI-Use Note Builder + Judgement Game", time: "40 min", kind: "Screen + discussion", group: "Pairs",
        goal: "Write honest AI-use notes and judge whether different uses are helpful, unfair or unsafe.",
        steps: ["Read the sample assignment: “Make a poster about endangered animals.”", "Use the note builder below to write an AI-use note for a way you might use AI on this task.", "Play the judgement game: sort each use into helpful, unfair or unsafe.", "Discuss tricky cases with your class: what would make an “unfair” use OK? (e.g. teacher permission + note)", "Write a reflection about your own AI use this term."],
        widget: { type: "template", title: "AI-use note builder", outTitle: "📝 My AI-use note", fields: [{ k: "tool", label: "Which tool?", i: "🛠️", opts: ["a teacher-approved AI chat assistant", "a teacher-approved AI image tool", "a teacher-approved translation tool", "a school-approved AI study helper"] }, { k: "used", label: "I used it to…", i: "🎯", ph: "brainstorm three poster titles" }, { k: "me", label: "I did myself…", i: "🙋", ph: "chose the title, researched and wrote all facts" }, { k: "check", label: "I checked…", i: "🔎", ph: "three facts in my science textbook" }], template: "I used {tool} to {used}. I {me}. I verified {check}." },
        reflect: ["Why is an AI-use note better than hiding AI use?", "Which uses of AI are never OK, even with a note?"]
      },
      worksheet: [
        { type: "sort", title: "Helpful, unfair or unsafe?", cats: ["Helpful", "Unfair", "Unsafe"], items: [["Asking AI for feedback on unclear sentences (allowed + noted)", 0], ["Using AI in a no-AI test", 1], ["Making a fake voice message of a friend", 2], ["Creating practice quiz questions to revise", 0], ["Submitting an AI story as your own work", 1], ["Spreading a fake news picture", 2]] },
        { type: "short", title: "Write an AI-use note", items: ["Write an honest AI-use note for this situation: you used AI to suggest 5 facts about tigers, checked 3 in a book, and wrote the poster yourself."], lines: 4 },
        { type: "short", title: "My reflection", items: ["What is one thing you learned to do yourself this term?", "How will you use AI differently in the future?"], lines: 3 }
      ],
      mcq: [
        { q: "What is attribution?", o: ["Hiding AI use", "Saying where help or ideas came from", "A type of AI", "Deleting work"], a: 1, why: "Attribution gives honest credit." },
        { q: "Which is an honest AI-use note?", o: ["“I did it all myself” (but AI wrote it)", "“I used a teacher-approved AI tool to brainstorm titles. I wrote the content myself.”", "No note", "“AI did it, not me”"], a: 1, why: "It explains the tool, the purpose and your own work." },
        { q: "Making a fake message pretending to be your teacher is…", o: ["Impersonation, and it’s unsafe and unfair", "A good joke", "Attribution", "Fine with a note"], a: 0, why: "Impersonation can mislead and harm people." },
        { q: "You’re unsure whether AI is allowed for homework. You should…", o: ["Use it secretly", "Ask your teacher first", "Never do homework", "Ask a stranger"], a: 1, why: "The teacher decides the rules for each task." },
        { q: "Why reflect on AI use?", o: ["To grow as a learner and use AI more wisely", "It’s a waste of time", "To copy more", "To make AI faster"], a: 0, why: "Reflection builds self-awareness and better habits." }
      ],
      challenge: { t: "Class AI charter", p: "With your class, write a one-page “AI charter” with five rules for using AI in your classroom. Vote on the final rules and display them." },
      remember: ["Ask before using AI; rules differ by task.", "Write an AI-use note: tool, purpose, your own work, checking.", "Never cheat, bully, impersonate or mislead with AI."]
    }
  ],
  project: {
    title: "AI-Assisted Learning Portfolio", question: "Can I use AI to learn a topic deeply, honestly and well?", time: "2 weeks", group: "Individual",
    brief: "Choose a school topic. Use a teacher-approved tool to <b>brainstorm questions</b>, <b>request a simple explanation</b>, <b>create a short quiz</b> and <b>plan a poster</b>. <b>Verify at least three facts</b>, improve the output yourself and include an <b>AI-use acknowledgement</b>. Your portfolio shows not just what you learned, but <i>how</i> you learned it.",
    diagram: { type: "flow", title: "Portfolio journey", steps: [{ i: "📌", t: "Choose topic", s: "from class" }, { i: "❓", t: "Brainstorm", s: "questions" }, { i: "💡", t: "Explain", s: "simple explanation" }, { i: "🔎", t: "Verify", s: "3+ facts" }, { i: "📝", t: "Quiz", s: "test yourself" }, { i: "🖼️", t: "Poster", s: "your design" }, { i: "✍️", t: "AI note", s: "+ reflection" }] },
    steps: [{ t: "Choose", p: "Pick a topic from Science, Social Studies or another subject (e.g. volcanoes, the water cycle, the Mughal Empire)." }, { t: "Brainstorm", p: "Use the Prompt Recipe to ask for 5–8 questions about the topic. Pick the 4 best." }, { t: "Explain", p: "Ask for a simple explanation for your age group. Compare it with your textbook." }, { t: "Verify", p: "Fill the claim/evidence table for at least 3 facts using trusted sources." }, { t: "Quiz", p: "Create a 5-question quiz. Answer it without AI. Improve any weak questions." }, { t: "Poster", p: "Plan and make a poster with a title, 3 verified facts and an illustration (generated images labelled)." }, { t: "Acknowledge", p: "Write your AI-use note and a reflection on what you did yourself." }],
    example: "<b>Topic: Volcanoes 🌋</b>. Prompt: “Act as a geography tutor. Suggest 6 questions a Class 6 student could investigate about volcanoes. Number them.” Verified: Mount Etna is in Italy (atlas ✔). AI note: “I used a teacher-approved chat assistant to brainstorm questions and get a first explanation. I verified 3 facts, wrote the quiz and designed the poster myself.”",
    planner: [
      { type: "table", title: "My prompts log", cols: ["Purpose", "My prompt (recipe)", "What was useful?", "What did I change?"], rows: [["Brainstorm questions"], ["Simple explanation"], ["Quiz ideas"], ["Poster plan"]] },
      { type: "table", title: "Verification table (at least 3 facts)", cols: ["AI claim", "Trusted source", "Verdict ✔/✘", "Correct fact"], rows: 3 },
      { type: "table", title: "My quiz (answered without AI)", cols: ["Question", "Answer", "Improved? How?"], rows: 5 },
      { type: "short", title: "AI-use acknowledgement", items: ["Write your AI-use note: tool, purpose, what you did yourself, what you checked."], lines: 4 },
      { type: "short", title: "Reflection", items: ["What did you learn about your topic?", "What did you learn about using AI well?"], lines: 3 }
    ],
    evidence: ["A short description of my topic", "A record of my own ideas and decisions (prompts log)", "AI prompts and outputs used (as permitted)", "Verification table with at least 3 checked facts", "My quiz, poster and AI-use acknowledgement", "My presentation of the portfolio"]
  },
  assessment: ["Rewrite this vague prompt to make it specific: “Tell me about rivers.”", "Identify the five parts of the Prompt Recipe.", "Explain two ways to verify an AI-generated fact.", "Describe one appropriate use of AI in writing or research.", "Write an honest acknowledgement of AI assistance."],
  assessmentAnswers: ["e.g. “Explain how rivers shape valleys in 5 simple bullet points for a Class 6 student, using a sandpit example.”", "Role, Task, Context, Output format, Constraints.", "Any two: check a textbook; check a trusted/official website; ask a teacher; find two independent sources; check the source exists and is current.", "e.g. brainstorming titles, suggesting search terms, pointing out unclear sentences, then the student writes and checks.", "e.g. “I used a teacher-approved AI tool to brainstorm three titles. I selected and wrote the final content myself and verified the facts in my textbook.”"]
});
