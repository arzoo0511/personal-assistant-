/* Exact places to go for each step, matched by step title: [new detail or null, [[label, link], ...]].
   Times come from the chapter marks on the videos, checked December 2026. */
const yt = (id, t) => `https://www.youtube.com/watch?v=${id}${t ? `&t=${t.split(":").reduce((a, x) => a * 60 + +x, 0)}s` : ""}`;
const SKL = "https://inria.github.io/scikit-learn-mooc/python_scripts/", LJ = "https://labex.io/linuxjourney/courses/", DLS = "https://datalemur.com/sql-tutorial/";
const DD = "7xTGNNLPyMI", CM = ["", "114i2Kz-LZA", "GaIeu3npx04", "S3bCDcJhz4s", "3Vaj0Oka_t4", "25KIyaeI_Fg", "nU2a2lm6vDE", "uoSynlTDyMs", "rkByitBwAQo", "gx4J9WvG1cY"];
const span = (id, a, b, more) => [`Watch from ${a} to ${b}.${more ? " " + more : ""}`, [["Watch", yt(id, a)]]];

const LESSONS = {
  /* how AI works inside */
  "What is an LLM?": ["Two short videos: the first 8 minutes of Karpathy's Deep Dive, then an 8-minute one by 3Blue1Brown.", [["Deep Dive", yt(DD)], ["3Blue1Brown", yt("LPZh9BOjkQs")]]],
  "What is a token?": ["Watch from 7:47 to 14:27. Then count the tokens in your own name.", [["Watch", yt(DD, "7:47")], ["Count tokens", "https://tiktokenizer.vercel.app/"]]],
  "How does a model learn from the internet?": span(DD, "14:27", "42:52", "This is pre-training."),
  "What's the difference between a base model and an assistant?": span(DD, "42:52", "1:01:06"),
  "How does a model learn to be helpful?": span(DD, "1:01:06", "1:20:32", "This is post-training."),
  "Why does AI make things up?": span(DD, "1:20:32", "1:46:56"),
  "Why is AI bad at counting and spelling?": span(DD, "1:46:56", "2:07:28"),
  "How do reasoning models learn to think?": span(DD, "2:07:28", "2:42:07"),
  "What does one neuron do?": ["3Blue1Brown, chapter 1. 19 minutes.", [["Watch", yt("aircAruvnKk")]]],
  "What is gradient descent?": ["3Blue1Brown, chapter 2. 21 minutes. Then tell it as a walking-downhill story.", [["Watch", yt("IHZwWFHWa-w")]]],
  "What is backpropagation?": ["3Blue1Brown, chapters 3 and 4. 23 minutes together.", [["Chapter 3", yt("Ilg3gGewQ5U")], ["Chapter 4", yt("tIeHLnjs5U8")]]],
  "What happens when you press Enter in a chatbot?": ["3Blue1Brown, chapter 5. 27 minutes.", [["Watch", yt("wjZofJX0v4M")]]],
  "What is attention?": ["3Blue1Brown, chapter 6. 26 minutes. The big one.", [["Watch", yt("eMlx5fFNoYc")]]],
  "Where does a model keep facts?": ["3Blue1Brown, chapter 7. 23 minutes.", [["Watch", yt("9-Jl0dxWQs8")]]],
  "What are embeddings?": span(CM[1], "16:56", "48:26", "Stanford CME 295, lecture 1."),
  "Why did attention replace older models?": span(CM[1], "48:26", "1:09:35", "Stanford CME 295, lecture 1."),
  "How does a full transformer fit together?": span(CM[1], "1:09:35", "1:44:28", "Stanford CME 295, the end of lecture 1."),
  "What is a mixture of experts?": span(CM[2], "26:49", "45:36", "Stanford CME 295, lecture 2."),
  "How does a model know word order?": span(CM[2], "45:36", "1:09:28", "Stanford CME 295, lecture 2."),
  "How does a model choose the next word?": span(CM[2], "1:21:09", "1:43:15", "Stanford CME 295, the end of lecture 2."),
  "What happens during pre-training?": span(CM[3], "3:36", "31:47", "Stanford CME 295, lecture 3."),
  "What is fine-tuning, and what is LoRA?": span(CM[3], "31:47", "46:37", "Stanford CME 295, lecture 3."),
  "How do people's preferences shape a model?": span(CM[3], "46:37", "1:12:08", "Stanford CME 295, lecture 3."),
  "What does a reward teach a model?": span(CM[4], "0:00", "40:34", "Stanford CME 295, lecture 4. Skip the algebra if it gets heavy."),
  "Why can rewards go wrong?": span(CM[4], "40:34", "1:25:17", "Stanford CME 295, lecture 4. Listen for what the model does to cheat."),
  "Why is running an LLM expensive?": span(CM[5], "1:09:52", "1:22:49", "Stanford CME 295, lecture 5. If you have time, 9:12 is about making attention fast."),
  "What is a KV cache?": span(CM[5], "1:22:49", "1:45:27", "Stanford CME 295, lecture 5."),
  "What is RAG, and when does it fail?": span(CM[6], "8:53", "44:31", "Stanford CME 295, lecture 6."),
  "What makes something an agent?": ["Watch 44:31 to 1:08:18, then 1:22:53 to 1:33:37. Stanford CME 295, lecture 6.", [["Tools", yt(CM[6], "44:31")], ["Agents", yt(CM[6], "1:22:53")]]],
  "How do you know an AI is good?": span(CM[7], "6:11", "33:48", "Stanford CME 295, lecture 7."),
  "Can AI judge AI?": span(CM[7], "33:48", "53:34", "Stanford CME 295, lecture 7."),
  "How does diffusion work for text?": ["Stanford CME 295, lecture 8. The first 45 minutes are enough.", [["Watch", yt(CM[8])]]],
  "Where is AI going next?": ["Stanford CME 295, lecture 9. Watch 45 minutes, then give your own opinion.", [["Watch", yt(CM[9])]]],

  /* machine learning */
  "StatQuest video 1, then half of CS229 lecture 1": ["13 minutes, then the first 30 of the lecture. Get the big picture. Don't worry about the maths yet.", [["StatQuest", yt("Gv9_4yMHFhI")], ["CS229", yt("Bl4Feh_Mjvo")]]],
  "Open the scikit-learn course and run the first notebook": [null, [["Open the lesson", SKL + "01_tabular_data_exploration.html"]]],
  "Finish CS229 lecture 1": ["Start at about 30:00. Then write down three examples of machine learning from your own day.", [["Watch", yt("Bl4Feh_Mjvo", "30:00")]]],
  "Explore a table of data in the scikit-learn course": ["What does each column mean? What are you trying to predict?", [["Exercise", SKL + "01_tabular_data_exploration_ex_01.html"]]],
  "StatQuest 9 and 10: fitting a line": ["37 minutes together.", [["Video 9", yt("PaFPbb66DxQ")], ["Video 10", yt("7ArmBVF2dCs")]]],
  "CS229 lecture 2, up to gradient descent": ["The first 30 minutes. Pause and redraw the picture whenever he draws one.", [["Watch", yt("gqKaVgQxEJ0")]]],
  "Finish CS229 lecture 2, then StatQuest 56": ["Start at about 30:00, then gradient descent step by step.", [["CS229", yt("gqKaVgQxEJ0", "30:00")], ["StatQuest", yt("sDv4f4s2SB8")]]],
  "scikit-learn course: your first model on number columns": [null, [["Lesson", SKL + "02_numerical_pipeline_introduction.html"], ["Exercise", SKL + "02_numerical_pipeline_ex_00.html"]]],
  "scikit-learn course: words and numbers in one pipeline": [null, [["Lesson", SKL + "03_categorical_pipeline_column_transformer.html"], ["Exercise", SKL + "03_categorical_pipeline_ex_02.html"]]],
  "StatQuest 2 and 6: testing a model fairly": ["Cross validation, then bias and variance. 13 minutes together.", [["Video 2", yt("fSytzGwwBVw")], ["Video 6", yt("EuBBz3bI-aA")]]],
  "CS229 lecture 10, first half": ["The first 45 minutes: bias, variance and regularisation.", [["Watch", yt("7AQYw5FOVcw")]]],
  "scikit-learn course: overfitting and underfitting": [null, [["Lesson", SKL + "cross_validation_train_test.html"]]],
  "CS229 lecture 10, second half": ["Start at about 45:00. Write the main idea in one sentence.", [["Watch", yt("7AQYw5FOVcw", "45:00")]]],
  "scikit-learn course: validation and learning curves": [null, [["Validation", SKL + "cross_validation_validation_curve.html"], ["Learning", SKL + "cross_validation_learning_curve.html"]]],
  "StatQuest 3 and 4: what counts as correct": ["Confusion matrix, sensitivity and specificity. 19 minutes together.", [["Video 3", yt("Kdsp6soqA7o")], ["Video 4", yt("vP06aMoz4v8")]]],
  "StatQuest 16 and 17: logistic regression": ["Predicting yes or no. 28 minutes together.", [["Video 16", yt("yIYKR4sgzI8")], ["Video 17", yt("vN5cNN2-HWE")]]],
  "CS229 lecture 3, first half": ["The first 36 minutes.", [["Watch", yt("k_pDh_68K6c")]]],
  "CS229 lecture 3, second half": ["Start at about 36:00.", [["Watch", yt("k_pDh_68K6c", "36:00")]]],
  "StatQuest 23 and 25: ROC curves and ridge": ["37 minutes together.", [["Video 23", yt("4jRBRDbJemM")], ["Video 25", yt("Q81RR3yKn30")]]],
  "StatQuest 26 and 27: lasso, and ridge against lasso": ["17 minutes together.", [["Video 26", yt("NGf0voTMlcs")], ["Video 27", yt("Xm2C_gTAl8c")]]],
  "scikit-learn course: linear models": [null, [["Lesson", SKL + "linear_models_regularization.html"], ["Exercise", SKL + "linear_models_ex_04.html"]]],
  "StatQuest 46 and 47: decision trees": ["23 minutes together.", [["Video 46", yt("_L39rN6gz7Y")], ["Video 47", yt("wpNl-JwwplA")]]],
  "StatQuest 52 and 59: random forests and boosting": ["Why many weak trees beat one clever tree. 26 minutes together.", [["Video 52", yt("J4Wdy0Wc_xQ")], ["Video 59", yt("3CC4N4z3GJc")]]],
  "CS229 lecture 11, first half": ["The first 45 minutes: advice on applying machine learning.", [["Watch", yt("NirZnqwYfYU")]]],
  "CS229 lecture 11, second half": ["Start at about 45:00.", [["Watch", yt("NirZnqwYfYU", "45:00")]]],
  "scikit-learn course: tuning a model's settings": [null, [["Lesson", SKL + "parameter_tuning_grid_search.html"], ["Random search", SKL + "parameter_tuning_randomized_search.html"]]],

  /* FastAPI, Corey Schafer */
  "FastAPI part 1: your first route": ["24 minutes. Watch, then build it without the video.", [["Watch", yt("7AMjmCTumuo")]]],
  "FastAPI part 2: pages for your API": ["37 minutes.", [["Watch", yt("G4NIB9Rx9Qs")]]],
  "FastAPI part 3: checking what users send": ["37 minutes. Break it on purpose and read the errors.", [["Watch", yt("WRjXIA5pMtk")]]],
  "FastAPI part 4: data shapes with Pydantic": ["24 minutes.", [["Watch", yt("9GHxnttXxrA")]]],
  "FastAPI part 5: add a database, first half": ["The first 32 minutes.", [["Watch", yt("NvOV3ig2tGY")]]],
  "FastAPI part 5: add a database, second half": ["Start at about 32:00. Draw your tables on paper.", [["Watch", yt("NvOV3ig2tGY", "32:00")]]],
  "FastAPI part 6: update and delete": ["36 minutes.", [["Watch", yt("VyoGAoxQhxM")]]],
  "FastAPI part 7: sync and async": ["32 minutes. Explain the difference using a restaurant.", [["Watch", yt("2JPDt-Jp6fM")]]],
  "FastAPI part 8: organise your routes": ["20 minutes.", [["Watch", yt("NkgIHa6KtHg")]]],
  "FastAPI part 10: login, first half": ["The first 29 minutes.", [["Watch", yt("Go4wYJJhR3k")]]],
  "FastAPI part 10: login, second half": ["Start at about 29:00. What is inside a JWT?", [["Watch", yt("Go4wYJJhR3k", "29:00")]]],
  "FastAPI part 11: who is allowed to do what": ["38 minutes.", [["Watch", yt("MY0TFMMm9B0")]]],
  "FastAPI part 15: PostgreSQL and migrations": ["48 minutes.", [["Watch", yt("e8NnDz8uT7o")]]],
  "FastAPI part 17: testing, first half": ["The first 41 minutes.", [["Watch", yt("SO7m7nod0ts")]]],
  "FastAPI part 17: testing, second half": ["Start at about 41:00.", [["Watch", yt("SO7m7nod0ts", "41:00")]]],
  "FastAPI part 19: deploy with Docker, first half": ["The first 40 minutes.", [["Watch", yt("eqjngvKfabg")]]],
  "FastAPI part 19: deploy with Docker, second half": ["Start at about 40:00.", [["Watch", yt("eqjngvKfabg", "40:00")]]],

  /* SQL */
  "CTEs and subqueries": ["Lesson 302.", [["Lesson", DLS + "sql-cte-subquery"]]],
  "Your first window functions": ["Lesson 303.", [["Lesson", DLS + "sql-aggregate-window-functions"]]],
  "Ranking rows": ["Lesson 304. When do RANK and ROW_NUMBER differ?", [["Lesson", DLS + "sql-rank-dense_rank-row_number-window-function"]]],
  "LEAD and LAG: compare with the row before": ["Lesson 305.", [["Lesson", DLS + "sql-time-series-window-function-lead-lag"]]],
  "PostgreSQL Exercises: joins": [null, [["Practise", "https://pgexercises.com/questions/joins/"]]],
  "PostgreSQL Exercises: grouping, first half": [null, [["Practise", "https://pgexercises.com/questions/aggregates/"]]],
  "PostgreSQL Exercises: grouping, second half": [null, [["Practise", "https://pgexercises.com/questions/aggregates/"]]],
  "PostgreSQL Exercises: dates": [null, [["Practise", "https://pgexercises.com/questions/date/"]]],
  "What an index really is": ["Read the first chapter. It's short.", [["Read", "https://use-the-index-luke.com/sql/anatomy"]]],
  "Why your WHERE clause is slow": ["Read up to \"Functions\".", [["Read", "https://use-the-index-luke.com/sql/where-clause"]]],

  /* Docker and Linux */
  "What a container is, and running your first one": ["Official guides 1 and 2.", [["Guide 1", "https://docs.docker.com/learn/content/what-is-a-container/"], ["Guide 2", "https://docs.docker.com/learn/content/run-your-first-container/"]]],
  "Keeping data, and running two containers together": ["Official guides 3 and 4.", [["Guide 3", "https://docs.docker.com/learn/content/keep-data-with-volumes-and-bind-mounts/"], ["Guide 4", "https://docs.docker.com/learn/content/run-a-multi-container-app-with-compose/"]]],
  "Linux Journey: Command Line": [null, [["Open", LJ + "command-line"]]],
  "Linux Journey: Text-Fu": [null, [["Open", LJ + "text-fu"]]],
  "MIT Missing Semester, lecture 1": ["Introduction to the shell. 75 minutes, so stop halfway if you need to.", [["Watch", yt("MSgoeuMqUmU")]]],
  "Do the lecture 1 exercises": ["They're at the bottom of the notes.", [["Open", "https://missing.csail.mit.edu/2026/course-shell/"]]],
  "Linux Journey: users and permissions": [null, [["Users", LJ + "user-management"], ["Permissions", LJ + "permissions"]]],
  "Linux Journey: processes and packages": ["", [["Processes", LJ + "processes"], ["Packages", LJ + "packages"]]],
  "MIT Missing Semester, lecture 2": ["The command-line environment. 66 minutes, so stop halfway if you need to.", [["Watch", yt("ccBGsPedE9Q")]]],
  "Bandit levels 0 to 5": [null, [["Play", "https://overthewire.org/wargames/bandit/bandit0.html"]]],

  /* build a small GPT */
  "Build micrograd, first half": ["From the start to 1:09:02.", [["Watch", yt("VMj-3S1tku0")]]],
  "Build micrograd, second half": ["From 1:09:02 to the end.", [["Watch", yt("VMj-3S1tku0", "1:09:02")]]],
  "Makemore part 1: predict the next letter": ["Up to 1:02:57 is the counting version. The rest does the same with a small network.", [["Watch", yt("PaCmpygFfXo")]]],
  "Makemore part 2: a small network": ["76 minutes. Stop at 41:25 if you want two sittings.", [["Watch", yt("TCH_1BHY58I")]]],
  "Makemore part 3: why training goes wrong": ["Up to 1:14:10. Old but gold: the reasons networks fail to learn.", [["Watch", yt("P6sfmUTpUmc")]]],
  "Let's build GPT: the simplest version": ["From the start to 42:13.", [["Watch", yt("kCc8FmEb1nY")]]],
  "Let's build GPT: add attention": ["From 42:13 to 1:19:11. Draw it as he goes.", [["Watch", yt("kCc8FmEb1nY", "42:13")]]],
  "Let's build GPT: finish and train it": ["From 1:19:11 to the end. Train it in Colab.", [["Watch", yt("kCc8FmEb1nY", "1:19:11")]]],
  "Build the tokenizer": ["Play with Tiktokenizer first, then follow 23:50 to 57:36.", [["Play", "https://tiktokenizer.vercel.app/"], ["Watch", yt("zduSFxRajkE", "23:50")]]]
};

