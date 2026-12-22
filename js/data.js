/* Arzoo OS content. Everything you study lives here; everything you DO is saved separately.
   A step is [title, detail, link]. One step = one block. Step ids come from the title, so
   renaming a finished step makes it look new again: add new steps instead of renaming. */
const START = "2027-01-01";

const L = {
  nc: "https://neetcode.io/roadmap", tih: "https://www.techinterviewhandbook.org/algorithms/study-cheatsheet/",
  sk: "https://inria.github.io/scikit-learn-mooc/", sq: "https://www.youtube.com/playlist?list=PLblh5JKOoLUICTaGLRoHQDuF_7q2GfuJF",
  cs229: "https://www.youtube.com/playlist?list=PLoROMvodv4rNyWOpJg_Yh4NSqI4Z4vOYy", islp: "https://www.statlearning.com/",
  colab: "https://colab.research.google.com/", kag: "https://www.kaggle.com/competitions/house-prices-advanced-regression-techniques",
  deep: "https://www.youtube.com/watch?v=7xTGNNLPyMI", b1: "https://www.youtube.com/playlist?list=PLZHQObOWTQDNU6R1_67000Dx_ZCJB-3pi",
  cme: "https://www.youtube.com/playlist?list=PLakGfbKCei80", tex: "https://poloclub.github.io/transformer-explainer/", viz: "https://bbycroft.net/llm",
  ill: "https://jalammar.github.io/illustrated-transformer/", z2h: "https://karpathy.ai/zero-to-hero.html",
  math: "https://www.ets.org/pdfs/gre/gre-math-review.pdf", greg: "https://www.gregmat.com/", voc: "https://gre.magoosh.com/flashcards/vocabulary",
  pp: "https://www.ets.org/gre/test-takers/general-test/prepare/powerprep.html",
  corey: "https://www.youtube.com/playlist?list=PL-osiE80TeTsak-c-QsVeg0YYG_0TeyXI", fa: "https://fastapi.tiangolo.com/tutorial/",
  fbp: "https://github.com/zhanymkanov/fastapi-best-practices", fst: "https://github.com/fastapi/full-stack-fastapi-template",
  dl: "https://datalemur.com/sql-tutorial", dlq: "https://datalemur.com/questions", pg: "https://pgexercises.com/", smm: "https://mystery.knightlab.com/",
  tfq: "https://www.youtube.com/watch?v=Ww71knvhQ-s", uil: "https://use-the-index-luke.com/",
  dk: "https://docs.docker.com/learn/paths/get-started-with-docker-containers/", nana: "https://www.youtube.com/watch?v=pg19Z8LL06w",
  ix: "https://labs.iximiuz.com/playgrounds/docker", fad: "https://fastapi.tiangolo.com/deployment/docker/", awc: "https://github.com/docker/awesome-compose",
  lj: "https://labex.io/linuxjourney", mit: "https://www.youtube.com/playlist?list=PLyzOVJj3bHQunmnnTXrNbZnBaCA-ieK4L", mitn: "https://missing.csail.mit.edu/2026/",
  ban: "https://overthewire.org/wargames/bandit/", tlcl: "https://linuxcommand.org/tlcl.php"
};

/* Colour order is fixed: it keeps neighbouring colours easy to tell apart. */
const AREAS = {
  apps:  { name: "AI apps", slot: 1 },
  ml:    { name: "Machine learning", slot: 2 },
  infra: { name: "Infrastructure", slot: 3 },
  data:  { name: "Data", slot: 4 },
  dsa:   { name: "DSA and CS", slot: 5 },
  robot: { name: "Robotics and niche", slot: 6 },
  gre:   { name: "GRE", slot: 7 },
  proj:  { name: "Projects", slot: 8 },
  other: { name: "Everything else", slot: 0 }
};

/* A lane is a queue. Today's list takes the next unfinished step from each lane it needs. */
const LANES = {
  dsa:   { area: "dsa",   mins: 45, skills: ["dsa", "databases", "networks", "os"] },
  ml:    { area: "ml",    mins: 45, skills: ["ml", "nn", "gpt", "finetune", "vision"] },
  idea:  { area: "ml",    mins: 45, skills: ["inside"] },
  apps:  { area: "apps",  mins: 45, skills: ["fastapi", "evals", "agents", "security", "sysdesign"] },
  data:  { area: "data",  mins: 45, skills: ["sql", "stats", "abtest", "pipelines"] },
  infra: { area: "infra", mins: 45, skills: ["docker", "aws", "monitor", "k8s", "serving"] },
  robot: { area: "robot", mins: 45, skills: ["linux", "ros2", "robotvision", "nav", "robotlearn", "niche"] },
  gre:   { area: "gre",   mins: 45, skills: ["gre"] },
  proj:  { area: "proj",  mins: 60, skills: ["nova"] },
  exp:   { area: "proj",  mins: 60, skills: ["experiments"] }
};

