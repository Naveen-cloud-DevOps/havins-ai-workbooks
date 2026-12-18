HV.register({
  level: 4, extension: true, title: "Build & Shape AI", tagline: "Understand How AI Works. Build It. Question It. Shape Its Future.", ages: "13–15", classes: "8–10", weeks: "10 weeks", badge: "AI Architect",
  intro: {
    welcome: "Welcome, AI Architect! I’m <b>Havi</b>. You’ve explored, used and led with AI. Now we go <b>under the hood</b>. You’ll build a decision tree that learns, train a real artificial neuron, create a mini language model, make computers “see” with filters, tune a model’s threshold like a data scientist, debate AI’s impact on society and design your own AI product. This is where you stop being an AI user and start becoming an AI <b>builder</b>.",
    outcomes: [
      "Describe the full life cycle of an AI system, from problem and data to deployment and monitoring.",
      "Explain how decision trees, neurons and neural networks learn, using hands-on models.",
      "Explain how language models predict text and why they can “hallucinate”.",
      "Explain how computer vision turns pixels into features using filters.",
      "Evaluate models with precision, recall and thresholds, and choose trade-offs responsibly.",
      "Analyse AI’s impact on society, law, jobs and the environment, and design a responsible AI product."
    ],
    overview: "An extension level for older students (ages 13–15) who have completed Levels 1–3 or have equivalent knowledge. It goes beneath the surface of AI with working in-browser models (decision tree, perceptron, bigram language model, convolution filters, threshold tuning) and develops ethical reasoning about AI in society. No programming is required, though optional extensions suggest block or Python coding.",
    prereq: "Level 3 (or equivalent understanding of data, training/testing, accuracy, fairness and AI agents). Comfortable with percentages and basic algebra (multiplying and adding).",
    teacherNotes: [
      "This level is an EXTENSION proposed to complete the 9–15 age range; review and adapt it to your school’s curriculum before adoption.",
      "All models in the labs run locally in the browser. They are real (small) algorithms, so encourage experimentation and breaking them.",
      "Optional coding extensions: students can re-create the perceptron or bigram model in Scratch, Python (e.g. in a school-approved notebook) or a spreadsheet.",
      "Chapter 7 discusses deepfakes, jobs and law. Facilitate respectful debate and avoid real, identifiable individuals in examples.",
      "Assess understanding of mechanisms and trade-offs; the capstone can be a well-documented paper prototype."
    ]
  },
  schedule: [["Weeks 1–2", "Chapters 1–2", "AI life cycle and decision trees"], ["Weeks 3–4", "Chapters 3–4", "Neurons, neural networks and language models"], ["Weeks 5–6", "Chapters 5–6", "Computer vision and model evaluation"], ["Weeks 7–8", "Chapters 7–8", "AI and society; designing AI products"], ["Weeks 9–10", "Capstone project", "Build, audit and present an AI product prototype"]],
  chapters: [
    /* 1 */
    {
      title: "The Life Cycle of an AI System", bigQuestion: "What does it really take to build an AI system people can trust?", time: "2 sessions",
      goals: ["Map the 7 stages of an AI system’s life cycle.", "Explain why most effort goes into data and evaluation, not just the model.", "Identify where risks enter at each stage."],
      story: { title: "Case file: The crop-disease app", text: "A team built an app to identify crop diseases from leaf photos. In the lab it was 95% accurate. 🌾 But farmers’ photos were taken with old phones, in harsh sunlight, with muddy leaves. Accuracy dropped to 60%. The team went back: collected real farm photos, re-trained, added a “photo too blurry, try again” check, and set up <b>monitoring</b> to catch new problems. <b>Building AI is a cycle, not a one-time event.</b>" },
      learn: [
        { h: "Seven stages", p: "<ol><li>🎯 <b>Problem framing:</b> what decision or task, for whom, and is AI even the right tool?</li><li>🗃️ <b>Data collection:</b> gather relevant, representative, legal data.</li><li>🧹 <b>Data preparation:</b> clean errors, handle missing values, label, split train/validation/test.</li><li>🏋️ <b>Model training:</b> choose an algorithm; learn from data.</li><li>📊 <b>Evaluation:</b> test on unseen data, per-group performance, failure cases.</li><li>🚀 <b>Deployment:</b> put it in the real world with safeguards and a human fallback.</li><li>📡 <b>Monitoring:</b> watch performance over time; the world changes (<b>data drift</b>).</li></ol>" },
        { h: "Data is most of the work", p: "<p>Practitioners often say that most of a project’s time goes into finding, cleaning and labelling data. A brilliant algorithm trained on poor data produces a poor model: <b>“garbage in, garbage out.”</b></p>", analogy: "A model is like a dish, and data is the ingredients. A world-class chef can’t make a great meal from spoiled ingredients." },
        { h: "Data drift", p: "<p>A model learns the world as it was when the data was collected. When the world changes (new phone cameras, new slang, a pandemic changing shopping habits), performance can silently drop. Monitoring catches this.</p>" },
        { h: "Is AI the right tool?", p: "<p>Sometimes a simple rule, a better form or a conversation solves the problem more cheaply and transparently. Good engineers ask “Should we use AI here?” before “How do we use AI here?”</p>" }
      ],
      diagram: { type: "cycle", title: "The AI life cycle", center: "AI system<br>life cycle", steps: [{ i: "🎯", t: "Frame" }, { i: "🗃️", t: "Collect" }, { i: "🧹", t: "Prepare" }, { i: "🏋️", t: "Train" }, { i: "📊", t: "Evaluate" }, { i: "🚀", t: "Deploy" }, { i: "📡", t: "Monitor" }], caption: "Monitoring feeds back into framing and data collection. Real AI systems are continuously improved." },
      diagram2: { type: "bars", title: "Typical share of effort in an ML project (illustrative %)", data: [["Framing", 10], ["Data", 45], ["Training", 15], ["Evaluation", 15], ["Deploy+Monitor", 15]], caption: "Illustrative only: data work usually takes the biggest share of effort." },
      examples: [
        { i: "🌾", t: "Agriculture apps", p: "Re-trained with real farmers’ photos after lab data didn’t match field conditions.", how: "Data matching reality" },
        { i: "🛍️", t: "Shopping forecasts", p: "Demand-prediction models broke during the COVID-19 pandemic as habits changed suddenly.", how: "Data drift" },
        { i: "🗣️", t: "Speech systems", p: "Regularly updated with new words and slang.", how: "Monitoring & updates" },
        { i: "🏥", t: "Clinical AI", p: "Must be validated on local patient groups before use in a new hospital.", how: "Evaluation before deployment" }
      ],
      dyk: "Many companies run “shadow deployments”: the new model runs silently alongside the old system so its decisions can be compared before it’s trusted.",
      keywords: [["Life cycle", "All stages from problem to monitoring."], ["Data preparation", "Cleaning, labelling and splitting data."], ["Validation set", "Data used to tune a model, separate from the final test set."], ["Deployment", "Putting a model into real use."], ["Data drift", "When real-world data changes so the model performs worse."]],
      lab: {
        title: "Life-Cycle Detective", time: "40 min", kind: "Screen + case study", group: "Pairs",
        goal: "Put the life-cycle stages in order and diagnose where real AI projects went wrong.",
        steps: ["Sort each activity card into its life-cycle stage.", "Read the crop-disease case again. At which stages did the problem appear and get fixed?", "Choose an AI system you use (e.g. a map app). Describe what each stage might look like for it.", "Identify one risk at each stage and a safeguard.", "Share with another pair and compare."],
        widget: { type: "cardSort", title: "Which stage?", cats: [{ i: "🎯", t: "Frame" }, { i: "🗃️", t: "Collect / Prepare" }, { i: "🏋️", t: "Train / Evaluate" }, { i: "🚀", t: "Deploy / Monitor" }], items: [["Decide whether AI is needed at all", 0], ["Interview farmers about their needs", 0], ["Gather 10,000 leaf photos", 1], ["Remove blurry and duplicate photos", 1], ["Label each photo with the disease", 1], ["Fit the model to the training set", 2], ["Measure accuracy per crop type", 2], ["Release the app with a “not sure” option", 3], ["Track accuracy each month for drift", 3]] },
        record: { title: "Life cycle of an AI I use", cols: ["Stage", "What happens", "One risk", "One safeguard"], rows: [["Frame"], ["Collect"], ["Prepare"], ["Train"], ["Evaluate"], ["Deploy"], ["Monitor"]] },
        reflect: ["Why is monitoring necessary even after a model passes testing?", "Give an example where AI is NOT the right tool."]
      },
      worksheet: [
        { type: "match", title: "Stages and actions", pairs: [["Problem framing", "Decide the task, users and whether AI fits"], ["Data preparation", "Clean, label and split the data"], ["Evaluation", "Test on unseen data and per group"], ["Deployment", "Release with safeguards and fallback"], ["Monitoring", "Watch for drift and new failures"]] },
        { type: "tf", title: "True or False?", items: [["Once deployed, a model never needs updating.", false], ["Data drift can make an accurate model worse over time.", true], ["Most effort in ML projects usually goes into data work.", true], ["Every problem should be solved with AI.", false]] },
        { type: "short", title: "Explain", items: ["Explain “garbage in, garbage out” with an example.", "Describe how data drift might affect a model that predicts popular songs."], lines: 3 }
      ],
      mcq: [
        { q: "What is data drift?", o: ["Data being deleted", "Real-world data changing so the model performs worse", "A faster model", "A type of chart"], a: 1, why: "The world changes after training; models must be monitored." },
        { q: "Which stage asks “Should we use AI at all?”", o: ["Monitoring", "Problem framing", "Training", "Deployment"], a: 1, why: "Framing decides if AI is appropriate." },
        { q: "Why might a lab-accurate model fail in the field?", o: ["Field data differs from training data", "Models get tired", "Phones are illegal", "It never fails"], a: 0, why: "Mismatch between training and real data." },
        { q: "“Garbage in, garbage out” means…", o: ["Bins need AI", "Poor data leads to poor models", "Delete all data", "Models create garbage"], a: 1, why: "Data quality limits model quality." },
        { q: "A “not sure, retake the photo” message is a safeguard at which stage?", o: ["Deployment", "Data collection", "Framing", "Labelling"], a: 0, why: "Deployment safeguards handle uncertainty in real use." }
      ],
      challenge: { t: "Failure post-mortem", p: "Research a real AI failure reported in the news (e.g. a chatbot giving wrong information). Write a short post-mortem: which life-cycle stage failed, and what safeguard could have prevented it?" },
      remember: ["Frame → Collect → Prepare → Train → Evaluate → Deploy → Monitor.", "Data quality determines model quality.", "Monitor for drift; ask if AI is the right tool."]
    },
    /* 2 */
    {
      title: "Algorithms That Learn: Decision Trees", bigQuestion: "How can a machine learn a set of rules by itself?", time: "2 sessions",
      goals: ["Understand decision trees: questions, branches and leaves.", "See how good questions split data efficiently.", "Grow a learning decision tree that improves from mistakes."],
      story: { title: "Case file: 20 Questions", text: "In the game <b>20 Questions</b>, the best players don’t ask “Is it a giraffe?” first. They ask questions that split possibilities in half: <i>“Is it alive?” “Is it bigger than a cat?”</i> 🦒 A <b>decision tree</b> works the same way, and machine-learning algorithms can <b>choose the best questions automatically</b> from data." },
      learn: [
        { h: "Anatomy of a decision tree", p: "<ul><li>❓ <b>Nodes</b> ask a question about a feature (“Does it have feathers?”).</li><li>↔️ <b>Branches</b> are the answers (yes/no, or ranges).</li><li>🍃 <b>Leaves</b> give the final prediction (“bird”).</li></ul><p>To classify something, start at the top (the <b>root</b>) and follow the branches.</p>" },
        { h: "How a tree is learned", p: "<p>A learning algorithm looks at the training data and picks the question that best <b>separates</b> the classes (makes the groups “purest”). Then it repeats for each branch. Measures like <b>Gini impurity</b> or <b>information gain</b> score how good a split is.</p>", analogy: "Sorting a deck of cards: first split by colour (red/black), then suit, then number. Each good question makes the piles more organised." },
        { h: "Strengths and weaknesses", p: "<ul><li>✅ Easy to <b>explain</b>: you can read the rules.</li><li>✅ Works with numbers and categories.</li><li>⚠️ Deep trees can <b>overfit</b>: memorising quirks of the training data (“If it’s named Bruno, it’s a dog”) instead of general patterns.</li><li>💡 <b>Random forests</b> combine many trees to vote, which is usually more accurate.</li></ul>" }
      ],
      diagram: { type: "flow", title: "Following a tree for a penguin 🐧", steps: [{ i: "❓", t: "Has feathers?", s: "yes →" }, { i: "❓", t: "Can fly?", s: "no →" }, { i: "❓", t: "Swims?", s: "yes →" }, { i: "🍃", t: "Leaf: Penguin", s: "prediction" }] },
      diagram2: { type: "grid", title: "Training data a tree could learn from", cols: ["Animal", "Feathers", "Flies", "Swims", "Label"], rows: [["🦅 eagle", "yes", "yes", "no", "bird"], ["🐧 penguin", "yes", "no", "yes", "bird"], ["🐬 dolphin", "no", "no", "yes", "mammal"], ["🐕 dog", "no", "no", "no", "mammal"], ["🦇 bat", "no", "yes", "no", "mammal"]], marks: { "0,1": "hi", "1,1": "hi", "2,1": "lo", "3,1": "lo", "4,1": "lo" }, caption: "“Has feathers?” perfectly separates birds from mammals here, so it’s the best first question. “Flies?” would be fooled by the bat and penguin." },
      examples: [
        { i: "🏦", t: "Loan screening", p: "Banks have used tree-based models; regulators often require decisions to be explainable.", how: "Explainability" },
        { i: "🩺", t: "Triage guides", p: "Medical flowcharts resemble decision trees for quick, consistent assessments.", how: "Rule paths" },
        { i: "🛠️", t: "Tech support", p: "“Is it plugged in? Is the light on?” Troubleshooting trees.", how: "Question splits" },
        { i: "🌳", t: "Random forests", p: "Used widely for tabular data such as predicting equipment failures.", how: "Many trees voting" }
      ],
      dyk: "The classic “Animals” guessing program, which grows by asking users for new questions, dates back to the 1970s and is one of the earliest examples of a program that learns from users.",
      keywords: [["Decision tree", "A model that predicts by following yes/no questions."], ["Node / leaf", "A question point / a final prediction."], ["Split", "Dividing data by a question about a feature."], ["Overfitting", "Learning the training data too exactly, so it fails on new data."], ["Random forest", "Many decision trees voting together."]],
      lab: {
        title: "Grow a Learning Tree", time: "40 min", kind: "Screen + paper", group: "Pairs",
        goal: "Play against a decision tree that learns new questions whenever it guesses wrong.",
        steps: ["Think of an animal. Answer the AI’s questions.", "When it guesses wrong, teach it: give your animal and a yes/no question that separates it.", "Grow the tree to at least 10 animals. Look at the tree diagram it builds.", "Find a bad question in the tree (one that only applies to one animal). Why is it weak?", "On paper, design a 3-level tree for classifying 8 fruits using the best possible questions."],
        widget: { type: "animalTree", title: "Animal guesser (learns from you)", tree: { q: "Does it live mainly in water?", y: { q: "Is it a mammal?", y: { a: "dolphin" }, n: { a: "shark" } }, n: { q: "Does it have feathers?", y: { a: "parrot" }, n: { a: "dog" } } } },
        reflect: ["Which questions split the animals most evenly?", "How is this tree similar to and different from a tree learned automatically from data?"]
      },
      worksheet: [
        { type: "match", title: "Tree vocabulary", pairs: [["Root", "The first question at the top"], ["Branch", "An answer path"], ["Leaf", "The final prediction"], ["Overfitting", "Memorising training quirks"], ["Random forest", "Many trees voting"]] },
        { type: "short", title: "Best first question", items: ["For classifying: apple, banana, lemon, cherry, grape, watermelon, orange, strawberry, what would be a good first question? Why does it split well?", "Give an example of an overfitted rule and explain why it fails."], lines: 3 },
        { type: "draw", title: "My fruit tree", prompt: "Draw a decision tree that classifies 8 fruits in at most 3 levels of questions.", height: 240 }
      ],
      mcq: [
        { q: "In a decision tree, a leaf is…", o: ["A question", "A final prediction", "A branch", "The data"], a: 1, why: "Leaves hold predictions." },
        { q: "The best first question is one that…", o: ["Is longest", "Splits the data into the purest groups", "Mentions one specific animal", "Is random"], a: 1, why: "Good splits separate classes efficiently." },
        { q: "Overfitting means…", o: ["The model is too small", "The model memorises training quirks and fails on new data", "Too many leaves fall", "The model is fair"], a: 1, why: "Over-specific rules don’t generalise." },
        { q: "A key advantage of decision trees is…", o: ["They are easy to explain", "They never make mistakes", "They need no data", "They only use images"], a: 0, why: "You can read the rules." },
        { q: "A random forest…", o: ["Is one huge tree", "Combines many trees that vote", "Is a nature reserve", "Uses no data"], a: 1, why: "Ensembles of trees usually improve accuracy." }
      ],
      challenge: { t: "Spreadsheet tree", p: "Build a decision tree in a spreadsheet using nested IF formulas to classify fruits by weight and colour. Test it on 5 fruits." },
      remember: ["Trees predict by following questions from root to leaf.", "Learning chooses splits that best separate classes.", "Explainable, but can overfit; forests vote to improve."]
    },
    /* 3 */
    {
      title: "Neurons and Neural Networks", bigQuestion: "How does a network of tiny maths units learn?", time: "2–3 sessions", mood: "think",
      goals: ["Explain an artificial neuron: inputs, weights, bias, activation.", "Train a perceptron and watch its decision line move.", "Describe how layers in a neural network build up features."],
      story: { title: "Case file: Should I go outside?", text: "Imagine a tiny brain cell deciding whether you should play outside. It listens to two signals: <b>temperature</b> and <b>chance of rain</b>. Warm weather pushes towards “YES”; rain pushes towards “NO”. 🌤️ How strongly each signal pushes is its <b>weight</b>. If the total push passes a threshold, the neuron “fires”. Train it with examples and it learns the right weights. That’s an <b>artificial neuron</b>." },
      learn: [
        { h: "The artificial neuron", p: "<ul><li>📥 <b>Inputs</b> (x₁, x₂…): numbers describing the example.</li><li>🏋️ <b>Weights</b> (w₁, w₂…): how important each input is (can be negative).</li><li>➕ <b>Bias</b> (b): shifts the decision up or down.</li><li>⚡ <b>Activation:</b> score = w₁x₁ + w₂x₂ + b. If score > 0, output 1, else 0 (in the simplest neuron, the <b>perceptron</b>).</li></ul>" },
        { h: "How it learns", p: "<p>The perceptron learning rule: for each training example, if the prediction is wrong, nudge each weight a little in the direction that would have made it right: <b>w ← w + learning rate × error × input</b>. Repeat for many passes (<b>epochs</b>). The <b>learning rate</b> controls the size of each nudge: too big and it jumps around, too small and it learns slowly.</p>", analogy: "Learning to throw a ball into a basket: too far? Throw a bit softer. Too short? A bit harder. Small corrections after each miss." },
        { h: "From one neuron to networks", p: "<p>One perceptron can only draw a <b>straight line</b> between classes. Stack many neurons into <b>layers</b> and you get a <b>neural network</b>. Early layers detect simple features (edges, sounds), later layers combine them into complex ones (faces, words). <b>Deep learning</b> means networks with many layers. Training adjusts millions or billions of weights using an algorithm called <b>backpropagation</b>.</p>" },
        { h: "Brain-inspired, not a brain", p: "<p>Artificial neurons were inspired by brain cells, but they are much simpler maths functions. Neural networks don’t think or understand like brains do.</p>" }
      ],
      diagram: { type: "net", title: "A small neural network", layers: [3, 4, 4, 2], inLabels: ["temperature", "rain chance", "wind"], outLabels: ["play outside", "stay in"], heads: ["input layer", "hidden layer", "hidden layer", "output layer"], caption: "Signals flow from inputs through hidden layers to outputs. Each line has a weight learned during training." },
      diagram2: { type: "layers", title: "Inside one neuron", blocks: [{ i: "📥", t: "Inputs", s: "temperature = 0.8, rain = 0.1" }, { i: "🏋️", t: "× Weights", s: "w₁ = +2.0, w₂ = −3.0" }, { i: "➕", t: "+ Bias", s: "b = −0.5" }, { i: "🧮", t: "Score", s: "0.8×2.0 + 0.1×(−3.0) − 0.5 = 0.8" }, { i: "⚡", t: "Activation", s: "0.8 > 0 → output 1 (go outside!)" }] },
      examples: [
        { i: "📷", t: "Phone cameras", p: "Neural networks detect faces and adjust focus and lighting.", how: "Deep learning vision" },
        { i: "🗣️", t: "Voice typing", p: "Networks turn audio waves into words.", how: "Speech recognition" },
        { i: "🧬", t: "Protein folding", p: "AlphaFold used deep learning to predict protein structures, helping biology research. Its creators shared the 2024 Nobel Prize in Chemistry.", how: "Scientific discovery" },
        { i: "🎮", t: "Game AI", p: "Networks learned to play complex games like Go at superhuman level.", how: "Deep reinforcement learning" }
      ],
      dyk: "The perceptron was invented by Frank Rosenblatt in 1958. Newspapers at the time wildly over-hyped it, a lesson about AI hype that still applies today!",
      keywords: [["Neuron (artificial)", "A unit that computes a weighted sum of inputs plus bias, then applies an activation."], ["Weight", "How strongly an input influences the output."], ["Bias", "A value that shifts the decision threshold."], ["Epoch", "One full pass through the training data."], ["Learning rate", "How big each weight update is."], ["Deep learning", "Neural networks with many layers."]],
      lab: {
        title: "Train a Perceptron", time: "45 min", kind: "Screen + maths", group: "Pairs",
        goal: "Train a real artificial neuron and watch it learn to separate two classes.",
        steps: ["Look at the points: ☀️ = good day to play, 🌧️ = stay in. Red rings mark points the neuron gets wrong.", "Click <b>Train 1 epoch</b> several times. Watch the weights, bias and coloured regions change.", "Press <b>Random weights</b>, then try different learning rates. Which learns fastest? Which is most stable?", "Add a 🌧️ point deep in the ☀️ area (Shift+click). Can the neuron still get 100%? Why not?", "Calculate one neuron output by hand in the worksheet."],
        widget: { type: "perceptron", title: "Perceptron trainer", xLabel: "Temperature →", yLabel: "Rain chance →", classes: [{ i: "🌧️", bg: "rgba(116,192,252,.25)" }, { i: "☀️", bg: "rgba(255,212,59,.3)" }], points: [[8, 2, 1], [7, 1, 1], [9, 3, 1], [6.5, 2.5, 1], [8.5, 1, 1], [7.5, 3.5, 1], [2, 8, 0], [3, 7, 0], [1.5, 5, 0], [4, 9, 0], [2.5, 3, 0], [6, 8, 0], [3.5, 6, 0], [7, 7.5, 0]] },
        record: { title: "Experiment log", cols: ["Learning rate", "Epochs to reach best accuracy", "Final accuracy", "Notes"], rows: [["0.02"], ["0.1"], ["0.5"]] },
        reflect: ["Why can’t a single neuron separate every dataset?", "How do hidden layers help?"],
        lookFor: "Students explain that one perceptron draws a straight line, so a point inside the other class can’t be separated; multiple layers allow curved boundaries."
      },
      worksheet: [
        { type: "fill", title: "Compute the neuron", intro: "Inputs: x₁ = 2, x₂ = 1. Weights: w₁ = 1.5, w₂ = −2. Bias b = 0.5. Activation: output 1 if score > 0.", items: [["w₁ × x₁ = ___", "3"], ["w₂ × x₂ = ___", "-2/−2"], ["Score = 3 + (−2) + 0.5 = ___", "1.5"], ["Output = ___", "1"]] },
        { type: "match", title: "Neural network vocabulary", pairs: [["Weight", "Importance of an input"], ["Bias", "Shifts the threshold"], ["Epoch", "One pass through the data"], ["Learning rate", "Size of each update"], ["Hidden layer", "Neurons between input and output"]] },
        { type: "short", title: "Explain", items: ["Explain how the perceptron learning rule corrects a wrong prediction.", "Why is a neural network NOT the same as a human brain?"], lines: 3 }
      ],
      mcq: [
        { q: "A neuron’s score is…", o: ["inputs only", "weighted sum of inputs plus bias", "always 1", "the label"], a: 1, why: "score = Σ wᵢxᵢ + b." },
        { q: "If the learning rate is too large…", o: ["Learning may jump around and be unstable", "It never changes", "It uses less data", "It becomes a tree"], a: 0, why: "Big steps can overshoot." },
        { q: "One perceptron can separate classes with…", o: ["Any shape boundary", "A straight line (linear boundary)", "Circles only", "No boundary"], a: 1, why: "A single perceptron is a linear classifier." },
        { q: "Deep learning refers to…", o: ["Underwater AI", "Neural networks with many layers", "Very long prompts", "Decision trees"], a: 1, why: "Depth = many layers." },
        { q: "An epoch is…", o: ["A historical era only", "One full pass through the training data", "A neuron", "A test score"], a: 1, why: "Training usually runs many epochs." }
      ],
      challenge: { t: "Code a neuron", p: "With a teacher-approved tool (spreadsheet, Scratch or Python), implement the perceptron rule for 6 data points. Print the weights after each epoch." },
      remember: ["Neuron: weighted sum + bias → activation.", "Learning nudges weights after mistakes, controlled by the learning rate.", "Layers of neurons build complex features: deep learning."]
    },
    /* 4 */
    {
      title: "Language Models and Next-Word Prediction", bigQuestion: "How does a chatbot write sentences, and why does it sometimes make things up?", time: "2 sessions",
      goals: ["Explain tokens and next-word (token) prediction.", "Build a bigram language model and generate text.", "Explain hallucinations, context windows and why fluency ≠ truth."],
      story: { title: "Case file: Autocomplete on steroids", text: "Type “Happy birth…” on your phone and it suggests “day”. Your keyboard predicts the next word from patterns. 📱 Large language models (LLMs) like modern chatbots do the same thing, <b>one token at a time</b>, but trained on vastly more text with billions of parameters. Predicting the next word extremely well turns out to produce surprisingly capable writing, and also confident mistakes." },
      learn: [
        { h: "Tokens", p: "<p>Language models split text into <b>tokens</b>: whole words, parts of words or punctuation. “Unbelievable!” might become “Un”, “believ”, “able”, “!”. Models read and write tokens, not letters or ideas.</p>" },
        { h: "Predict, pick, repeat", p: "<ol><li>Read the text so far (the <b>context</b>).</li><li>Compute a <b>probability</b> for every possible next token.</li><li><b>Pick</b> one (most likely, or sampled with some randomness, controlled by <b>temperature</b>).</li><li>Add it to the text and repeat.</li></ol><p>A <b>bigram model</b> uses only the previous word. Modern LLMs use a neural network architecture called the <b>transformer</b>, which uses “attention” to consider many previous tokens at once (the <b>context window</b>).</p>", analogy: "It’s like a musician who has heard millions of songs improvising the next note: very fluent, guided by patterns, but not checking facts." },
        { h: "Why hallucinations happen", p: "<p>The model is trained to produce <b>plausible</b> continuations, not to look up verified facts. When it lacks information, the most “plausible-sounding” text may be false, like an invented citation. Techniques like <b>retrieval</b> (looking up documents) and human feedback reduce, but don’t eliminate, this.</p>" },
        { h: "Training an LLM (simplified)", p: "<ul><li>📚 <b>Pre-training:</b> predict next tokens on huge amounts of text.</li><li>🎯 <b>Fine-tuning:</b> train on examples of helpful conversations.</li><li>👍 <b>Feedback:</b> people rate answers; the model is adjusted to be more helpful, honest and safe.</li></ul>" }
      ],
      diagram: { type: "flow", title: "Generating text token by token", steps: [{ i: "📝", t: "Context", s: "“The cat sat on the”" }, { i: "🔢", t: "Probabilities", s: "mat 41%, sofa 22%, roof 9%…" }, { i: "🎲", t: "Pick", s: "“mat”" }, { i: "➕", t: "Append", s: "“…on the mat”" }, { i: "🔁", t: "Repeat", s: "next token" }] },
      diagram2: { type: "bars", title: "Next-word probabilities after “The cat sat on the”", data: [["mat", 41], ["sofa", 22], ["floor", 14], ["roof", 9], ["keyboard", 6]], caption: "Illustrative probabilities. The model picks from this distribution; higher temperature makes unlikely words more likely to be chosen." },
      examples: [
        { i: "⌨️", t: "Keyboard suggestions", p: "Small language models predict your next word on-device.", how: "Next-word prediction" },
        { i: "💬", t: "Chat assistants", p: "Large models trained on vast text, then tuned with human feedback.", how: "LLMs" },
        { i: "🧑‍💻", t: "Code assistants", p: "Predict the next lines of code; programmers must review them.", how: "Token prediction for code" },
        { i: "📚", t: "Retrieval assistants", p: "Search a school’s documents first, then answer, reducing made-up facts.", how: "Retrieval-augmented generation" }
      ],
      dyk: "The transformer architecture behind modern LLMs was introduced in a 2017 research paper titled “Attention Is All You Need”.",
      keywords: [["Token", "A piece of text (word, part-word or symbol) a model processes."], ["Language model", "A model that predicts the next token from context."], ["Context window", "How much previous text a model can consider at once."], ["Temperature", "A setting that controls randomness when picking tokens."], ["Hallucination", "A fluent but false or invented output."], ["Transformer", "The neural-network architecture behind most modern LLMs."]],
      lab: {
        title: "Build a Mini Language Model", time: "45 min", kind: "Screen", group: "Pairs",
        goal: "Train a bigram language model on text you choose and explore prediction, sampling and hallucination.",
        steps: ["Read the training text. Type “the” as the start word and look at the next-word probabilities.", "Click <b>Generate (always most likely)</b> several times. Does it change? Why?", "Click <b>Generate (random by probability)</b>. Compare outputs. This is like higher temperature.", "Type a start word that isn’t in the text. What happens? Relate this to training data.", "Replace the training text with sentences about a school topic. Generate text. Find a sentence that sounds right but is false: a mini hallucination!"],
        widget: { type: "nextWord", title: "Bigram language model", start: "the", text: "The cat sat on the mat. The cat ate the fish. The dog sat on the sofa. The dog chased the cat. The fish swam in the pond. The cat sat in the sun. The sun was warm. The dog slept on the mat." },
        record: { title: "Observations", cols: ["Experiment", "What happened", "Why"], rows: [["Most likely, repeated"], ["Random by probability"], ["Unknown start word"], ["Mini hallucination found"]] },
        reflect: ["How is your bigram model similar to a real LLM? How is it different?", "Why does fluent text not guarantee true text?"],
        lookFor: "Greedy output is identical each time; sampling varies; unknown words have no continuation; fluent combinations like “the fish sat on the sofa” show hallucination-like recombination."
      },
      worksheet: [
        { type: "fill", title: "Count bigrams", intro: "Training text: “I like cats. I like dogs. I love cats.” (After “I”: like, like, love.)", items: [["P(“like” | “I”) = ___ out of 3", "2"], ["P(“love” | “I”) = ___ out of 3", "1"], ["The most likely word after “I” is ___", "like"], ["After “like”, the possible next words are cats and ___", "dogs"]] },
        { type: "tf", title: "True or False?", items: [["LLMs look up every fact in a database before answering.", false], ["Higher temperature makes outputs more random.", true], ["A model can only consider text within its context window.", true], ["Fluent text is always true.", false]] },
        { type: "short", title: "Explain hallucination", items: ["In your own words, explain why a language model can confidently invent a book that doesn’t exist.", "Suggest two ways a school could reduce hallucinations in a homework-help bot."], lines: 3 }
      ],
      mcq: [
        { q: "What does a language model fundamentally do?", o: ["Searches the web for every answer", "Predicts the next token from context", "Stores every sentence ever written", "Understands like a human"], a: 1, why: "Next-token prediction is the core mechanism." },
        { q: "A token is…", o: ["A coin", "A piece of text such as a word or part of a word", "A password", "A neuron"], a: 1, why: "Models process text as tokens." },
        { q: "Raising temperature tends to make output…", o: ["More predictable", "More random and varied", "Shorter only", "Always correct"], a: 1, why: "Sampling spreads to less likely tokens." },
        { q: "Why do hallucinations happen?", o: ["The model is lazy", "It produces plausible text, not verified facts", "Users type too fast", "Tokens are broken"], a: 1, why: "Plausibility ≠ truth." },
        { q: "Retrieval-augmented generation helps by…", o: ["Making the model bigger", "Looking up relevant documents before answering", "Removing all tokens", "Adding randomness"], a: 1, why: "Grounding answers in sources reduces errors." }
      ],
      challenge: { t: "Trigram upgrade", p: "On paper, extend the bigram idea to a trigram model (uses the previous TWO words). Using the lab text, what comes after “sat on”? Why might trigrams produce more sensible text?" },
      remember: ["LLMs predict the next token from context, repeatedly.", "Sampling and temperature control randomness.", "Fluent ≠ true: hallucinations come from plausibility, not lookup."]
    },
    /* 5 */
    {
      title: "Computer Vision: How Machines See", bigQuestion: "How can numbers become “seeing”?", time: "2 sessions",
      goals: ["Explain pixels, channels and images as numbers.", "Apply convolution filters to detect edges and lines.", "Describe how CNN layers build from edges to objects."],
      story: { title: "Case file: The self-checkout scale", text: "At a supermarket, a camera above the self-checkout recognises a banana 🍌 before you even type its code. How? To the computer, the photo is just a grid of <b>numbers</b>. Filters find edges, curves and yellow regions; deeper layers combine them into “long, curved, yellow… banana!” <b>Seeing is pattern-finding in numbers.</b>" },
      learn: [
        { h: "Images are grids of numbers", p: "<p>A digital image is a grid of <b>pixels</b>. In a black-and-white image, each pixel is a number (0 = black, 255 = white). Colour images have 3 <b>channels</b> (red, green, blue), so each pixel is 3 numbers. A 1000×1000 photo has 3 million numbers!</p>" },
        { h: "Filters (convolution)", p: "<p>A <b>filter</b> (or kernel) is a small grid of numbers (e.g. 3×3) that slides across the image. At each position, multiply and add: if the patch matches the filter’s pattern, the result is high. Different filters detect <b>vertical edges</b>, <b>horizontal edges</b>, <b>corners</b>, or <b>blur</b> the image. This operation is called <b>convolution</b>.</p>", analogy: "A filter is like a stencil sliding over a page: it lights up wherever the page matches its shape." },
        { h: "Convolutional neural networks (CNNs)", p: "<p>In a <b>CNN</b>, the filters aren’t designed by hand: they are <b>learned</b> during training. Early layers learn edges, middle layers learn textures and shapes (eyes, wheels), and deep layers learn whole objects (faces, cars). Tasks include <b>classification</b> (what is it?), <b>detection</b> (where is it?) and <b>segmentation</b> (which pixels belong to it?).</p>" },
        { h: "Vision can be fooled", p: "<p>Small changes such as stickers, odd lighting or unusual angles can confuse vision models. Researchers have shown “adversarial” patterns that make a model misread an image, which is why safety-critical vision systems need extensive testing.</p>" }
      ],
      diagram: { type: "pixels", title: "A picture becomes numbers", grid: ["........", "..####..", ".#....#.", "#.#..#.#", "#......#", "#.#..#.#", ".#.##.#.", "..####.."], caption: "A smiley face as an 8×8 grid: 1 = ink, 0 = blank. This is all the computer receives." },
      diagram2: { type: "flow", title: "What CNN layers learn", steps: [{ i: "🖼️", t: "Pixels", s: "raw numbers" }, { i: "📏", t: "Layer 1", s: "edges & lines" }, { i: "🔷", t: "Layer 2", s: "shapes & textures" }, { i: "👁️", t: "Layer 3", s: "parts: eyes, wheels" }, { i: "🐱", t: "Output", s: "“cat” 94%" }] },
      examples: [
        { i: "🚗", t: "Driver assistance", p: "Cameras detect lanes, signs and pedestrians to warn drivers.", how: "Object detection" },
        { i: "🩻", t: "Medical imaging", p: "Models highlight possible issues on scans for specialists to review.", how: "Segmentation & classification" },
        { i: "🛒", t: "Retail", p: "Self-checkouts recognise fruit and vegetables.", how: "Classification" },
        { i: "🌳", t: "Conservation", p: "Camera traps automatically identify animals in thousands of wildlife photos.", how: "Classification at scale" }
      ],
      dyk: "The ImageNet competition (2010–2017) with over a million labelled images helped spark the deep-learning boom when a CNN dramatically beat other methods in 2012.",
      keywords: [["Pixel", "The smallest dot of an image, stored as numbers."], ["Channel", "One colour layer (red, green or blue)."], ["Filter / kernel", "A small grid of numbers that detects a pattern."], ["Convolution", "Sliding a filter across an image, multiplying and adding."], ["CNN", "Convolutional neural network: learns filters for vision."]],
      lab: {
        title: "Pixel Lab: Filters in Action", time: "40 min", kind: "Screen + grid paper", group: "Pairs",
        goal: "Draw images as pixels, apply real convolution filters and build a mini line-direction classifier.",
        steps: ["Draw a vertical line on the grid. Apply the <b>vertical-line detector</b>. Where is the output strongest?", "Apply the <b>horizontal-line detector</b> to the same drawing. What changes?", "Draw a plus sign (+), then a letter of your choice. Read the mini-classifier’s verdict.", "Try the <b>edge detector</b> and <b>blur</b>. Describe what each does.", "On grid paper, compute one convolution by hand (see worksheet)."],
        widget: { type: "pixelFilter", title: "Pixel & filter playground", start: [14, 24, 34, 44, 54, 64, 74] },
        record: { title: "Filter results", cols: ["My drawing", "Filter", "Strong response where?", "Classifier verdict"], rows: 3 },
        reflect: ["How is a learned CNN filter different from the filters here?", "Why might a vision model fail on a photo taken in fog?"]
      },
      worksheet: [
        { type: "fill", title: "Convolution by hand", intro: "Patch: [0 1 0 / 0 1 0 / 0 1 0]. Vertical filter: [−1 2 −1 / −1 2 −1 / −1 2 −1]. Multiply matching cells and add.", items: [["Middle column: 3 cells × (1 × 2) = ___", "6"], ["Side columns: all 0 × −1 = ___", "0"], ["Total response = ___ (a strong vertical line!)", "6"]] },
        { type: "match", title: "Vision tasks", pairs: [["Classification", "What is in the image?"], ["Detection", "Where are the objects (boxes)?"], ["Segmentation", "Which pixels belong to each object?"], ["Filter", "Small pattern detector"]] },
        { type: "short", title: "Think", items: ["How many numbers are in a 200×100 colour image? Show your working.", "Describe one way a vision system in a car could be tested for safety."], lines: 3 }
      ],
      mcq: [
        { q: "To a computer, an image is…", o: ["A feeling", "A grid of numbers (pixels)", "A sentence", "A sound"], a: 1, why: "Pixels are stored as numbers." },
        { q: "A colour pixel usually has how many channels?", o: ["1", "3 (red, green, blue)", "10", "0"], a: 1, why: "RGB: three numbers per pixel." },
        { q: "What does a filter do in convolution?", o: ["Deletes the image", "Slides across and responds strongly where a pattern matches", "Adds colour", "Prints the image"], a: 1, why: "Filters detect patterns like edges." },
        { q: "In a CNN, early layers usually detect…", o: ["Whole faces", "Edges and simple lines", "Names", "Sounds"], a: 1, why: "Features build from simple to complex." },
        { q: "Detection (vs. classification) answers…", o: ["What colour?", "Where are the objects?", "Is it true?", "Who made it?"], a: 1, why: "Detection locates objects with boxes." }
      ],
      challenge: { t: "Design a filter", p: "Design a 3×3 filter that detects diagonal lines (↘). Test it mentally on a diagonal drawing and explain why it works." },
      remember: ["Images are grids of numbers (pixels × channels).", "Filters slide and detect patterns: convolution.", "CNNs learn filters: edges → shapes → objects. Test for failure cases."]
    },
    /* 6 */
    {
      title: "Evaluating Models: Precision, Recall and Thresholds", bigQuestion: "How do data scientists decide if a model is good enough?", time: "2 sessions", mood: "think",
      goals: ["Calculate precision and recall from a confusion matrix.", "Tune a decision threshold and see the trade-off.", "Choose metrics based on the real-world cost of errors."],
      story: { title: "Case file: The phishing detector", text: "A school email system scores each message from 0–100% “phishing risk”. Set the threshold at 90% and it rarely blocks real emails, but scams slip through. 🎣 Set it at 30% and it catches almost every scam, but also blocks the principal’s newsletter! The IT team had to choose a threshold based on what mattered more. <b>There’s no free lunch: every threshold is a trade-off.</b>" },
      learn: [
        { h: "Scores and thresholds", p: "<p>Many models output a <b>score</b> or probability, not just yes/no. A <b>threshold</b> turns the score into a decision: flag if score ≥ threshold. Moving the threshold changes the balance of false positives and false negatives.</p>" },
        { h: "Precision and recall", p: "<ul><li>🎯 <b>Precision</b> = true positives ÷ all predicted positives. “When the model says ‘phishing’, how often is it right?”</li><li>🕸️ <b>Recall</b> = true positives ÷ all actual positives. “Of all the real phishing emails, how many did we catch?”</li></ul><p>Raising the threshold usually <b>increases precision</b> but <b>lowers recall</b>, and vice versa. The <b>F1 score</b> combines both into one number.</p>", analogy: "Fishing with a net: a big net (low threshold) catches more fish (high recall) but also boots and seaweed (low precision). A tiny net catches only fish (high precision) but misses many (low recall)." },
        { h: "Why accuracy can mislead", p: "<p>If only 2 of 100 emails are phishing, a model that says “never phishing” is <b>98% accurate</b> but useless! For rare events, precision and recall tell the real story.</p>" },
        { h: "Choosing the right balance", p: "<ul><li>🩺 Disease screening: prioritise <b>recall</b> (don’t miss cases), then confirm with further tests.</li><li>📧 Blocking emails permanently: prioritise <b>precision</b> (don’t lose real mail), or send borderline cases to a review folder.</li><li>⚖️ Always check metrics <b>per group</b> too.</li></ul>" }
      ],
      diagram: { type: "grid", title: "Confusion matrix → metrics", cols: ["", "Predicted phishing", "Predicted safe"], rows: [["Actually phishing", "TP = 8", "FN = 2"], ["Actually safe", "FP = 4", "TN = 86"]], marks: { "0,1": "hi", "1,2": "hi", "0,2": "lo", "1,1": "lo" }, caption: "Precision = 8 ÷ (8+4) = 67%. Recall = 8 ÷ (8+2) = 80%. Accuracy = 94 ÷ 100 = 94%, which hides the 4 blocked real emails and 2 missed scams." },
      diagram2: { type: "compare", title: "Low vs. high threshold", left: { i: "⬇️", t: "Low threshold (30%)", items: ["Flags many emails", "High recall: catches most scams", "Low precision: many false alarms", "Good when missing is dangerous"] }, right: { i: "⬆️", t: "High threshold (90%)", items: ["Flags few emails", "High precision: flags are reliable", "Low recall: misses scams", "Good when false alarms are costly"] } },
      examples: [
        { i: "🎣", t: "Phishing filters", p: "Borderline emails go to a “suspicious” folder instead of being deleted.", how: "Threshold + human review" },
        { i: "🩺", t: "Health screening", p: "Screening favours recall; positives get follow-up tests.", how: "Recall first" },
        { i: "💳", t: "Fraud detection", p: "Banks text you to confirm unusual payments rather than blocking outright.", how: "Balancing precision & recall" },
        { i: "📹", t: "Content moderation", p: "Platforms send uncertain cases to human moderators.", how: "Threshold bands" }
      ],
      dyk: "Data scientists often plot a “precision–recall curve” showing every possible threshold at once, to pick the best operating point.",
      keywords: [["Threshold", "The score at which a model’s decision flips."], ["Precision", "TP ÷ (TP + FP): how reliable positive predictions are."], ["Recall", "TP ÷ (TP + FN): how many actual positives are found."], ["F1 score", "A single score combining precision and recall."], ["Class imbalance", "When one class is much rarer than another."]],
      lab: {
        title: "Tune the Phishing Detector", time: "40 min", kind: "Screen + maths", group: "Pairs",
        goal: "Move a real threshold and observe accuracy, precision, recall, false alarms and misses.",
        steps: ["Start at threshold 50%. Record accuracy, precision and recall.", "Lower the threshold to 25%. What happens to recall and false alarms?", "Raise it to 80%. What happens now?", "Find the threshold you’d choose for a school, and justify it.", "Design a three-band system: block / send to review / deliver. Where would you put the two thresholds?"],
        widget: { type: "threshold", title: "Phishing threshold tuner", intro: "Each email has a phishing score from the model. Cards turn red when the decision is wrong.", pos: "phishing", neg: "safe", items: [["“Verify your password now!”", 0.96, 1], ["“You won a gift card”", 0.88, 1], ["“School newsletter: sports day”", 0.15, 0], ["“Urgent: account locked, click here”", 0.81, 1], ["“Homework reminder”", 0.08, 0], ["“Free tablet for students, enter card details”", 0.67, 1], ["“Library: books due Friday”", 0.33, 0], ["“Invoice attached, open immediately”", 0.58, 1], ["“Parent–teacher meeting link”", 0.52, 0], ["“Reset your login (from IT, real)”", 0.62, 0], ["“Science fair winners!”", 0.44, 0], ["“Claim your prize within 24h”", 0.41, 1], ["“Canteen menu next week”", 0.11, 0], ["“Update your bank details”", 0.74, 1], ["“Class photo order form”", 0.29, 0], ["“Your parcel couldn’t be delivered, pay ₹50”", 0.36, 1]] },
        record: { title: "Threshold experiments", cols: ["Threshold", "Accuracy", "Precision", "Recall", "False alarms", "Missed"], rows: [["25%"], ["50%"], ["80%"], ["My choice:"]] },
        reflect: ["Why is there no threshold with zero errors here?", "Who should decide the threshold, and what information do they need?"]
      },
      worksheet: [
        { type: "fill", title: "Calculate", intro: "TP = 30, FP = 10, FN = 20, TN = 140.", items: [["Precision = 30 ÷ (30 + 10) = ___%", "75"], ["Recall = 30 ÷ (30 + 20) = ___%", "60"], ["Accuracy = (30 + 140) ÷ 200 = ___%", "85"]] },
        { type: "sort", title: "Prioritise precision or recall?", cats: ["Prioritise recall", "Prioritise precision"], items: [["Early screening for a serious illness (with follow-up tests)", 0], ["Automatically deleting emails forever", 1], ["Detecting smoke in a building", 0], ["Auto-banning user accounts with no appeal", 1], ["Flagging possible forest fires from satellite images", 0], ["Charging people fines automatically", 1]] },
        { type: "short", title: "Accuracy paradox", items: ["Explain why a model that always predicts “no fraud” could have 99% accuracy but be useless."], lines: 3 }
      ],
      mcq: [
        { q: "Precision answers…", o: ["How many real positives were found?", "When the model says positive, how often is it right?", "How fast is it?", "How big is the data?"], a: 1, why: "Precision = TP ÷ (TP + FP)." },
        { q: "Lowering the threshold usually…", o: ["Raises recall, lowers precision", "Raises precision, lowers recall", "Changes nothing", "Deletes data"], a: 0, why: "More items get flagged: more caught, more false alarms." },
        { q: "TP = 8, FN = 2. Recall = ?", o: ["20%", "80%", "8%", "100%"], a: 1, why: "8 ÷ (8 + 2) = 80%." },
        { q: "Why can accuracy mislead with rare events?", o: ["Predicting the common class every time scores high but finds nothing", "Accuracy is always wrong", "Rare events don’t matter", "It uses too much data"], a: 0, why: "Class imbalance hides failure." },
        { q: "A good way to handle borderline scores is…", o: ["Delete them", "Send them for human review", "Ignore them", "Always approve them"], a: 1, why: "Review bands combine automation with human judgement." }
      ],
      challenge: { t: "F1 score", p: "F1 = 2 × (precision × recall) ÷ (precision + recall). Compute F1 for your three thresholds in the lab. Which threshold gives the best F1? Is that the one you’d choose? Why or why not?" },
      remember: ["Thresholds turn scores into decisions and set the error trade-off.", "Precision = reliable flags; recall = catching all positives.", "Choose metrics by the real-world cost of each error; check groups."]
    },
    /* 7 */
    {
      title: "AI, Society and the Law", bigQuestion: "How should society shape AI, and how is AI shaping society?", time: "2 sessions",
      goals: ["Analyse AI’s impact on jobs, creativity, information and the environment.", "Explain key ideas in AI regulation (risk-based rules, transparency, data protection).", "Debate an AI issue using evidence and multiple perspectives."],
      story: { title: "Case file: The town hall debate", text: "A city considers using AI cameras to detect traffic violations automatically. 🚦 A shopkeeper says: “Safer roads!” A privacy group says: “Constant surveillance!” A driver asks: “Who do I complain to if it’s wrong?” An engineer notes: “It’s 97% accurate… in daylight.” <b>There’s no single right answer, but there are better and worse ways to decide.</b>" },
      learn: [
        { h: "Work and jobs", p: "<p>AI automates some <b>tasks</b> rather than whole jobs. Some roles change (translators editing AI drafts), some shrink, and new roles appear (AI auditors, data annotators, prompt and AI-product specialists). Skills like critical thinking, creativity, communication and ethics grow in value.</p>" },
        { h: "Information and trust", p: "<p>Generative AI makes it cheap to create convincing <b>misinformation</b> and <b>deepfakes</b>. Responses include content labelling, provenance standards (digital “nutrition labels” showing where media came from), media literacy and platform rules.</p>" },
        { h: "Environment", p: "<p>Training and running large models uses significant <b>electricity</b> and <b>water</b> (for cooling data centres). AI can also help the environment, for example by optimising power grids or tracking deforestation. Responsible choices include efficient models and using AI where it adds real value.</p>" },
        { h: "How AI is regulated", p: "<ul><li>📜 <b>Risk-based laws:</b> the EU AI Act (adopted 2024) bans some uses (e.g. social scoring by governments), sets strict rules for high-risk uses (e.g. hiring, education, critical infrastructure) and requires transparency for things like chatbots and deepfakes.</li><li>🔒 <b>Data protection laws:</b> e.g. the EU’s GDPR and India’s Digital Personal Data Protection Act (2023) govern how personal data is collected and used, with extra protection for children.</li><li>🌐 <b>International principles:</b> e.g. the OECD AI Principles and UNESCO’s Recommendation on the Ethics of AI.</li></ul>", analogy: "Rules for AI are like rules for medicines: low-risk ones are sold freely, higher-risk ones need testing, labels and a prescription." },
        { h: "Arguing well", p: "<p>In debates, use <b>evidence</b>, consider <b>stakeholders</b> (everyone affected), acknowledge <b>trade-offs</b> and propose <b>safeguards</b>. Steel-man the other side: state their best argument fairly before responding.</p>" }
      ],
      diagram: { type: "hub", title: "Stakeholders in an AI decision", center: { i: "🚦", t: "AI traffic cameras" }, spokes: [{ i: "🚗", t: "Drivers" }, { i: "🚶", t: "Pedestrians" }, { i: "🏛️", t: "City council" }, { i: "🔒", t: "Privacy groups" }, { i: "🏢", t: "Tech company" }, { i: "👮", t: "Police" }, { i: "⚖️", t: "Courts" }], caption: "Every stakeholder sees different benefits and risks. Good decisions consider all of them." },
      diagram2: { type: "layers", title: "Risk-based regulation (simplified)", blocks: [{ i: "⛔", t: "Unacceptable", s: "Banned, e.g. government social scoring", c: "#c92a2a" }, { i: "🔴", t: "High risk", s: "Strict testing, documentation, human oversight: hiring, education, critical infrastructure", c: "#e8590c" }, { i: "🟡", t: "Limited risk", s: "Transparency duties: tell people they’re talking to AI; label deepfakes", c: "#f59f00" }, { i: "🟢", t: "Minimal risk", s: "Few obligations: spam filters, games", c: "#2f9e44" }] },
      examples: [
        { i: "🏷️", t: "Content provenance", p: "Industry standards like C2PA attach information about how an image or video was created.", how: "Fighting misinformation" },
        { i: "⚡", t: "Smart grids", p: "AI helps balance electricity supply and demand, supporting renewable energy.", how: "AI for the environment" },
        { i: "🧑‍⚖️", t: "Right to explanation", p: "Data-protection laws give people rights regarding some automated decisions about them.", how: "Accountability" },
        { i: "👩‍💼", t: "New careers", p: "AI safety researcher, ML engineer, data annotator, AI ethicist, AI auditor.", how: "Future jobs" }
      ],
      dyk: "UNESCO’s Recommendation on the Ethics of Artificial Intelligence (2021) was adopted by all of its 193 member states at the time, making it the first global standard on AI ethics.",
      keywords: [["Stakeholder", "Anyone affected by or involved in a decision."], ["Regulation", "Rules made by governments or authorities."], ["Risk-based approach", "Stricter rules for uses that could cause more harm."], ["Provenance", "Information about where content came from and how it was made."], ["Steel-manning", "Presenting the strongest version of an opposing argument."]],
      lab: {
        title: "AI Town Hall Debate", time: "60 min", kind: "Debate + research", group: "Teams of 4",
        goal: "Hold a structured debate on an AI policy using evidence, stakeholders and safeguards.",
        steps: ["Flip the debate cards to see arguments on several AI issues.", "Your team is assigned a stakeholder role for the motion: “Our city should use AI cameras to detect traffic violations.”", "Prepare: 2 evidence-based arguments, 1 steel-man of the other side, 2 safeguards.", "Debate: opening (1 min each), rebuttals, then a class vote.", "Write a policy recommendation that includes safeguards from multiple sides."],
        widget: { type: "flipCards", title: "Debate cards", intro: "Each card shows an issue. Flip for arguments on both sides.", cards: [{ i: "🚦", f: "AI traffic cameras", b: "<b>For:</b> consistent enforcement, safer roads. <b>Against:</b> surveillance, errors at night, appeals. <b>Safeguard:</b> human review of every fine, data deletion." }, { i: "📝", f: "AI essay grading", b: "<b>For:</b> fast feedback. <b>Against:</b> bias, misses creativity. <b>Safeguard:</b> teacher final grade, appeals, audit for bias." }, { i: "🎨", f: "AI art in competitions", b: "<b>For:</b> new creative tools. <b>Against:</b> unfair vs hand-made art, copyright. <b>Safeguard:</b> separate categories, disclosure." }, { i: "💼", f: "AI screening job applications", b: "<b>For:</b> handles volume. <b>Against:</b> can learn past bias. <b>Safeguard:</b> high-risk rules, bias audits, human decision." }, { i: "⚡", f: "Building a giant new data centre", b: "<b>For:</b> jobs, digital services. <b>Against:</b> energy and water use. <b>Safeguard:</b> renewable power, efficiency targets, public reporting." }, { i: "📱", f: "Age limits for AI chatbots", b: "<b>For:</b> protect children. <b>Against:</b> blocks learning benefits. <b>Safeguard:</b> child-safe versions, parental controls, school-supervised access." }] },
        record: { title: "Debate preparation", cols: ["Our stakeholder role", "Argument 1 + evidence", "Argument 2 + evidence", "Steel-man of other side", "Safeguards"], rows: 1 },
        reflect: ["Did the debate change your opinion? Why?", "Which safeguard did most people agree on?"]
      },
      worksheet: [
        { type: "sort", title: "EU AI Act risk level (simplified)", cats: ["Unacceptable (banned)", "High risk", "Limited risk (transparency)", "Minimal risk"], items: [["Government social scoring of citizens", 0], ["AI used to decide school admissions", 1], ["A customer-service chatbot", 2], ["A spam filter", 3], ["AI screening job CVs", 1], ["A video game enemy AI", 3], ["A deepfake video (must be labelled)", 2]] },
        { type: "short", title: "Future of work", items: ["Choose a job you’re interested in. Which tasks could AI help with, and which need human skills? What new skills should you build?"], lines: 5 },
        { type: "short", title: "Policy recommendation", items: ["Write a 5-sentence policy recommendation for AI use in your school, including at least two safeguards."], lines: 5 }
      ],
      mcq: [
        { q: "A risk-based approach to AI regulation means…", o: ["All AI is banned", "Stricter rules for uses that could cause more harm", "No rules at all", "Only big companies are regulated"], a: 1, why: "Obligations scale with risk." },
        { q: "Which is an example of a stakeholder for AI traffic cameras?", o: ["Pedestrians", "The Moon", "A random song", "None"], a: 0, why: "Stakeholders are people affected." },
        { q: "Content provenance helps by…", o: ["Showing where media came from and how it was made", "Deleting all images", "Making videos longer", "Speeding up AI"], a: 0, why: "It supports trust and fights misinformation." },
        { q: "AI mostly automates…", o: ["Entire professions overnight", "Specific tasks, changing how jobs are done", "Nothing", "Only art"], a: 1, why: "Task-level automation reshapes jobs." },
        { q: "Steel-manning means…", o: ["Building robots", "Presenting the strongest version of the other side’s argument", "Ignoring opponents", "Shouting louder"], a: 1, why: "It leads to fairer, better reasoning." }
      ],
      challenge: { t: "Compare laws", p: "Compare two approaches to AI or data rules (e.g. the EU AI Act and India’s DPDP Act). Make a table: who they protect, what they require, and one strength and gap of each." },
      remember: ["AI reshapes tasks, information, the environment and power, with benefits and risks.", "Regulation is increasingly risk-based, with transparency and data protection.", "Good debate: evidence, stakeholders, trade-offs, safeguards."]
    },
    /* 8 */
    {
      title: "Designing an AI Product", bigQuestion: "How do I turn an idea into a responsible AI product?", time: "2 sessions",
      goals: ["Use an AI product canvas to plan a solution end-to-end.", "Write user stories and success metrics.", "Plan a model card and a responsible launch with human oversight."],
      story: { title: "Case file: StudyBuddy", text: "Three students noticed classmates struggled to revise for science tests. 📚 They designed <b>StudyBuddy</b>: it generates practice questions <i>only</i> from the class’s own notes (to reduce hallucinations), shows the page each answer comes from, and lets teachers approve question banks. They tested it with 20 students, measured improvement and documented limits in a model card. <b>A great AI product is a great problem, solved responsibly.</b>" },
      learn: [
        { h: "The AI product canvas", p: "<ol><li>👥 <b>Users & problem</b></li><li>💡 <b>Value proposition:</b> why is AI better than a simple alternative?</li><li>🗃️ <b>Data:</b> what data, from where, with what permissions?</li><li>🧠 <b>Model approach:</b> classification? generation? an existing tool or API?</li><li>📏 <b>Success metrics:</b> how will you know it works? (e.g. test scores up 10%, precision ≥ 90%)</li><li>🛡️ <b>Risks & safeguards</b></li><li>🙋 <b>Human oversight:</b> who reviews, approves, can stop it?</li></ol>" },
        { h: "User stories", p: "<p>Write needs from the user’s view: <b>“As a [user], I want [goal] so that [benefit].”</b> E.g. “As a Class 9 student, I want practice questions from my own notes so that I can revise efficiently.”</p>" },
        { h: "Build vs. use", p: "<p>Teams can <b>train their own model</b> (needs data and expertise), <b>fine-tune</b> an existing one, or <b>use an existing AI service</b> with careful instructions and retrieval. Many great products combine simple rules with AI, using AI only where it adds value.</p>", analogy: "You don’t need to build an engine to design a great car. But you must know how it works to make it safe." },
        { h: "Responsible launch", p: "<ul><li>🧪 Pilot with a small group; measure success metrics and failures.</li><li>📄 Publish a <b>model card</b>: purpose, data, performance (overall and by group), limitations.</li><li>🔁 Collect feedback and monitor for drift.</li><li>🛑 Provide a way to report problems and to turn it off.</li></ul>" }
      ],
      diagram: { type: "grid", title: "AI product canvas: StudyBuddy", cols: ["Block", "StudyBuddy"], rows: [["👥 Users & problem", "Class 9 students struggle to revise science"], ["💡 Value", "Personalised practice from OUR class notes"], ["🗃️ Data", "Teacher-approved notes only; no personal data"], ["🧠 Approach", "Existing language model + retrieval from notes"], ["📏 Metrics", "Practice-test scores +10%; 95% questions accurate"], ["🛡️ Safeguards", "Show source page; teacher approves question banks"], ["🙋 Oversight", "Teacher dashboard; report button; can pause"]], rowHead: false },
      diagram2: { type: "cycle", title: "Build–Measure–Learn loop", center: "Responsible<br>iteration", steps: [{ i: "🛠️", t: "Build", s: "smallest useful version" }, { i: "📏", t: "Measure", s: "metrics + harms" }, { i: "🧠", t: "Learn", s: "what to change" }, { i: "🔁", t: "Iterate", s: "improve or stop" }] },
      examples: [
        { i: "♿", t: "Accessibility apps", p: "Apps that describe surroundings to blind users were co-designed with blind testers.", how: "User-centred design" },
        { i: "🌾", t: "Farmer helplines", p: "Some services answer farmers’ questions in local languages using AI, with experts reviewing tricky cases.", how: "AI + experts" },
        { i: "🏫", t: "School tools", p: "Retrieval-based assistants answer only from approved school documents.", how: "Grounded answers" },
        { i: "📄", t: "Model cards", p: "Many AI developers publish model or system cards describing capabilities and limits.", how: "Transparency" }
      ],
      dyk: "A “Wizard of Oz” prototype is when a human secretly plays the role of the AI during early user testing, to learn what users want before building anything!",
      keywords: [["Product canvas", "A one-page plan of a product’s key parts."], ["User story", "“As a…, I want…, so that…” description of a need."], ["Success metric", "A measurable sign that a product works."], ["Pilot", "A small trial before full launch."], ["Wizard-of-Oz prototype", "A human pretends to be the AI to test an idea early."]],
      lab: {
        title: "AI Product Canvas Studio", time: "50 min", kind: "Screen + team design", group: "Teams of 3",
        goal: "Plan an AI product end-to-end with a canvas, user stories, metrics and safeguards.",
        steps: ["Choose a problem from your school or community (use your Level 3 ideas if you have them).", "Fill in the product canvas builder below.", "Write three user stories for different users.", "Define two success metrics and one “stop” condition (when you’d switch it off).", "Run a 5-minute Wizard-of-Oz test: one teammate plays the AI for a classmate. Note what you learn."],
        widget: { type: "template", title: "AI product canvas builder", score: true, outTitle: "🧩 Product summary", fields: [{ k: "name", label: "Product name", i: "🏷️", ph: "StudyBuddy" }, { k: "user", label: "Users", i: "👥", ph: "Class 9 students" }, { k: "problem", label: "Problem", i: "❗", ph: "struggle to revise science effectively" }, { k: "value", label: "Why AI?", i: "💡", ph: "creates personalised practice from our own notes" }, { k: "data", label: "Data & permissions", i: "🗃️", ph: "teacher-approved notes; no personal data" }, { k: "metric", label: "Success metric", i: "📏", ph: "practice-test scores improve by 10%" }, { k: "safe", label: "Safeguards", i: "🛡️", ph: "shows source pages; teacher approves questions" }, { k: "human", label: "Human oversight", i: "🙋", ph: "teachers review and can pause it" }], template: "{name} helps {user} who {problem}. It uses AI because it {value}. Data: {data}. We will know it works if {metric}. Safeguards: {safe}. Oversight: {human}." },
        record: { title: "User stories", cols: ["As a…", "I want…", "So that…"], rows: 3 },
        reflect: ["What did the Wizard-of-Oz test teach you that you didn’t expect?", "When would you decide NOT to launch?"]
      },
      worksheet: [
        { type: "match", title: "Canvas blocks", pairs: [["Value proposition", "Why AI helps more than a simple alternative"], ["Success metric", "Measurable sign it works"], ["Safeguard", "Protection against risks"], ["Human oversight", "Who reviews and can stop it"], ["Pilot", "Small trial before launch"]] },
        { type: "short", title: "User stories", items: ["Write a user story for a teacher using your product.", "Write a user story for a parent."], lines: 2 },
        { type: "table", title: "Model card (draft)", cols: ["Section", "Our product"], rows: [["Purpose"], ["Intended users"], ["Data used"], ["How tested & results"], ["Limitations"], ["Contact / report problems"]] }
      ],
      mcq: [
        { q: "A user story follows the pattern…", o: ["Once upon a time…", "As a [user], I want [goal] so that [benefit]", "Buy now!", "If–then–else"], a: 1, why: "It captures needs from the user’s view." },
        { q: "A good success metric is…", o: ["“People like it”", "“Practice-test scores improve by 10% in a 4-week pilot”", "“It’s cool”", "“Uses AI”"], a: 1, why: "Metrics must be measurable." },
        { q: "Why use retrieval from approved notes in StudyBuddy?", o: ["To reduce hallucinations and keep content relevant", "To make it slower", "To collect personal data", "No reason"], a: 0, why: "Grounding answers in trusted sources improves accuracy." },
        { q: "A Wizard-of-Oz prototype is…", o: ["A movie", "A human secretly playing the AI to test the idea early", "A finished product", "A type of neural network"], a: 1, why: "It tests demand and design cheaply." },
        { q: "Which belongs in a model card?", o: ["Known limitations and test results", "The team’s favourite food", "Users’ passwords", "Nothing"], a: 0, why: "Model cards document purpose, performance and limits." }
      ],
      challenge: { t: "Pitch deck", p: "Create a 5-slide pitch deck for your product: problem, users, solution, evidence/metrics, safeguards. Present it in 3 minutes." },
      remember: ["Canvas: users, value, data, approach, metrics, safeguards, oversight.", "User stories + measurable metrics keep you honest.", "Pilot, model card, monitoring and a way to stop it."]
    }
  ],
  project: {
    title: "Build, Audit & Launch an AI Prototype", question: "Can we build an AI prototype that works, AND prove it is fair, safe and useful?", time: "3–4 weeks", group: "Teams of 3–4",
    brief: "Design and build an AI prototype that solves a real problem for a real group of users. Then act as <b>auditors</b> of your own system: measure performance overall <b>and by group</b>, find failure cases, tune thresholds, and publish a <b>model card</b>. Build options: (a) train a small model using a teacher-approved no-code tool or the in-workbook labs, (b) design a retrieval-based assistant using approved documents, or (c) a rigorous Wizard-of-Oz/paper prototype with simulated data.",
    diagram: { type: "flow", title: "Capstone pipeline", steps: [{ i: "🎯", t: "Frame", s: "users & canvas" }, { i: "🗃️", t: "Data", s: "safe & labelled" }, { i: "🏋️", t: "Build", s: "train or design" }, { i: "📊", t: "Evaluate", s: "precision, recall, groups" }, { i: "🛡️", t: "Audit", s: "failures & safeguards" }, { i: "📄", t: "Model card", s: "document" }, { i: "🎤", t: "Launch pitch", s: "demo + limits" }] },
    steps: [{ t: "Frame", p: "Complete the AI product canvas and 3 user stories. Decide whether AI is truly needed." }, { t: "Data", p: "Collect or create a non-sensitive, labelled dataset (aim for 50+ examples) covering varied situations. Split train/test." }, { t: "Build", p: "Train a model (approved tool or labs), or design a grounded assistant or Wizard-of-Oz prototype." }, { t: "Evaluate", p: "Report accuracy, precision and recall on the test set. Choose and justify a threshold." }, { t: "Audit", p: "Check performance for at least two groups or conditions (e.g. lighting, accents, handwriting styles). List 3 failure cases." }, { t: "Safeguards", p: "Design uncertainty handling, human oversight and a stop mechanism. Complete Benefit–Risk–Safeguard." }, { t: "Document", p: "Write a model card." }, { t: "Pitch", p: "5-minute launch pitch with live demo, results, limitations and safeguards. Take questions." }],
    example: "<b>Sort-It</b>: an image classifier for 3 recycling categories trained on 120 photos the team took. Test accuracy 86%; recall for “paper” only 70%, so the team added 30 paper photos in different lighting (recall rose to 83%). Uncertain predictions (<60% confidence) show “Ask a teacher”. Model card lists limitations: only tested in one school, indoor lighting.",
    planner: [
      { type: "table", title: "Product canvas", cols: ["Block", "Our plan"], rows: [["Users & problem"], ["Why AI?"], ["Data & permissions"], ["Model approach"], ["Success metrics"], ["Safeguards"], ["Human oversight"]] },
      { type: "table", title: "Dataset log", cols: ["Class/label", "# training", "# test", "Situations covered"], rows: 3 },
      { type: "table", title: "Evaluation results", cols: ["Metric", "Overall", "Group/condition A", "Group/condition B"], rows: [["Accuracy"], ["Precision"], ["Recall"]] },
      { type: "table", title: "Failure cases", cols: ["Example", "What went wrong", "Likely cause", "Fix / safeguard"], rows: 3 },
      { type: "table", title: "Model card", cols: ["Section", "Content"], rows: [["Purpose"], ["Intended users / not for"], ["Data"], ["Performance"], ["Limitations"], ["Safeguards & oversight"], ["How AI tools were used by our team"]] },
      { type: "short", title: "Reflection", items: ["What surprised you most when auditing your own system?", "What would need to be true before this could be used for real?"], lines: 3 }
    ],
    evidence: ["Product canvas and user stories", "Team decision log", "AI prompts/tools used (as permitted)", "Dataset log with train/test split", "Evaluation with precision/recall and per-group results", "Failure cases, Benefit–Risk–Safeguard and threshold justification", "Model card", "Launch pitch with demo"]
  },
  assessment: ["Describe the seven stages of the AI life cycle and give one risk at any stage.", "Explain how a perceptron updates its weights after a mistake.", "Explain why a language model can produce fluent but false text.", "Given TP = 12, FP = 3, FN = 6, calculate precision and recall and explain what they mean.", "Propose two safeguards for an AI system used in schools, linked to fairness and accountability."],
  assessmentAnswers: ["Frame, collect, prepare, train, evaluate, deploy, monitor. e.g. Collect: unrepresentative data → unfair performance.", "If prediction is wrong, each weight moves by learning rate × error × input (and bias by learning rate × error), shifting the boundary toward correct classification.", "It predicts plausible next tokens from patterns, without verifying facts; when information is missing, plausible-sounding text may be false (hallucination).", "Precision = 12/15 = 80% (flags are right 80% of the time). Recall = 12/18 ≈ 67% (finds two-thirds of actual positives).", "e.g. per-group performance audits and balanced data (fairness); a named human reviewer, logs, appeals and a stop mechanism (accountability)."]
});