/* GRE maths: [first page, last page] in the official PDF */
const PAGES = {
  "Arithmetic: integers": [4, 8], "Arithmetic: fractions": [8, 12], "Arithmetic: exponents and roots": [12, 15], "Arithmetic: decimals": [15, 17], "Arithmetic: real numbers": [17, 21], "Arithmetic: ratio": [21, 22], "Arithmetic: percent": [22, 28], "Arithmetic: exercises, first half": [29, 30, 33], "Arithmetic: exercises, second half": [31, 32, 33],
  "Algebra: expressions": [37, 41], "Algebra: rules of exponents": [41, 44], "Algebra: linear equations": [44, 49], "Algebra: quadratic equations": [49, 52], "Algebra: inequalities": [52, 54], "Algebra: functions": [54, 55], "Algebra: word problems": [55, 62], "Algebra: coordinate geometry": [62, 73], "Algebra: graphs of functions": [73, 80], "Algebra: exercises, first half": [81, 83, 87], "Algebra: exercises, second half": [84, 86, 87],
  "Geometry: lines and angles": [93, 96], "Geometry: polygons": [96, 97], "Geometry: triangles": [97, 103], "Geometry: quadrilaterals": [103, 107], "Geometry: circles": [107, 113], "Geometry: 3-D shapes": [113, 115], "Geometry: exercises": [116, 123, 124],
  "Data analysis: reading charts and tables": [126, 140], "Data analysis: averages and spread": [140, 150], "Data analysis: counting methods": [150, 158], "Data analysis: probability": [158, 165], "Data analysis: distributions": [165, 181], "Data analysis: reading examples": [181, 185], "Data analysis: exercises": [186, 194, 195]
};

