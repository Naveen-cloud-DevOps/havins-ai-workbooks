HV.register({
  level: 1, title: "Learn to AI", tagline: "Discover Artificial Intelligence", ages: "9–11", classes: "4–6", weeks: "10 weeks", badge: "AI Explorer",
  intro: {
    welcome: "Hi! I’m <b>Havi</b>, your robot learning buddy. In this workbook we will go on an adventure to discover <b>Artificial Intelligence</b> (AI). You will find AI hiding in your home, teach a computer to recognise fruit, build a spam filter, catch an AI making mistakes and learn how to stay safe. You don’t need to know any coding. Just bring your curiosity!",
    outcomes: [
      "Explain what AI is in simple words and find everyday examples.",
      "Tell the difference between a computer following fixed instructions and an AI that learns from examples.",
      "Understand that AI finds patterns from examples, and that it can make mistakes.",
      "Recognise AI that works with text, pictures, voices and recommendations.",
      "Follow privacy, safety, fairness and honesty rules when using AI."
    ],
    overview: "A beginner-friendly introduction to Artificial Intelligence. Students discover what AI means, where they meet it, how computers learn from examples, and why people must use AI thoughtfully. Concepts are taught through stories, picture cards, sorting games, unplugged activities and teacher-led demonstrations.",
    prereq: "No coding experience is required. Students should be comfortable using a computer or tablet with teacher guidance.",
    teacherNotes: [
      "For younger learners, teach through stories, pictures, sorting games and demonstrations. Every lab has an unplugged (paper) version.",
      "Do not ask children to create personal accounts on public AI tools. Use teacher-led demonstrations on the classroom screen.",
      "The on-screen labs in this workbook run entirely in the browser. No data is sent anywhere and no login is needed.",
      "Reward understanding and careful checking, not polished AI-generated output.",
      "Print the worksheets single-sided so students can cut out cards for sorting activities."
    ]
  },
  schedule: [["Weeks 1–2", "Chapters 1–2", "What AI means and everyday examples"], ["Weeks 3–4", "Chapters 3–4", "Computers, data and learning from examples"], ["Weeks 5–6", "Chapters 5–6", "AI tasks, chatbots and voice assistants"], ["Weeks 7–8", "Chapters 7–9", "Mistakes, safety and human judgement"], ["Weeks 9–10", "Project & review", "Poster, presentation and assessment"]],
  chapters: [
    /* ---------------- 1 ---------------- */
    {
      title: "What is Artificial Intelligence?", bigQuestion: "Can a computer be “smart”?", time: "2 sessions",
      goals: ["Explain AI in one or two simple sentences.", "Find out what AI can and cannot do.", "Sort things that may use AI from things that don’t need AI."],
      story: { title: "Story time: The Magic Photo Album", text: "Riya took 500 photos on her family holiday. When she typed <b>“dog”</b> into her photo app, it showed every picture of her pet dog Bruno, even though nobody had labelled them! Was the phone magic? No, it was using <b>AI</b>. The app had learned what dogs usually look like by studying thousands of example pictures. Let’s find out how." },
      learn: [
        { h: "AI in one sentence", p: "<p><b>Artificial Intelligence (AI)</b> is when people build computer systems that can do tasks that usually need human-like abilities, such as <b>recognising pictures</b>, <b>understanding language</b> or <b>making predictions</b>.</p><p><b>Artificial</b> means made by people. <b>Intelligence</b> means the ability to learn, understand and solve problems. So AI is “made-by-people smartness”.</p>", analogy: "A puppy learns to recognise its owner’s footsteps after hearing them many times. An AI learns to recognise dogs in photos after “seeing” many dog photos. Both learn from lots of examples!" },
        { h: "How does the photo app find dogs?", p: "<p>The app does not understand dogs like you do. It has never patted a dog or heard one bark. Instead, it has studied <b>patterns</b>: shapes of ears, fur textures, noses and eyes. When it sees a new photo, it checks whether these patterns appear and makes a <b>guess</b>.</p>" },
        { h: "AI is clever, but it is not a person", p: "<p>AI does <b>not</b> think or feel like a person. It has no feelings, no opinions of its own and no common sense. It doesn’t know when it is being silly. It only works with the patterns it has learned. That’s why <b>people</b> must always guide it and check it.</p><ul><li>✅ AI can: spot patterns, sort things quickly, suggest ideas, translate words.</li><li>❌ AI cannot: feel happy or sad, truly understand like you, be responsible for decisions.</li></ul>" }
      ],
      diagram: { type: "flow", title: "How an AI photo app finds dogs", steps: [{ i: "📸", t: "Many examples", s: "thousands of dog photos" }, { i: "🔍", t: "Find patterns", s: "ears, fur, nose, eyes" }, { i: "🧠", t: "AI model", s: "remembers the patterns" }, { i: "🖼️", t: "New photo", s: "never seen before" }, { i: "🐕", t: "Guess: Dog!", s: "it might be wrong sometimes" }], caption: "The AI learns from many examples first. Then it uses the patterns to make a guess about a brand-new photo." },
      diagram2: { type: "compare", title: "AI vs. You", left: { i: "🤖", t: "What AI is good at", items: ["Looking at millions of photos fast", "Finding patterns in data", "Working all day without getting tired", "Suggesting ideas quickly"] }, right: { i: "🧒", t: "What only people have", items: ["Feelings and kindness", "Common sense", "Knowing right from wrong", "Being responsible for choices"] }, vs: "+" },
      examples: [
        { i: "📷", t: "Photo apps", p: "Group pictures of faces, pets or beaches automatically.", how: "Image recognition" },
        { i: "🗣️", t: "Voice assistants", p: "Turn your spoken words into text and answer questions.", how: "Speech recognition" },
        { i: "🌐", t: "Translation apps", p: "Change a sentence from English to Hindi or Telugu.", how: "Language processing" },
        { i: "🎬", t: "Video apps", p: "Suggest the next cartoon you might like.", how: "Recommendation" }
      ],
      dyk: "The words “Artificial Intelligence” were first used in 1956 at a meeting of scientists in the USA, long before smartphones existed!",
      keywords: [["Artificial Intelligence (AI)", "Computer systems built by people that can do tasks needing human-like abilities."], ["Pattern", "Something that repeats or is similar across many examples."], ["Example", "One piece of information used to help AI learn, like one photo."], ["Prediction / guess", "What the AI thinks the answer probably is."]],
      lab: {
        title: "AI or Not AI? Sorting Challenge", time: "25 min", kind: "Unplugged + screen", group: "Pairs",
        goal: "Decide which gadgets may use AI and which just follow simple fixed instructions.",
        materials: ["Picture cards (cut from the worksheet)", "Two sorting boxes labelled “May use AI” and “Doesn’t need AI”"],
        steps: ["With your partner, name three devices or apps at home that may use AI.", "Look at each picture card. Ask: <i>Does it learn from examples or recognise things like pictures or voices?</i>", "Place the card in the correct box. Explain your reason to your partner.", "Try the on-screen sorting game below and press <b>Check</b>.", "Discuss: which cards were tricky? Why?"],
        widget: { type: "cardSort", title: "Sort the gadgets", cats: [{ i: "🤖", t: "May use AI" }, { i: "⚙️", t: "Doesn’t need AI" }], items: [["📷 Photo app that finds faces", 0], ["💡 Light switch", 1, "A switch only follows one fixed rule: on or off."], ["🗣️ Voice assistant", 0], ["🔦 Torch", 1, "A torch just turns on when you push the button."], ["🌐 Translation app", 0], ["🧮 Basic calculator", 1, "A calculator follows exact maths rules. It doesn’t learn."], ["🎬 Video suggestions", 0], ["⏰ Simple alarm clock", 1, "It rings at the time you set: a fixed instruction."], ["📧 Spam email filter", 0], ["🚪 Automatic door with motion sensor", 1, "It opens whenever it senses movement — a simple rule."]] },
        reflect: ["Was there any card you and your partner disagreed about?", "What question helped you decide the most?"],
        lookFor: "Students give a reason, e.g. “it recognises voices”, rather than guessing. Accept thoughtful debate on borderline items."
      },
      worksheet: [
        { type: "fill", title: "Complete the sentences", items: [["AI stands for Artificial ___.", "Intelligence"], ["“Artificial” means made by ___.", "people/humans"], ["AI learns ___ from many examples.", "patterns"], ["When AI looks at a new photo it makes a ___.", "guess/prediction"], ["AI does not have ___ like happiness or sadness.", "feelings"]] },
        { type: "tf", title: "True or False?", items: [["AI can think and feel exactly like a person.", false], ["A photo app that groups dog pictures may be using AI.", true], ["AI is always right.", false], ["People build AI systems.", true], ["A torch is a good example of AI.", false]] },
        { type: "short", title: "In my own words", items: ["What is AI? Explain it to a younger child in one or two sentences.", "Name three devices or apps that may use AI."], lines: 3 },
        { type: "draw", title: "Draw it!", prompt: "Draw a device at home that might use AI. Label what it helps with." }
      ],
      mcq: [
        { q: "What does AI stand for?", o: ["Automatic Internet", "Artificial Intelligence", "Amazing Ideas", "Animal Information"], a: 1, why: "AI means Artificial Intelligence: smartness made by people." },
        { q: "How does a photo app learn to find dogs?", o: ["It asks the dog", "It studies many example pictures and finds patterns", "It guesses randomly", "A person checks every photo"], a: 1, why: "AI learns patterns, like ear shapes and fur, from many examples." },
        { q: "Which of these can AI NOT do?", o: ["Sort photos", "Translate a sentence", "Feel happy", "Suggest a video"], a: 2, why: "AI has no feelings. It works with patterns, not emotions." },
        { q: "Which device most likely uses AI?", o: ["A light switch", "A voice assistant", "A torch", "A ruler"], a: 1, why: "Voice assistants recognise speech, which is an AI task." },
        { q: "When AI looks at a new photo, its answer is…", o: ["Always correct", "A guess based on patterns", "Copied from the internet", "Decided by a teacher"], a: 1, why: "AI predicts using patterns, so it can sometimes be wrong." }
      ],
      challenge: { t: "AI detective", p: "Interview an adult at home: “Which apps on your phone do you think use AI?” Write down two of their answers and decide whether you agree." },
      remember: ["AI = computer systems made by people that can do “smart” tasks.", "AI learns patterns from lots of examples.", "AI makes guesses and can be wrong.", "AI has no feelings. People stay in charge."]
    },
    /* ---------------- 2 ---------------- */
    {
      title: "AI Around Us", bigQuestion: "Where is AI hiding in my day?", time: "2 sessions",
      goals: ["Spot AI in maps, voice assistants, translation, videos, email and shopping.", "Understand that some features use simple rules, not AI.", "Create an “AI in my day” diary."],
      story: { title: "Story time: A day with Arjun", text: "Arjun wakes up and asks the speaker, <i>“What’s the weather today?”</i> 🌦️ His dad checks the map app for the fastest route to school 🗺️. At lunch his sister watches a cooking video and the app suggests another one 🎬. In the evening, Grandma uses a translation app to read a message from her friend in France 🌐. <b>That’s four AI helpers before bedtime!</b>" },
      learn: [
        { h: "AI is all around you", p: "<p>AI often works quietly in the background. You may not even notice it! Here are some common places:</p><ul><li><b>Maps</b> estimate the fastest route using traffic information.</li><li><b>Voice assistants</b> understand spoken questions.</li><li><b>Translation apps</b> change words from one language to another.</li><li><b>Video and music apps</b> recommend what to watch or hear next.</li><li><b>Spam filters</b> keep junk email out of your inbox.</li><li><b>Accessibility tools</b> create captions for videos or read text aloud for people who need help seeing.</li><li><b>Online shops</b> suggest products “you may also like”.</li></ul>" },
        { h: "Not everything is AI", p: "<p>Some digital features just follow <b>simple rules</b>. A traffic light that changes every 60 seconds, or a microwave timer, does not need AI. A good detective asks: <b>“What is this feature actually doing? Is it learning from examples or recognising patterns?”</b></p>", analogy: "A recipe card always gives the same steps, like a simple rule. A chef who tastes the food and adjusts the salt is more like AI, because they react to what they observe." },
        { h: "How does a video app know what I like?", p: "<p>The app notices <b>patterns</b> in what people watch. If many people who watched video A also watched video B, it may suggest B to you after you watch A. It doesn’t truly know you. It is spotting patterns in viewing data.</p>" }
      ],
      diagram: { type: "hub", title: "AI in a normal day", center: { i: "🧒", t: "My day" }, spokes: [{ i: "🗺️", t: "Maps", s: "fastest route" }, { i: "🗣️", t: "Voice assistant", s: "answers questions" }, { i: "🌐", t: "Translation", s: "other languages" }, { i: "🎬", t: "Videos", s: "suggestions" }, { i: "📧", t: "Email", s: "spam filter" }, { i: "♿", t: "Accessibility", s: "captions & read-aloud" }, { i: "🛒", t: "Shopping", s: "“you may like”" }], caption: "AI helpers are connected to many parts of everyday life, often working quietly in the background." },
      diagram2: { type: "sort", title: "AI or simple rule?", machine: "🕵️", startText: "Let’s investigate…", bins: [{ i: "🤖", t: "May use AI" }, { i: "⚙️", t: "Simple rule" }], items: [{ t: "🗺️ Fastest route", bin: 0 }, { t: "🚦 Timer traffic light", bin: 1 }, { t: "🎬 Video suggestions", bin: 0 }, { t: "⏲️ Microwave timer", bin: 1 }, { t: "💬 Auto captions", bin: 0 }, { t: "🔔 School bell at 9:00", bin: 1 }], caption: "A detective asks: is it recognising patterns and learning from data, or just following one fixed rule?" },
      examples: [
        { i: "🗺️", t: "Map apps", p: "Look at traffic from many phones to estimate which road is fastest.", how: "Prediction" },
        { i: "♿", t: "Live captions", p: "Turn speech in a video into words on screen for people who cannot hear well.", how: "Speech recognition" },
        { i: "🛒", t: "Shopping suggestions", p: "“People who bought crayons also bought sketch books.”", how: "Recommendation" },
        { i: "🏥", t: "Hospitals", p: "Help doctors look at X-ray images more quickly. The doctor still decides.", how: "Image recognition" }
      ],
      dyk: "Some phone keyboards use AI to predict the next word you’ll type. That’s why it suggests “you” after you type “Thank”.",
      keywords: [["Recommendation", "A suggestion made by AI, like “you may also like…”."], ["Spam", "Junk or unwanted messages."], ["Accessibility", "Making technology usable for everyone, including people with disabilities."], ["Rule", "A fixed instruction that is always followed in the same way."]],
      lab: {
        title: "My AI Diary", time: "1 day + 20 min", kind: "Unplugged + screen", group: "Individual, then groups",
        goal: "Track every AI helper you notice during one day.",
        materials: ["AI diary table (below)", "Coloured pencils"],
        steps: ["For one day, notice every app or device that might use AI at home, school or outside.", "Write it in your diary table with the time and what it helped with.", "Flip the cards below to check your ideas about common AI helpers.", "In class, compare diaries in groups of four. Who found the most?", "Draw a poster showing five everyday AI examples."],
        widget: { type: "flipCards", title: "Guess the AI job", intro: "Guess what AI job each helper does, then tap to flip and check.", cards: [{ i: "🗺️", f: "Map app", b: "<b>Prediction:</b> it estimates which route is fastest using traffic data." }, { i: "📧", f: "Email inbox", b: "<b>Classification:</b> it sorts messages into “spam” or “not spam”." }, { i: "🎵", f: "Music app", b: "<b>Recommendation:</b> it suggests songs similar to ones you liked." }, { i: "📱", f: "Phone keyboard", b: "<b>Prediction:</b> it guesses the next word you might type." }, { i: "♿", f: "Read-aloud tool", b: "<b>Text-to-speech:</b> it turns written words into a spoken voice." }, { i: "🌐", f: "Translation app", b: "<b>Language processing:</b> it changes words into another language." }] },
        record: { title: "My AI Diary", cols: ["Time", "App or device", "What did it help with?", "AI or simple rule?"], rows: 6 },
        reflect: ["Which AI helper do you use the most?", "Did you find anything that you first thought was AI but was really a simple rule?"]
      },
      worksheet: [
        { type: "match", title: "Match the helper to its AI job", pairs: [["Map app", "Finds the fastest route"], ["Spam filter", "Moves junk email away"], ["Video app", "Suggests what to watch next"], ["Live captions", "Turns speech into words on screen"], ["Translation app", "Changes words into another language"]] },
        { type: "sort", title: "AI or simple rule?", cats: ["May use AI", "Simple rule"], items: [["A bell that rings at 9:00 every day", 1], ["A music app suggesting songs", 0], ["A voice assistant answering a question", 0], ["A fan with three speed buttons", 1], ["A camera that finds faces in a photo", 0], ["A washing machine timer", 1]] },
        { type: "short", title: "Think about it", items: ["Which AI helper from this chapter would be most useful for your grandparents? Why?", "How might a video app decide what to suggest to you?"], lines: 3 },
        { type: "draw", title: "My AI poster plan", prompt: "Sketch a poster with five everyday AI examples. Use arrows and labels." }
      ],
      mcq: [
        { q: "How does a map app choose a faster route?", o: ["It flips a coin", "It uses road and traffic information to estimate", "It always picks the shortest road", "It asks the driver"], a: 1, why: "Map apps predict travel time from traffic data." },
        { q: "Which is a recommendation?", o: ["“You may also like this video”", "A light turning on", "A clock showing time", "A door opening"], a: 0, why: "Suggesting something you might like is a recommendation." },
        { q: "A traffic light that changes every 60 seconds is…", o: ["Advanced AI", "Following a simple rule", "A voice assistant", "Learning from photos"], a: 1, why: "A fixed timer follows a simple rule. It doesn’t learn." },
        { q: "What does a spam filter do?", o: ["Writes emails", "Keeps junk messages out of your inbox", "Deletes all email", "Sends emails for you"], a: 1, why: "It classifies messages as spam or not spam." },
        { q: "Live captions help people by…", o: ["Showing spoken words as text", "Making videos longer", "Choosing new videos", "Turning off sound"], a: 0, why: "Captions are an accessibility tool powered by speech recognition." }
      ],
      challenge: { t: "Hidden helpers", p: "Find one AI helper that is used to keep people safe (for example in banks, hospitals or roads). Explain how it helps." },
      remember: ["AI is in maps, voice assistants, translation, videos, email, shopping and accessibility tools.", "Some features use simple rules, not AI.", "Ask: “What is this feature actually doing?”"]
    },
    /* ---------------- 3 ---------------- */
    {
      title: "Computers, Data and Instructions", bigQuestion: "How does a computer know what to do?", time: "2 sessions",
      goals: ["Understand that computers follow instructions.", "Learn what data is: words, numbers, pictures and sound.", "Compare a fixed-rule program with an AI that learns patterns."],
      story: { title: "Story time: The Sandwich Robot", text: "Mrs. Rao told the class robot: <i>“Make a sandwich.”</i> The robot just stood there. Then she said: <i>“Put the bread on the plate.”</i> The robot put the <b>whole bag</b> of bread on the plate! 😂 The class learned something important: <b>computers do exactly what you say</b>, not what you mean." },
      learn: [
        { h: "Computers follow instructions", p: "<p>A computer is a machine that follows <b>instructions</b>. A list of instructions in the right order is called an <b>algorithm</b> or a <b>program</b>. If an instruction is unclear or in the wrong order, the result can be wrong, just like the sandwich robot!</p>" },
        { h: "What is data?", p: "<p><b>Data</b> is information a computer can work with. It can be:</p><ul><li>🔢 <b>Numbers</b>, like test scores or temperatures</li><li>🔤 <b>Words</b>, like messages or stories</li><li>🖼️ <b>Pictures</b>, like photos or drawings</li><li>🔊 <b>Sounds</b>, like voices or music</li></ul><p>Inside the computer, all data is stored as numbers.</p>", analogy: "Data is like ingredients in a kitchen. Instructions are the recipe. The computer is the cook who follows the recipe exactly." },
        { h: "Fixed rules vs. learned patterns", p: "<p>A <b>calculator</b> follows exact maths rules: 2 + 2 is always 4. Someone wrote every rule. An <b>image-recognition AI</b> is different: nobody can write rules for every possible cat photo! Instead, it <b>learns patterns</b> from thousands of example pictures and then estimates whether a new picture contains a cat.</p>" }
      ],
      diagram: { type: "flow", title: "Input → Process → Output", steps: [{ i: "⌨️", t: "Input", s: "data goes in (2 + 2)" }, { i: "⚙️", t: "Process", s: "follow instructions" }, { i: "🖥️", t: "Output", s: "answer comes out (4)" }], caption: "Every computer takes in data (input), works on it by following instructions (process) and gives a result (output)." },
      diagram2: { type: "compare", title: "Calculator vs. Cat-photo AI", left: { i: "🧮", t: "Fixed rules", items: ["A person writes every rule", "Same input → always same output", "Never learns anything new", "Example: 7 × 6 = 42"] }, right: { i: "🐱", t: "Learned patterns", items: ["Learns from many examples", "Estimates an answer: “90% sure it’s a cat”", "Can improve with more examples", "Can make mistakes on unusual photos"] } },
      examples: [
        { i: "🧮", t: "Calculator", p: "Uses exact arithmetic rules. It is always right if you type correctly.", how: "Fixed rules (not AI)" },
        { i: "🐱", t: "Pet camera", p: "Sends an alert when it spots your cat on the sofa.", how: "Learned image patterns (AI)" },
        { i: "🚦", t: "Traffic light timer", p: "Changes colour after a set number of seconds.", how: "Fixed rules (not AI)" },
        { i: "✍️", t: "Handwriting reader", p: "Turns your handwritten notes into typed text.", how: "Learned patterns (AI)" }
      ],
      dyk: "A computer stores a picture as a grid of tiny coloured dots called pixels. A phone photo can have over 12 million of them!",
      keywords: [["Instruction", "A single step telling a computer what to do."], ["Algorithm", "A list of steps in the right order to solve a problem."], ["Data", "Information like numbers, words, pictures or sounds."], ["Input / Output", "What goes into a computer / what comes out."]],
      lab: {
        title: "Program the Robot", time: "30 min", kind: "Unplugged + screen", group: "Pairs",
        goal: "Give exact step-by-step instructions to guide a robot to its goal.",
        materials: ["Squared paper", "Pencil", "A partner to be the “robot”"],
        steps: ["<b>Unplugged:</b> Draw a simple shape (house, star or smiley) secretly. Give your partner step-by-step instructions to draw it <i>without</i> saying what it is.", "Compare the drawings. Were they the same? Which instructions were unclear?", "<b>On screen:</b> Use the arrow buttons to write a program that moves the robot 🤖 to the star ⭐ without hitting walls.", "Press <b>Run</b>. If the robot crashes, find the bug and fix it (this is called <b>debugging</b>).", "Try to solve each puzzle using the fewest steps."],
        widget: { type: "robotGrid", title: "Robot maze", puzzles: [{ size: 5, start: [4, 0], goal: [0, 4], walls: [[2, 1], [2, 2], [2, 3]], text: "Get the robot to the star.", best: 8 }, { size: 5, start: [0, 0], goal: [4, 4], walls: [[1, 0], [1, 1], [1, 2], [3, 2], [3, 3], [3, 4]], text: "Zig-zag through the walls!", best: 12, goalIcon: "🍎" }, { size: 6, start: [5, 0], goal: [0, 5], walls: [[4, 1], [3, 1], [2, 1], [1, 3], [2, 3], [3, 3], [4, 3], [1, 4]], text: "The tricky maze. Plan before you click!", best: 14, goalIcon: "🏆" }] },
        reflect: ["Why do computers need very exact instructions?", "What happened when one instruction was in the wrong order?"]
      },
      worksheet: [
        { type: "sort", title: "What kind of data is it?", cats: ["Numbers", "Words", "Pictures", "Sounds"], items: [["Your height in centimetres", 0], ["A birthday song", 3], ["A text message", 1], ["A selfie", 2], ["Today’s temperature", 0], ["A voice note", 3], ["A story", 1], ["A drawing of a cat", 2]] },
        { type: "fill", title: "Complete the sentences", items: [["A list of steps in the right order is called an ___.", "algorithm/program"], ["Information a computer can use is called ___.", "data"], ["What goes into a computer is the ___. What comes out is the ___.", "input|output"], ["A calculator follows fixed ___.", "rules/instructions"], ["An image-recognition AI learns ___ from examples.", "patterns"]] },
        { type: "short", title: "Write an algorithm", items: ["Write 5 clear steps for brushing your teeth. Could a robot follow them exactly?"], lines: 6 },
        { type: "tf", title: "True or False?", items: [["Computers always understand what you mean, even if your instructions are unclear.", false], ["A photo is a type of data.", true], ["A calculator learns from examples.", false], ["Debugging means finding and fixing mistakes.", true]] }
      ],
      mcq: [
        { q: "What is an algorithm?", o: ["A type of robot", "A list of steps in the right order", "A computer screen", "A kind of picture"], a: 1, why: "An algorithm is a step-by-step set of instructions." },
        { q: "Which of these is data?", o: ["A photo", "A song", "A test score", "All of these"], a: 3, why: "Numbers, words, pictures and sounds are all data." },
        { q: "Why did the sandwich robot put the whole bag of bread on the plate?", o: ["It was hungry", "The instruction was not exact enough", "It was broken", "It wanted to be funny"], a: 1, why: "Computers do exactly what you say, so instructions must be precise." },
        { q: "How is a calculator different from an image-recognition AI?", o: ["A calculator follows fixed rules; the AI learns patterns", "They are the same", "The calculator learns from photos", "The AI can’t use numbers"], a: 0, why: "Fixed rules vs. learned patterns is the key difference." },
        { q: "Finding and fixing a mistake in a program is called…", o: ["Bugging", "Debugging", "Downloading", "Drawing"], a: 1, why: "Debugging means removing the “bugs” (errors) from a program." }
      ],
      challenge: { t: "Pixel picture", p: "On squared paper, make a 8×8 picture by colouring squares. Then write it as numbers (1 = coloured, 0 = blank) row by row. Can a friend redraw it using only your numbers?" },
      remember: ["Computers follow instructions exactly.", "Data = numbers, words, pictures and sounds.", "Fixed rules always give the same answer; AI learns patterns from examples."]
    },
    /* ---------------- 4 ---------------- */
    {
      title: "How AI Learns from Examples", bigQuestion: "How can a computer learn without a teacher explaining?", time: "2 sessions", mood: "think",
      goals: ["Understand training and testing.", "See why the quality and variety of examples matter.", "Train your own fruit-recognising AI."],
      story: { title: "Story time: Little Meera and the fruits", text: "When Meera was 2, her mum showed her apples and bananas again and again: <i>“This is an apple. This is a banana.”</i> One day she saw a <b>green</b> apple and shouted “Banana!” because she had only ever seen <b>red</b> apples and banana-coloured things were… well, not red. 🍏 Her mum smiled and showed her more kinds of apples. <b>AI learns in a very similar way!</b>" },
      learn: [
        { h: "Step 1: Collect labelled examples", p: "<p>To teach an AI, people collect lots of <b>examples</b> and give each one a <b>label</b> (the correct answer). For a fruit AI: 🍎 = “apple”, 🍌 = “banana”. Labelled examples are called <b>training data</b>.</p>" },
        { h: "Step 2: Training", p: "<p>During <b>training</b>, the AI looks at the examples and adjusts its internal settings so that its guesses match the labels better and better. It might learn that apples are <i>round</i> and bananas are <i>long and curved</i>. The result is called a <b>model</b>.</p>", analogy: "Training is like practising cricket shots. Each time you miss, you adjust your bat a little. After lots of practice, you hit the ball more often." },
        { h: "Step 3: Testing with new examples", p: "<p>Next we <b>test</b> the model with pictures it has <b>never seen</b>. If it gets them right, it has learned useful patterns. If not, we need more or better examples.</p>" },
        { h: "Why variety matters", p: "<p>If <b>all</b> the training apples are red, the model may think “apple = red and round”. Then it may get a green apple wrong! Good training data has <b>variety</b>: different colours, sizes, lighting and angles. Bad data leads to bad guesses.</p>" }
      ],
      diagram: { type: "cycle", title: "The learning cycle", center: "AI learns<br>from examples", steps: [{ i: "📦", t: "Collect", s: "many examples" }, { i: "🏷️", t: "Label", s: "add correct answers" }, { i: "🏋️", t: "Train", s: "find patterns" }, { i: "🧪", t: "Test", s: "new examples" }, { i: "🔧", t: "Improve", s: "add better data" }], caption: "AI learning goes round and round: collect, label, train, test and improve, until it works well enough." },
      diagram2: { type: "scatter", title: "How the model separates apples and bananas", xLabel: "How long is it? →", yLabel: "How round is it? →", classes: [{ i: "🍎", t: "apple" }, { i: "🍌", t: "banana" }], points: [[2, 8, 0], [2.5, 9, 0], [1.5, 7.5, 0], [3, 8.5, 0], [2, 9.5, 0], [3.2, 7.2, 0], [7.5, 2, 1], [8, 3, 1], [8.5, 1.5, 1], [7, 2.5, 1], [9, 2.2, 1], [6.8, 3.4, 1]], line: [1, 1, 9, 9.6], test: [[2.6, 6.6], [7.8, 4]], caption: "Each fruit is a dot placed by its shape. The model learns a line that separates the two groups. New fruits (❓) are labelled by which side of the line they land on." },
      examples: [
        { i: "📧", t: "Spam filter", p: "Trained on millions of emails labelled “spam” or “not spam”.", how: "Learning from labelled examples" },
        { i: "🎤", t: "Voice assistant", p: "Trained on recordings of many different voices and accents.", how: "Variety helps it understand everyone" },
        { i: "🔬", t: "Plant disease app", p: "Farmers photograph leaves. The app was trained on thousands of healthy and sick leaves.", how: "Image recognition" },
        { i: "✍️", t: "Handwriting reader", p: "Learned from many people’s handwriting, neat and messy!", how: "Variety of examples" }
      ],
      dyk: "Some image AIs were trained on more than a billion pictures. That’s more photos than you could look at in 30 years!",
      keywords: [["Label", "The correct answer attached to an example (e.g. “apple”)."], ["Training data", "The labelled examples used to teach an AI."], ["Model", "What the AI builds after training: its learned patterns."], ["Testing", "Checking the model with new examples it has not seen."], ["Variety", "Many different kinds of examples."]],
      lab: {
        title: "Teach the Machine: Fruit Spotter", time: "35 min", kind: "Unplugged + screen", group: "Pairs",
        goal: "Train a real (tiny) AI to recognise fruit, then discover what happens when the training data has no variety.",
        materials: ["Fruit picture cards", "Sticky notes for labels"],
        steps: ["<b>Unplugged:</b> Group the picture cards by shape, then by colour, then by type of fruit. Which grouping helps you name the fruit best?", "<b>On screen:</b> Look at the training pictures. Green-bordered ones are in the training set.", "Test the AI with each new fruit. Write the results in the table.", "Press <b>“Only red apples”</b>. Test the 🍏 green apple again. What happens? Why?", "Press <b>“Use everything”</b> and test again. Did variety fix the mistake?"],
        widget: {
          type: "teachMachine", title: "Fruit Spotter AI", features: ["long", "round", "red", "yellow", "green"],
          examples: [{ i: "🍎", name: "red apple", label: "Apple", long: 2, round: 9, red: 9, yellow: 1, green: 1 }, { i: "🍎", name: "dark red apple", label: "Apple", long: 2, round: 8, red: 10, yellow: 0, green: 1 }, { i: "🍏", name: "green apple", label: "Apple", long: 2, round: 9, red: 1, yellow: 2, green: 9 }, { i: "🍌", name: "yellow banana", label: "Banana", long: 9, round: 2, red: 0, yellow: 9, green: 1 }, { i: "🍌", name: "big banana", label: "Banana", long: 10, round: 1, red: 0, yellow: 8, green: 2 }, { i: "🍌", name: "unripe banana", label: "Banana", long: 9, round: 2, red: 0, yellow: 3, green: 8 }, { i: "🍊", name: "orange", label: "Orange", long: 2, round: 10, red: 4, yellow: 7, green: 0 }],
          presets: [{ t: "✅ Use everything", f: () => true }, { t: "🍎 Only red apples (+ bananas, oranges)", f: e => e.name !== "green apple" && e.name !== "unripe banana" }],
          tests: [{ i: "🍏", name: "new green apple", label: "Apple", long: 2, round: 9, red: 2, yellow: 2, green: 9 }, { i: "🍌", name: "new banana", label: "Banana", long: 9, round: 2, red: 0, yellow: 9, green: 2 }, { i: "🍎", name: "new red apple", label: "Apple", long: 3, round: 8, red: 9, yellow: 1, green: 1 }, { i: "🍊", name: "new orange", label: "Orange", long: 2, round: 9, red: 4, yellow: 8, green: 1 }]
        },
        record: { title: "Test results", cols: ["Test fruit", "AI guess", "Correct? ✔/✘", "Why?"], rows: [["🍏 green apple"], ["🍌 banana"], ["🍎 red apple"], ["🍊 orange"]] },
        reflect: ["Why did the AI make a mistake with “Only red apples”?", "What kinds of example pictures would make the AI even better?"],
        lookFor: "Students explain that the training data lacked green apples (no variety), so the model matched the green apple to the most similar thing it had seen."
      },
      worksheet: [
        { type: "fill", title: "The learning steps", items: [["First, people collect many ___.", "examples"], ["Each example is given a ___, the correct answer.", "label"], ["During ___ the AI finds patterns.", "training"], ["We ___ the model with new examples it has never seen.", "test"], ["Good training data needs lots of ___.", "variety"]] },
        { type: "match", title: "Match the word to its meaning", pairs: [["Label", "The correct answer for an example"], ["Training data", "Examples used to teach the AI"], ["Model", "The patterns the AI has learned"], ["Testing", "Checking with brand-new examples"]] },
        { type: "short", title: "Think like an AI trainer", items: ["You want to train an AI to recognise cats. What different kinds of cat pictures should you include? List at least four.", "What might go wrong if all your cat pictures were taken in bright sunshine?"], lines: 3 },
        { type: "tf", title: "True or False?", items: [["Testing should use the same pictures as training.", false], ["More varied examples usually help an AI learn better.", true], ["Once trained, an AI never makes mistakes.", false]] }
      ],
      mcq: [
        { q: "What is a label?", o: ["A sticker on a box", "The correct answer given to a training example", "The AI’s name", "A computer part"], a: 1, why: "Labels tell the AI what each example really is." },
        { q: "Why do we test an AI with new examples?", o: ["To see if it learned useful patterns", "To make it tired", "To delete the model", "Because training is boring"], a: 0, why: "New examples show whether the model can handle things it hasn’t seen." },
        { q: "An AI trained only on red apples sees a green apple. What might happen?", o: ["It is always right", "It may get it wrong", "It turns the apple red", "It refuses to answer"], a: 1, why: "Without variety in training, unusual examples can confuse the model." },
        { q: "What does the AI build during training?", o: ["A robot", "A model", "A website", "A picture"], a: 1, why: "Training produces a model: the learned patterns." },
        { q: "Which training set is best for a dog-recognising AI?", o: ["100 photos of one dog", "Photos of many breeds, sizes, colours and places", "Only cartoon dogs", "Photos of cats"], a: 1, why: "Variety helps the model recognise many kinds of dogs." }
      ],
      challenge: { t: "Fool the model", p: "Invent an unusual fruit picture that might confuse the Fruit Spotter (for example a banana cut into round slices). Explain why it would be tricky." },
      remember: ["AI learns from labelled examples (training data).", "Training → model → testing on new examples.", "Variety in data matters. Missing kinds of examples cause mistakes."]
    },
    /* ---------------- 5 ---------------- */
    {
      title: "Types of AI Tasks", bigQuestion: "What different jobs can AI do?", time: "2 sessions",
      goals: ["Learn five AI task types: classification, prediction, recommendation, language and generation.", "Match real examples to each task type.", "Build your own spam filter."],
      story: { title: "Story time: Havi’s five jobs", text: "Havi the robot got a job at a school. In the morning it <b>sorted</b> lost-property into boxes. At lunch it <b>predicted</b> how many students would want rice. It <b>suggested</b> library books to readers. It <b>translated</b> a letter for a new student from Japan. And at the end of the day it <b>created</b> a poem for the principal’s birthday! 🎂 Five different kinds of AI jobs!" },
      learn: [
        { h: "1. Classification: choosing a category", p: "<p>The AI puts something into a group. Is this email <b>spam</b> or <b>not spam</b>? Is this photo a <b>cat</b> or a <b>dog</b>?</p>" },
        { h: "2. Prediction: estimating what may happen", p: "<p>The AI uses past data to guess the future or an unknown number: tomorrow’s weather, how long a journey will take, how many people will come to a cricket match.</p>" },
        { h: "3. Recommendation: suggesting an option", p: "<p>The AI suggests something you might like: a song, a book, a video or a product.</p>" },
        { h: "4. Language processing: working with words", p: "<p>The AI understands or changes human language: translating, answering questions, turning speech into text, checking spelling.</p>" },
        { h: "5. Generation: creating something new", p: "<p>The AI creates new text, pictures, music or code, for example drafting a story or drawing an illustration from a description. Generated content must still be checked by people!</p>", analogy: "Think of AI tasks as different tools in a toolbox. A hammer, a screwdriver and a saw are all tools, but each one is used for a different job." }
      ],
      diagram: { type: "hub", title: "Five kinds of AI tasks", center: { i: "🧰", t: "AI tasks" }, spokes: [{ i: "🗂️", t: "Classification", s: "spam or not?" }, { i: "🔮", t: "Prediction", s: "rain tomorrow?" }, { i: "👍", t: "Recommendation", s: "you may like…" }, { i: "💬", t: "Language", s: "translate, answer" }, { i: "🎨", t: "Generation", s: "create new things" }], caption: "Each AI task type does a different job. Many apps combine more than one!" },
      diagram2: { type: "sort", title: "A spam filter classifying emails", machine: "📮", startText: "Checking emails…", bins: [{ i: "📥", t: "Inbox (not spam)" }, { i: "🚫", t: "Spam" }], items: [{ t: "“Homework due Friday”", bin: 0 }, { t: "“YOU WON ₹1,00,000!!! Click now”", bin: 1 }, { t: "“Grandma’s birthday photos”", bin: 0 }, { t: "“FREE prize, send your password”", bin: 1 }, { t: "“Football practice moved to 4pm”", bin: 0 }, { t: "“Winner! Claim your free phone”", bin: 1 }], caption: "Classification: the filter looks at patterns (like “FREE”, “WINNER”, lots of !!!) to decide which box each email goes in." },
      examples: [
        { i: "🗂️", t: "Classification", p: "A recycling machine sorts plastic, paper and metal.", how: "Choosing a category" },
        { i: "🔮", t: "Prediction", p: "A weather app says there is a 70% chance of rain.", how: "Estimating the future" },
        { i: "👍", t: "Recommendation", p: "A library app suggests books like the one you just read.", how: "Suggesting options" },
        { i: "🎨", t: "Generation", p: "An AI drafts three possible titles for your story.", how: "Creating new content" }
      ],
      dyk: "Weather forecasting computers use enormous amounts of data from satellites, balloons and weather stations every day to make predictions.",
      keywords: [["Classification", "Putting something into a category."], ["Prediction", "Estimating what may happen or an unknown value."], ["Recommendation", "Suggesting something you might like."], ["Language processing", "Understanding or changing human language."], ["Generation", "Creating new text, images, sound or code."]],
      lab: {
        title: "Build Your Own Spam Filter", time: "30 min", kind: "Screen + discussion", group: "Pairs",
        goal: "Design a classification system and measure how well it works.",
        steps: ["Read the messages below. Which look like spam? Which are real?", "Type “spam words” into the filter, separated by commas (e.g. free, winner).", "Look at the score. How many spam messages did you catch? Did you block any real messages by mistake?", "Improve your word list to get the highest accuracy you can.", "Discuss: is it worse to miss a spam message or to block a real message from your teacher?"],
        widget: { type: "spamFilter", title: "My spam filter", messages: [["Homework for Monday: read chapter 4", false], ["YOU ARE A WINNER!!! Claim your free phone", true], ["Free entry to the school science fair this Saturday", false], ["Click this link to get free game coins", true], ["Your prize is waiting, send your password", true], ["Mum: pick up milk on the way home", false], ["Congratulations winner, you won a free holiday", true], ["Cricket practice is at 4 pm today", false], ["Urgent! Your account will close, click now", true], ["Grandpa sent you birthday photos", false]] },
        reflect: ["Why did the word “free” cause a problem?", "How is your filter different from a real AI spam filter that learns from millions of examples?"],
        lookFor: "Students notice the false positive caused by “free” in the science-fair message, and suggest combining clues. Discuss that real filters learn patterns from many labelled examples rather than fixed word lists."
      },
      worksheet: [
        { type: "sort", title: "Which type of AI task?", cats: ["Classification", "Prediction", "Recommendation", "Language", "Generation"], items: [["Sorting photos into “cat” and “dog”", 0], ["Guessing tomorrow’s temperature", 1], ["Suggesting a new song", 2], ["Translating “Good morning” into Hindi", 3], ["Drawing a picture of a dragon from a description", 4], ["Deciding if an email is spam", 0], ["Estimating how long the bus will take", 1], ["Writing a poem draft", 4]] },
        { type: "short", title: "Invent your own", items: ["Invent one school-friendly example for each of the five AI task types."], lines: 6 },
        { type: "fill", title: "Fill the gaps", items: [["Putting something into a group is called ___.", "classification"], ["Suggesting a book you might enjoy is a ___.", "recommendation"], ["Creating a new story is called ___.", "generation"]] }
      ],
      mcq: [
        { q: "Sorting emails into “spam” and “not spam” is…", o: ["Generation", "Classification", "Recommendation", "Translation"], a: 1, why: "Choosing a category = classification." },
        { q: "“There’s a 70% chance of rain tomorrow” is an example of…", o: ["Prediction", "Classification", "Generation", "Recommendation"], a: 0, why: "Estimating what may happen = prediction." },
        { q: "A music app suggesting a song is…", o: ["Recommendation", "Language processing", "Classification", "Prediction"], a: 0, why: "Suggesting an option you might like = recommendation." },
        { q: "An AI drawing a picture from a description is…", o: ["Classification", "Prediction", "Generation", "Recommendation"], a: 2, why: "Creating something new = generation." },
        { q: "Why might a simple spam filter block a real message?", o: ["Because a real message used a “spam word” like “free”", "Because it is tired", "Because real messages are long", "It never does"], a: 0, why: "Simple word rules can make false alarms, which is why real filters learn from many examples." }
      ],
      challenge: { t: "Two-task app", p: "Many apps do more than one AI task. Pick an app (e.g. a map app) and explain two different AI tasks it uses." },
      remember: ["Five AI tasks: classification, prediction, recommendation, language processing and generation.", "One app can use several task types.", "Every AI system can make mistakes, so we measure and check them."]
    },
    /* ---------------- 6 ---------------- */
    {
      title: "Chatbots and Voice Assistants", bigQuestion: "How does a chatbot answer my questions?", time: "2 sessions",
      goals: ["Understand how chatbots and voice assistants work, step by step.", "Write clear, specific questions.", "Check chatbot answers against trusted sources."],
      story: { title: "Story time: Two questions", text: "Kabir asked a chatbot: <i>“Tell me about plants.”</i> He got a long, confusing answer about thousands of plants. His friend Zoya asked: <i>“Explain in 3 simple sentences why plants need sunlight, for a Class 5 student.”</i> She got exactly what she needed! 🌱 <b>The way you ask changes the answer you get.</b>" },
      learn: [
        { h: "What is a chatbot?", p: "<p>A <b>chatbot</b> is a computer program that replies to written or spoken messages called <b>prompts</b>. Some chatbots follow simple scripts. Modern AI chatbots learned language patterns from huge amounts of text, so they can write new answers.</p>" },
        { h: "How a voice assistant works", p: "<p>When you speak to a voice assistant, several AI steps happen in about one second:</p><ol><li>🎙️ <b>Speech-to-text:</b> your voice is turned into written words.</li><li>🧠 <b>Understanding:</b> the AI works out what you want.</li><li>✍️ <b>Answering:</b> it finds or creates a reply.</li><li>🔊 <b>Text-to-speech:</b> the reply is turned back into a voice.</li></ol>" },
        { h: "Ask clear questions", p: "<p>A <b>vague</b> question gets a vague answer. A <b>specific</b> question gets a more useful answer. Add: <b>what</b> you want, <b>who</b> it’s for, and <b>how long</b> it should be.</p>", analogy: "Asking a chatbot is like asking a librarian. “I want a book” is hard to help with. “I want a funny adventure book for a 10-year-old” is easy!" },
        { h: "Useful, but not automatically correct", p: "<p>Chatbots can sound very confident even when they are wrong. Always check important answers with a <b>textbook</b>, a <b>teacher</b> or a <b>trusted website</b>. Only use chatbots your school or parents have approved.</p>" }
      ],
      diagram: { type: "flow", title: "Inside a voice assistant", steps: [{ i: "🗣️", t: "You speak", s: "“Will it rain today?”" }, { i: "🎙️", t: "Speech → text", s: "sound becomes words" }, { i: "🧠", t: "Understand", s: "you want the weather" }, { i: "✍️", t: "Answer", s: "checks weather data" }, { i: "🔊", t: "Text → speech", s: "“Yes, after 3 pm”" }], caption: "Four AI steps happen in about one second whenever you talk to a voice assistant." },
      diagram2: { type: "chat", title: "Vague vs. specific question", userName: "Kabir", aiName: "Chatbot", msgs: [{ who: "user", t: "Tell me about plants." }, { who: "ai", t: "Plants are a kingdom of living things that includes about 390,000 known species of trees, herbs, grasses, ferns, mosses and green algae…" }, { who: "note", t: "😕 Too broad. Let’s be specific!" }, { who: "user", t: "Explain in 3 simple sentences why plants need sunlight, for a Class 5 student." }, { who: "ai", t: "1. Plants make their own food using sunlight. 2. Their leaves catch light and mix it with water and air. 3. This process is called photosynthesis, and it gives plants energy to grow! 🌱" }] },
      examples: [
        { i: "🏦", t: "Bank help-bots", p: "Answer simple questions like opening hours on a website.", how: "Chatbot" },
        { i: "🚗", t: "In-car assistants", p: "Let drivers ask for directions without using their hands.", how: "Voice assistant" },
        { i: "♿", t: "Accessibility", p: "People who cannot see well can ask a voice assistant to read messages aloud.", how: "Text-to-speech" },
        { i: "📚", t: "School study helpers", p: "Teacher-approved assistants can explain a topic in a different way.", how: "Chatbot + checking" }
      ],
      dyk: "The first chatbot, called ELIZA, was made in 1966. It followed simple scripts, but some people still believed it understood them!",
      keywords: [["Chatbot", "A program that replies to written or spoken messages."], ["Prompt", "The question or instruction you give an AI."], ["Speech-to-text", "Turning spoken words into written words."], ["Text-to-speech", "Turning written words into a spoken voice."], ["Specific", "Clear and exact, with details."]],
      lab: {
        title: "Vague vs. Specific Questions", time: "30 min", kind: "Screen + writing", group: "Pairs",
        goal: "Discover how clearer questions get better answers, and check the answers.",
        steps: ["Click the vague question in the practice chatbot and read the answer.", "Click the specific version. What changed?", "Write three clear questions about a topic you are learning (e.g. the water cycle). Include <b>what</b>, <b>who it’s for</b> and <b>how long</b>.", "With your teacher, try one question on a school-approved assistant on the class screen.", "Check the answer with your textbook. Was it correct?"],
        widget: { type: "chatSim", title: "Practice chatbot", aiName: "Havi Bot", prompts: [{ label: "Vague", q: "Tell me about the Moon.", a: "The Moon is Earth’s only natural satellite. It formed about 4.5 billion years ago, has a diameter of 3,474 km, affects ocean tides, has phases, has been visited by astronauts, is made of rock…", note: "Lots of facts, but which ones do you need?" }, { label: "Specific", q: "Explain in 3 simple sentences why the Moon seems to change shape, for a 10-year-old.", a: "1. The Moon doesn’t make its own light. It reflects sunlight. 2. As it travels around Earth, we see different amounts of its sunny side. 3. That’s why it looks like it changes from a thin crescent to a full circle!", note: "Short, simple and exactly on topic. Still check it in your textbook!" }, { label: "Vague", q: "Help me with animals.", a: "Sure! Animals are living organisms. Do you want to know about mammals, birds, reptiles, how they eat, where they live…?", note: "The bot had to ask you what you meant." }, { label: "Specific", q: "Give me 3 fun facts about elephants for a school poster.", a: "🐘 Elephants can recognise themselves in a mirror. 🐘 An elephant’s trunk has about 40,000 muscles. 🐘 Elephants use their ears to cool down.", note: "Great for a poster. Verify each fact with a trusted source before using it." }] },
        reflect: ["What three things make a question specific?", "Why should we still check a chatbot’s answer?"]
      },
      worksheet: [
        { type: "match", title: "Voice assistant steps in order", intro: "Match each step number to what happens.", pairs: [["Step 1", "Your voice is turned into text"], ["Step 2", "The AI works out what you want"], ["Step 3", "It finds or creates an answer"], ["Step 4", "The answer is turned into a voice"]] },
        { type: "table", title: "Make it specific!", intro: "Rewrite each vague question so it is clear and specific.", cols: ["Vague question", "My specific question"], rows: [["Tell me about dinosaurs."], ["Help with maths."], ["What is the weather?"]] },
        { type: "tf", title: "True or False?", items: [["A chatbot’s answer is always correct if it sounds confident.", false], ["Adding who the answer is for can make it more useful.", true], ["Speech-to-text turns written words into a voice.", false, "That is text-to-speech."], ["You should only use school- or parent-approved AI tools.", true]] }
      ],
      mcq: [
        { q: "What is a prompt?", o: ["A type of robot", "The question or instruction you give an AI", "A computer virus", "A screen button"], a: 1, why: "A prompt is what you ask or tell the AI." },
        { q: "Which question is the most specific?", o: ["Tell me about space.", "Space?", "Explain in 4 bullet points why Mars looks red, for a Class 5 student.", "I like space."], a: 2, why: "It says what, how long and who it’s for." },
        { q: "What is the first step when you talk to a voice assistant?", o: ["Text-to-speech", "Speech-to-text", "Printing", "Searching photos"], a: 1, why: "Your speech is first turned into text." },
        { q: "A chatbot tells you a fact for your project. What should you do?", o: ["Copy it immediately", "Check it with a textbook or teacher", "Ignore all facts", "Share it with strangers"], a: 1, why: "Chatbots can be wrong, so check important facts." },
        { q: "Which tool should you use at school?", o: ["Any chatbot you find online", "Only tools your teacher or school has approved", "A friend’s account", "Tools that ask for your address"], a: 1, why: "Approved tools are checked for safety and age rules." }
      ],
      challenge: { t: "Script a helper", p: "Write a 6-line conversation between a student and a library helper chatbot. Make the student’s questions specific and the chatbot’s answers short and helpful." },
      remember: ["Chatbots reply to prompts; voice assistants add speech-to-text and text-to-speech.", "Specific questions get better answers: say what, who for and how long.", "Answers can be wrong, so always check important facts."]
    },
    /* ---------------- 7 ---------------- */
    {
      title: "AI Can Make Mistakes", bigQuestion: "If AI sounds sure, is it always right?", time: "2 sessions", mood: "think",
      goals: ["Know that AI can be inaccurate, incomplete, outdated or unfair.", "Practise spotting errors in AI answers.", "Use the “Pause, Check, Ask” rule."],
      story: { title: "Story time: The fishy whale", text: "Tara asked an AI tool for whale facts for her science project. It said: <i>“Whales are the largest fish in the ocean.”</i> It sounded very sure! But Tara remembered her science book: whales breathe air, feed their babies milk and are <b>mammals</b>, not fish. 🐋 She caught the mistake and got full marks for checking!" },
      learn: [
        { h: "Four kinds of AI mistakes", p: "<ul><li>❌ <b>Inaccurate:</b> simply wrong (“a whale is a fish”).</li><li>🧩 <b>Incomplete:</b> missing important parts.</li><li>📅 <b>Outdated:</b> old information that has changed (who holds a world record now?).</li><li>⚖️ <b>Unfair:</b> treating some people or groups unfairly because of patterns in the training data.</li></ul>" },
        { h: "Why does AI make mistakes?", p: "<p>AI learns from patterns in data, and data can be wrong, old or missing things. A chatbot predicts words that <i>sound</i> right, which is not the same as <i>being</i> right. That’s why it can sound confident and still be wrong.</p>", analogy: "Imagine a parrot that has heard thousands of sentences. It can say things that sound clever, but it doesn’t know if they’re true. AI chatbots are much more advanced than parrots, but they still need fact-checking!" },
        { h: "Pause, Check, Ask", p: "<p>Use this rule every time an AI gives you important information:</p><ol><li>⏸️ <b>Pause:</b> don’t believe it straight away.</li><li>🔎 <b>Check:</b> compare it with a textbook, a trusted website or another reliable source.</li><li>🙋 <b>Ask:</b> if you’re unsure, ask a teacher or parent.</li></ol>" }
      ],
      diagram: { type: "chat", title: "Catching an AI mistake", userName: "Tara", aiName: "AI tool", msgs: [{ who: "user", t: "Give me two facts about whales." }, { who: "ai", t: "1. Whales are the largest fish in the ocean. 2. The blue whale is the biggest animal that has ever lived." }, { who: "note", t: "⏸️ Pause! Fact 1 sounds wrong…" }, { who: "user", t: "My textbook says whales are mammals. Is that right?" }, { who: "ai", t: "You’re right. I made a mistake. Whales are mammals: they breathe air and feed their babies milk." }] },
      diagram2: { type: "flow", title: "The Pause, Check, Ask rule", steps: [{ i: "🤖", t: "AI answer", s: "sounds confident" }, { i: "⏸️", t: "Pause", s: "don’t believe it yet", c: "#f59f00" }, { i: "🔎", t: "Check", s: "book, trusted site", c: "#1971c2" }, { i: "🙋", t: "Ask", s: "teacher or parent", c: "#2f9e44" }, { i: "✅", t: "Use it", s: "only once it’s checked" }] },
      examples: [
        { i: "🗺️", t: "Map errors", p: "A map app once sent drivers down a closed road because its information was outdated.", how: "Outdated data" },
        { i: "📸", t: "Photo mix-ups", p: "Image AIs sometimes confuse a fluffy dog with a mop or a muffin!", how: "Unusual examples" },
        { i: "🗣️", t: "Accents", p: "Voice assistants can struggle with accents they heard less often in training.", how: "Unfair because of missing data" },
        { i: "📚", t: "Made-up books", p: "Chatbots have invented book titles that do not exist.", how: "Inaccurate output" }
      ],
      dyk: "When an AI chatbot confidently makes something up, experts call it a “hallucination”.",
      keywords: [["Inaccurate", "Not correct; wrong."], ["Outdated", "Old information that is no longer true."], ["Bias / unfair", "When AI treats some people or things unfairly, often because of unbalanced data."], ["Verify", "To check that something is true using reliable sources."], ["Hallucination", "When AI makes up information that sounds real."]],
      lab: {
        title: "Fact Detective: Spot the Errors", time: "30 min", kind: "Screen + textbook", group: "Pairs",
        goal: "Find the mistakes hidden in AI answers and correct them using reliable sources.",
        materials: ["Science textbook", "Red and green pencils", "“Pause, Check, Ask” card template"],
        steps: ["Read the AI answer below. Click each sentence you think might be wrong.", "Press <b>Check</b> and read the corrections.", "Your teacher will show another sample answer with errors. Find them using your textbook.", "Make your own “Pause, Check, Ask” reminder card and decorate it.", "Keep the card next to your computer."],
        widget: { type: "spotError", title: "Find the mistakes", aiName: "AI answer about animals", sentences: [["Whales are the largest fish in the ocean.", true, "Whales are mammals, not fish."], ["They breathe air through a blowhole.", false], ["Spiders are insects with six legs.", true, "Spiders are arachnids and have eight legs."], ["Penguins are birds that cannot fly.", false], ["Bats are blind and cannot see at all.", true, "Bats can see. Many also use echoes (echolocation) to find food."], ["Frogs are amphibians that can live on land and in water.", false], ["The cheetah is the fastest land animal.", false], ["Sharks are mammals that feed milk to their young.", true, "Sharks are fish."]] },
        reflect: ["Which mistake surprised you most?", "Where did you check the facts?"]
      },
      worksheet: [
        { type: "match", title: "Name the mistake", pairs: [["“A whale is a fish.”", "Inaccurate"], ["A 2015 answer about this year’s cricket champion", "Outdated"], ["A recipe that forgets to say how long to cook", "Incomplete"], ["A voice tool that only understands some accents", "Unfair"]] },
        { type: "fill", title: "The safety rule", items: [["Step 1: ___ — don’t believe it straight away.", "Pause"], ["Step 2: ___ — compare with a reliable source.", "Check"], ["Step 3: ___ — talk to a teacher or parent.", "Ask"], ["When AI makes something up, it is called a ___.", "hallucination"]] },
        { type: "short", title: "Be the fact-checker", items: ["An AI says: “The Sun goes around the Earth.” How would you check this? What is the correct fact?", "Why can an AI sound confident even when it is wrong?"], lines: 3 },
        { type: "draw", title: "My Pause, Check, Ask card", prompt: "Design a colourful reminder card with the three steps.", height: 180 }
      ],
      mcq: [
        { q: "An AI says something very confidently. This means…", o: ["It must be correct", "It may still be wrong, so check it", "You should share it immediately", "The AI is a person"], a: 1, why: "Confidence is not proof. Always verify important facts." },
        { q: "What is the first step of the safety rule?", o: ["Share", "Pause", "Copy", "Delete"], a: 1, why: "Pause, Check, Ask." },
        { q: "Old information that is no longer true is…", o: ["Outdated", "Incomplete", "Generated", "Classified"], a: 0, why: "Outdated information was once true but has changed." },
        { q: "Which is the best way to check an AI fact for school?", o: ["Ask the same AI again", "Use a textbook or teacher-approved website", "Guess", "Ask a stranger online"], a: 1, why: "Reliable sources such as textbooks are best." },
        { q: "Why might a voice assistant struggle with some accents?", o: ["It doesn’t like them", "It heard fewer examples of those accents during training", "Accents are wrong", "It is broken"], a: 1, why: "Missing variety in training data causes unfair results." }
      ],
      challenge: { t: "Trick question", p: "With your teacher, ask an approved AI a question you already know the answer to. Did it get it right? Write what happened." },
      remember: ["AI can be inaccurate, incomplete, outdated or unfair.", "Confident ≠ correct.", "Use Pause, Check, Ask for every important answer."]
    },
    /* ---------------- 8 ---------------- */
    {
      title: "Responsible and Safe AI Use", bigQuestion: "How do I stay safe and fair when using AI?", time: "2 sessions",
      goals: ["Protect personal information.", "Respect other people’s work and be honest about AI help.", "Write your own AI safety pledge."],
      story: { title: "Story time: Sam’s secret", text: "Sam wanted help with a birthday invitation, so he typed into a chatbot: <i>“My name is Sam Kumar, I live at 12 Lake Road, my phone number is…”</i> His sister stopped him just in time! 🛑 <i>“You don’t need to share any of that. Just ask: ‘Help me write a fun birthday invitation for a 10-year-old.’”</i> Same great help, <b>zero</b> private information shared." },
      learn: [
        { h: "Keep personal information private", p: "<p>Information you type into an online AI tool may be stored. <b>Never</b> share:</p><ul><li>🔑 Passwords or PINs</li><li>🏠 Your home address</li><li>📞 Phone numbers</li><li>🏫 Your full name together with your school</li><li>📸 Private photos of yourself, family or friends</li></ul><p>Ask <b>general</b> questions instead.</p>" },
        { h: "Use approved tools only", p: "<p>Many AI tools have <b>age rules</b>. Some are not designed for children. Only use tools your teacher, school or parents have approved, and ideally with an adult nearby.</p>" },
        { h: "Be honest and fair", p: "<ul><li>✍️ If AI helped with your homework, <b>say so</b>.</li><li>©️ Respect copyright: don’t copy other people’s stories, art or work and call it yours.</li><li>🚫 Never ask AI to make something harmful, mean or untrue about anyone.</li></ul>", analogy: "Using AI without saying so is like a friend helping you build a model and you telling everyone you did it alone. Honesty matters!" }
      ],
      diagram: { type: "sort", title: "Safe to share or never share?", machine: "🛡️", startText: "Thinking…", bins: [{ i: "✅", t: "OK to ask", c: "#2f9e44" }, { i: "⛔", t: "Never share", c: "#e03131" }], items: [{ t: "“How do volcanoes erupt?”", bin: 0 }, { t: "🔑 My password", bin: 1 }, { t: "“Ideas for a science project”", bin: 0 }, { t: "🏠 My home address", bin: 1 }, { t: "“Explain fractions with pizza”", bin: 0 }, { t: "📞 My phone number", bin: 1 }, { t: "📸 A photo of my friend", bin: 1 }], caption: "General questions are fine. Personal details and other people’s photos should never be typed into an AI tool." },
      diagram2: { type: "layers", title: "My 5-rule AI safety pledge", blocks: [{ i: "🔒", t: "Private", s: "I never share personal information." }, { i: "✅", t: "Approved", s: "I use only approved tools." }, { i: "🔎", t: "Check", s: "I check important answers." }, { i: "✍️", t: "Honest", s: "I say when AI helped me." }, { i: "💛", t: "Kind", s: "I never use AI to hurt or trick anyone." }] },
      examples: [
        { i: "🔒", t: "Privacy settings", p: "Families can choose tools that do not save chat history.", how: "Protecting data" },
        { i: "©️", t: "Copyright", p: "Artists own the pictures they draw. Copying them without permission isn’t fair.", how: "Respecting work" },
        { i: "🎭", t: "Fake pictures", p: "AI can make fake photos of real people. Making them without consent can hurt or embarrass someone.", how: "Being kind & honest" },
        { i: "🏫", t: "School rules", p: "Schools write rules about when AI help is allowed for homework.", how: "Responsible use" }
      ],
      dyk: "Many popular AI tools require users to be at least 13 years old, and some require 18. That’s why adults should choose tools for younger learners.",
      keywords: [["Personal information", "Details that identify you, like address, phone or password."], ["Privacy", "Keeping personal information safe and private."], ["Copyright", "The right of creators to control how their work is used."], ["Consent", "Permission. Asking before using someone’s photo or work."], ["Honesty", "Telling the truth about how your work was made."]],
      lab: {
        title: "Share or Not? Safety Sort", time: "25 min", kind: "Unplugged + screen", group: "Groups of 3",
        goal: "Decide what is safe to type into an AI tool and create a class safety pledge.",
        materials: ["Safety cards", "Chart paper", "Markers"],
        steps: ["Discuss as a class: what information should never be shared online?", "Sort the cards on screen into “OK to ask” and “Never share”.", "For every “Never share” card, rewrite it as a safe, general question.", "In your group, write a five-rule AI safety pledge on chart paper.", "Sign your pledge and display it in the classroom."],
        widget: { type: "cardSort", title: "Safety sort", cats: [{ i: "✅", t: "OK to ask an AI" }, { i: "⛔", t: "Never share" }], items: [["“What do pandas eat?”", 0], ["My password", 1], ["My school name + full name", 1, "Together they identify exactly who and where you are."], ["“Ideas for a robot drawing”", 0], ["A photo of my classmate", 1, "You need consent, and private photos should not be uploaded."], ["“How do I spell ‘necessary’?”", 0], ["My mum’s phone number", 1], ["“Explain why the sky is blue”", 0], ["My home address", 1]] },
        reflect: ["How can you get the same help without sharing personal information?", "What should you do if an AI tool asks for your personal details?"]
      },
      worksheet: [
        { type: "sort", title: "Safe or unsafe?", cats: ["Safe", "Unsafe"], items: [["Asking an approved AI to explain photosynthesis", 0], ["Typing your password to “save time”", 1], ["Telling your teacher that AI helped you brainstorm", 0], ["Making a funny fake photo of a classmate", 1], ["Using a tool your school approved", 0], ["Copying an AI story and saying you wrote it", 1]] },
        { type: "table", title: "Make it safe", intro: "Rewrite each unsafe prompt as a safe one.", cols: ["Unsafe prompt", "Safe prompt"], rows: [["I’m Priya from Green Valley School, Class 5B. Help with my homework."], ["My address is 4 Park Street. What’s the weather here?"], ["Here’s a photo of my friend. Make her look silly."]] },
        { type: "short", title: "My AI safety pledge", items: ["Write your own five rules for safe and responsible AI use."], lines: 6 }
      ],
      mcq: [
        { q: "Which is safe to type into an approved AI tool?", o: ["Your password", "“Explain how rainbows form”", "Your home address", "Your phone number"], a: 1, why: "General learning questions are safe. Personal details are not." },
        { q: "AI helped you brainstorm story ideas. What should you do?", o: ["Hide it", "Tell your teacher how AI helped", "Say you did everything alone", "Delete your story"], a: 1, why: "Honesty about AI help is part of responsible use." },
        { q: "Why shouldn’t you make a fake picture of a classmate?", o: ["It might mislead or embarrass them", "It’s too slow", "AI can’t make pictures", "It’s always fine"], a: 0, why: "Fake images without consent can hurt people." },
        { q: "Who should choose which AI tools you use?", o: ["Anyone on the internet", "Your teacher, school or parents", "An advert", "Nobody"], a: 1, why: "Adults check safety and age rules." },
        { q: "What is consent?", o: ["Permission", "A type of AI", "A password", "A copy"], a: 0, why: "Consent means asking for and getting permission." }
      ],
      challenge: { t: "Safety poster", p: "Design a poster for younger children (ages 6–8) explaining one AI safety rule using a picture and fewer than 10 words." },
      remember: ["Never share passwords, addresses, phone numbers or private photos.", "Use only approved tools.", "Be honest about AI help and respect other people’s work."]
    },
    /* ---------------- 9 ---------------- */
    {
      title: "People and AI Work Together", bigQuestion: "Who is in charge: me or the AI?", time: "2 sessions",
      goals: ["Understand that people provide goals, judgement and responsibility.", "Use AI suggestions as a starting point, not a final answer.", "Co-create a story and identify the human decisions."],
      story: { title: "Story time: The dragon who was afraid of the dark", text: "Lina wanted to write a story. An AI suggested: <i>“A dragon finds treasure.”</i> Lina thought: <i>“That’s been done before.”</i> She changed it to a dragon who was <b>afraid of the dark</b> and learns to make friends with fireflies. 🐉✨ Her teacher loved it! The AI gave a spark, but Lina made the story <b>hers</b>." },
      learn: [
        { h: "AI is a tool, you are the thinker", p: "<p>AI can help people explore ideas quickly. But <b>people</b> bring things AI cannot:</p><ul><li>🎯 <b>Goals:</b> deciding what we want to make and why.</li><li>🌍 <b>Context:</b> knowing about our class, family and culture.</li><li>⚖️ <b>Judgement:</b> choosing what is good, true and fair.</li><li>💛 <b>Care:</b> thinking about people’s feelings.</li><li>🙋 <b>Responsibility:</b> owning the final result.</li></ul>" },
        { h: "A starting point, not the finish line", p: "<p>Treat AI suggestions like rough sketches. You choose, change, check and add your own voice. The final work should show <b>your</b> thinking.</p>", analogy: "AI is like a GPS: it suggests a route, but the driver still watches the road, decides when to turn and keeps everyone safe." },
        { h: "Humans + AI in the real world", p: "<p>Doctors use AI to help spot problems in X-rays, but the <b>doctor</b> decides the treatment. Farmers use AI apps to identify plant diseases, but the <b>farmer</b> decides what to do. Teachers may use AI to create practice questions, but the <b>teacher</b> checks them.</p>" }
      ],
      diagram: { type: "cycle", title: "Human + AI teamwork", center: "You are<br>in charge", steps: [{ i: "💡", t: "Human goal", s: "I want a story" }, { i: "🤖", t: "AI ideas", s: "suggestions" }, { i: "🧐", t: "Human chooses", s: "pick & change" }, { i: "✍️", t: "Human creates", s: "my own words" }, { i: "🔎", t: "Human checks", s: "true? kind? fair?" }], caption: "The AI only appears once in the cycle. The human sets the goal, makes choices, creates and checks." },
      diagram2: { type: "compare", title: "Who brings what?", left: { i: "🤖", t: "AI brings", items: ["Speed", "Lots of ideas", "Pattern spotting", "Never gets bored"] }, right: { i: "🧒", t: "People bring", items: ["Goals and purpose", "Judgement and values", "Care for others", "Responsibility"] }, vs: "🤝" },
      examples: [
        { i: "🩺", t: "Doctors", p: "AI highlights areas in an X-ray. The doctor examines the patient and decides.", how: "AI assists, human decides" },
        { i: "🌾", t: "Farmers", p: "An app suggests what disease a leaf may have. The farmer confirms and chooses treatment.", how: "AI suggests, human checks" },
        { i: "🎨", t: "Artists", p: "Some artists use AI for rough ideas, then create the final artwork themselves.", how: "AI sparks, human creates" },
        { i: "🧑‍🏫", t: "Teachers", p: "AI drafts practice questions; the teacher checks they are correct and fair.", how: "Human quality check" }
      ],
      dyk: "In many countries, important decisions like medical treatment or loans must be reviewed by a human, not decided by AI alone.",
      keywords: [["Judgement", "Thinking carefully to decide what is right or best."], ["Responsibility", "Being the one who answers for a decision or result."], ["Collaboration", "Working together towards a goal."], ["Original", "Your own new idea or work."]],
      lab: {
        title: "Human + AI Story Studio", time: "40 min", kind: "Screen + writing", group: "Individual",
        goal: "Write a short story using AI-style suggestions, then highlight every decision YOU made.",
        materials: ["Coloured highlighters: 🟨 = my idea, 🟦 = AI suggestion I changed"],
        steps: ["Fill in the story planner below with your own ideas.", "Your teacher shows three AI-suggested story starters on the class screen (teacher-guided).", "Choose one idea, then <b>change</b> it to make it your own.", "Write a short story (8–10 sentences) in your own words.", "Highlight your ideas in yellow and changed AI ideas in blue. Count the human decisions!"],
        widget: { type: "template", title: "Story planner", outTitle: "📖 My story plan", fields: [{ k: "hero", label: "Main character", i: "🦸", ph: "a shy dragon" }, { k: "place", label: "Setting", i: "🏞️", ph: "a mountain village" }, { k: "problem", label: "Problem", i: "⚡", ph: "is afraid of the dark" }, { k: "ai", label: "AI idea I used", i: "🤖", ph: "meets glowing creatures" }, { k: "change", label: "How I changed it", i: "✏️", ph: "the fireflies become friends who teach bravery" }, { k: "end", label: "Ending", i: "🏁", ph: "lights up the village festival" }], template: "Once upon a time, {hero} lived in {place}. The problem: {hero} {problem}. (AI idea: {ai}. My change: {change}.) In the end, {end}." },
        record: { title: "Human decisions vs. AI suggestions", cols: ["Decision in my story", "Who decided? (Me / AI / AI then me)"], rows: 5 },
        reflect: ["How many decisions in your story were yours?", "Is the story still “yours” if AI suggested one idea? Why?"]
      },
      worksheet: [
        { type: "sort", title: "Who does it best?", cats: ["AI helps", "Human must decide"], items: [["Listing 20 possible story titles quickly", 0], ["Choosing which title fits your story’s feeling", 1], ["Deciding if a joke might hurt a friend", 1], ["Spotting patterns in thousands of leaf photos", 0], ["Deciding the treatment for a patient", 1], ["Suggesting rhyming words", 0]] },
        { type: "fill", title: "Complete", items: [["AI suggestions are a ___ point, not the final answer.", "starting"], ["People provide goals, ___ and responsibility.", "judgement/judgment"], ["A doctor uses AI to help, but the ___ decides.", "doctor"]] },
        { type: "short", title: "Reflect", items: ["Describe one way AI could help you in school, and one thing you must still do yourself."], lines: 4 }
      ],
      mcq: [
        { q: "Who should make the final decision when using AI for a school story?", o: ["The AI", "The student", "Nobody", "The computer"], a: 1, why: "People provide judgement and take responsibility." },
        { q: "An AI suggestion should be treated as…", o: ["The perfect answer", "A starting point to choose, change and check", "Something to copy exactly", "A secret"], a: 1, why: "You improve and own the final work." },
        { q: "Which is something people bring that AI doesn’t?", o: ["Speed", "Care for others’ feelings", "Pattern spotting", "Never getting tired"], a: 1, why: "Care, values and responsibility come from people." },
        { q: "An AI highlights a spot on an X-ray. What happens next?", o: ["The AI gives medicine", "A doctor examines and decides", "Nothing", "The patient decides alone"], a: 1, why: "AI assists; the doctor is responsible." },
        { q: "Lina changed the AI’s dragon idea. This shows…", o: ["She can’t use AI", "She used AI as a spark and made the story her own", "The AI was perfect", "Stories don’t need ideas"], a: 1, why: "Human creativity turns AI suggestions into original work." }
      ],
      challenge: { t: "Team roles", p: "Imagine a school library run by humans with an AI helper. Make a table: which jobs should the AI help with, and which must stay with the librarian? Give reasons." },
      remember: ["AI is a tool. People are the thinkers and decision-makers.", "Use AI suggestions as a starting point.", "Your judgement, care and honesty make the work yours."]
    }
  ],
  project: {
    title: "My AI Neighbourhood", question: "Where does AI help people in my community, and what are its limits?", time: "2 weeks", group: "Individual or pairs",
    brief: "Create a labelled <b>poster or slide</b> showing <b>five places</b> where AI may be used: <b>home, school, hospital, transport and library</b>. For each place, write <b>what the AI helps with</b> and <b>one possible limitation</b>. Present it to your class in 2 minutes!",
    diagram: { type: "hub", title: "My AI neighbourhood map", center: { i: "🏘️", t: "My area" }, spokes: [{ i: "🏠", t: "Home", s: "voice assistant" }, { i: "🏫", t: "School", s: "learning helper" }, { i: "🏥", t: "Hospital", s: "X-ray helper" }, { i: "🚌", t: "Transport", s: "route planner" }, { i: "📚", t: "Library", s: "book suggestions" }] },
    steps: [{ t: "Explore", p: "Look back at Chapters 1, 2 and 5. List AI examples for each of the five places." }, { t: "Choose", p: "Pick the best example for each place. Ask family members for ideas too." }, { t: "Explain", p: "For each example, write what the AI helps with and which AI task type it is." }, { t: "Think critically", p: "Add one limitation or risk for each (a mistake it might make, or a privacy concern)." }, { t: "Check", p: "Verify at least two facts using a book or a teacher-approved website." }, { t: "Design", p: "Make your poster or slide with pictures, labels and arrows." }, { t: "Present", p: "Share your poster in 2 minutes and answer one question from the class." }],
    example: "<b>Hospital 🏥</b>: An AI tool helps doctors look at X-ray images faster (image recognition). <i>Limitation:</i> it might miss something unusual, so the doctor must always check.",
    planner: [
      { type: "table", title: "My AI neighbourhood table", cols: ["Place", "AI example", "What it helps with", "AI task type", "One limitation"], rows: [["🏠 Home"], ["🏫 School"], ["🏥 Hospital"], ["🚌 Transport"], ["📚 Library"]] },
      { type: "table", title: "Facts I checked", cols: ["Fact", "Where I checked it", "Correct? ✔/✘"], rows: 2 },
      { type: "draw", title: "Poster sketch", prompt: "Sketch your poster layout here: title, five places, pictures and labels.", height: 260 },
      { type: "short", title: "My presentation notes", items: ["What is the most interesting AI example on my poster and why?", "What safety rule would I tell my neighbours about?"], lines: 3 }
    ],
    evidence: ["A short description of my topic", "A record of my own ideas and decisions", "Any AI prompts or outputs I used (if my teacher allowed it)", "A check of important facts, limitations and safety", "My final poster or slide and presentation"]
  },
  assessment: ["Define AI in one or two sentences.", "Name two examples of AI in daily life.", "Explain one difference between fixed instructions and learning from examples.", "Give one reason an AI answer should be checked.", "List three pieces of information that should not be shared with an AI tool."],
  assessmentAnswers: ["AI is computer systems made by people that can do tasks needing human-like abilities, like recognising pictures or understanding language.", "Any two: map routes, voice assistants, translation, video recommendations, spam filters, captions, photo grouping.", "Fixed instructions give the same output every time and are written by a person (calculator). An AI learns patterns from many examples and estimates answers (cat-photo recogniser).", "AI can be inaccurate, incomplete, outdated or unfair, and confident answers can still be wrong.", "Any three: password, home address, phone number, full name with school, private photos."]
});
