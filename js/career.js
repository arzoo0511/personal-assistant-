/* Interview practice, and the targets for each week and month.
   What to practise comes from the companies' own pages and from graduate job posts, read December 2026.
   Question frequency: github.com/liquidslr/leetcode-company-wise-problems, 20 December 2026. */
{
  const TIH = "https://www.techinterviewhandbook.org/", MS = "https://careers.microsoft.com/v2/global/en/hiring-tips/", LLD = "https://github.com/ashishps1/awesome-low-level-design/blob/main/problems/", HI = "https://www.hellointerview.com/learn/", ML = "https://www.deep-ml.com/problems/", FND = "https://learn.microsoft.com/en-us/", V = id => "https://www.youtube.com/watch?v=" + id;
  const step = (t, d, ...links) => links.length > 1 ? [t, d, links[0][1], links] : [t, d, (links[0] || ["", ""])[1]];
  const lc = s => "https://leetcode.com/problems/" + s + "/";

  SKILLS.story = { track: "dsa", name: "Your story", goal: "One page, five short stories, and two people who will speak up for you.",
    res: [["Main", "Tech Interview Handbook: resumes", TIH + "resume/", "Free and very practical"], ["Read", "What Microsoft looks for in students", MS + "student-interviewing", "Their own page"], ["Practise", "Common questions about you", TIH + "behavioral-interview-questions/", ""]],
    steps: [
      step("Read three real job posts for new graduates", "Copy every skill they ask for into two lists: can do, can't do yet. Done when both lists exist.", ["Microsoft", "https://apply.careers.microsoft.com/careers"], ["Google", "https://www.google.com/about/careers/applications/jobs/results/?target_level=EARLY"], ["Amazon", "https://www.amazon.jobs/en/teams/internships-for-students"]),
      step("Write a one-page resume, badly", "Everything you've made, in any order. Don't fix anything yet.", ["How", TIH + "resume/"]),
      step("Make every line say what changed", "What you did, how, and what got better, with a number you can defend. Cut any line you couldn't explain for five minutes.", ["How", TIH + "resume/"]),
      step("Ask one person to read your resume for ten seconds", "Then ask what they remember. Done when it's the thing you wanted.", ["", ""]),
      step("Ask two people if they'd recommend you", "A professor and someone you've worked with. Research jobs ask for a letter, so ask early.", ["", ""]),
      step("Introduce yourself in 90 seconds", "Now, how you got here, what you want next. Record it until it sounds like you talking.", ["How", TIH + "self-introduction/"]),
      step("Story 1: something you built", "What was needed, what you did, what happened, what you learned. Two minutes, out loud.", ["How", TIH + "behavioral-interview/"]),
      step("Story 2: something that broke, and how you fixed it", "Pick a real bug. Two minutes, out loud.", ["How", TIH + "behavioral-interview/"]),
      step("Story 3: a time you disagreed", "Say what the other person got right. Two minutes, out loud.", ["How", TIH + "behavioral-interview/"]),
      step("Story 4: something you learned fast", "Two minutes, out loud. End with how you use it now.", ["How", TIH + "behavioral-interview/"]),
      step("Story 5: how you use AI when you code", "What you let it do, what you never let it do, and how you check it. Interviewers now ask this.", ["", ""]),
      step("Match your stories to Amazon's leadership principles", "Put each story beside two principles. Done when you can see which ones have no story.", ["The principles", "https://www.amazon.jobs/content/en/our-workplace/leadership-principles"]),
      step("Make your profile match your resume", "Same projects, same words, links that open.", ["LinkedIn", "https://www.linkedin.com/"]),
      step("Write to one person who has the job you want", "Four sentences: who you are, one thing you built, one question, thank you. Ask about the work, not for a job.", ["LinkedIn", "https://www.linkedin.com/"])
    ] };

  SKILLS.interview = { track: "dsa", name: "Coding interviews", goal: "Two unseen problems in 45 minutes, talking the whole way, with your own tests.",
    res: [["Main", "What Microsoft tests in a technical interview", MS + "technical-interviewing", "Their own list. Read this first"], ["Read", "How to behave in a coding interview", TIH + "coding-interview-techniques/", "Free"], ["Watch", "Real recorded mock interviews", "https://interviewing.io/mocks", "Free to watch"], ["Practise", "Practise with other people", "https://www.aced.io/practice", "Free to start. Needs an account"]],
    steps: [
      step("Read what Microsoft says it tests", "Coding, design, testing, algorithms, data structures. Done when you've marked your two weakest.", ["Read", MS + "technical-interviewing"]),
      step("Write merge sort from a blank page", "They say to know two sorts well. Done when you can say why it takes n log n.", ["Watch", V("MsYZSinhuFo")], ["See it move", "https://visualgo.net/en/sorting"]),
      step("Write quicksort from a blank page", "Done when you can say what makes it slow, and what fixes that.", ["Watch", V("7h1s2SojIRw")], ["See it move", "https://visualgo.net/en/sorting"]),
      step("Say the cost of ten things you use every day", "Looking in a list, a set, a heap, a sorted array. Time and memory, out loud.", ["Cheat sheet", TIH + "algorithms/study-cheatsheet/"]),
      step("Learn the shape of a 45-minute interview", "Ask, plan, code, test. Done when you can say what you do in the first five minutes.", ["Read", TIH + "coding-interview-techniques/"]),
      step("Watch one real mock interview", "Pause before each answer and say yours. Write down one thing to copy and one to avoid.", ["Watch", "https://interviewing.io/mocks"]),
      step("Learn how you'll be marked", "Talking, solving, coding, testing. Score your last solution on all four.", ["Read", TIH + "coding-interview-rubrics/"]),
      step("Solve an easy problem out loud", "Record it. Listen back for the silent parts.", ["Pick one", "https://neetcode.io/roadmap"]),
      step("Break your own code before you run it", "Empty, one item, repeated, huge, negative. Write the tests first, then a solution to a problem you know.", ["pytest", "https://docs.pytest.org/en/stable/getting-started.html"]),
      step("Take a sample online test", "The kind of page companies send you first. Done when the page itself no longer surprises you.", ["Codility sample", "https://app.codility.com/demo/take-sample-test/"]),
      step("Codility lesson 1, against the clock", "Correct isn't enough here. It checks speed on big inputs too.", ["Lesson", "https://app.codility.com/programmers/lessons/1-iterations/"]),
      step("Solve one with an AI, then defend every line", "Some rounds allow it. You're marked on what you ask, what you check and what you catch.", ["Pick one", "https://neetcode.io/roadmap"]),
      step("Mock interview 1: with a friend", "They only need to read the question and stay quiet. 45 minutes.", ["Questions", "https://neetcode.io/roadmap"]),
      step("Mock interview 2: with a stranger", "Everyone is nervous. That's the thing you're practising.", ["Book one", "https://www.aced.io/practice"]),
      step("Fix the one thing mock 2 showed you", "Just one. Do two problems that need it.", ["", ""]),
      step("Mock interview 3: with a stranger", "Done when you talked the whole way and tested your own code.", ["Book one", "https://www.aced.io/practice"])
    ] };

  SKILLS.oodesign = { track: "dsa", name: "Object-oriented design", goal: "Design a small system in 45 minutes and write the main classes so they run.",
    res: [["Main", "Awesome Low-Level Design", "https://github.com/ashishps1/awesome-low-level-design", "Free. Problems with Python answers"], ["Read", "Low-level design in a hurry", HI + "low-level-design/in-a-hurry/introduction", "The reading is free"], ["Look up", "Design patterns in Python", "https://refactoring.guru/design-patterns/python", "Free, with drawings"]],
    steps: [
      step("What makes a good class?", "One job each. Take your longest class in Nova and split it in two.", ["Read", "https://blog.algomaster.io/p/solid-principles-explained-with-code"]),
      step("When to use a class inside a class", "Has-a beats is-a. Rewrite one inheritance example as parts.", ["Read", "https://algomaster.io/learn/low-level-design/composition"]),
      step("The strategy pattern, in your own code", "Swap one behaviour without touching the rest. Use it to change Nova's AI provider.", ["Example", "https://refactoring.guru/design-patterns/strategy/python/example"]),
      step("The observer pattern, in your own code", "One thing happens, many hear about it.", ["Example", "https://refactoring.guru/design-patterns/observer/python/example"]),
      step("Learn the steps of a design interview", "Requirements, classes, methods, code, changes. Done when you can say them without looking.", ["Read", HI + "low-level-design/in-a-hurry/delivery"]),
      step("Design a parking lot", "Try it for 30 minutes before you look. Then write what you missed.", ["Problem", LLD + "parking-lot.md"]),
      step("Code the parking lot, with three tests", "It has to run.", ["Answer", LLD + "parking-lot.md"]),
      step("Design and code a logger", "Levels, more than one place to write to, easy to extend.", ["Problem", LLD + "logging-framework.md"]),
      step("Design an elevator", "The hard part is choosing which one comes. Say your rule out loud.", ["Problem", LLD + "elevator-system.md"]),
      step("Design and code a bill splitter", "Who owes whom, with as few payments as you can.", ["Problem", LLD + "splitwise.md"]),
      step("Design a message board that sends to many readers", "Then ask: what if two people write at the same moment?", ["Problem", LLD + "pub-sub-system.md"])
    ] };

  SKILLS.mlround = { track: "ml", name: "Machine learning interviews", goal: "Build the core pieces from nothing, and defend every choice in your own project.",
    res: [["Main", "Machine Learning Interviews Book", "https://huyenchip.com/ml-interviews-book/", "Free. Chip Huyen"], ["Practise", "Deep-ML", "https://www.deep-ml.com/problems", "Small pieces, from scratch"], ["Read", "ML system design in a hurry", HI + "ml-system-design/in-a-hurry/introduction", "The reading is free"]],
    steps: [
      step("What does an ML interview look like?", "Coding, theory, a case, and your own project. Done when you've picked the round that scares you most.", ["Read", "https://huyenchip.com/ml-interviews-book/contents/2.2.1-common-interview-formats.html"]),
      step("Code softmax and cross-entropy in ten minutes", "NumPy only. Then say what breaks with very large numbers.", ["Practise", ML + "23"]),
      step("Code K-means in twenty minutes", "NumPy only. No looking at your old one.", ["Practise", ML + "17"]),
      step("Code logistic regression in twenty minutes", "Prediction, loss, gradient, loop.", ["Practise", ML + "106"]),
      step("Code a 2D convolution from nothing", "Four loops first. Then make it faster.", ["Practise", ML + "41"], ["See it", "https://poloclub.github.io/cnn-explainer/"]),
      step("Code self-attention in twenty minutes", "Say the shape of every array as you go.", ["Practise", ML + "53"]),
      step("Code a two-layer network in PyTorch, no notes", "Model, loss, optimiser, loop. Twenty minutes.", ["Colab", "https://colab.research.google.com/"]),
      step("Answer ten theory questions out loud", "Bias, variance, leakage, trees or networks, precision or recall. Mark the ones you mumbled.", ["Questions", "https://huyenchip.com/ml-interviews-book/"]),
      step("Trees, forests and boosting in three minutes", "What each one fixes about the one before. Out loud.", ["Watch again", "https://www.youtube.com/playlist?list=PLblh5JKOoLUICTaGLRoHQDuF_7q2GfuJF"]),
      step("Downloads fell 10% last week. Why?", "Is it real? Who, where, since when? Done when you have five checks in a sensible order.", ["How to structure it", HI + "ml-system-design/in-a-hurry/delivery"]),
      step("Design video recommendations", "30 minutes on paper before you read the answer.", ["Compare", HI + "ml-system-design/problem-breakdowns/video-recommendations"]),
      step("Design a system that finds harmful posts", "What's worse: missing one, or blocking a good one?", ["Compare", HI + "ml-system-design/problem-breakdowns/harmful-content"]),
      step("Defend your best project for 20 minutes", "Why this model? Why this metric? What would you do with a month more? Record it.", ["", ""])
    ] };

  SKILLS.azure = { track: "apps", name: "Microsoft's AI tools", goal: "One of your agents running on Azure, and you can say what each part does.",
    res: [["Main", "Develop AI agents on Azure", FND + "training/paths/develop-ai-agents-azure/", "Free course by Microsoft"], ["Free account", "Azure for Students", "https://azure.microsoft.com/en-us/free/students", "No card needed. Get it while you're a student"], ["Later", "AI-103 study guide", FND + "credentials/certifications/resources/study-guides/ai-103", "The certificate costs money. The guide is free"]],
    steps: [
      step("Send your first message through Microsoft Foundry", "Done when a reply comes back to your own Python file. Set a spending alert first.", ["Guide", FND + "azure/foundry/quickstarts/get-started-code"]),
      step("Build a small agent on Azure", "The first module of the course.", ["Course", FND + "training/paths/develop-ai-agents-azure/"]),
      step("Give your Azure agent your own tool", "The module on custom tools. Reuse a tool you've already written.", ["Course", FND + "training/paths/develop-ai-agents-azure/"]),
      step("Compare it with the agent you wrote by hand", "What did Azure do for you, and what did you lose? Half a page.", ["", ""]),
      step("Turn off everything you started on Azure", "Done when the resource list is empty.", ["Portal", "https://portal.azure.com/"])
    ] };

  /* the problems asked most by Microsoft, Google and Amazon that the pattern list doesn't have. One medium, one quick one. */
  const R = `next-permutation first-unique-character-in-a-string|rotate-array contains-duplicate-ii|fruit-into-baskets longest-common-prefix|find-peak-element merge-sorted-array|remove-k-digits majority-element|4sum move-zeroes|find-all-anagrams-in-a-string search-insert-position|sort-colors next-greater-element-i|capacity-to-ship-packages-within-d-days squares-of-a-sorted-array|insert-delete-getrandom-o1 flood-fill|reverse-linked-list-ii roman-to-integer|find-first-and-last-position-of-element-in-sorted-array middle-of-the-linked-list|max-consecutive-ones-iii backspace-string-compare|all-nodes-distance-k-in-binary-tree implement-queue-using-stacks|asteroid-collision remove-duplicates-from-sorted-array|rotate-list can-place-flowers|lowest-common-ancestor-of-a-binary-tree find-the-index-of-the-first-occurrence-in-a-string|binary-tree-zigzag-level-order-traversal maximum-average-subarray-i|accounts-merge merge-strings-alternately|string-to-integer-atoi number-of-recent-calls|shortest-path-in-binary-matrix palindrome-number|number-of-provinces string-compression|minimum-path-sum search-a-2d-matrix-ii|boats-to-save-people largest-number`.split("|").map(x => x.split(" "));
  SKILLS.rounds = { track: "dsa", name: "Timed rounds", goal: "Four rounds in a row where both problems pass inside 45 minutes.",
    res: [["Where they come from", "Questions by company", "https://github.com/liquidslr/leetcode-company-wise-problems", "Updated often. Collected by users, not by the companies"], ["Practise", "LeetCode contests", "https://leetcode.com/contest/", "Free, every week"]],
    steps: R.map((p, i) => [`Timed round ${i + 1}`, "Two you haven't seen, 45 minutes for both. Name the pattern, say your plan, then code and test. Didn't finish? Learn it, and write it from blank tomorrow.", lc(p[0]), [["Problem 1", lc(p[0])], ["Problem 2", lc(p[1])]]]) };
}

