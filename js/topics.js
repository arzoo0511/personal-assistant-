/* Later skills. Topics from the November 2026 skill list, resources checked 22 December 2026. Safe to edit. */
Object.assign(SKILLS, {
 "evals": {
  "track": "apps",
  "name": "Evals: measuring AI",
  "goal": "A test set that tells you if a change helped.",
  "res": [
   [
    "Main",
    "AI Evals: Everything You Need to Know",
    "https://hamel.dev/blog/posts/evals-faq/",
    "Hamel Husain and Shreya Shankar. The clearest guide there is"
   ],
   [
    "Watch first",
    "AI Eval Concepts in 15 Minutes",
    "https://www.youtube.com/watch?v=3rlYBCDK0K4",
    "The whole idea, quickly"
   ],
   [
    "Practise",
    "Langfuse evaluation docs",
    "https://langfuse.com/docs/evaluation/overview",
    "Free. Use it on Nova"
   ],
   [
    "Stanford",
    "CS336 lecture 12: Evaluation",
    "https://www.youtube.com/watch?v=JpAxdTWQJxM",
    "Spring 2026"
   ],
   [
    "Read",
    "Demystifying evals for AI agents",
    "https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents",
    "For agents that take many steps"
   ],
   [
    "Tool",
    "Promptfoo",
    "https://www.promptfoo.dev/docs/intro/",
    "Run tests every time you push"
   ],
   [
    "Go deeper",
    "Inspect",
    "https://inspect.aisi.org.uk/",
    "The UK AI Security Institute's own testing tool"
   ]
  ],
  "steps": [
   [
    "Watch what an eval is",
    "15 minutes. Done when you can say it in one sentence.",
    "https://www.youtube.com/watch?v=3rlYBCDK0K4"
   ],
   [
    "Record what Nova really does",
    "Save the question, the answer and any tool it used. Done when you have 20 saved chats.",
    "https://langfuse.com/docs/observability/get-started"
   ],
   [
    "Read 20 chats and write one note on each",
    "No scores yet. Done when every chat has a plain note on what went wrong, or \"fine\".",
    "https://hamel.dev/blog/posts/field-guide/"
   ],
   [
    "Sort your notes into kinds of failure",
    "Done when you have four or five groups and a count for each.",
    "https://hamel.dev/blog/posts/field-guide/"
   ],
   [
    "Turn the biggest failure into a test",
    "Done when you have ten examples with a clear pass or fail.",
    "https://hamel.dev/blog/posts/evals-faq/"
   ],
   [
    "Check what you can with plain code",
    "Length, format, a forbidden word. Done when three checks run with one command.",
    "https://www.promptfoo.dev/docs/getting-started/"
   ],
   [
    "Let an AI judge the rest",
    "Pass or fail only, and it must give a reason. Done when it has judged your ten.",
    "https://hamel.dev/blog/posts/llm-judge/"
   ],
   [
    "Check the judge against yourself",
    "Mark 20 by hand first. Done when you know how often it agrees with you, and where it doesn't.",
    "https://hamel.dev/blog/posts/llm-judge/"
   ],
   [
    "Score finding and answering separately",
    "For search apps: did it find the right text, and did it use it? Done when the film finder has both numbers.",
    "https://docs.ragas.io/en/stable/"
   ],
   [
    "Change one thing and let the tests decide",
    "Done when you've kept or thrown away a change because of a number.",
    "https://www.promptfoo.dev/docs/getting-started/"
   ]
  ]
 },
 "agents": {
  "track": "apps",
  "name": "Agents and MCP",
  "goal": "An agent with tools, limits and tests.",
  "res": [
   [
    "Main",
    "Hugging Face Agents Course",
    "https://huggingface.co/learn/agents-course/unit0/introduction",
    "Free, hands-on, runs in your browser"
   ],
   [
    "Read first",
    "Building effective agents",
    "https://www.anthropic.com/engineering/building-effective-agents",
    "Short. Read it twice"
   ],
   [
    "Stanford",
    "CS329A: Self-Improving AI Agents",
    "https://www.youtube.com/playlist?list=PLangBM27OtEA",
    "Nine lectures, free"
   ],
   [
    "Practise",
    "Hugging Face MCP Course",
    "https://huggingface.co/learn/mcp-course/unit0/introduction",
    "Build real MCP servers"
   ],
   [
    "Docs",
    "Build an MCP server",
    "https://modelcontextprotocol.io/docs/develop/build-server",
    "The official guide"
   ],
   [
    "Repo",
    "Reference MCP servers",
    "https://github.com/modelcontextprotocol/servers",
    "Read how good ones are written"
   ],
   [
    "Also",
    "Agentic AI, Andrew Ng",
    "https://www.deeplearning.ai/courses/agentic-ai/",
    "Free to watch, certificate costs extra"
   ]
  ],
  "steps": [
   [
    "Decide when you don't need an agent",
    "Read it once through. Done when you've sorted five ideas into \"plain code\", \"one AI call\" and \"agent\".",
    "https://www.anthropic.com/engineering/building-effective-agents"
   ],
   [
    "Write an agent loop with no library",
    "Think, use a tool, look at the result, repeat. Done when 60 lines of Python can answer a sum it couldn't do alone.",
    "https://huggingface.co/learn/agents-course/unit1/agent-steps-and-structure"
   ],
   [
    "Give it three tools and watch it choose",
    "Done when it picks the right one eight times out of ten.",
    "https://huggingface.co/learn/agents-course/unit1/tools"
   ],
   [
    "Rewrite the worst tool description",
    "Change only the words, not the code. Done when the score from last time goes up.",
    "https://www.anthropic.com/engineering/writing-tools-for-agents"
   ],
   [
    "Make it stop",
    "A step limit, a time limit and a cost limit. Done when a silly request ends politely.",
    "https://huggingface.co/learn/agents-course/unit1/dummy-agent-library"
   ],
   [
    "Chain, route, run side by side",
    "Build all three as plain functions. Done when you can say which one Nova needs.",
    "https://www.anthropic.com/engineering/building-effective-agents"
   ],
   [
    "Keep its memory short",
    "Summarise old steps and save facts to a file. Done when a 30-step task still remembers its goal.",
    "https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents"
   ],
   [
    "Build your own MCP server",
    "Two tools, in Python. Done when another app can use them.",
    "https://modelcontextprotocol.io/docs/develop/build-server"
   ],
   [
    "Read how a good MCP server is written",
    "Pick one. Done when you've copied one good habit into yours.",
    "https://github.com/modelcontextprotocol/servers"
   ],
   [
    "Test the whole path, not just the answer",
    "Ten tasks. Done when you can see where each failure began.",
    "https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents"
   ],
   [
    "Break it five ways, then fix two",
    "Wrong tool, endless loop, bad input, slow tool, rude text on a page. Done when two no longer happen.",
    "https://www.youtube.com/watch?v=8JAqLnTaZu4"
   ]
  ]
 },
 "sysdesign": {
  "track": "apps",
  "name": "AI system design",
  "goal": "Design an AI product on a whiteboard.",
  "res": [
   [
    "Main",
    "System Design in a Hurry",
    "https://www.hellointerview.com/learn/system-design/in-a-hurry/introduction",
    "Short and interview-ready"
   ],
   [
    "Watch",
    "Hello Interview basics",
    "https://www.youtube.com/playlist?list=PL5q3E8eRUieVFeK1oLahJ8KONkAxDpqk2",
    "12 clear videos"
   ],
   [
    "AI part",
    "Building a Generative AI Platform",
    "https://huyenchip.com/2024/07/25/genai-platform.html",
    "How the pieces of an AI product fit"
   ],
   [
    "Read",
    "Patterns for LLM systems",
    "https://eugeneyan.com/writing/llm-patterns/",
    "Seven patterns with real examples"
   ],
   [
    "Repo",
    "System Design Primer",
    "https://github.com/donnemartin/system-design-primer",
    "Look things up here"
   ],
   [
    "Practise",
    "Excalidraw",
    "https://excalidraw.com/",
    "Draw your designs, out loud"
   ],
   [
    "Paid book",
    "AI Engineering, Chip Huyen",
    "https://github.com/chiphuyen/aie-book",
    "Worth it if you buy one book. The repo is free"
   ]
  ],
  "steps": [
   [
    "Learn the shape of the interview",
    "Done when you can list the five parts from memory.",
    "https://www.hellointerview.com/learn/system-design/in-a-hurry/delivery"
   ],
   [
    "Learn ten numbers by heart",
    "Memory, disk, network, a day in seconds. Done when you can estimate the storage for a million chats.",
    "https://github.com/donnemartin/system-design-primer"
   ],
   [
    "Take one server to a million users",
    "Draw it five times, adding one box each time. Done when you can say why each box is there.",
    "https://github.com/donnemartin/system-design-primer/blob/master/solutions/system_design/scaling_aws/README.md"
   ],
   [
    "Split a database that got too big",
    "Done when you've picked a key to split Nova's chats by, and named one thing it makes harder.",
    "https://www.youtube.com/watch?v=L521gizea4s"
   ],
   [
    "Choose a database and defend it",
    "Three apps, three choices. Done when you've argued against yourself once.",
    "https://www.hellointerview.com/learn/system-design/core-concepts/data-modeling"
   ],
   [
    "Add a cache and break it",
    "Done when you can explain old data, and two ways to fix it.",
    "https://www.youtube.com/watch?v=1NngTUYPdpI"
   ],
   [
    "Use a queue so slow work doesn't block",
    "Done when you've drawn what happens if the worker dies halfway.",
    "https://www.youtube.com/watch?v=1ISRd0bS714"
   ],
   [
    "Design a rate limiter",
    "Try alone for 20 minutes, then compare. Done when you've coded the token bucket.",
    "https://www.hellointerview.com/learn/system-design/problem-breakdowns/distributed-rate-limiter"
   ],
   [
    "When the network splits, what do you give up?",
    "Done when you've chosen for a bank, a chat and a like button.",
    "https://www.hellointerview.com/learn/system-design/core-concepts/cap-theorem"
   ],
   [
    "Design search over a company's documents",
    "Loading, splitting, finding, answering, checking. Done when it fits on one page.",
    "https://eugeneyan.com/writing/llm-patterns/"
   ],
   [
    "Design the layer in front of the AI models",
    "Limits, backups, cost, logs. Done when it survives one provider going down.",
    "https://huyenchip.com/2024/07/25/genai-platform.html"
   ],
   [
    "Do a full mock out loud",
    "45 minutes, recorded: design a chat assistant for a million people. Done when you've listened back.",
    "https://www.hellointerview.com/learn/system-design/in-a-hurry/introduction"
   ]
  ]
 },
 "nn": {
  "track": "ml",
  "name": "Neural networks and PyTorch",
  "goal": "Train and debug your own network.",
  "res": [
   [
    "Main",
    "Learn PyTorch, Zero to Mastery",
    "https://www.learnpytorch.io/",
    "A free online book with exercises. Runs in Colab"
   ],
   [
    "Watch",
    "Neural Networks: Zero to Hero",
    "https://www.youtube.com/playlist?list=PLAqhIrjkxbuWI23v9cThsA9GvCAUhRvKZ",
    "Karpathy builds everything from nothing"
   ],
   [
    "Stanford",
    "CS231n, Spring 2025",
    "https://www.youtube.com/playlist?list=PLoROMvodv4rOmsNzYBMe0gJY2XS8AQg16",
    "The famous deep learning course"
   ],
   [
    "Play",
    "TensorFlow Playground",
    "https://playground.tensorflow.org/",
    "Train a tiny network with sliders"
   ],
   [
    "Book",
    "Understanding Deep Learning (free PDF)",
    "https://udlbook.github.io/udlbook/",
    "Modern, with lovely figures"
   ],
   [
    "Read",
    "A Recipe for Training Neural Networks",
    "https://karpathy.github.io/2019/04/25/recipe/",
    "Old but gold. How to debug training"
   ],
   [
    "Docs",
    "PyTorch basics",
    "https://docs.pytorch.org/tutorials/beginner/basics/intro.html",
    ""
   ]
  ],
  "steps": [
   [
    "Play with a network until it breaks",
    "Solve the spiral with as few neurons as you can. Done when you can say what adding a layer changed.",
    "https://playground.tensorflow.org/"
   ],
   [
    "Tensors: the only data type you need",
    "The first half of the lesson, typing along. Done when you can predict a shape before you print it.",
    "https://www.learnpytorch.io/00_pytorch_fundamentals/"
   ],
   [
    "Train a straight line in PyTorch",
    "You did this by hand in linear regression. Done when you can point to the same five steps in both.",
    "https://www.learnpytorch.io/01_pytorch_workflow/"
   ],
   [
    "Write the training loop from memory",
    "Done when it runs without looking: predict, measure, clear, go backwards, step.",
    "https://colab.research.google.com/"
   ],
   [
    "Teach a network to separate two shapes",
    "Done when you've seen it fail without a curve such as ReLU, then work with one.",
    "https://www.learnpytorch.io/02_pytorch_classification/"
   ],
   [
    "Break training in four ways",
    "Rate too high, rate too low, no shuffling, wrong loss. Done when you can recognise each from its curve.",
    "https://karpathy.github.io/2019/04/25/recipe/"
   ],
   [
    "Make it memorise one small batch",
    "The first check experts run. Done when the error reaches almost zero, and you know what it means if it won't.",
    "https://karpathy.github.io/2019/04/25/recipe/"
   ],
   [
    "See how a network reads a picture",
    "Click through every layer. Done when you can explain a filter to a friend.",
    "https://poloclub.github.io/cnn-explainer/"
   ],
   [
    "Train a network on pictures of clothes",
    "Done when it beats 85%, and you've looked at ten it got wrong.",
    "https://www.learnpytorch.io/03_pytorch_computer_vision/"
   ],
   [
    "Use your own photos",
    "Two things, 30 photos each. Done when it learns from a folder you made.",
    "https://www.learnpytorch.io/04_pytorch_custom_datasets/"
   ],
   [
    "Borrow a trained network",
    "Freeze it and retrain only the end. Done when it beats yours from last time.",
    "https://www.learnpytorch.io/06_pytorch_transfer_learning/"
   ],
   [
    "Save it, close everything, load it again",
    "Done when the loaded one gives exactly the same answers.",
    "https://docs.pytorch.org/tutorials/beginner/basics/saveloadrun_tutorial.html"
   ]
  ]
 },
 "vision": {
  "track": "ml",
  "name": "Computer vision",
  "goal": "A detector trained on your own photos.",
  "res": [
   [
    "Main",
    "CS231n, Spring 2025",
    "https://www.youtube.com/playlist?list=PLoROMvodv4rOmsNzYBMe0gJY2XS8AQg16",
    "Stanford's computer vision course"
   ],
   [
    "Watch",
    "First Principles of Computer Vision",
    "https://www.youtube.com/@firstprinciplesofcomputerv3258",
    "Columbia. Short, beautiful videos"
   ],
   [
    "Practise",
    "Hugging Face Computer Vision Course",
    "https://huggingface.co/learn/computer-vision-course/unit0/welcome/welcome",
    "Free, with notebooks"
   ],
   [
    "Play",
    "CNN Explainer",
    "https://poloclub.github.io/cnn-explainer/",
    "Look inside a network in your browser"
   ],
   [
    "Tool",
    "Ultralytics YOLO",
    "https://docs.ultralytics.com/",
    "Detect objects in a few lines"
   ],
   [
    "Docs",
    "OpenCV tutorials",
    "https://docs.opencv.org/4.x/d9/df8/tutorial_root.html",
    ""
   ],
   [
    "Book",
    "Szeliski's Computer Vision (free PDF)",
    "https://szeliski.org/Book/",
    "The reference"
   ]
  ],
  "steps": [
   [
    "Write a blur and an edge finder by hand",
    "No library, just loops and a small grid. Done when your edges look like OpenCV's.",
    "https://setosa.io/ev/image-kernels/"
   ],
   [
    "Count coins in a photo",
    "Threshold, clean up, count shapes. Done when it's right on three photos.",
    "https://docs.opencv.org/4.x/d3/d05/tutorial_py_table_of_contents_contours.html"
   ],
   [
    "How a camera flattens the world",
    "Done when you can turn a 3-D point into a pixel on paper.",
    "https://www.youtube.com/playlist?list=PL2zRqk16wsdr9X5rgF-d0pkzPdkHZ4KiT"
   ],
   [
    "Calibrate your phone's camera",
    "Print a chessboard. Done when straight lines look straight.",
    "https://docs.opencv.org/4.x/dc/dbb/tutorial_py_calibration.html"
   ],
   [
    "Match two photos of the same place",
    "Done when you've stitched them into one wide picture.",
    "https://huggingface.co/learn/computer-vision-course/unit1/feature-extraction/feature-matching"
   ],
   [
    "Why deeper networks used to fail",
    "Then add one skip connection to your own network. Done when you've trained it with and without.",
    "https://poloclub.github.io/cnn-explainer/"
   ],
   [
    "Detect objects, and read the scores properly",
    "Done when you can explain mAP without the word \"average\".",
    "https://docs.ultralytics.com/guides/yolo-performance-metrics/"
   ],
   [
    "Label 100 photos and train your own detector",
    "Done when it finds your object in a video it has never seen.",
    "https://docs.ultralytics.com/modes/train/"
   ],
   [
    "Sort its mistakes",
    "Missed, wrong label, wrong box. Done when you know which 20 photos to add next.",
    "https://roboflow.com/annotate"
   ],
   [
    "Follow one object through a video",
    "Done when it keeps the same number after being hidden.",
    "https://docs.ultralytics.com/modes/track/"
   ],
   [
    "Shrink your detector and measure the damage",
    "Export a smaller version. Done when you have speed and accuracy side by side.",
    "https://docs.ultralytics.com/modes/export/"
   ]
  ]
 },
 "aws": {
  "track": "infra",
  "name": "AWS",
  "goal": "Your app running on AWS, with a spending alert.",
  "res": [
   [
    "Main",
    "AWS hands-on tutorials",
    "https://aws.amazon.com/getting-started/hands-on/",
    "Learn by building small things"
   ],
   [
    "Watch",
    "Cloud Practitioner Course 2026",
    "https://www.youtube.com/watch?v=7HKot-brXFE",
    "freeCodeCamp, 14 hours. Dip in by chapter"
   ],
   [
    "Game",
    "AWS Cloud Quest",
    "https://cloudquest.skillbuilder.aws/",
    "Learn the services by playing"
   ],
   [
    "Practise",
    "AWS Free Tier",
    "https://aws.amazon.com/free/",
    "Set a budget alert before anything else"
   ],
   [
    "AI part",
    "Bedrock workshop",
    "https://github.com/aws-samples/amazon-bedrock-workshop",
    "Notebooks for AI on AWS. Usage can cost money"
   ],
   [
    "Later",
    "AWS Skill Builder",
    "https://skillbuilder.aws/learn",
    "For a certificate, if you want one"
   ]
  ],
  "steps": [
   [
    "Open an account safely",
    "Choose the Free plan: it can't charge you unless you upgrade, and it closes after six months. You'll still need a card. Turn on the extra login check.",
    "https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html"
   ],
   [
    "Set a spending alert before anything else",
    "Done when an email will reach you at $1.",
    "https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-create.html"
   ],
   [
    "Make a user that can do only one thing",
    "Done when it can read one folder, and is refused everywhere else.",
    "https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html"
   ],
   [
    "Store a file, then share it for ten minutes",
    "Done when the link works, then stops working.",
    "https://docs.aws.amazon.com/AmazonS3/latest/userguide/GetStartedWithS3.html"
   ],
   [
    "Do the same from Python",
    "Done when a short script uploads and lists files.",
    "https://docs.aws.amazon.com/boto3/latest/guide/quickstart.html"
   ],
   [
    "Run code without a server",
    "Done when a web address runs your function.",
    "https://docs.aws.amazon.com/lambda/latest/dg/getting-started.html"
   ],
   [
    "Rent a small computer, then delete it",
    "Done when you've logged in, looked around, and checked that nothing is left running.",
    "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EC2_GetStarted.html"
   ],
   [
    "Draw how it all sits in a network",
    "Public part, private part, and who may talk to whom. Done when you can place Nova's app and database.",
    "https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html"
   ],
   [
    "Run Nova's container on AWS",
    "Done when it opens in your browser. Then delete it.",
    "https://docs.aws.amazon.com/AmazonECS/latest/developerguide/getting-started-fargate.html"
   ],
   [
    "Move Nova's keys somewhere safe",
    "Done when no secret is in your code or your container.",
    "https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html"
   ]
  ]
 },
 "monitor": {
  "track": "infra",
  "name": "Monitoring AI apps",
  "goal": "See cost, speed and failures on one page.",
  "res": [
   [
    "Main",
    "Langfuse observability docs",
    "https://langfuse.com/docs/observability/overview",
    "Free. See inside every AI call"
   ],
   [
    "Read first",
    "Monitoring, from Google's SRE book",
    "https://sre.google/sre-book/monitoring-distributed-systems/",
    "Free chapter. The four signals that matter"
   ],
   [
    "Watch",
    "How Prometheus works",
    "https://www.youtube.com/watch?v=h4Sl21AKiDg",
    "21 minutes"
   ],
   [
    "Practise",
    "Grafana fundamentals",
    "https://grafana.com/tutorials/grafana-fundamentals/",
    "Your first dashboard"
   ],
   [
    "Docs",
    "OpenTelemetry for Python",
    "https://opentelemetry.io/docs/languages/python/getting-started/",
    "The standard way to record what happened"
   ],
   [
    "Go deeper",
    "Famous outages",
    "https://github.com/danluu/post-mortems",
    "Real failures, written up honestly"
   ]
  ],
  "steps": [
   [
    "Learn the four signals that matter",
    "Done when you've written one number for each of Nova's.",
    "https://sre.google/sre-book/monitoring-distributed-systems/"
   ],
   [
    "Give every request its own ID",
    "Done when you can follow one message through all of Nova's logs.",
    "https://opentelemetry.io/docs/concepts/observability-primer/"
   ],
   [
    "See inside every AI call",
    "Done when one chat shows as a tree with time, tokens and cost.",
    "https://langfuse.com/docs/observability/get-started"
   ],
   [
    "Find your slowest 5%",
    "Averages hide it. Done when you know what those requests have in common.",
    "https://langfuse.com/docs/observability/features/token-and-cost-tracking"
   ],
   [
    "Make a dashboard with six boxes",
    "Only what would make you act. Done when a friend can tell if Nova is healthy.",
    "https://grafana.com/tutorials/grafana-fundamentals/"
   ],
   [
    "Collect numbers the standard way",
    "Done when Prometheus is reading a counter from your own app.",
    "https://www.youtube.com/watch?v=h4Sl21AKiDg"
   ],
   [
    "Promise something, then measure it",
    "\"99% of replies start within two seconds.\" Done when you know if you kept it this week.",
    "https://sre.google/workbook/implementing-slos/"
   ],
   [
    "Make an alert worth waking up for",
    "Done when it fires once on purpose, and stays quiet otherwise.",
    "https://sre.google/workbook/alerting-on-slos/"
   ],
   [
    "Score live answers, not just test ones",
    "Done when 1 in 20 real chats gets checked by itself.",
    "https://langfuse.com/docs/evaluation/overview"
   ],
   [
    "Read three famous failures",
    "Done when you've written what would have caught each one sooner.",
    "https://github.com/danluu/post-mortems"
   ]
  ]
 },
 "k8s": {
  "track": "infra",
  "name": "Kubernetes basics",
  "goal": "Explain it, and run one app on it.",
  "res": [
   [
    "Main",
    "Learn Kubernetes Basics",
    "https://kubernetes.io/docs/tutorials/kubernetes-basics/",
    "The official tutorial"
   ],
   [
    "Watch first",
    "Kubernetes Crash Course, Nana",
    "https://www.youtube.com/watch?v=s_o8dwzRlu4",
    "72 minutes, very clear"
   ],
   [
    "Practise",
    "iximiuz playgrounds",
    "https://labs.iximiuz.com/playgrounds",
    "A real cluster in your browser"
   ],
   [
    "Practise",
    "Killercoda playgrounds",
    "https://killercoda.com/playgrounds",
    "Another free one"
   ],
   [
    "Course",
    "Introduction to Kubernetes",
    "https://training.linuxfoundation.org/training/introduction-to-kubernetes/",
    "Free, from the Linux Foundation"
   ]
  ],
  "steps": [
   [
    "Why Kubernetes exists",
    "The first 30 minutes. Done when you can explain it as a restaurant kitchen.",
    "https://www.youtube.com/watch?v=s_o8dwzRlu4"
   ],
   [
    "Run your first app on a cluster",
    "In your browser. Done when it answers a request.",
    "https://kubernetes.io/docs/tutorials/kubernetes-basics/"
   ],
   [
    "Kill it and watch it come back",
    "Run three copies and delete one. Done when you can say who noticed.",
    "https://kubernetes.io/docs/concepts/workloads/controllers/deployment/"
   ],
   [
    "Write the file yourself",
    "From a blank page, using only the docs. Done when it starts on the first or second try.",
    "https://kubernetes.io/docs/concepts/workloads/pods/"
   ],
   [
    "Update without going down",
    "Done when you've rolled out a new version, then rolled it back.",
    "https://kubernetes.io/docs/tutorials/kubernetes-basics/update/update-intro/"
   ],
   [
    "Let the outside world in",
    "Done when you've drawn the path from a browser to your app.",
    "https://kubernetes.io/docs/tutorials/kubernetes-basics/expose/expose-intro/"
   ],
   [
    "Keep settings and secrets out of the image",
    "Done when the same image runs with two different settings.",
    "https://kubernetes.io/docs/concepts/configuration/configmap/"
   ],
   [
    "Tell it when your app is healthy",
    "Done when a broken version never gets any visitors.",
    "https://kubernetes.io/docs/tasks/configure-pod-container/configure-liveness-readiness-startup-probes/"
   ],
   [
    "Fix three broken apps",
    "Break them yourself: wrong image, too little memory, wrong port. Done when you find each with two commands.",
    "https://kubernetes.io/docs/tasks/debug/debug-application/"
   ],
   [
    "Make it grow under load",
    "Done when more copies appear, then go away.",
    "https://kubernetes.io/docs/tasks/run-application/horizontal-pod-autoscale-walkthrough/"
   ]
  ]
 },
 "serving": {
  "track": "infra",
  "name": "Serving models",
  "goal": "Serve an open model and measure its speed.",
  "res": [
   [
    "Main",
    "Fast and efficient LLM inference with vLLM",
    "https://www.deeplearning.ai/courses/fast-and-efficient-llm-inference-with-vllm",
    "Free and short: shrink a model, serve it, measure it"
   ],
   [
    "Docs",
    "vLLM quickstart",
    "https://docs.vllm.ai/en/latest/getting_started/quickstart/",
    "The tool most people use"
   ],
   [
    "Watch",
    "CS336 lecture 10: Inference",
    "https://www.youtube.com/watch?v=EfM546A79aM",
    "Stanford, Spring 2026"
   ],
   [
    "MIT",
    "Lecture 13: LLM Deployment Techniques",
    "https://www.youtube.com/watch?v=8TbTEyeQd8I",
    "Fall 2026"
   ],
   [
    "Read",
    "All About Transformer Inference",
    "https://jax-ml.github.io/scaling-book/inference/",
    "From people at Google. The best written explanation"
   ],
   [
    "Read",
    "Coding the KV cache from scratch",
    "https://magazine.sebastianraschka.com/p/coding-the-kv-cache-in-llms",
    "Do it once and you'll never forget it"
   ],
   [
    "Course",
    "Efficiently Serving LLMs",
    "https://www.deeplearning.ai/short-courses/efficiently-serving-llms/",
    "Short and hands-on"
   ]
  ],
  "steps": [
   [
    "Work out if a model fits, on paper",
    "Weights plus memory for the chat. Done when your guess for one model is within 20%.",
    "https://jax-ml.github.io/scaling-book/inference/"
   ],
   [
    "Two speeds: the first word and the rest",
    "Done when you can explain why they need different fixes.",
    "https://www.youtube.com/watch?v=EfM546A79aM"
   ],
   [
    "Add a KV cache to your own GPT",
    "Done when it gives the same words, faster.",
    "https://magazine.sebastianraschka.com/p/coding-the-kv-cache-in-llms"
   ],
   [
    "Serve an open model",
    "Use a free Colab GPU. Done when your own script gets an answer from it.",
    "https://docs.vllm.ai/en/latest/getting_started/quickstart/"
   ],
   [
    "Send 1, 8, then 32 requests at once",
    "Done when you've plotted speed for one person against speed for everyone.",
    "https://docs.vllm.ai/en/latest/benchmarking/cli/"
   ],
   [
    "Why busy servers batch",
    "Done when you can draw requests joining and leaving partway.",
    "https://www.youtube.com/watch?v=6uPnLkCiy5g"
   ],
   [
    "Share the start of the prompt",
    "Same long opening, ten questions. Done when you've measured what it saves.",
    "https://docs.vllm.ai/en/latest/features/automatic_prefix_caching/"
   ],
   [
    "Run it at half the size",
    "Done when you have speed, memory and quality in one table.",
    "https://www.youtube.com/watch?v=Qg_3N8pdK9s"
   ],
   [
    "Let a small model guess ahead",
    "Done when you know when it helps and when it slows things down.",
    "https://docs.vllm.ai/en/latest/features/speculative_decoding/"
   ],
   [
    "Rent or run your own?",
    "Work out the cost of a million replies both ways. Done when you know where they cross.",
    "https://jax-ml.github.io/scaling-book/inference/"
   ]
  ]
 },
 "stats": {
  "track": "data",
  "name": "Applied statistics",
  "goal": "Know when a result is real and when it's luck.",
  "res": [
   [
    "Main",
    "Think Stats, 3rd edition",
    "https://allendowney.github.io/ThinkStats/",
    "Free book you run as code"
   ],
   [
    "Watch",
    "StatQuest: Statistics Fundamentals",
    "https://www.youtube.com/playlist?list=PLblh5JKOoLUK0FLuzwntyYI10UQFUhsY9",
    "62 short videos"
   ],
   [
    "Play",
    "Seeing Theory",
    "https://seeing-theory.brown.edu/",
    "Probability you can drag around"
   ],
   [
    "Harvard",
    "Statistics 110: Probability",
    "https://www.youtube.com/playlist?list=PL2SOU6wwxB0uwwH80KTQ6ht66KWxbzTIo",
    "Old but gold"
   ],
   [
    "Book",
    "OpenIntro Statistics (free PDF)",
    "https://www.openintro.org/book/os/",
    "For looking things up"
   ],
   [
    "Go deeper",
    "Causal Inference for the Brave and True",
    "https://matheusfacure.github.io/python-causality-handbook/landing-page.html",
    "Funny, and in Python"
   ]
  ],
  "steps": [
   [
    "Describe one table of numbers honestly",
    "Your own hours or spending. Done when you've explained why the mean and the middle value differ.",
    "https://allendowney.github.io/ThinkStats/chap01.html"
   ],
   [
    "Draw the shape of your data",
    "Done when you've drawn a histogram and pointed out anything strange.",
    "https://allendowney.github.io/ThinkStats/chap02.html"
   ],
   [
    "Flip coins until chance makes sense",
    "Play with the first chapter. Done when you've guessed, then checked, how often ten flips give eight heads.",
    "https://seeing-theory.brown.edu/"
   ],
   [
    "Watch averages settle down",
    "Take the average of 5, 50 and 500 random numbers, many times. Done when you've plotted how the spread shrinks.",
    "https://colab.research.google.com/"
   ],
   [
    "Put a range around an average",
    "Done when you can say what a 95% range does and doesn't mean.",
    "https://allendowney.github.io/ThinkStats/chap08.html"
   ],
   [
    "Test whether a difference is luck",
    "Shuffle the labels 1,000 times and compare. Write it yourself. Done when you have a p-value you understand.",
    "https://allendowney.github.io/ThinkStats/chap09.html"
   ],
   [
    "Work out how much data you need",
    "Done when you've found how many people it takes to spot a small change and a big one.",
    "https://www.evanmiller.org/ab-testing/sample-size.html"
   ],
   [
    "Find five silly correlations",
    "Done when you've given a real reason each one could happen.",
    "https://www.tylervigen.com/spurious-correlations"
   ],
   [
    "Fool yourself on purpose",
    "Test 20 random things. Done when one looks real, and you can explain why it isn't.",
    "https://colab.research.google.com/"
   ],
   [
    "Put a range on your film finder's score",
    "Resample your searches 1,000 times. Done when you can say whether version two is really better.",
    "https://colab.research.google.com/"
   ]
  ]
 },
 "abtest": {
  "track": "data",
  "name": "A/B testing",
  "goal": "Plan and read an experiment.",
  "res": [
   [
    "Main",
    "A/B Testing by Google",
    "https://www.udacity.com/course/ab-testing--ud257",
    "Free course"
   ],
   [
    "Watch",
    "A/B Testing Myths, Ronny Kohavi",
    "https://www.youtube.com/watch?v=NgMHrQkmmFI",
    "50 minutes from the person who wrote the book"
   ],
   [
    "Practise",
    "Evan Miller's A/B tools",
    "https://www.evanmiller.org/ab-testing/sample-size.html",
    "Work out how many people you need"
   ],
   [
    "Read",
    "How Not to Run an A/B Test",
    "https://www.evanmiller.org/how-not-to-run-an-ab-test.html",
    "Short. The peeking mistake"
   ],
   [
    "Paid book",
    "Trustworthy Online Controlled Experiments",
    "https://experimentguide.com/",
    "The standard book. Try a library first"
   ],
   [
    "Go deeper",
    "Microsoft's experiment papers",
    "https://exp-platform.com/",
    "Real surprises from real tests"
   ]
  ],
  "steps": [
   [
    "Write the plan before the test",
    "For Nova: the change, who sees it, the one number that decides. Done when it fits in five lines.",
    "https://www.udacity.com/course/ab-testing--ud257"
   ],
   [
    "Work out how long it must run",
    "Done when you know how many people you need for a small win.",
    "https://www.evanmiller.org/ab-testing/sample-size.html"
   ],
   [
    "Run a pretend test in code",
    "You choose the true answer. Done when your code finds it most of the time.",
    "https://colab.research.google.com/"
   ],
   [
    "Test two identical versions",
    "Do it 1,000 times. Done when about 5% look like winners, and you know why.",
    "https://colab.research.google.com/"
   ],
   [
    "Cheat by peeking",
    "Stop as soon as it looks good. Done when you've measured how often that fools you.",
    "https://www.evanmiller.org/how-not-to-run-an-ab-test.html"
   ],
   [
    "Catch a broken split",
    "You planned 50/50 and got 52/48. Done when you can tell luck from a bug.",
    "https://www.evanmiller.org/ab-testing/chi-squared.html"
   ],
   [
    "Listen to the person who wrote the book",
    "50 minutes. Done when you've written down three myths.",
    "https://www.youtube.com/watch?v=NgMHrQkmmFI"
   ],
   [
    "Get the same answer with fewer people",
    "Use what you knew about each person before the test. Done when your range gets narrower.",
    "https://docs.geteppo.com/statistics/cuped/"
   ],
   [
    "Decide with messy results",
    "The main number is up, complaints are up too. Done when you've written a yes or no and defended it.",
    "https://exp-platform.com/"
   ]
  ]
 },
 "pipelines": {
  "track": "data",
  "name": "Data pipelines",
  "goal": "Data that arrives clean, on time, by itself.",
  "res": [
   [
    "Main",
    "Data Engineering Zoomcamp",
    "https://github.com/DataTalksClub/data-engineering-zoomcamp",
    "Free full course with projects"
   ],
   [
    "Watch",
    "Zoomcamp videos",
    "https://www.youtube.com/playlist?list=PL3MmuxUbc_hJed7dXYoJw8DoCuVHhGEQb",
    ""
   ],
   [
    "Practise",
    "dlt courses",
    "https://dlthub.com/docs/tutorial/education",
    "Load messy data in Python"
   ],
   [
    "Practise",
    "dbt Fundamentals",
    "https://learn.getdbt.com/courses/dbt-fundamentals",
    "Free. Turn raw tables into clean ones"
   ],
   [
    "Docs",
    "Airflow tutorial",
    "https://airflow.apache.org/docs/apache-airflow/stable/tutorial/fundamentals.html",
    "Run steps on a schedule"
   ],
   [
    "Paid book",
    "Fundamentals of Data Engineering",
    "https://www.oreilly.com/library/view/fundamentals-of-data/9781098108298/",
    "The big picture"
   ]
  ],
  "steps": [
   [
    "Pull data from a real web service",
    "Weather, films, anything free. Done when today's data is in a table.",
    "https://dlthub.com/docs/tutorial/education"
   ],
   [
    "Run it twice without making a mess",
    "Done when the second run adds no duplicates.",
    "https://dlthub.com/docs/general-usage/incremental-loading"
   ],
   [
    "Load only what's new",
    "Done when it remembers where it stopped yesterday.",
    "https://dlthub.com/docs/general-usage/incremental-loading"
   ],
   [
    "Handle a column that appears overnight",
    "Change the data on purpose. Done when nothing breaks.",
    "https://dlthub.com/docs/general-usage/schema-evolution"
   ],
   [
    "Turn raw tables into clean ones",
    "Raw, tidy, ready to use. Done when each step is its own query.",
    "https://learn.getdbt.com/courses/dbt-fundamentals"
   ],
   [
    "Write tests for your data",
    "No blanks, no repeats, sensible values. Done when bad data stops the run.",
    "https://learn.getdbt.com/courses/dbt-fundamentals"
   ],
   [
    "Put the steps in order, on a schedule",
    "Done when it runs tomorrow without you.",
    "https://airflow.apache.org/docs/apache-airflow/stable/tutorial/fundamentals.html"
   ],
   [
    "Fill in last week",
    "Done when seven missing days load by themselves.",
    "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/backfill.html"
   ],
   [
    "Make a slow query cheap",
    "Split a big table by date. Done when you've seen how much less it reads.",
    "https://docs.cloud.google.com/bigquery/docs/partitioned-tables"
   ],
   [
    "Batches or a constant stream?",
    "Done when you've chosen for five real cases and can say why most should be batches.",
    "https://developer.confluent.io/courses/apache-kafka/events/"
   ],
   [
    "Feed your film finder with it",
    "Done when new films turn up in search by themselves.",
    ""
   ]
  ]
 },
 "papers": {
  "track": "ml",
  "name": "Papers that changed AI",
  "goal": "You can say what twenty famous papers changed, and what each one left open.",
  "res": [
   [
    "How",
    "Read a paper in three passes",
    "https://web.stanford.edu/class/ee384m/Handouts/HowtoReadPaper.pdf",
    "Two pages. The first pass is enough to begin"
   ],
   [
    "Find",
    "Daily Papers",
    "https://huggingface.co/papers",
    "New ones, picked by the community"
   ]
  ],
  "steps": [
   [
    "Paper: Attention Is All You Need",
    "First pass: title, abstract, figures, conclusion. Done when you can say what they removed, and why that made training faster.",
    "https://arxiv.org/abs/1706.03762"
   ],
   [
    "Paper: BERT",
    "First pass: title, abstract, figures, conclusion. Done when you can say how it differs from a GPT.",
    "https://arxiv.org/abs/1810.04805"
   ],
   [
    "Paper: GPT-3",
    "First pass: title, abstract, figures, conclusion. Done when you can explain learning from examples in the prompt.",
    "https://arxiv.org/abs/2005.14165"
   ],
   [
    "Paper: Deep residual learning",
    "First pass: title, abstract, figures, conclusion. Done when you can draw a shortcut and say what it fixes.",
    "https://arxiv.org/abs/1512.03385"
   ],
   [
    "Paper: Adam",
    "First pass: title, abstract, figures, conclusion. Done when you can say what it remembers that plain gradient descent doesn't.",
    "https://arxiv.org/abs/1412.6980"
   ],
   [
    "Paper: InstructGPT",
    "First pass: title, abstract, figures, conclusion. Done when you can name its three training stages.",
    "https://arxiv.org/abs/2203.02155"
   ],
   [
    "Paper: LoRA",
    "First pass: title, abstract, figures, conclusion. Done when you can work out how many weights it trains for one layer.",
    "https://arxiv.org/abs/2106.09685"
   ],
   [
    "Paper: Direct Preference Optimization",
    "First pass: title, abstract, figures, conclusion. Done when you can say what it lets you skip.",
    "https://arxiv.org/abs/2305.18290"
   ],
   [
    "Paper: Chain of thought",
    "First pass: title, abstract, figures, conclusion. Done when you can say when it helps and when it doesn't.",
    "https://arxiv.org/abs/2201.11903"
   ],
   [
    "Paper: Retrieval-augmented generation",
    "First pass: title, abstract, figures, conclusion. Done when you can compare it with the search you built.",
    "https://arxiv.org/abs/2005.11401"
   ],
   [
    "Paper: ReAct",
    "First pass: title, abstract, figures, conclusion. Done when you can write its loop in four lines.",
    "https://arxiv.org/abs/2210.03629"
   ],
   [
    "Paper: Chinchilla",
    "First pass: title, abstract, figures, conclusion. Done when you can say what most models were doing wrong.",
    "https://arxiv.org/abs/2203.15556"
   ],
   [
    "Paper: DeepSeek-R1",
    "First pass: title, abstract, figures, conclusion. Done when you can say what the reward was.",
    "https://arxiv.org/abs/2501.12948"
   ],
   [
    "Paper: Distilling a neural network",
    "First pass: title, abstract, figures, conclusion. Done when you can say why soft answers teach more than right answers.",
    "https://arxiv.org/abs/1503.02531"
   ],
   [
    "Paper: GPTQ",
    "First pass: title, abstract, figures, conclusion. Done when you can say why plain rounding isn't enough.",
    "https://arxiv.org/abs/2210.17323"
   ],
   [
    "Paper: PagedAttention, the idea behind vLLM",
    "First pass: title, abstract, figures, conclusion. Done when you can explain it using a computer's memory pages.",
    "https://arxiv.org/abs/2309.06180"
   ],
   [
    "Paper: Vision Transformer",
    "First pass: title, abstract, figures, conclusion. Done when you can say how a picture becomes tokens.",
    "https://arxiv.org/abs/2010.11929"
   ],
   [
    "Paper: CLIP",
    "First pass: title, abstract, figures, conclusion. Done when you can say how it labels things it was never trained to label.",
    "https://arxiv.org/abs/2103.00020"
   ],
   [
    "Paper: RT-2, a robot that reads the web",
    "First pass: title, abstract, figures, conclusion. Done when you can say how a movement becomes a token.",
    "https://arxiv.org/abs/2307.15818"
   ],
   [
    "Paper: OpenVLA",
    "First pass: title, abstract, figures, conclusion. Done when you can say which part you'd shrink first, and what might break.",
    "https://arxiv.org/abs/2406.09246"
   ]
  ]
 },
 "tinydb": {
  "track": "proj",
  "name": "Build a small database in C",
  "goal": "A database that saves to disk and finds rows with a B-tree, written by you.",
  "res": [
   [
    "Main",
    "Let's Build a Simple Database",
    "https://cstack.github.io/db_tutorial/",
    "Free, in C, one small piece at a time"
   ]
  ],
  "steps": [
   [
    "Make a prompt that listens",
    "Part 1. Done when .exit closes it and anything else gets a clear reply.",
    "https://cstack.github.io/db_tutorial/parts/part1.html"
   ],
   [
    "Understand insert and select",
    "Part 2. Done when it recognises both, even though neither does anything yet.",
    "https://cstack.github.io/db_tutorial/parts/part2.html"
   ],
   [
    "Keep rows in memory",
    "Part 3. Done when you can add two rows and print them back.",
    "https://cstack.github.io/db_tutorial/parts/part3.html"
   ],
   [
    "Test it, and find your first bugs",
    "Part 4. Done when a name that's too long gets an error instead of a crash.",
    "https://cstack.github.io/db_tutorial/parts/part4.html"
   ],
   [
    "Save it to disk",
    "Part 5. Done when your rows are still there after you close it.",
    "https://cstack.github.io/db_tutorial/parts/part5.html"
   ],
   [
    "Add a cursor",
    "Part 6. Done when you can say why the rest of the code no longer cares where rows live.",
    "https://cstack.github.io/db_tutorial/parts/part6.html"
   ],
   [
    "Draw a B-tree on paper",
    "Part 7, no code. Done when you've added ten numbers and split a node by hand.",
    "https://cstack.github.io/db_tutorial/parts/part7.html"
   ],
   [
    "Store rows in a leaf",
    "Part 8. Done when you can say what every byte at the start of a page is for.",
    "https://cstack.github.io/db_tutorial/parts/part8.html"
   ],
   [
    "Keep rows sorted, refuse repeats",
    "Part 9. Done when the same id twice gives an error.",
    "https://cstack.github.io/db_tutorial/parts/part9.html"
   ],
   [
    "Split a full leaf",
    "Part 10. Done when row 14 no longer breaks it.",
    "https://cstack.github.io/db_tutorial/parts/part10.html"
   ],
   [
    "Search the tree",
    "Part 11. Done when it finds a row by walking down, not by reading everything.",
    "https://cstack.github.io/db_tutorial/parts/part11.html"
   ],
   [
    "Read across many leaves",
    "Part 12. Done when select prints every row in order.",
    "https://cstack.github.io/db_tutorial/parts/part12.html"
   ],
   [
    "Time it against reading everything",
    "Your own experiment. Done when you have a chart of rows against time.",
    ""
   ],
   [
    "Explain what a database really does",
    "Two minutes, from typing insert to bytes on disk. Record it.",
    ""
   ]
  ]
 },
 "opensource": {
  "track": "proj",
  "name": "Your first open-source fix",
  "goal": "One change of yours, accepted into a project other people use.",
  "res": [
   [
    "Guide",
    "How to contribute",
    "https://opensource.guide/how-to-contribute/",
    "Start here"
   ],
   [
    "Find",
    "Good First Issue",
    "https://goodfirstissue.dev/",
    "Small jobs that welcome beginners"
   ]
  ],
  "steps": [
   [
    "Read a stranger's pull request",
    "Pick a merged one. Done when you've written what it changes and one question you'd ask.",
    "https://github.com/fastapi/fastapi/pulls?q=is%3Apr+is%3Amerged"
   ],
   [
    "Practise the whole loop once",
    "A repo made for practising. Done when your name is in it.",
    "https://github.com/firstcontributions/first-contributions"
   ],
   [
    "Choose a project you already use",
    "Done when you've picked one where people replied this month.",
    "https://goodfirstissue.dev/"
   ],
   [
    "Run its tests on your machine",
    "Done when they pass before you've changed anything.",
    "https://opensource.guide/how-to-contribute/"
   ],
   [
    "Find one small thing to fix",
    "A confusing line in the docs counts. Done when you can show the problem to someone.",
    "https://goodfirstissue.dev/"
   ],
   [
    "Fix it, with a test",
    "Done when the test fails without your change and passes with it.",
    ""
   ],
   [
    "Send it and explain why",
    "Short and friendly: the problem, the fix, how you checked. Done when it's open.",
    "https://docs.github.com/en/pull-requests/collaborating-with-pull-requests"
   ],
   [
    "Answer the review",
    "Done when every comment has a reply or a change.",
    "https://google.github.io/eng-practices/review/reviewer/looking-for.html"
   ]
  ]
 }
});
