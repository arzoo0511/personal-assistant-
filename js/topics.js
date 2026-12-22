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
    "What an eval is",
    "Dataset, task, scorer, aggregate; trace and transcript vocabulary; why vibes fail",
    "https://www.youtube.com/watch?v=3rlYBCDK0K4"
   ],
   [
    "Logging and viewing traces (inputs, outputs, tool calls, retrievals) with Langfuse",
    "LangSmith or MLflow tracing",
    "https://langfuse.com/docs/observability/overview"
   ],
   [
    "Error analysis",
    "Sample 20-50 traces, open coding, axial coding into a failure taxonomy, record the first failure per trace",
    "https://hamel.dev/blog/posts/field-guide/"
   ],
   [
    "Build a golden dataset from real traces plus bug and support issues (start with 20-50 tasks)",
    "",
    "https://hamel.dev/blog/posts/evals-faq/"
   ],
   [
    "Code-based graders",
    "Exact and regex match, JSON or schema validation, tool-call and state assertions, unit-test style checks",
    "https://www.promptfoo.dev/docs/intro/"
   ],
   [
    "Binary pass/fail vs 1-5 scales; a labeling rubric; label a small set yourself",
    "",
    "https://hamel.dev/blog/posts/evals-faq/"
   ],
   [
    "Synthetic test data via dimensions and tuples, and its limits",
    "",
    "https://hamel.dev/blog/posts/evals-faq/"
   ],
   [
    "Classic metrics literacy",
    "Perplexity, exact match, BLEU, ROUGE, BERTScore and why they fail for open-ended output; public benchmarks (MMLU, SWE-bench) vs your own eval",
    "https://huggingface.co/learn/llm-course/chapter7/5"
   ],
   [
    "Dataset hygiene",
    "Train/dev/test split of labeled examples, contamination, label disagreement between humans",
    "https://hamel.dev/blog/posts/evals/"
   ],
   [
    "LLM-as-judge",
    "One judge per failure mode, binary rubric, few-shot examples, reasoning then verdict, an 'Unknown' option",
    "https://hamel.dev/blog/posts/llm-judge/"
   ],
   [
    "Judge calibration",
    "Label 100-200 cases, true positive and true negative rates, confusion matrix, inspect disagreements, iterate on a dev set, report on a held-out test set",
    "https://hamel.dev/blog/posts/llm-judge/"
   ],
   [
    "Judge biases",
    "Position, verbosity and self-preference bias; mitigations (swap order, pairwise, multi-judge consensus)",
    "https://hamel.dev/blog/posts/llm-judge/"
   ],
   [
    "Pairwise and comparative evaluation and ranking (Elo or Bradley-Terry style",
    "Chatbot Arena concept)",
    "https://langfuse.com/docs/evaluation/overview"
   ],
   [
    "RAG evals split into retrieval (recall@k, precision@k, MRR, nDCG",
    "Hit rate) and generation (faithfulness, answer relevance, context relevance) with RAGAS or DeepEval",
    "https://docs.ragas.io/en/stable/"
   ],
   [
    "Regression-testing prompts and models in CI",
    "Fixed eval set per pull request, thresholds, cost and latency budgets, Promptfoo, DeepEval or pytest-style harness",
    "https://www.promptfoo.dev/docs/intro/"
   ],
   [
    "Offline vs online evals",
    "Production trace sampling, user-feedback signals, drift, periodic re-analysis cadence",
    "https://langfuse.com/docs/evaluation/overview"
   ],
   [
    "Agent evals",
    "Trajectory and transcript review, outcome grading, tool-use correctness, multi-turn simulation, pass@k vs pass^k, handling non-determinism",
    "https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents"
   ],
   [
    "Eval harness operations",
    "Isolated trials, saturation, capability vs regression suites, versioning datasets and prompts",
    "https://inspect.aisi.org.uk/"
   ],
   [
    "Tell the story",
    "Eval-driven development, stakeholder dashboard, connecting evals to product metrics",
    ""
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
    "Definitions",
    "LLM call vs workflow vs agent; the autonomy spectrum",
    "https://huggingface.co/learn/agents-course/unit1/what-are-agents"
   ],
   [
    "The agent loop",
    "Observe, think, act (tool), observe until done; the ReAct pattern",
    "https://huggingface.co/learn/agents-course/unit1/agent-steps-and-structure"
   ],
   [
    "Simplest-first rule",
    "Do not build an agent if a single prompt or workflow suffices",
    "https://www.anthropic.com/engineering/building-effective-agents"
   ],
   [
    "Prompt chaining and routing implemented in plain code",
    "",
    "https://www.anthropic.com/engineering/building-effective-agents"
   ],
   [
    "Tool use as the agent's actions",
    "",
    "https://huggingface.co/learn/agents-course/unit1/tools"
   ],
   [
    "Stopping conditions",
    "Max turns, token and cost budgets, timeouts",
    "https://huggingface.co/learn/agents-course/unit1/dummy-agent-library"
   ],
   [
    "Short-term memory as message history; basics of long-term memory (files, vector store)",
    "",
    "https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents"
   ],
   [
    "MCP basics",
    "The N x M integration problem, host, client and server roles, JSON-RPC",
    "https://huggingface.co/learn/mcp-course/unit1/key-concepts"
   ],
   [
    "Remaining workflow patterns",
    "Parallelization (sectioning, voting), orchestrator-workers, evaluator-optimizer",
    "https://www.anthropic.com/engineering/building-effective-agents"
   ],
   [
    "Planning and task decomposition; todo or plan tools; reflection and self-critique",
    "",
    "https://www.youtube.com/watch?v=Ml_fp9XkB8Y"
   ],
   [
    "Context engineering for long-running agents",
    "Compaction, tool-result clearing, just-in-time retrieval, sub-agents for isolation, note-taking files",
    "https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents"
   ],
   [
    "Human-in-the-loop",
    "Approval gates for risky actions, interrupts, escalation",
    "https://docs.langchain.com/oss/python/langgraph/overview"
   ],
   [
    "Guardrails",
    "Input and output validators, permission scopes, sandboxed code execution, prompt injection defences (never treat tool or retrieved content as instructions)",
    "https://genai.owasp.org/llm-top-10/"
   ],
   [
    "MCP primitives",
    "Tools, resources, prompts; client features such as elicitation (sampling, roots and logging are deprecated in the 2026-07-28 spec)",
    "https://huggingface.co/learn/mcp-course/unit1/capabilities"
   ],
   [
    "MCP transports",
    "Stdio for local servers and Streamable HTTP for remote; HTTP+SSE is deprecated",
    "https://huggingface.co/learn/mcp-course/unit1/communication-protocol"
   ],
   [
    "Build a simple MCP server (Python FastMCP or TypeScript SDK) with good tool schemas",
    "Connect it from a client, test with MCP Inspector",
    "https://modelcontextprotocol.io/docs/develop/build-server"
   ],
   [
    "MCP auth basics",
    "OAuth 2.1, protected-resource metadata, Client ID Metadata Documents, iss validation",
    "https://modelcontextprotocol.io/docs/tutorials/security/authorization"
   ],
   [
    "Agent SDKs",
    "OpenAI Agents SDK (agents, handoffs, guardrails, tracing), Claude Agent SDK, LangGraph; choose by control needs",
    "https://code.claude.com/docs/en/agent-sdk/overview"
   ],
   [
    "Agent evaluation",
    "Task success rate, trajectory and tool-call correctness, cost and step counts, LLM judge, regression sets, tracing",
    "https://huggingface.co/learn/agents-course/bonus-unit2/what-is-agent-observability-and-evaluation"
   ],
   [
    "Failure modes",
    "Infinite loops, wrong tool, error compounding, context bloat, runaway cost",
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
    "Interview framework",
    "Functional and non-functional requirements, back-of-envelope estimation (QPS, storage, bandwidth)",
    "https://www.hellointerview.com/learn/system-design/in-a-hurry/delivery"
   ],
   [
    "Client-server, DNS, CDN, load balancers (L4 vs L7)",
    "",
    "https://www.youtube.com/watch?v=27r4Bzuj5NQ"
   ],
   [
    "SQL vs NoSQL choice; key-value, document, wide-column and graph stores",
    "",
    "https://www.hellointerview.com/learn/system-design/core-concepts/data-modeling"
   ],
   [
    "Caching basics",
    "Cache-aside, write-through, eviction (LRU, LFU)",
    "https://www.youtube.com/watch?v=1NngTUYPdpI"
   ],
   [
    "API design as part of system design (REST vs gRPC)",
    "",
    "https://www.youtube.com/watch?v=DQ57zYedMdQ"
   ],
   [
    "Latency numbers, availability and nines",
    "",
    "https://github.com/donnemartin/system-design-primer"
   ],
   [
    "Message queues vs pub/sub",
    "",
    "https://www.youtube.com/watch?v=1ISRd0bS714"
   ],
   [
    "Scaling reads and writes",
    "Replication, sharding, consistent hashing, hot keys",
    "https://www.youtube.com/watch?v=L521gizea4s"
   ],
   [
    "Rate limiter design (token bucket, sliding window)",
    "",
    "https://www.hellointerview.com/learn/system-design/problem-breakdowns/distributed-rate-limiter"
   ],
   [
    "Classic designs",
    "URL shortener, news feed, chat, notification system, file storage, search autocomplete",
    "https://www.youtube.com/playlist?list=PL5q3E8eRUieWtYLmRU3z94-vGRcwKr9tM"
   ],
   [
    "CAP and PACELC and consistency model choice",
    "",
    "https://www.hellointerview.com/learn/system-design/core-concepts/cap-theorem"
   ],
   [
    "RAG architecture",
    "Ingestion and chunking, embeddings, vector DB, hybrid (BM25 plus vector) retrieval, reranking, citation, freshness and update pipeline",
    "https://eugeneyan.com/writing/llm-patterns/"
   ],
   [
    "LLM gateway",
    "Provider routing and fallback, retries, timeouts, token-aware per-tenant rate limits, quotas",
    "https://huyenchip.com/2024/07/25/genai-platform.html"
   ],
   [
    "Caching for LLMs",
    "Exact response cache, semantic cache, provider prompt or prefix caching",
    "https://platform.claude.com/docs/en/build-with-claude/prompt-caching"
   ],
   [
    "Cost control",
    "Model routing (small vs large), context trimming, batching, budgets and alerts, token accounting",
    "https://huyenchip.com/2024/07/25/genai-platform.html"
   ],
   [
    "Streaming to clients",
    "SSE or WebSocket, time to first token vs total latency, cancellation",
    "https://hpbn.co/server-sent-events-sse/"
   ],
   [
    "Long-running agent jobs",
    "Queue, worker and durable state, job status polling or webhooks, checkpointing, idempotent tool calls, concurrency caps",
    "https://docs.temporal.io/evaluate/why-temporal"
   ],
   [
    "Evals and observability in the design",
    "Offline golden sets, online sampling, LLM-as-judge, tracing, regression gates in CI",
    "https://huyenchip.com/2024/07/25/genai-platform.html"
   ],
   [
    "Safety",
    "Guardrails, PII redaction, prompt injection, tool permission boundaries, multi-tenant isolation",
    "https://genai.owasp.org/llm-top-10/"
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
    "Perceptron and neuron, MLP, activation functions (ReLU, GELU, sigmoid saturation)",
    "",
    "https://playground.tensorflow.org/"
   ],
   [
    "Loss functions",
    "MSE, cross-entropy, softmax numerical stability",
    "https://www.youtube.com/watch?v=pdqofxJeBN8"
   ],
   [
    "Backpropagation by hand on a small computation graph (micrograd)",
    "",
    "https://www.youtube.com/watch?v=VMj-3S1tku0"
   ],
   [
    "Gradient descent family",
    "SGD, momentum, Adam and AdamW; learning-rate schedules and warmup",
    "https://www.youtube.com/watch?v=dyNGd06MWn4"
   ],
   [
    "Train/dev/test discipline and overfitting a single batch as a sanity check",
    "",
    "https://karpathy.github.io/2019/04/25/recipe/"
   ],
   [
    "Weight initialization and vanishing or exploding gradients",
    "",
    "https://udlbook.github.io/udlbook/"
   ],
   [
    "Math needed",
    "Matrix multiplication shapes, chain rule, softmax and log",
    "https://d2l.ai/chapter_preliminaries/index.html"
   ],
   [
    "Regularization",
    "Dropout, weight decay, early stopping, data augmentation",
    "https://www.youtube.com/watch?v=dyNGd06MWn4"
   ],
   [
    "Batch norm vs layer norm; reading activation and gradient histograms",
    "",
    "https://cs231n.github.io/neural-networks-2/"
   ],
   [
    "CNNs: convolution, padding and stride, pooling, ResNet skip connections",
    "Transfer learning from pretrained backbones",
    "https://poloclub.github.io/cnn-explainer/"
   ],
   [
    "Sequence models",
    "RNN and LSTM basics and why they gave way to attention",
    "https://www.youtube.com/watch?v=kG2lAPBF7zA"
   ],
   [
    "Attention and the transformer block",
    "Self-attention, multi-head, positional encoding, causal masking, KV-cache idea",
    "https://www.youtube.com/watch?v=RQowiOF_FvQ"
   ],
   [
    "Tokenization (BPE) and embeddings",
    "",
    "https://huggingface.co/learn/llm-course/chapter6/5"
   ],
   [
    "Fine-tuning vs feature extraction; parameter-efficient fine-tuning (LoRA)",
    "",
    "https://huggingface.co/learn/smol-course/unit1/3a"
   ],
   [
    "Debugging training",
    "Loss not decreasing, NaNs, train/val gap, learning-rate sweeps",
    "https://karpathy.github.io/2019/04/25/recipe/"
   ],
   [
    "Evaluation for deep learning",
    "Perplexity, task metrics, error analysis, data-centric fixes",
    "https://cs231n.github.io/neural-networks-3/"
   ],
   [
    "Tensors",
    "Creation, dtype, device, shapes, broadcasting, indexing, view vs reshape",
    "https://www.learnpytorch.io/00_pytorch_fundamentals/"
   ],
   [
    "Autograd",
    "Requires_grad, backward(), gradient accumulation, no_grad and inference_mode, detach",
    "https://docs.pytorch.org/tutorials/beginner/basics/autogradqs_tutorial.html"
   ],
   [
    "Nn.Module, nn.Linear, activations, nn.Sequential; parameters and state_dict",
    "",
    "https://docs.pytorch.org/tutorials/beginner/basics/buildmodel_tutorial.html"
   ],
   [
    "Dataset and DataLoader",
    "Batching, shuffling, num_workers, collate_fn, transforms",
    "https://docs.pytorch.org/tutorials/beginner/basics/data_tutorial.html"
   ],
   [
    "The canonical training loop",
    "Zero_grad, forward, loss, backward, optimizer.step, scheduler.step",
    "https://www.learnpytorch.io/01_pytorch_workflow/"
   ],
   [
    "Saving and loading state_dict and checkpoints (resume optimizer state)",
    "",
    "https://docs.pytorch.org/tutorials/beginner/basics/saveloadrun_tutorial.html"
   ],
   [
    "Train vs eval mode (dropout and BatchNorm behavior) and the validation loop",
    "",
    "https://www.learnpytorch.io/02_pytorch_classification/"
   ],
   [
    "GPU use",
    ".to(device), pinned memory, non_blocking, debugging CUDA out-of-memory errors",
    "https://www.learnpytorch.io/00_pytorch_fundamentals/"
   ],
   [
    "Mixed precision",
    "Torch.autocast, GradScaler vs bf16",
    "https://docs.pytorch.org/tutorials/recipes/recipes/amp_recipe.html"
   ],
   [
    "Gradient accumulation, gradient clipping, learning-rate schedulers",
    "",
    "https://docs.pytorch.org/tutorials/recipes/recipes/tuning_guide.html"
   ],
   [
    "Implementing a CNN and a transformer block with nn.Module; custom Dataset for images and text",
    "",
    "https://www.learnpytorch.io/03_pytorch_computer_vision/"
   ],
   [
    "Fine-tuning a pretrained model (torchvision or Hugging Face Transformers) with frozen layers",
    "",
    "https://www.learnpytorch.io/06_pytorch_transfer_learning/"
   ],
   [
    "Torch.compile",
    "What it speeds up, graph breaks, dynamic shapes, recompilation, mode options",
    "https://docs.pytorch.org/tutorials/intermediate/torch_compile_tutorial.html"
   ],
   [
    "Profiling with torch.profiler and finding data-loader vs GPU bottlenecks",
    "",
    "https://docs.pytorch.org/tutorials/recipes/recipes/profiler_recipe.html"
   ],
   [
    "Reproducibility",
    "Seeds and deterministic algorithms",
    "https://docs.pytorch.org/docs/stable/notes/randomness.html"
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
    "https://fpcv.cs.columbia.edu/",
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
    "Image as an array",
    "Pixel formats, color spaces (BGR, RGB, HSV, gray), dtype, resolution",
    "https://docs.opencv.org/4.x/d3/df2/tutorial_py_basic_ops.html"
   ],
   [
    "Image formation",
    "Pinhole model, focal length, field of view, lens distortion",
    "https://www.youtube.com/playlist?list=PL2zRqk16wsdr9X5rgF-d0pkzPdkHZ4KiT"
   ],
   [
    "Filtering",
    "Convolution, Gaussian and median blur, sharpening, morphological operations",
    "https://setosa.io/ev/image-kernels/"
   ],
   [
    "Thresholding and histogram equalization (Otsu, adaptive)",
    "",
    "https://docs.opencv.org/4.x/d7/d4d/tutorial_py_thresholding.html"
   ],
   [
    "Edges and gradients",
    "Sobel, Canny; lines and circles via Hough",
    "https://docs.opencv.org/4.x/da/d22/tutorial_py_canny.html"
   ],
   [
    "Contours, connected components, moments",
    "",
    "https://docs.opencv.org/4.x/d3/d05/tutorial_py_table_of_contents_contours.html"
   ],
   [
    "Video I/O and camera capture (V4L2, GStreamer pipelines, CSI vs USB)",
    "",
    "https://docs.opencv.org/4.x/dd/d43/tutorial_py_video_display.html"
   ],
   [
    "OpenCV workflow in Python and C++",
    "Cv::Mat, ROI, drawing, VideoCapture",
    "https://opencv.org/free-opencv-course"
   ],
   [
    "NumPy vectorization for images",
    "",
    "https://numpy.org/doc/stable/user/basics.broadcasting.html"
   ],
   [
    "Classification basics",
    "Loss, SGD, backprop, overfitting, train/val/test splits",
    "https://www.youtube.com/watch?v=pdqofxJeBN8"
   ],
   [
    "CNN essentials",
    "Convolution, pooling, ResNet, MobileNet and EfficientNet, transfer learning and fine-tuning",
    "https://poloclub.github.io/cnn-explainer/"
   ],
   [
    "Object detection concepts",
    "Anchors vs anchor-free, IoU, non-maximum suppression, NMS-free heads in recent YOLO versions",
    "https://www.youtube.com/watch?v=PTypu6GqEd4"
   ],
   [
    "YOLO workflow with Ultralytics",
    "Train on custom data, predict, track, val, export",
    "https://docs.ultralytics.com/quickstart/"
   ],
   [
    "Metrics",
    "IoU, precision and recall, AP, mAP@0.5 and mAP@0.5:0.95, confusion matrix, latency and FPS",
    "https://docs.ultralytics.com/guides/yolo-performance-metrics/"
   ],
   [
    "Segmentation",
    "Semantic vs instance vs panoptic, mask IoU, U-Net and Mask R-CNN ideas, SAM-type promptable segmentation",
    "https://docs.ultralytics.com/tasks/segment/"
   ],
   [
    "Datasets and annotation",
    "COCO and YOLO label formats, labeling tools (CVAT, Label Studio, Roboflow), augmentation, class balance, train/val leakage",
    "https://roboflow.com/annotate"
   ],
   [
    "Camera calibration",
    "Intrinsics and extrinsics, checkerboard or ChArUco, cv::calibrateCamera, undistort, reprojection error",
    "https://www.youtube.com/watch?v=GUbWsXU1mac"
   ],
   [
    "Features and matching",
    "ORB and SIFT, RANSAC, homography, essential matrix, PnP, AprilTag and ArUco pose",
    "https://huggingface.co/learn/computer-vision-course/unit1/feature-extraction/feature-matching"
   ],
   [
    "Stereo and depth basics",
    "Epipolar geometry, disparity, depth from baseline and focal length, depth cameras (RealSense, OAK), point clouds with PCL or Open3D",
    "https://www.youtube.com/watch?v=hUVyDabn1Mg"
   ],
   [
    "Deployment pipeline",
    "PyTorch to ONNX (opset, dynamic axes), ONNX Runtime, TensorRT FP16 and INT8 with calibration, trtexec, rebuild engines per device and TensorRT version",
    "https://docs.ultralytics.com/modes/export/"
   ],
   [
    "Jetson stack",
    "JetPack contents, power modes and Super Mode, tegrastats, jetson-inference, DeepStream and GStreamer pipelines, VPI; pin one JetPack version and check compatibility for your board",
    "https://docs.ultralytics.com/guides/nvidia-jetson/"
   ],
   [
    "Tracking basics (SORT, ByteTrack, Kalman filter) and pose estimation",
    "",
    "https://docs.ultralytics.com/modes/track/"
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
    "IAM roles vs users, least-privilege policies, MFA, root account hygiene",
    "",
    "https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html"
   ],
   [
    "S3 buckets, bucket policies, presigned URLs, versioning",
    "",
    "https://docs.aws.amazon.com/AmazonS3/latest/userguide/GetStartedWithS3.html"
   ],
   [
    "EC2 basics, instance types, key pairs, security groups",
    "",
    "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EC2_GetStarted.html"
   ],
   [
    "VPC: subnets, route tables, NAT gateway, VPC endpoints",
    "",
    "https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html"
   ],
   [
    "Lambda and API Gateway basics",
    "",
    "https://docs.aws.amazon.com/lambda/latest/dg/getting-started.html"
   ],
   [
    "CloudWatch Logs, billing alarms and AWS Budgets",
    "",
    "https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html"
   ],
   [
    "AWS CLI and boto3",
    "",
    "https://docs.aws.amazon.com/boto3/latest/guide/quickstart.html"
   ],
   [
    "Certification path",
    "Cloud Practitioner (CLF-C02), then AI Practitioner (AIF-C01), then Solutions Architect Associate (SAA-C03)",
    "https://skillbuilder.aws/learn"
   ],
   [
    "Amazon Bedrock",
    "Model access, InvokeModel vs Converse API, streaming, inference profiles",
    "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html"
   ],
   [
    "Bedrock Knowledge Bases (RAG) with a vector store (OpenSearch Serverless, pgvector on Aurora",
    "Or S3 Vectors)",
    "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html"
   ],
   [
    "Bedrock Agents and AgentCore",
    "Tools and action groups",
    "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/what-is-bedrock-agentcore.html"
   ],
   [
    "Bedrock Guardrails",
    "Content filters, PII, denied topics",
    "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html"
   ],
   [
    "Prompt management, evaluation of foundation models",
    "Model cost (on-demand vs provisioned throughput vs batch inference)",
    "https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html"
   ],
   [
    "SageMaker AI",
    "Endpoints, JumpStart, training jobs, model registry (conceptual)",
    "https://docs.aws.amazon.com/sagemaker/latest/dg/whatis.html"
   ],
   [
    "ECS with Fargate or App Runner to run containerised LLM apps; ECR",
    "",
    "https://docs.aws.amazon.com/AmazonECS/latest/developerguide/getting-started-fargate.html"
   ],
   [
    "Secrets Manager and SSM Parameter Store for API keys",
    "",
    "https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html"
   ],
   [
    "DynamoDB, RDS and Aurora basics, SQS, SNS, EventBridge, Step Functions",
    "",
    "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/GettingStartedDynamoDB.html"
   ],
   [
    "CloudWatch metrics, logs and alarms for Bedrock invocations; CloudTrail",
    "",
    "https://docs.aws.amazon.com/bedrock/latest/userguide/monitoring.html"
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
    "Logs vs metrics vs traces; structured JSON logging with correlation or request IDs",
    "",
    "https://opentelemetry.io/docs/concepts/observability-primer/"
   ],
   [
    "Golden signals",
    "Latency, traffic, errors, saturation; percentiles p50, p95, p99",
    "https://sre.google/sre-book/monitoring-distributed-systems/"
   ],
   [
    "Health checks; cloud-native tools (CloudWatch, Azure Monitor and Application Insights",
    "Cloud Logging and Monitoring)",
    "https://sre.google/workbook/monitoring/"
   ],
   [
    "Alerting basics",
    "Thresholds, severity, avoiding alert fatigue",
    "https://sre.google/workbook/alerting-on-slos/"
   ],
   [
    "Basic dashboards",
    "Request rate, error rate and latency panels for one service",
    "https://grafana.com/tutorials/grafana-fundamentals/"
   ],
   [
    "OpenTelemetry",
    "SDK, spans, attributes, context propagation, exporters, OTel Collector, OTLP",
    "https://opentelemetry.io/docs/languages/python/getting-started/"
   ],
   [
    "Prometheus",
    "Scrape model, counters, gauges, histograms, PromQL basics; Grafana dashboards and alerting",
    "https://www.youtube.com/watch?v=h4Sl21AKiDg"
   ],
   [
    "SLI, SLO and error budget definitions for an LLM API (p95 latency, success rate",
    "Time to first token)",
    "https://sre.google/workbook/implementing-slos/"
   ],
   [
    "LLM trace anatomy",
    "Root span, retrieval span, LLM span, tool span; session and user IDs",
    "https://langfuse.com/docs/observability/data-model"
   ],
   [
    "Per-call tracking",
    "Latency, time to first token, input, output and cached tokens, cost (tokens x price), error type and rate, finish reason, model and prompt version",
    "https://langfuse.com/docs/observability/overview"
   ],
   [
    "Langfuse or Phoenix instrumentation",
    "Traces, sessions, scores, prompt management, datasets",
    "https://langfuse.com/docs/observability/get-started"
   ],
   [
    "Evals in monitoring",
    "LLM-as-judge, groundedness and relevance, offline datasets in CI plus online sampling in production, user feedback scores",
    "https://langfuse.com/docs/evaluation/overview"
   ],
   [
    "Cost dashboards and budget alerts per user or feature; rate-limit and 429 monitoring",
    "",
    "https://langfuse.com/docs/observability/features/token-and-cost-tracking"
   ],
   [
    "Safety signals",
    "Guardrail triggers, PII, prompt-injection flags",
    "https://langfuse.com/docs/security-and-guardrails"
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
    "Cluster architecture",
    "Control plane, nodes, kubelet, etcd (conceptual)",
    "https://www.youtube.com/watch?v=s_o8dwzRlu4"
   ],
   [
    "Kubectl get, describe, logs, exec, apply; minikube or kind setup",
    "",
    "https://kubernetes.io/docs/tutorials/kubernetes-basics/"
   ],
   [
    "Pods and YAML manifests",
    "",
    "https://kubernetes.io/docs/concepts/workloads/pods/"
   ],
   [
    "Deployments, ReplicaSets, rolling updates and rollbacks",
    "",
    "https://kubernetes.io/docs/tutorials/kubernetes-basics/update/update-intro/"
   ],
   [
    "Services",
    "ClusterIP, NodePort, LoadBalancer",
    "https://kubernetes.io/docs/tutorials/kubernetes-basics/expose/expose-intro/"
   ],
   [
    "Namespaces and labels with selectors",
    "",
    "https://kubernetes.io/docs/concepts/overview/working-with-objects/labels/"
   ],
   [
    "ConfigMaps and Secrets (environment variables, volume mounts)",
    "",
    "https://kubernetes.io/docs/concepts/configuration/configmap/"
   ],
   [
    "Resource requests and limits; HPA autoscaling",
    "",
    "https://kubernetes.io/docs/tasks/run-application/horizontal-pod-autoscale-walkthrough/"
   ],
   [
    "Liveness, readiness and startup probes",
    "",
    "https://kubernetes.io/docs/tasks/configure-pod-container/configure-liveness-readiness-startup-probes/"
   ],
   [
    "Ingress and Gateway API basics",
    "",
    "https://kubernetes.io/docs/concepts/services-networking/gateway/"
   ],
   [
    "PersistentVolumes and PersistentVolumeClaims",
    "",
    "https://kubernetes.io/docs/concepts/storage/persistent-volumes/"
   ],
   [
    "Jobs and CronJobs (batch embedding and ingestion)",
    "",
    "https://kubernetes.io/docs/concepts/workloads/controllers/job/"
   ],
   [
    "Helm charts basics and Kustomize",
    "",
    "https://helm.sh/docs/intro/quickstart/"
   ],
   [
    "Debugging",
    "CrashLoopBackOff, ImagePullBackOff, OOMKilled, events",
    "https://kubernetes.io/docs/tasks/debug/debug-application/"
   ],
   [
    "Managed Kubernetes",
    "EKS, AKS, GKE",
    "https://docs.aws.amazon.com/eks/latest/userguide/what-is-eks.html"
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
    "Transformer inference anatomy",
    "Prefill vs decode, compute-bound vs memory-bound",
    "https://kipp.ly/transformer-inference-arithmetic/"
   ],
   [
    "Latency metrics",
    "TTFT, ITL or TPOT, end-to-end latency, throughput (tokens per second), p50 and p99, goodput",
    "https://www.youtube.com/watch?v=EfM546A79aM"
   ],
   [
    "KV cache",
    "What it stores, memory formula (layers x heads x dim x seq x batch x bytes), why long context is expensive",
    "https://magazine.sebastianraschka.com/p/coding-the-kv-cache-in-llms"
   ],
   [
    "GPU memory budgeting",
    "Weights vs KV cache vs activations; precision sizes (FP16, BF16, INT8, INT4)",
    "https://jax-ml.github.io/scaling-book/inference/"
   ],
   [
    "Calling hosted APIs efficiently",
    "Streaming, max_tokens, caching, batching APIs",
    "https://platform.claude.com/docs/en/build-with-claude/batch-processing"
   ],
   [
    "Run a model locally with Ollama or llama.cpp using a GGUF file",
    "",
    "https://github.com/ollama/ollama"
   ],
   [
    "VLLM: vllm serve, the OpenAI-compatible endpoint, key flags (max-model-len",
    "Gpu-memory-utilization, tensor-parallel-size)",
    "https://docs.vllm.ai/en/latest/getting_started/quickstart/"
   ],
   [
    "PagedAttention and continuous batching",
    "Why they raise throughput",
    "https://www.youtube.com/watch?v=6uPnLkCiy5g"
   ],
   [
    "Automatic prefix caching and chunked prefill",
    "",
    "https://docs.vllm.ai/en/latest/features/automatic_prefix_caching/"
   ],
   [
    "Quantization",
    "GGUF vs AWQ vs GPTQ vs FP8, calibration, accuracy vs memory trade-off; validate with your own evals on the quantized model",
    "https://www.youtube.com/watch?v=Qg_3N8pdK9s"
   ],
   [
    "Speculative decoding",
    "Draft model, acceptance rate, when it helps (low batch, latency-bound)",
    "https://docs.vllm.ai/en/latest/features/speculative_decoding/"
   ],
   [
    "Benchmarking",
    "Vllm bench serve, load tests with realistic prompt and output length distributions, find the saturation point",
    "https://docs.vllm.ai/en/latest/benchmarking/cli/"
   ],
   [
    "Parallelism basics",
    "Tensor vs pipeline parallelism and when a model must be sharded",
    "https://www.youtube.com/watch?v=SzpOcwdIL0Y"
   ],
   [
    "Alternatives and fit",
    "TGI, SGLang, llama.cpp, Triton or TensorRT-LLM, managed endpoints; choose by hardware and workload",
    "https://huggingface.co/docs/transformers/llm_tutorial_optimization"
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
    "Descriptive statistics",
    "Mean, median, variance, quantiles, skew, outliers, robust summaries",
    "https://allendowney.github.io/ThinkStats/chap01.html"
   ],
   [
    "Probability basics",
    "Conditional probability, Bayes' rule, independence, expectation",
    "https://seeing-theory.brown.edu/"
   ],
   [
    "Core distributions",
    "Bernoulli, binomial, Poisson, normal, exponential, uniform, and when each applies",
    "https://allendowney.github.io/ThinkStats/chap05.html"
   ],
   [
    "Law of large numbers and central limit theorem",
    "",
    "https://seeing-theory.brown.edu/"
   ],
   [
    "Sampling, bias types (selection, survivorship), correlation vs causation, Simpson's paradox",
    "",
    "https://matheusfacure.github.io/python-causality-handbook/landing-page.html"
   ],
   [
    "Visual EDA",
    "Histograms, box plots, scatter plots, q-q plots",
    "https://allendowney.github.io/ThinkStats/chap02.html"
   ],
   [
    "Standard error and confidence intervals",
    "Meaning and common misreadings",
    "https://allendowney.github.io/ThinkStats/chap08.html"
   ],
   [
    "Hypothesis testing",
    "Null and alternative, p-value meaning, Type I and II errors, one- vs two-sided",
    "https://allendowney.github.io/ThinkStats/chap09.html"
   ],
   [
    "Z and t tests, two-proportion test, chi-square test",
    "Mann-Whitney (non-parametric) and when to choose each",
    "https://www.youtube.com/playlist?list=PLblh5JKOoLUK0FLuzwntyYI10UQFUhsY9"
   ],
   [
    "Statistical power, effect size, sample-size calculation",
    "",
    "https://www.evanmiller.org/ab-testing/sample-size.html"
   ],
   [
    "Multiple-comparison corrections",
    "Bonferroni and Benjamini-Hochberg FDR",
    "https://www.youtube.com/playlist?list=PLblh5JKOoLUK0FLuzwntyYI10UQFUhsY9"
   ],
   [
    "Bootstrap and permutation tests for arbitrary metrics",
    "",
    "https://allendowney.github.io/ThinkStats/chap09.html"
   ],
   [
    "Maximum likelihood estimation and why log-loss and MSE arise from it (Gaussian, Bernoulli)",
    "",
    "https://www.youtube.com/playlist?list=PLblh5JKOoLUK0FLuzwntyYI10UQFUhsY9"
   ],
   [
    "Linear regression inference",
    "Coefficients, p-values, multicollinearity, residual diagnostics",
    "https://allendowney.github.io/ThinkStats/chap11.html"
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
    "Experiment anatomy",
    "Hypothesis, treatment and control, randomization unit (user, session, cluster)",
    ""
   ],
   [
    "Metric types",
    "Primary or success, guardrail, diagnostic; ratio metrics",
    ""
   ],
   [
    "Type I and II errors, significance and power in plain language",
    "",
    "https://allendowney.github.io/ThinkStats/chap09.html"
   ],
   [
    "Two-proportion z-test and two-sample t-test for conversion and mean metrics",
    "",
    "https://www.evanmiller.org/ab-testing/chi-squared.html"
   ],
   [
    "Confidence interval on the lift (absolute vs relative)",
    "",
    "https://allendowney.github.io/ThinkStats/chap08.html"
   ],
   [
    "Reading a result",
    "Statistical vs practical significance",
    "https://www.youtube.com/watch?v=NgMHrQkmmFI"
   ],
   [
    "Pre-experiment power analysis",
    "Baseline, MDE, variance, duration, weekly cycles",
    "https://www.evanmiller.org/ab-testing/sample-size.html"
   ],
   [
    "Sample ratio mismatch",
    "Chi-square check and common causes",
    "https://exp-platform.com/"
   ],
   [
    "A/A tests and validating the platform",
    "",
    "https://experimentguide.com/"
   ],
   [
    "The peeking problem and sequential testing or alpha spending",
    "",
    "https://www.evanmiller.org/how-not-to-run-an-ab-test.html"
   ],
   [
    "Multiple metrics and variants",
    "Bonferroni vs FDR",
    "https://experimentguide.com/"
   ],
   [
    "Novelty and primacy effects and how long to run",
    "",
    "https://www.youtube.com/watch?v=hEzpiDuYFoE"
   ],
   [
    "Variance reduction",
    "CUPED and stratification",
    "https://docs.geteppo.com/statistics/cuped/"
   ],
   [
    "Delta method for ratio metrics and bootstrap confidence intervals",
    "",
    "https://matheusfacure.github.io/python-causality-handbook/landing-page.html"
   ],
   [
    "Ship or no-ship decisions with guardrails and trade-offs",
    "",
    "https://www.youtube.com/watch?v=hEzpiDuYFoE"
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
    "Reading files, JSON and APIs with SQL and Python",
    "",
    "https://dlthub.com/docs/tutorial/education"
   ],
   [
    "Batch vs streaming processing",
    "",
    "https://developer.confluent.io/courses/apache-kafka/events/"
   ],
   [
    "ETL vs ELT and why cloud warehouses made ELT the default",
    "",
    ""
   ],
   [
    "Source types (databases, APIs, files, SaaS) and the landing or raw zone",
    "",
    ""
   ],
   [
    "Docker and Postgres set up locally for pipeline practice",
    "",
    ""
   ],
   [
    "Git basics for pipeline code",
    "",
    ""
   ],
   [
    "Cron-style scheduling concept",
    "",
    "https://crontab.guru/"
   ],
   [
    "DAG concept",
    "Tasks, dependencies, retries and schedules in Airflow (or Kestra)",
    "https://airflow.apache.org/docs/apache-airflow/stable/tutorial/fundamentals.html"
   ],
   [
    "Incremental loads with a watermark or cursor",
    "",
    "https://dlthub.com/docs/general-usage/incremental-loading"
   ],
   [
    "Idempotent loads and upserts with MERGE",
    "",
    "https://dlthub.com/docs/general-usage/incremental-loading"
   ],
   [
    "Backfills and reruns",
    "",
    "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/backfill.html"
   ],
   [
    "Schema drift and normalization of nested JSON (dlt-style ingestion)",
    "",
    "https://dlthub.com/docs/general-usage/schema-evolution"
   ],
   [
    "Layered design",
    "Raw, staging and marts (medallion naming)",
    "https://docs.getdbt.com/best-practices/how-we-structure/1-guide-overview"
   ],
   [
    "Loading into a warehouse (BigQuery or Snowflake) with partitioning and clustering",
    "",
    "https://docs.cloud.google.com/bigquery/docs/partitioned-tables"
   ],
   [
    "Secrets and configuration handling",
    "",
    "https://dlthub.com/docs/general-usage/credentials/"
   ],
   [
    "Logging, alerting and SLAs for pipelines",
    "",
    "https://sre.google/workbook/data-processing/"
   ],
   [
    "Analytics engineering with dbt",
    "Models, ref(), materializations, tests and docs",
    "https://learn.getdbt.com/courses/dbt-fundamentals"
   ]
  ]
 }
});