const ROTATE = { 0: "infra", 1: "apps", 2: "data", 3: "infra", 4: "apps", 5: "data", 6: "robot" };
const SIZES = {
  full:  { name: "Full day", hint: "about 10 hours", lanes: ["dsa", "dsa", "ml", "ml", "rot", "rot", "gre", "idea", "proj", "proj", "proj", "exp"] },
  busy:  { name: "Busy day", hint: "about 4 hours", lanes: ["dsa", "ml", "gre", "proj", "proj"] },
  rough: { name: "Rough day", hint: "about 1 hour, and it still counts", mins: 30, lanes: ["dsa", "idea"] },
  light: { name: "Light day", hint: "catch up and look back", lanes: ["catch", "dsa", "masters", "review"] }
};
const SPECIAL = {
  /* used when the project steps run out, so the building hours never vanish */
  grep: { area: "gre", mins: 45, title: "GRE practice: redo your mistakes, then a mixed set", detail: "Then 10 new words.", tab: "gre" },
  explain: { area: "ml", mins: 45, title: "Explain one AI idea out loud for two minutes", detail: "Pick something you learned lately. Record it and listen back.", tab: "skills" },
  own1: { area: "proj", mins: 60, title: "My next project: decide the next small piece, then build it", detail: "Add the project in Projects if it isn't there yet.", tab: "projects" },
  own2: { area: "proj", mins: 60, title: "My next project: keep building", detail: "", tab: "projects" },
  own3: { area: "proj", mins: 60, title: "My next project: test it, then write down what changed", detail: "", tab: "projects" },
  ownx: { area: "proj", mins: 60, title: "Try something small and new", detail: "One hour. It's allowed to fail.", tab: "projects" },
  catch:   { area: "other", mins: 60, title: "Catch up on whatever you most want to finish", detail: "Open AI Skills and tick off anything you like." },
  masters: { area: "other", mins: 60, title: "Master's research", detail: "Look into one country or one college and write down what you found.", tab: "masters" },
  review:  { area: "other", mins: 20, title: "Weekly look back", detail: "Three quick questions in Progress.", tab: "progress" }
};

/* ---------- DSA: the NeetCode 150, in roadmap order ---------- */
const DSA = [
  ["Arrays and hashing", "Group Anagrams|Top K Frequent Elements|Encode and Decode Strings|Product of Array Except Self|Valid Sudoku|Longest Consecutive Sequence"],
  ["Two pointers", "Valid Palindrome|Two Sum II|3Sum|Container With Most Water|Trapping Rain Water"],
  ["Sliding window", "Best Time to Buy and Sell Stock|Longest Substring Without Repeating Characters|Longest Repeating Character Replacement|Permutation in String|Minimum Window Substring|Sliding Window Maximum"],
  ["Stack", "Valid Parentheses|Min Stack|Evaluate Reverse Polish Notation|Daily Temperatures|Car Fleet|Largest Rectangle in Histogram"],
  ["Binary search", "Binary Search|Search a 2D Matrix|Koko Eating Bananas|Find Minimum in Rotated Sorted Array|Search in Rotated Sorted Array|Time Based Key-Value Store|Median of Two Sorted Arrays"],
  ["Linked lists", "Reverse Linked List|Merge Two Sorted Lists|Linked List Cycle|Reorder List|Remove Nth Node From End|Copy List With Random Pointer|Add Two Numbers|Find the Duplicate Number|LRU Cache|Merge K Sorted Lists|Reverse Nodes in K-Group"],
  ["Trees", "Invert Binary Tree|Maximum Depth of Binary Tree|Diameter of Binary Tree|Balanced Binary Tree|Same Tree|Subtree of Another Tree|Lowest Common Ancestor of a BST|Level Order Traversal|Right Side View|Count Good Nodes|Validate BST|Kth Smallest in a BST|Build Tree From Preorder and Inorder|Maximum Path Sum|Serialize and Deserialize a Tree"],
  ["Heaps", "Kth Largest in a Stream|Last Stone Weight|K Closest Points to Origin|Kth Largest in an Array|Task Scheduler|Design Twitter|Median From a Data Stream"],
  ["Backtracking", "Subsets|Combination Sum|Combination Sum II|Permutations|Subsets II|Generate Parentheses|Word Search|Palindrome Partitioning|Letter Combinations of a Phone Number|N-Queens"],
  ["Tries", "Implement a Trie|Add and Search Words|Word Search II"],
  ["Graphs", "Number of Islands|Max Area of Island|Clone Graph|Walls and Gates|Rotting Oranges|Pacific Atlantic Water Flow|Surrounded Regions|Course Schedule|Course Schedule II|Graph Valid Tree|Connected Components|Redundant Connection|Word Ladder"],
  ["1-D dynamic programming", "Climbing Stairs|Min Cost Climbing Stairs|House Robber|House Robber II|Longest Palindromic Substring|Palindromic Substrings|Decode Ways|Coin Change|Maximum Product Subarray|Word Break|Longest Increasing Subsequence|Partition Equal Subset Sum"],
  ["Intervals and greedy", "Insert Interval|Merge Intervals|Non-overlapping Intervals|Meeting Rooms|Meeting Rooms II|Maximum Subarray|Jump Game|Jump Game II|Gas Station|Hand of Straights|Partition Labels|Valid Parenthesis String"],
  ["Advanced graphs", "Network Delay Time|Reconstruct Itinerary|Min Cost to Connect All Points|Swim in Rising Water|Alien Dictionary|Cheapest Flights Within K Stops"],
  ["2-D dynamic programming", "Unique Paths|Longest Common Subsequence|Buy and Sell Stock With Cooldown|Coin Change II|Target Sum|Interleaving String|Edit Distance|Distinct Subsequences"],
  ["Maths and bits", "Rotate Image|Spiral Matrix|Set Matrix Zeroes|Happy Number|Plus One|Pow(x, n)|Single Number|Number of 1 Bits|Counting Bits|Reverse Bits|Missing Number"]
];
const TRY = "Try for 20 minutes, watch the video, close it, then write it from blank.";
const dsaSteps = [
  ["Read the arrays page, then solve Contains Duplicate", "Arrays and hashing. " + TRY, L.tih],
  ["Solve Valid Anagram and Two Sum", "Arrays and hashing. " + TRY, L.nc]
];
DSA.forEach(([p, list], i) => {
  if (i) dsaSteps.push([`New pattern: ${p}`, "Read the short page on it, then watch one walkthrough. Write down how you'd recognise this pattern.", L.tih]);
  list.split("|").forEach(n => dsaSteps.push([`Solve ${n}`, `${p}. ${TRY}`, L.nc]));
  dsaSteps.push([`Redo two from ${p}`, "Pick the two that hurt most. No looking until you're done.", L.nc]);
});