/* Interview practice takes the place of a small experiment on Tuesday, Thursday and Saturday. */
const JOB_DAYS = [2, 4, 6];

/* What a good week holds: about five good days. min is what's still possible once a track is finished.
   Checked by running the whole of 2027 day by day at two speeds, 8 and 5 things a day. */
const WEEK = {
  solve: { name: "Coding", n: 5, min: 5, lanes: ["dsa"] },
  learn: { name: "New things learned", n: 10, min: 4, lanes: ["idea", "ml", "apps", "data", "infra", "robot"] },
  build: { name: "Pieces built", n: 5, min: 5, lanes: ["proj", "side", "exp", "small"] },
  job: { name: "Interview practice", n: 2, min: 2, lanes: ["job"] },
  gre: { name: "GRE blocks", n: 3, min: 3, lanes: ["gre"] },
  words: { name: "Days with GRE words", n: 5, min: 5, lanes: [] }
};
/* Goals: [text, skill, how many steps, or all of it]. They tick themselves. Set at about three quarters of a full pace. */
const MONTHS = [
  ["2027-01", "January", "Find out how AI really works, and start building.", ["Coding: first 24 steps", "dsa", 24], ["How AI works: first 20 lessons", "inside", 20], ["Nova: first 18 pieces", "nova", 18], ["GRE: first 10 blocks", "gre", 10]],
  ["2027-02", "February", "Explain an AI model to anyone, start to finish.", ["How AI works: finished", "inside"], ["Film finder: finished", "films"], ["Your story: resume and five stories", "story"], ["Coding: 45 steps", "dsa", 45]],
  ["2027-03", "March", "Finish Nova, and show it to people.", ["Nova: finished", "nova"], ["Machine learning basics: finished", "ml"], ["SQL: finished", "sql"], ["Coding: 68 steps", "dsa", 68]],
  ["2027-04", "April", "Be ready for a first real interview.", ["Coding interviews: finished", "interview"], ["Object-oriented design: finished", "oodesign"], ["Testing AI: finished", "evals"], ["GRE: 55 blocks", "gre", 55]],
  ["2027-05", "May", "Go deep: build a small GPT, and defend it.", ["Build a small GPT: finished", "gpt"], ["Machine learning interviews: finished", "mlround"], ["Coding: 115 steps", "dsa", 115], ["GRE: 75 blocks", "gre", 75]],
  ["2027-06", "June", "Fast and calm under a clock.", ["Timed rounds: all 24", "rounds"], ["Agents: finished", "agents"], ["Open source: finished", "opensource"], ["Coding: 140 steps", "dsa", 140]],
  ["2027-07", "July", "Finish the coding list.", ["Coding: every pattern, finished", "dsa"], ["AI security: finished", "security"], ["Fine-tuning: finished", "finetune"], ["GRE: 110 blocks", "gre", 110]],
  ["2027-08", "August", "Design big systems on a whiteboard.", ["System design: finished", "sysdesign"], ["Databases: finished", "databases"], ["Networks: finished", "networks"], ["GRE: 130 blocks", "gre", 130]],
  ["2027-09", "September", "Finish the GRE path, then choose a test date.", ["GRE: every block, finished", "gre"], ["Operating systems: finished", "os"], ["Serving models: finished", "serving"], ["Data pipelines: finished", "pipelines"]],
  ["2027-10", "October", "Your own corner: small AI inside robots.", ["First look at your niche: finished", "nichestart"], ["Robot vision: finished", "robotvision"], ["Finding the way: finished", "nav"]],
  ["2027-11", "November", "Make something nobody else has made.", ["Your niche: finished", "niche"], ["Robots that learn: finished", "robotlearn"], ["Computer vision: finished", "vision"], ["20 papers, read and explained", "papers"]],
  ["2027-12", "December", "Tie up what's left, and look at how far you came.", ["Car lab: finished", "carlab"], ["Your own tiny database: finished", "tinydb"], ["Kubernetes: finished", "k8s"], ["A/B tests: finished", "abtest"]]
].map(([key, name, theme, ...goals]) => ({ key, name, theme, goals }));