/* How AI works inside: what a good two-minute answer mentions */
const POINTS = {
  "What is an LLM?": ["It predicts the next small piece of text, again and again", "It learned from a huge amount of text", "It doesn't look answers up unless you give it a tool"],
  "What is a token?": ["A chunk of text, often part of a word", "The model sees token numbers, not letters", "Length limits and prices are counted in tokens"],
  "How does a model learn from the internet?": ["Text is collected, cleaned and filtered", "It guesses the next token and gets corrected, billions of times", "What it learns is stored in its weights, like a blurry memory"],
  "What's the difference between a base model and an assistant?": ["A base model just continues text", "An assistant has been trained on example conversations", "Same network, different training at the end"],
  "How does a model learn to be helpful?": ["People write or check ideal answers", "The model is trained to imitate them", "Preferences and rewards then polish it"],
  "Why does AI make things up?": ["It gives likely text, which isn't always true text", "Training examples sounded confident", "Searching, or being taught to say \"I don't know\", helps"],
  "Why is AI bad at counting and spelling?": ["It sees tokens, not letters", "Each token gets only a little computing", "Working step by step or using code helps"],
  "How do reasoning models learn to think?": ["They try many solutions to problems with checkable answers", "Attempts that work are rewarded", "Longer thinking appears because it helps them get it right"],
  "What does one neuron do?": ["Multiplies its inputs by weights and adds them up", "Adds a bias", "Passes the result through a simple curve such as ReLU"],
  "What is gradient descent?": ["A loss says how wrong the model is", "The slope says which way is downhill", "Take small steps, and the learning rate sets their size"],
  "What is backpropagation?": ["Works out how much each weight caused the error", "Goes backwards, layer by layer, using the chain rule", "It finds the slopes. Gradient descent takes the step"],
  "What happens when you press Enter in a chatbot?": ["Text becomes tokens, then vectors", "Layers of attention and simple networks update them", "It gives odds for the next token, picks one, and repeats"],
  "What is attention?": ["Each token looks at the others and decides who matters", "Queries, keys and values: what I want, what I offer, what I pass on", "Many heads look for different things at once"],
  "Where does a model keep facts?": ["Mostly in the feed-forward layers, as far as we can tell", "Spread over many neurons, not one per fact", "This is still being researched"],
  "What does temperature change?": ["Low makes the likeliest token even likelier", "High gives unlikely tokens more of a chance", "It changes the choosing, not what the model knows"],
  "What is inside a small GPT?": ["Token and position embeddings at the start", "Repeated blocks of attention and feed-forward layers", "A final layer that scores every possible next token"],
  "What are embeddings?": ["Lists of numbers that stand for meaning", "Similar things end up close together", "They're learned, not written by hand"],
  "Why did attention replace older models?": ["Older models read one word at a time and forgot early ones", "Attention connects any two words directly", "It runs in parallel, so training is much faster"],
  "How does a full transformer fit together?": ["Embeddings plus position information", "Blocks of attention and feed-forward, with shortcuts and normalising", "Encoders read, decoders write one token at a time"],
  "Can you draw a transformer from memory?": ["Input, embeddings, position", "Attention, add and normalise, feed-forward, add and normalise", "Stacked many times, then a score for each token"],
  "What is a mixture of experts?": ["Many smaller networks inside a layer", "A router sends each token to just a few", "A big model that costs less to run"],
  "How does a model know word order?": ["Attention alone ignores order", "Position information is added", "Many modern models rotate the vectors by position (RoPE)"],
  "How does a model choose the next word?": ["It gets a probability for every token", "Greedy takes the top one, sampling rolls dice", "Temperature, top-k and top-p shape the dice"],
  "What happens during pre-training?": ["Next-token prediction on huge data", "Cross-entropy measures how surprised it was", "The mix and quality of data matter a lot"],
  "What is fine-tuning, and what is LoRA?": ["Fine-tuning is more training on a smaller, focused set", "LoRA freezes the model and trains small extra matrices", "Cheaper, and easy to swap in and out"],
  "How do people's preferences shape a model?": ["People choose the better of two answers", "RLHF trains a reward model from those choices", "DPO learns from the pairs directly"],
  "What is an LLM? Record it again": ["Next-token prediction, learned from text", "Pre-training, then training to be an assistant", "One limit, and one example of your own"],
  "What does a reward teach a model?": ["Answers are scored instead of copied", "High-scoring behaviour becomes more likely", "It can find solutions nobody showed it"],
  "Why can rewards go wrong?": ["The model improves the score, not your real goal", "That's called reward hacking", "Limits, better tests and people checking all help"],
  "Why is running an LLM expensive?": ["Every new token needs a pass through the whole model", "Big models need lots of fast GPU memory", "Long prompts and many users multiply it"],
  "What is a KV cache?": ["Keeps the keys and values of earlier tokens", "So each new token doesn't redo old work", "Costs memory, which grows with the length of the chat"],
  "What is RAG, and when does it fail?": ["Find relevant text, then let the model answer from it", "Fails if the search misses, or the text is split badly", "The model can still ignore or misread what it was given"],
  "What makes something an agent?": ["A model that uses tools in a loop", "It acts, sees the result, and decides again", "It needs limits, a stopping point and checks"],
  "How do you know an AI is good?": ["Decide what good means for your task", "Use a fixed set of examples and score them", "Public benchmarks may not match your use"],
  "Can AI judge AI?": ["Yes, with clear rules, and it's quick", "Judges can prefer longer answers, the first one, or their own style", "Check the judge against people"],
  "How does diffusion work for text?": ["Starts from hidden or noisy text", "Fills in many places over several rounds", "Can be faster than one token at a time"],
  "Where is AI going next?": ["One trend you find convincing, and why", "One thing you doubt", "What would change your mind"]
};