const FROM_BLANK = "Write it yourself in Colab. Ask AI to explain, not to solve.";

/* ---------- Skills ---------- */
const SKILLS = {
  dsa: { track: "dsa", name: "DSA patterns", goal: "Name the pattern before you start coding.",
    res: [["Main", "NeetCode roadmap", L.nc, "Problems by pattern, with free videos"], ["Read", "Tech Interview Handbook", L.tih, "One short page per topic"], ["See it", "VisuAlgo", "https://visualgo.net/en", "Watch algorithms move"], ["See it", "Python Tutor", "https://pythontutor.com/", "Watch your own code run step by step"], ["Go deeper", "MIT 6.006", "https://www.youtube.com/playlist?list=PLUl4u3cNGP63EdVPNLG3ToM6LaEUuStEY", "Old but gold, for the why"]],
    steps: dsaSteps },

  ml: { track: "ml", name: "Hands-on machine learning", goal: "Two models written from scratch and one Kaggle entry.",
    res: [["Main", "scikit-learn course", L.sk, "Lessons, code and exercises in your browser"], ["Watch first", "StatQuest", L.sq, "Short, funny, very clear"], ["Stanford", "CS229, Spring 2022", L.cs229, "The maths underneath"], ["Book", "Introduction to Statistical Learning (free PDF)", L.islp, "The classic. Get the Python edition"], ["Repo", "Homemade Machine Learning", "https://github.com/trekhleb/homemade-machine-learning", "Algorithms from scratch, to compare with yours"], ["Tool", "Google Colab", L.colab, "Run code online, not on your PC"]],
    steps: [
      ["StatQuest video 1, then half of CS229 lecture 1", "Get the big picture. Don't worry about the maths yet.", L.cs229],
      ["Open the scikit-learn course and run the first notebook", "Use the rocket icon to run it online.", L.sk],
      ["Finish CS229 lecture 1", "Write down three examples of machine learning from your own day.", L.cs229],
      ["Explore a table of data in the scikit-learn course", "What does each column mean? What are you trying to predict?", L.sk],
      ["StatQuest 9 and 10: fitting a line", "Linear regression, clearly explained.", L.sq],
      ["Code linear regression from scratch, part 1", "Make a prediction and measure how wrong it is. " + FROM_BLANK, L.colab],
      ["CS229 lecture 2, up to gradient descent", "Pause and redraw the picture whenever he draws one.", L.cs229],
      ["Code linear regression from scratch, part 2", "Add gradient descent and watch the error fall. " + FROM_BLANK, L.colab],
      ["Finish CS229 lecture 2, then StatQuest 56", "Gradient descent, step by step.", L.sq],
      ["Compare your line with scikit-learn's", "Same data, two models. Are the numbers close?", L.colab],
      ["Read chapter 3 of the ISL book, first half", "Linear regression in plain words.", L.islp],
      ["scikit-learn course: your first model on number columns", "Do the exercise before opening the answer.", L.sk],
      ["scikit-learn course: words and numbers in one pipeline", "Learn why the steps are chained together.", L.sk],
      ["Tidy your regression notebook and put it on GitHub", "Add five lines explaining it to a stranger.", ""],
      ["StatQuest 2 and 6: testing a model fairly", "Cross validation, then bias and variance.", L.sq],
      ["Code an overfitting model on purpose", "Fit a wild curve to ten noisy points and plot it.", L.colab],
      ["CS229 lecture 10, first half", "Bias, variance and regularisation.", L.cs229],
      ["scikit-learn course: overfitting and underfitting", "Which one is your model doing?", L.sk],
      ["CS229 lecture 10, second half", "Write the main idea in one sentence.", L.cs229],
      ["Code cross-validation by hand", "Split the data yourself. No helper function. " + FROM_BLANK, L.colab],
      ["Read chapter 2 of the ISL book", "The trade-off that explains most of machine learning.", L.islp],
      ["scikit-learn course: validation and learning curves", "Learn to read the shape of the curve.", L.sk],
      ["scikit-learn course: do the exercises you skipped", "", L.sk],
      ["Draw a learning curve for a dataset you like", "Would more data help? How can you tell?", L.colab],
      ["Rewrite gradient descent from blank", "No peeking. If you get stuck, that's what to review.", L.colab],
      ["Explain overfitting out loud", "Two minutes, as if to a friend who doesn't code.", ""],
      ["StatQuest 3 and 4: what counts as correct", "Confusion matrix, sensitivity and specificity.", L.sq],
      ["Code precision and recall by hand", "When is 99% accuracy useless?", L.colab],
      ["StatQuest 16 and 17: logistic regression", "Predicting yes or no.", L.sq],
      ["Code logistic regression from scratch, part 1", "The S-shaped curve and the error. " + FROM_BLANK, L.colab],
      ["CS229 lecture 3, first half", "", L.cs229],
      ["Code logistic regression from scratch, part 2", "Train it and draw the boundary. " + FROM_BLANK, L.colab],
      ["CS229 lecture 3, second half", "", L.cs229],
      ["Compare your classifier with scikit-learn's", "Put both results in one small table.", L.colab],
      ["StatQuest 23 and 25: ROC curves and ridge", "", L.sq],
      ["Code an ROC curve by hand", "Move the cut-off and watch the trade-off.", L.colab],
      ["StatQuest 26 and 27: lasso, and ridge against lasso", "", L.sq],
      ["scikit-learn course: linear models", "Focus on regularisation.", L.sk],
      ["StatQuest 46 and 47: decision trees", "", L.sq],
      ["Train a decision tree and draw it", "Can you follow one prediction down the tree?", L.colab],
      ["StatQuest 52 and 59: random forests and boosting", "Why many weak trees beat one clever tree.", L.sq],
      ["Compare one tree, a forest and boosting", "Same data, three scores.", L.colab],
      ["CS229 lecture 11, first half", "Advice on applying machine learning.", L.cs229],
      ["Kaggle House Prices: join and explore", "Find the three columns that seem to matter most.", L.kag],
      ["CS229 lecture 11, second half", "", L.cs229],
      ["Kaggle House Prices: clean the data", "Deal with missing values and explain each choice.", L.kag],
      ["scikit-learn course: tuning a model's settings", "", L.sk],
      ["Kaggle House Prices: send your first entry", "The score doesn't matter. Sending it does.", L.kag],
      ["Read chapter 8 of the ISL book", "Trees and forests.", L.islp],
      ["Kaggle House Prices: beat your own score", "Change one thing at a time.", L.kag],
      ["Write up your Kaggle entry", "What worked, what didn't, what you'd try next.", ""],
      ["Rewrite one model from blank and explain it", "This is your finish line for the skill.", L.colab]
    ] },

  inside: { track: "ml", name: "How AI works inside", goal: "Explain LLMs clearly, without notes.",
    res: [["Main", "Stanford CME 295, Autumn 2026", L.cme, "Transformers and LLMs, very current"], ["Start with", "Deep Dive into LLMs, Karpathy", L.deep, "The whole picture in 3.5 hours"], ["See it", "3Blue1Brown neural networks", L.b1, "Beautiful animations"], ["Play", "Transformer Explainer", L.tex, "A real model you can poke"], ["Play", "LLM Visualization", L.viz, "Walk around inside one"], ["Read", "The Illustrated Transformer", L.ill, "The classic, in pictures"], ["Slides", "CME 295 syllabus and slides", "https://cme295.stanford.edu/syllabus/", ""]],
    say: true,
    steps: [
      ["What is an LLM?", "First 25 minutes of Karpathy's Deep Dive.", L.deep],
      ["What is a token?", "Keep watching the Deep Dive. Count the tokens in your own name.", L.deep],
      ["How does a model learn from the internet?", "The Deep Dive on pre-training.", L.deep],
      ["What's the difference between a base model and an assistant?", "Next part of the Deep Dive.", L.deep],
      ["How does a model learn to be helpful?", "The Deep Dive on post-training.", L.deep],
      ["Why does AI make things up?", "The Deep Dive on hallucinations.", L.deep],
      ["Why is AI bad at counting and spelling?", "Next part of the Deep Dive.", L.deep],
      ["How do reasoning models learn to think?", "The last part of the Deep Dive.", L.deep],
      ["What does one neuron do?", "3Blue1Brown, chapter 1.", L.b1],
      ["What is gradient descent?", "3Blue1Brown, chapter 2. Use a walking-downhill story.", L.b1],
      ["What is backpropagation?", "3Blue1Brown, chapters 3 and 4.", L.b1],
      ["What happens when you press Enter in a chatbot?", "3Blue1Brown, chapter 5.", L.b1],
      ["What is attention?", "3Blue1Brown, chapter 6. The big one.", L.b1],
      ["Where does a model keep facts?", "3Blue1Brown, chapter 7.", L.b1],
      ["What does temperature change?", "Move the slider in Transformer Explainer and watch.", L.tex],
      ["What is inside a small GPT?", "Follow one token through LLM Visualization.", L.viz],
      ["What are embeddings?", "CME 295 lecture 1, first third.", L.cme],
      ["Why did attention replace older models?", "CME 295 lecture 1, second third.", L.cme],
      ["How does a full transformer fit together?", "CME 295 lecture 1, last third.", L.cme],
      ["Can you draw a transformer from memory?", "Read The Illustrated Transformer, close it, then draw.", L.ill],
      ["What is a mixture of experts?", "CME 295 lecture 2, first third.", L.cme],
      ["How does a model know word order?", "CME 295 lecture 2, second third.", L.cme],
      ["How does a model choose the next word?", "CME 295 lecture 2, last third.", L.cme],
      ["What happens during pre-training?", "CME 295 lecture 3, first third.", L.cme],
      ["What is fine-tuning, and what is LoRA?", "CME 295 lecture 3, second third.", L.cme],
      ["How do people's preferences shape a model?", "CME 295 lecture 3, last third.", L.cme],
      ["What is an LLM? Record it again", "Compare it with your first recording. Hear the difference.", ""],
      ["What does a reward teach a model?", "CME 295 lecture 4, first half.", L.cme],
      ["Why can rewards go wrong?", "CME 295 lecture 4, second half.", L.cme],
      ["Why is running an LLM expensive?", "CME 295 lecture 5, first half.", L.cme],
      ["What is a KV cache?", "CME 295 lecture 5, second half.", L.cme],
      ["What is RAG, and when does it fail?", "CME 295 lecture 6, first half.", L.cme],
      ["What makes something an agent?", "CME 295 lecture 6, second half.", L.cme],
      ["How do you know an AI is good?", "CME 295 lecture 7, first half.", L.cme],
      ["Can AI judge AI?", "CME 295 lecture 7, second half.", L.cme],
      ["How does diffusion work for text?", "CME 295 lecture 8.", L.cme],
      ["Where is AI going next?", "CME 295 lecture 9. End with your own opinion.", L.cme]
    ] },

  fastapi: { track: "apps", name: "FastAPI backend", goal: "Your own API with a database and login. You can explain every file.",
    res: [["Main", "Corey Schafer's FastAPI series", L.corey, "One real app, from first route to online"], ["Read", "Official FastAPI tutorial", L.fa, "Look things up as you code"], ["Repo", "FastAPI best practices", L.fbp, "How proper projects are organised"], ["Repo", "Official full-stack template", L.fst, "A complete example to explore"]],
    steps: [
      ["FastAPI part 1: your first route", "Watch, then build it without the video.", L.corey],
      ["FastAPI part 2: pages for your API", "", L.corey],
      ["FastAPI part 3: checking what users send", "Break it on purpose and read the errors.", L.corey],
      ["FastAPI part 4: data shapes with Pydantic", "", L.corey],
      ["FastAPI part 5: add a database, first half", "", L.corey],
      ["FastAPI part 5: add a database, second half", "Draw your tables on paper.", L.corey],
      ["FastAPI part 6: update and delete", "", L.corey],
      ["Build a tiny API from blank", "A list of books or songs: create, read, update, delete. No video.", L.fa],
      ["FastAPI part 7: sync and async", "Explain the difference using a restaurant.", L.corey],
      ["FastAPI part 8: organise your routes", "", L.corey],
      ["FastAPI part 10: login, first half", "", L.corey],
      ["FastAPI part 10: login, second half", "What is inside a JWT?", L.corey],
      ["FastAPI part 11: who is allowed to do what", "", L.corey],
      ["FastAPI part 15: PostgreSQL and migrations", "", L.corey],
      ["Add login to your tiny API", "From blank, using only the docs.", L.fa],
      ["Explain every file in your API", "Out loud, one sentence each.", ""],
      ["FastAPI part 17: testing, first half", "", L.corey],
      ["FastAPI part 17: testing, second half", "", L.corey],
      ["Read the FastAPI best practices repo", "Pick three to use in your project.", L.fbp],
      ["FastAPI part 19: deploy with Docker, first half", "", L.corey],
      ["FastAPI part 19: deploy with Docker, second half", "", L.corey],
      ["Explore the official full-stack template", "Find where login, tests and settings live.", L.fst]
    ] },

  sql: { track: "data", name: "Advanced SQL", goal: "Comfortable with CTEs and window functions. You can explain an index.",
    res: [["Main", "DataLemur SQL tutorial", L.dl, "Start at the Advanced section"], ["Practise", "PostgreSQL Exercises", L.pg, "In your browser, with clear answers"], ["Watch", "Window functions, techTFQ", L.tfq, "24 minutes on the hard part"], ["Fun", "SQL Murder Mystery", L.smm, "Solve a crime with SQL"], ["Go deeper", "Use The Index, Luke", L.uil, "Why queries are slow"]],
    steps: [
      ["Start the SQL Murder Mystery", "A crime has been committed. Find the report.", L.smm],
      ["Solve the SQL Murder Mystery", "There's a second twist after the first answer.", L.smm],
      ["CTEs and subqueries", "The Advanced section, lesson 302.", L.dl],
      ["Rewrite three messy queries using CTEs", "Use your Murder Mystery queries.", L.smm],
      ["Your first window functions", "Lesson 303.", L.dl],
      ["Ranking rows", "Lesson 304. When do RANK and ROW_NUMBER differ?", L.dl],
      ["Watch the window functions video", "Pause and write each query before he does.", L.tfq],
      ["LEAD and LAG: compare with the row before", "Lesson 305.", L.dl],
      ["Three window function questions", "Pick medium ones.", L.dlq],
      ["Running totals and top 3 per group", "Two patterns that come up all the time.", L.dlq],
      ["PostgreSQL Exercises: joins", "Your warm-up. Go fast.", L.pg],
      ["PostgreSQL Exercises: grouping, first half", "", L.pg],
      ["PostgreSQL Exercises: grouping, second half", "These include window functions.", L.pg],
      ["PostgreSQL Exercises: dates", "", L.pg],
      ["What an index really is", "Read the first chapter.", L.uil],
      ["Why your WHERE clause is slow", "Read the second chapter, first half.", L.uil],
      ["Use EXPLAIN on a query of your own", "Add an index and compare.", "https://neon.com/postgresql/tutorial"],
      ["Explain CTEs, windows and indexes out loud", "One minute each.", ""]
    ] },

  docker: { track: "infra", name: "Docker", goal: "Your app and its database start with one command.",
    res: [["Main", "Docker's official path", L.dk, "Four short guides"], ["Watch", "Docker Crash Course, Nana", L.nana, "Why Docker exists"], ["Practise", "iximiuz Labs playground", L.ix, "A real Linux machine in your browser, free for an hour a day"], ["Use it", "FastAPI in Docker", L.fad, "For your own app"], ["Repo", "Example setups", L.awc, "Copy, run, change"]],
    steps: [
      ["What a container is, and running your first one", "Official guides 1 and 2.", L.dk],
      ["Keeping data, and running two containers together", "Official guides 3 and 4.", L.dk],
      ["Watch Nana's Docker Crash Course", "Then explain an image and a container using cooking.", L.nana],
      ["Write your first Dockerfile", "For any small Python script.", L.ix],
      ["Run an app and a database together", "One Compose file.", L.awc],
      ["Break it and fix it", "Stop the database, change a port, read the logs.", L.ix],
      ["Put your FastAPI app in Docker", "", L.fad],
      ["Explain your Dockerfile line by line", "Out loud. If a line is a mystery, look it up.", ""]
    ] },

  linux: { track: "robot", name: "Linux", goal: "Ten Bandit levels, and comfortable with files, permissions and processes.",
    res: [["Main", "Linux Journey", L.lj, "Free lessons with a terminal in your browser"], ["Watch", "MIT Missing Semester 2026", L.mit, "Lectures 1 and 2"], ["Read", "Missing Semester notes", L.mitn, "Notes and exercises"], ["Game", "OverTheWire Bandit", L.ban, "Each level hides the next password"], ["Book", "The Linux Command Line (free PDF)", L.tlcl, "When you're stuck"]],
    steps: [
      ["Linux Journey: Command Line", "Type everything. Don't just read.", L.lj],
      ["Linux Journey: Text-Fu", "Pipes are the clever part.", L.lj],
      ["MIT Missing Semester, lecture 1", "Introduction to the shell.", L.mit],
      ["Do the lecture 1 exercises", "", L.mitn],
      ["Linux Journey: users and permissions", "What does chmod 755 mean?", L.lj],
      ["Linux Journey: processes and packages", "", L.lj],
      ["MIT Missing Semester, lecture 2", "The command-line environment.", L.mit],
      ["Bandit levels 0 to 5", "The game begins.", L.ban],
      ["Bandit levels 6 to 8", "", L.ban],
      ["Bandit levels 9 and 10, then explain your favourite trick", "", L.ban]
    ] },

  gre: { track: "gre", name: "GRE", goal: "Strong basics first. No mock test until they're solid.",
    res: [["Main", "Official GRE Math Review (PDF)", L.math, "All the maths you need, from the test makers"], ["Lessons", "GregMat", L.greg, "A free account includes the I'm Overwhelmed plan"], ["Words", "Magoosh flashcards", L.voc, "Free, 10 new words a day"], ["Later", "Official POWERPREP tests", L.pp, "Free practice tests. Save them for after the basics"]],
    steps: []
  },

  nova: { track: "proj", name: "Rebuild Nova's backend", goal: "Written by you, running with one command, with a walkthrough video.", res: [["Read", "FastAPI docs", L.fa, ""], ["Repo", "FastAPI best practices", L.fbp, ""], ["Repo", "Example Docker setups", L.awc, ""]],
    steps: [
      ["List every step, from the user speaking to Nova's reply", "Open the code and follow it. Write what really happens.", ""],
      ["Draw Nova as a diagram", "Boxes and arrows, on paper or online.", ""],
      ["Mark every part you couldn't explain", "Those are the parts you'll rebuild first.", ""],
      ["Decide what the new backend must do", "Five sentences. Anything else is for later.", ""],
      ["Design your data tables on paper", "What does Nova need to remember?", ""],
      ["List your API routes on paper", "For each one: what goes in, what comes out.", ""],
      ["Create a fresh repo and an empty FastAPI app", "Your first commit.", L.fa],
      ["Organise the folders and settings", "Keep passwords and keys out of the code.", L.fbp],
      ["Write the first route and test it by hand", "", L.fa],
      ["Connect PostgreSQL", "", L.fa],
      ["Create your first table with a migration", "", ""],
      ["Save and read one conversation", "", ""],
      ["Add update and delete", "", ""],
      ["Add checks for bad input", "What happens with empty or huge messages?", ""],
      ["Handle errors properly", "Clear messages, and the right status codes.", ""],
      ["Add lists with pages", "", ""],
      ["Look back over week 2 and tidy up", "Rename anything confusing.", ""],
      ["Add sign up", "Never store a plain password.", ""],
      ["Add login", "", ""],
      ["Protect the private routes", "Can one user see another's data? Try.", ""],
      ["Send a message to the AI and get a reply", "", ""],
      ["Stream the reply word by word", "", ""],
      ["Remember the conversation", "What happens when it gets too long?", ""],
      ["Give Nova one tool to use", "", ""],
      ["Handle a slow or broken AI service", "Time limits, retries and a kind message.", ""],
      ["Log how long each step takes and what it costs", "", ""],
      ["Write ten test conversations for Nova", "Include three designed to break it.", ""],
      ["Score Nova on your ten conversations", "", ""],
      ["Fix the worst failure and score again", "Keep the before and after.", ""],
      ["Write tests for your routes", "", ""],
      ["Write tests for login and permissions", "", ""],
      ["Write the Dockerfile", "", L.fad],
      ["Start everything with one command", "", L.awc],
      ["Run the tests automatically on GitHub", "", ""],
      ["Write a clear README", "What it does, how to run it, one diagram.", ""],
      ["Ask someone to run it from your README", "Fix whatever confused them.", ""],
      ["Record a five-minute walkthrough", "Explain it as if in an interview.", ""],
      ["Put Nova online", "", ""],
      ["Get three people to use it and watch them", "Say nothing. Write down where they get stuck.", ""],
      ["Fix the top problem they found", "", ""]
    ] },

  experiments: { track: "proj", name: "Small experiments", goal: "One hour, one idea. It's allowed to fail.", res: [["Tool", "Google Colab", L.colab, "Run it online"]],
    steps: [
      ["Write five questions you wish you could answer about Nova", "Keep them. You'll answer them this month.", ""],
      ["Count the tokens in the same sentence in English and Hindi", "Why are they different?", ""],
      ["Plot what overfitting looks like", "", L.colab],
      ["Ask one question at five temperatures", "Put the answers side by side.", ""],
      ["Make a word map from embeddings", "Which words sit close together?", L.colab],
      ["Turn your own data into a table and query it", "Songs, spending, steps. Anything.", ""],
      ["Make a tiny API that tells you what to work on", "", ""],
      ["Find a question an AI always gets wrong", "Work out why.", ""],
      ["Run a small open model online", "Compare it with a big one.", L.colab],
      ["Teach a model with three examples in the prompt", "Does it beat zero examples?", ""],
      ["Write a script that saves you five minutes a day", "", ""],
      ["Search your own notes by meaning", "", L.colab],
      ["Make an AI judge two answers, then swap their order", "Does it change its mind?", ""],
      ["Time a sorted search against a plain search", "Plot it.", L.colab],
      ["Train a model to guess something silly", "", L.colab],
      ["Make a chart that would surprise a friend", "", L.colab],
      ["Remove one part of a small network and see what breaks", "Your niche starts here.", L.colab],
      ["Shrink a model's numbers and measure what it loses", "", L.colab],
      ["Give an AI one tool, then trick it into misusing it", "Only on your own project.", ""],
      ["Recreate one chart from a paper you like", "", L.colab],
      ["Build the smallest useful thing you can in an hour", "", ""],
      ["Explain a hard idea with a drawing, then share it", "", ""]
    ] },

  /* ---------- Later skills written by hand ---------- */
  gpt: { track: "ml", name: "Build a small GPT", goal: "A tiny GPT you wrote and can explain.", res: [["Main", "Zero to Hero, Karpathy", L.z2h, "Build it all from scratch"], ["Repo", "LLMs from scratch", "https://github.com/rasbt/LLMs-from-scratch", "A clear second view"], ["Repo", "nanoGPT", "https://github.com/karpathy/nanoGPT", "Small and readable"]],
    steps: ["Build micrograd, first half", "Build micrograd, second half", "Build micrograd again from blank", "Makemore part 1: predict the next letter", "Makemore part 2: a small network", "Makemore part 3: why training goes wrong", "Let's build GPT: the simplest version", "Let's build GPT: add attention", "Let's build GPT: finish and train it", "Train your GPT on text you like", "Build the tokenizer", "Explain your GPT line by line"].map(t => [t, "", L.z2h]) },
  finetune: { track: "ml", name: "Fine-tuning", goal: "A model you fine-tuned, with proof it got better.", res: [["Read", "Hugging Face PEFT docs", "https://huggingface.co/docs/peft/index", "LoRA in practice"]],
    steps: ["When to fine-tune and when to just prompt", "What LoRA changes inside a model", "What QLoRA saves you", "Build a small, clean training set", "Write the test before you train", "Run your first LoRA fine-tune online", "Compare before and after on your test", "Spot overfitting in a fine-tuned model", "Teaching preferences with DPO", "Write up what improved and what got worse"].map(t => [t, "", ""]) },
  security: { track: "apps", name: "AI security", goal: "Break your own agent, then defend it.", res: [["Read", "OWASP Top 10", "https://top10.owasp.org/", "The basics of web security"]],
    steps: ["How prompt injection works", "Hidden instructions inside documents and web pages", "Keeping secrets out of prompts", "Giving an agent only the access it needs", "Asking a person before risky actions", "Checking what goes in and what comes out", "Attack your own project and write down what worked", "Fix it, then attack it again"].map(t => [t, "", ""]) },
  databases: { track: "dsa", name: "Databases", goal: "Answer database interview questions calmly.", res: [["Watch", "CMU Database Group", "https://www.youtube.com/@CMUDatabaseGroup", "Look for Intro to Database Systems"], ["Read", "Use The Index, Luke", L.uil, ""]],
    steps: ["How a database stores rows on disk", "Tables, keys and normalisation", "B-tree indexes, drawn by hand", "How a query is planned", "Transactions and ACID", "What goes wrong when two people edit at once", "Isolation levels", "SQL or NoSQL, and why", "Copies and splits: replication and sharding"].map(t => [t, "", ""]) },
  networks: { track: "dsa", name: "Networks", goal: "Explain what happens when you open a website.", res: [["Read", "HTTP guides, MDN", "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview", ""]],
    steps: ["What happens when you open a website", "DNS: names to addresses", "TCP and UDP", "HTTP methods and status codes", "HTTPS and certificates", "Cookies, sessions and tokens", "Load balancers, proxies and CDNs", "WebSockets and streaming"].map(t => [t, "", ""]) },
  os: { track: "dsa", name: "Operating systems", goal: "Explain processes, threads and memory.", res: [["Book", "Operating Systems: Three Easy Pieces (free)", "https://pages.cs.wisc.edu/~remzi/OSTEP/", "The classic, and funny too"]],
    steps: ["Processes and what the system does for you", "Threads, and how they differ from processes", "How the CPU chooses what runs next", "Virtual memory and pages", "Race conditions and locks", "Deadlock, and four ways to avoid it", "Files and what happens when you save", "Python's GIL, and why it matters to you"].map(t => [t, "", ""]) },
  ros2: { track: "robot", name: "ROS 2 and a simulator", goal: "A virtual robot driven by your code.", res: [["Docs", "ROS 2 documentation", "https://docs.ros.org/en/jazzy/index.html", ""], ["Online", "The Construct", "https://app.theconstructsim.com/Academy", "ROS in your browser"]],
    steps: ["What ROS 2 is and why robots use it", "Nodes and topics", "Write a node that talks and one that listens", "Services and actions", "Drive a simulated robot from the keyboard", "Drive it from your own code", "Read its sensors", "Make it stop before a wall", "Coordinate frames, drawn on paper", "Make it follow a square"].map(t => [t, "", ""]) },
  robotvision: { track: "robot", name: "Robot vision", goal: "Your robot can say what's in front of it.", res: [["Course", "OpenCV Bootcamp (free)", "https://opencv.org/free-opencv-course", ""], ["Docs", "Ultralytics YOLO", "https://docs.ultralytics.com/", ""]],
    steps: ["How a camera turns the world into numbers", "Find edges and shapes", "Calibrate a camera", "Detect objects in a video", "Train a detector on your own photos", "Judge how far away something is", "Find the lane or the path", "Connect vision to the simulated robot"].map(t => [t, "", ""]) },
  nav: { track: "robot", name: "Mapping and navigation", goal: "A simulated robot that drives itself around a room.", res: [["Docs", "Nav2 documentation", "https://docs.nav2.org/", ""]],
    steps: ["How a robot guesses where it is", "Why robots combine several sensors", "Build a map while moving", "Use a map to find yourself", "Plan a path around things", "Send your robot to a goal", "Add something in the way", "It drives itself: time to choose a kit"].map(t => [t, "", ""]) },
  robotlearn: { track: "robot", name: "Robot learning", goal: "A robot that learned something you didn't program.", res: [["Docs", "LeRobot", "https://huggingface.co/docs/lerobot/index", "Open tools for robot AI"]],
    steps: ["Learning by copying examples", "Learning by trial and error", "Record examples in a simulator", "Train your first policy", "Find where it fails and why", "What a vision-language-action model is", "Run a small one in a simulator"].map(t => [t, "", ""]) },
  niche: { track: "robot", name: "Your niche: what breaks when a robot's AI gets smaller?", goal: "Published work people can check.", res: [["Model", "SmolVLA", "https://huggingface.co/blog/smolvla", "Small, open, made for ordinary computers"], ["Paper", "A look inside robot models (ICLR 2026)", "https://arxiv.org/html/2603.19233", ""], ["Paper", "Survey of efficient robot models", "https://arxiv.org/html/2510.24795v2", ""]],
    steps: ["Check who has already asked this question", "Run a small robot model in a simulator", "Teach it a new task", "Make it smaller", "Measure what got worse", "Look inside: which parts changed?", "Test your explanation", "Write it up and share the code"].map(t => [t, "", ""]) }
};

/* ---------- GRE steps ---------- */
[["Arithmetic", "Integers|Fractions|Exponents and roots|Decimals|Real numbers|Ratio|Percent|Exercises, first half|Exercises, second half"],
 ["Algebra", "Expressions|Rules of exponents|Linear equations|Quadratic equations|Inequalities|Functions|Word problems|Coordinate geometry|Graphs of functions|Exercises, first half|Exercises, second half"]
].forEach(([s, t]) => t.split("|").forEach(x => SKILLS.gre.steps.push([`${s}: ${x[0].toLowerCase() + x.slice(1)}`, "30 minutes of maths, then 10 new words.", L.math])));
["Mixed arithmetic and algebra practice", "Redo every mistake in your list", "GregMat: start the I'm Overwhelmed plan", "GregMat: next lesson in the plan", "Mixed practice, a little faster", "Explain your three weakest topics out loud"].forEach(t => SKILLS.gre.steps.push([t, "Add mistakes to your list, then 10 new words.", t.startsWith("GregMat") ? L.greg : L.math]));
[["Geometry", "Lines and angles|Polygons|Triangles|Quadrilaterals|Circles|3-D shapes|Exercises"],
 ["Data analysis", "Reading charts and tables|Averages and spread|Counting methods|Probability|Distributions|Reading examples|Exercises"]
].forEach(([s, t]) => t.split("|").forEach(x => SKILLS.gre.steps.push([`${s}: ${x[0].toLowerCase() + x.slice(1)}`, "30 minutes of maths, then 10 new words.", L.math])));
["Verbal: how text completion works", "Verbal: sentence equivalence", "Verbal: reading short passages", "Verbal: reading long passages", "Writing: how the essay is scored", "Writing: plan three essays, write one", "First official practice test, without a timer"].forEach(t => SKILLS.gre.steps.push([t, t.startsWith("First") ? "Only when the basics feel steady. Split it over a few days." : "Then 10 new words.", t.startsWith("First") ? L.pp : L.greg]));

const PREP = [
  ["Open a free Kaggle account", "https://www.kaggle.com/"],
  ["Open a free GregMat account", L.greg],
  ["Open a free LeetCode account", "https://leetcode.com/"],
  ["Make one GitHub repo for everything you'll learn", "https://github.com/"],
  ["Add this site to your phone's home screen", ""],
  ["Do things you enjoy. January is coming either way.", ""]
];

const MASTERS_Q = [
  ["study", "What do I want to be known for after my master's?"],
  ["place", "What matters most to me in a place to live?"],
  ["money", "What can we spend, and what would I need as a scholarship or loan?"],
  ["after", "Where do I want to work afterwards?"],
  ["no", "What would make me say no to a place?"]
];
const COLLECT = [
  "Ask two or three professors if they'd write for me, while I still see them",
  "Course list with a short description of each subject",
  "Marksheets so far, scanned",
  "One page listing my projects, with links",
  "Passport, and when it expires"
];