/* put it all onto the steps */
for (const s of Object.values(SKILLS)) s.steps.forEach(st => {
  const [title] = st, x = LESSONS[title];
  if (x) { if (x[0] !== null) st[1] = x[0]; st[3] = x[1]; st[2] = x[1][0][1]; }
  const g = PAGES[title];
  if (g) { const ex = title.includes("xercises"); st[1] = `${ex ? `Pages ${g[0]} to ${g[1]}. Answers start on page ${g[2]}.` : `Pages ${g[0]} to ${g[1]} of the PDF.`} Then 10 new words.`; st[2] = `${L.math}#page=${g[0]}`; }
  const p = PROBLEMS[title.replace(/^Solve /, "")];
  if (p) { st[2] = p[0]; st[1] = `${p[2]}. ${st[1]}`; }
});
{
  const d = Object.fromEntries(SKILLS.dsa.steps.map(s => [s[0], s])), P = n => [n, PROBLEMS[n][0]];
  d["Read the arrays page, then solve Contains Duplicate"][3] = [["Read", "https://www.techinterviewhandbook.org/algorithms/array/"], P("Contains Duplicate")];
  d["Solve Valid Anagram and Two Sum"][3] = [P("Valid Anagram"), P("Two Sum")];
  ["Read the arrays page, then solve Contains Duplicate", "Solve Valid Anagram and Two Sum"].forEach(k => d[k][2] = d[k][3][0][1]);
}
