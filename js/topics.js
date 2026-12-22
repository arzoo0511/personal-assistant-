/* Later skills: topics from the November 2026 skill list. Generated once, safe to edit. */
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
    ""
   ],
   [
    "Also",
    "Using LLM-as-a-Judge For Evaluation: A Complete Guide",
    "https://hamel.dev/blog/posts/llm-judge/",
    ""
   ],
   [
    "Also",
    "Demystifying evals for AI agents",
    "https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents",
    ""
   ]
  ],
  "steps": [
   [
    "What an eval is",
    "Dataset, task, scorer, aggregate; trace and transcript vocabulary; why vibes fail",
    ""
   ],
   [
    "Logging and viewing traces (inputs, outputs, tool calls, retrievals) with Langfuse",
    "LangSmith or MLflow tracing",
    ""
   ],
   [
    "Error analysis",
    "Sample 20-50 traces, open coding, axial coding into a failure taxonomy, record the first failure per trace",
    ""
   ],
   [
    "Build a golden dataset from real traces plus bug and support issues (start with 20-50 tasks)",
    "",
    ""
   ],
   [
    "Code-based graders",
    "Exact and regex match, JSON or schema validation, tool-call and state assertions, unit-test style checks",
    ""
   ],
   [
    "Binary pass/fail vs 1-5 scales; a labeling rubric; label a small set yourself",
    "",
    ""
   ],
   [
    "Synthetic test data via dimensions and tuples, and its limits",
    "",
    ""
   ],
   [
    "Classic metrics literacy",
    "Perplexity, exact match, BLEU, ROUGE, BERTScore and why they fail for open-ended output; public benchmarks (MMLU, SWE-bench) vs your own eval",
    ""
   ],
   [
    "Dataset hygiene",
    "Train/dev/test split of labeled examples, contamination, label disagreement between humans",
    ""
   ],
   [
    "LLM-as-judge",
    "One judge per failure mode, binary rubric, few-shot examples, reasoning then verdict, an 'Unknown' option",
    ""
   ],
   [
    "Judge calibration",
    "Label 100-200 cases, true positive and true negative rates, confusion matrix, inspect disagreements, iterate on a dev set, report on a held-out test set",
    ""
   ],
   [
    "Judge biases",
    "Position, verbosity and self-preference bias; mitigations (swap order, pairwise, multi-judge consensus)",
    ""
   ],
   [
    "Pairwise and comparative evaluation and ranking (Elo or Bradley-Terry style",
    "Chatbot Arena concept)",
    ""
   ],
   [
    "RAG evals split into retrieval (recall@k, precision@k, MRR, nDCG",
    "Hit rate) and generation (faithfulness, answer relevance, context relevance) with RAGAS or DeepEval",
    ""
   ],
   [
    "Regression-testing prompts and models in CI",
    "Fixed eval set per pull request, thresholds, cost and latency budgets, Promptfoo, DeepEval or pytest-style harness",
    ""
   ],
   [
    "Offline vs online evals",
    "Production trace sampling, user-feedback signals, drift, periodic re-analysis cadence",
    ""
   ],
   [
    "Agent evals",
    "Trajectory and transcript review, outcome grading, tool-use correctness, multi-turn simulation, pass@k vs pass^k, handling non-determinism",
    ""
   ],
   [
    "Eval harness operations",
    "Isolated trials, saturation, capability vs regression suites, versioning datasets and prompts",
    ""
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
    "Building effective agents",
    "https://www.anthropic.com/engineering/building-effective-agents",
    ""
   ],
   [
    "Also",
    "Agentic AI",
    "https://www.deeplearning.ai/courses/agentic-ai/",
    ""
   ],
   [
    "Also",
    "Build an MCP server",
    "https://modelcontextprotocol.io/docs/develop/build-server",
    ""
   ]
  ],
  "steps": [
   [
    "Definitions",
    "LLM call vs workflow vs agent; the autonomy spectrum",
    ""
   ],
   [
    "The agent loop",
    "Observe, think, act (tool), observe until done; the ReAct pattern",
    ""
   ],
   [
    "Simplest-first rule",
    "Do not build an agent if a single prompt or workflow suffices",
    ""
   ],
   [
    "Prompt chaining and routing implemented in plain code",
    "",
    ""
   ],
   [
    "Tool use as the agent's actions",
    "",
    ""
   ],
   [
    "Stopping conditions",
    "Max turns, token and cost budgets, timeouts",
    ""
   ],
   [
    "Short-term memory as message history; basics of long-term memory (files, vector store)",
    "",
    ""
   ],
   [
    "MCP basics",
    "The N x M integration problem, host, client and server roles, JSON-RPC",
    ""
   ],
   [
    "Remaining workflow patterns",
    "Parallelization (sectioning, voting), orchestrator-workers, evaluator-optimizer",
    ""
   ],
   [
    "Planning and task decomposition; todo or plan tools; reflection and self-critique",
    "",
    ""
   ],
   [
    "Context engineering for long-running agents",
    "Compaction, tool-result clearing, just-in-time retrieval, sub-agents for isolation, note-taking files",
    ""
   ],
   [
    "Human-in-the-loop",
    "Approval gates for risky actions, interrupts, escalation",
    ""
   ],
   [
    "Guardrails",
    "Input and output validators, permission scopes, sandboxed code execution, prompt injection defences (never treat tool or retrieved content as instructions)",
    ""
   ],
   [
    "MCP primitives",
    "Tools, resources, prompts; client features such as elicitation (sampling, roots and logging are deprecated in the 2026-07-28 spec)",
    ""
   ],
   [
    "MCP transports",
    "Stdio for local servers and Streamable HTTP for remote; HTTP+SSE is deprecated",
    ""
   ],
   [
    "Build a simple MCP server (Python FastMCP or TypeScript SDK) with good tool schemas",
    "Connect it from a client, test with MCP Inspector",
    ""
   ],
   [
    "MCP auth basics",
    "OAuth 2.1, protected-resource metadata, Client ID Metadata Documents, iss validation",
    ""
   ],
   [
    "Agent SDKs",
    "OpenAI Agents SDK (agents, handoffs, guardrails, tracing), Claude Agent SDK, LangGraph; choose by control needs",
    ""
   ],
   [
    "Agent evaluation",
    "Task success rate, trajectory and tool-call correctness, cost and step counts, LLM judge, regression sets, tracing",
    ""
   ],
   [
    "Failure modes",
    "Infinite loops, wrong tool, error compounding, context bloat, runaway cost",
    ""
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
    ""
   ],
   [
    "Also",
    "The System Design Primer",
    "https://github.com/donnemartin/system-design-primer",
    ""
   ],
   [
    "Also",
    "Building A Generative AI Platform",
    "https://huyenchip.com/2024/07/25/genai-platform.html",
    ""
   ]
  ],
  "steps": [
   [
    "Interview framework",
    "Functional and non-functional requirements, back-of-envelope estimation (QPS, storage, bandwidth)",
    ""
   ],
   [
    "Client-server, DNS, CDN, load balancers (L4 vs L7)",
    "",
    ""
   ],
   [
    "SQL vs NoSQL choice; key-value, document, wide-column and graph stores",
    "",
    ""
   ],
   [
    "Caching basics",
    "Cache-aside, write-through, eviction (LRU, LFU)",
    ""
   ],
   [
    "API design as part of system design (REST vs gRPC)",
    "",
    ""
   ],
   [
    "Latency numbers, availability and nines",
    "",
    ""
   ],
   [
    "Message queues vs pub/sub",
    "",
    ""
   ],
   [
    "Scaling reads and writes",
    "Replication, sharding, consistent hashing, hot keys",
    ""
   ],
   [
    "Rate limiter design (token bucket, sliding window)",
    "",
    ""
   ],
   [
    "Classic designs",
    "URL shortener, news feed, chat, notification system, file storage, search autocomplete",
    ""
   ],
   [
    "CAP and PACELC and consistency model choice",
    "",
    ""
   ],
   [
    "RAG architecture",
    "Ingestion and chunking, embeddings, vector DB, hybrid (BM25 plus vector) retrieval, reranking, citation, freshness and update pipeline",
    ""
   ],
   [
    "LLM gateway",
    "Provider routing and fallback, retries, timeouts, token-aware per-tenant rate limits, quotas",
    ""
   ],
   [
    "Caching for LLMs",
    "Exact response cache, semantic cache, provider prompt or prefix caching",
    ""
   ],
   [
    "Cost control",
    "Model routing (small vs large), context trimming, batching, budgets and alerts, token accounting",
    ""
   ],
   [
    "Streaming to clients",
    "SSE or WebSocket, time to first token vs total latency, cancellation",
    ""
   ],
   [
    "Long-running agent jobs",
    "Queue, worker and durable state, job status polling or webhooks, checkpointing, idempotent tool calls, concurrency caps",
    ""
   ],
   [
    "Evals and observability in the design",
    "Offline golden sets, online sampling, LLM-as-judge, tracing, regression gates in CI",
    ""
   ],
   [
    "Safety",
    "Guardrails, PII redaction, prompt injection, tool permission boundaries, multi-tenant isolation",
    ""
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
    "Neural Networks: Zero to Hero",
    "https://karpathy.ai/zero-to-hero.html",
    ""
   ],
   [
    "Also",
    "PyTorch Learn the Basics tutorial",
    "https://docs.pytorch.org/tutorials/beginner/basics/intro.html",
    ""
   ],
   [
    "Also",
    "Hugging Face LLM Course",
    "https://huggingface.co/learn/llm-course/chapter1/1",
    ""
   ],
   [
    "Also",
    "Learn PyTorch for Deep Learning: Zero to Mastery",
    "https://www.learnpytorch.io/",
    ""
   ],
   [
    "Also",
    "Neural Networks: Zero to Hero",
    "https://www.youtube.com/playlist?list=PLAqhIrjkxbuWI23v9cThsA9GvCAUhRvKZ",
    ""
   ]
  ],
  "steps": [
   [
    "Perceptron and neuron, MLP, activation functions (ReLU, GELU, sigmoid saturation)",
    "",
    ""
   ],
   [
    "Loss functions",
    "MSE, cross-entropy, softmax numerical stability",
    ""
   ],
   [
    "Backpropagation by hand on a small computation graph (micrograd)",
    "",
    ""
   ],
   [
    "Gradient descent family",
    "SGD, momentum, Adam and AdamW; learning-rate schedules and warmup",
    ""
   ],
   [
    "Train/dev/test discipline and overfitting a single batch as a sanity check",
    "",
    ""
   ],
   [
    "Weight initialization and vanishing or exploding gradients",
    "",
    ""
   ],
   [
    "Math needed",
    "Matrix multiplication shapes, chain rule, softmax and log",
    ""
   ],
   [
    "Regularization",
    "Dropout, weight decay, early stopping, data augmentation",
    ""
   ],
   [
    "Batch norm vs layer norm; reading activation and gradient histograms",
    "",
    ""
   ],
   [
    "CNNs: convolution, padding and stride, pooling, ResNet skip connections",
    "Transfer learning from pretrained backbones",
    ""
   ],
   [
    "Sequence models",
    "RNN and LSTM basics and why they gave way to attention",
    ""
   ],
   [
    "Attention and the transformer block",
    "Self-attention, multi-head, positional encoding, causal masking, KV-cache idea",
    ""
   ],
   [
    "Tokenization (BPE) and embeddings",
    "",
    ""
   ],
   [
    "Fine-tuning vs feature extraction; parameter-efficient fine-tuning (LoRA)",
    "",
    ""
   ],
   [
    "Debugging training",
    "Loss not decreasing, NaNs, train/val gap, learning-rate sweeps",
    ""
   ],
   [
    "Evaluation for deep learning",
    "Perplexity, task metrics, error analysis, data-centric fixes",
    ""
   ],
   [
    "Tensors",
    "Creation, dtype, device, shapes, broadcasting, indexing, view vs reshape",
    ""
   ],
   [
    "Autograd",
    "Requires_grad, backward(), gradient accumulation, no_grad and inference_mode, detach",
    ""
   ],
   [
    "Nn.Module, nn.Linear, activations, nn.Sequential; parameters and state_dict",
    "",
    ""
   ],
   [
    "Dataset and DataLoader",
    "Batching, shuffling, num_workers, collate_fn, transforms",
    ""
   ],
   [
    "The canonical training loop",
    "Zero_grad, forward, loss, backward, optimizer.step, scheduler.step",
    ""
   ],
   [
    "Saving and loading state_dict and checkpoints (resume optimizer state)",
    "",
    ""
   ],
   [
    "Train vs eval mode (dropout and BatchNorm behavior) and the validation loop",
    "",
    ""
   ],
   [
    "GPU use",
    ".to(device), pinned memory, non_blocking, debugging CUDA out-of-memory errors",
    ""
   ],
   [
    "Mixed precision",
    "Torch.autocast, GradScaler vs bf16",
    ""
   ],
   [
    "Gradient accumulation, gradient clipping, learning-rate schedulers",
    "",
    ""
   ],
   [
    "Implementing a CNN and a transformer block with nn.Module; custom Dataset for images and text",
    "",
    ""
   ],
   [
    "Fine-tuning a pretrained model (torchvision or Hugging Face Transformers) with frozen layers",
    "",
    ""
   ],
   [
    "Torch.compile",
    "What it speeds up, graph breaks, dynamic shapes, recompilation, mode options",
    ""
   ],
   [
    "Profiling with torch.profiler and finding data-loader vs GPU bottlenecks",
    "",
    ""
   ],
   [
    "Reproducibility",
    "Seeds and deterministic algorithms",
    ""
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
    "OpenCV Bootcamp",
    "https://opencv.org/free-opencv-course",
    ""
   ],
   [
    "Also",
    "OpenCV documentation and tutorials",
    "https://docs.opencv.org/4.x/d9/df8/tutorial_root.html",
    ""
   ],
   [
    "Also",
    "Ultralytics YOLO documentation",
    "https://docs.ultralytics.com/",
    ""
   ]
  ],
  "steps": [
   [
    "Image as an array",
    "Pixel formats, color spaces (BGR, RGB, HSV, gray), dtype, resolution",
    ""
   ],
   [
    "Image formation",
    "Pinhole model, focal length, field of view, lens distortion",
    ""
   ],
   [
    "Filtering",
    "Convolution, Gaussian and median blur, sharpening, morphological operations",
    ""
   ],
   [
    "Thresholding and histogram equalization (Otsu, adaptive)",
    "",
    ""
   ],
   [
    "Edges and gradients",
    "Sobel, Canny; lines and circles via Hough",
    ""
   ],
   [
    "Contours, connected components, moments",
    "",
    ""
   ],
   [
    "Video I/O and camera capture (V4L2, GStreamer pipelines, CSI vs USB)",
    "",
    ""
   ],
   [
    "OpenCV workflow in Python and C++",
    "Cv::Mat, ROI, drawing, VideoCapture",
    ""
   ],
   [
    "NumPy vectorization for images",
    "",
    ""
   ],
   [
    "Classification basics",
    "Loss, SGD, backprop, overfitting, train/val/test splits",
    ""
   ],
   [
    "CNN essentials",
    "Convolution, pooling, ResNet, MobileNet and EfficientNet, transfer learning and fine-tuning",
    ""
   ],
   [
    "Object detection concepts",
    "Anchors vs anchor-free, IoU, non-maximum suppression, NMS-free heads in recent YOLO versions",
    ""
   ],
   [
    "YOLO workflow with Ultralytics",
    "Train on custom data, predict, track, val, export",
    ""
   ],
   [
    "Metrics",
    "IoU, precision and recall, AP, mAP@0.5 and mAP@0.5:0.95, confusion matrix, latency and FPS",
    ""
   ],
   [
    "Segmentation",
    "Semantic vs instance vs panoptic, mask IoU, U-Net and Mask R-CNN ideas, SAM-type promptable segmentation",
    ""
   ],
   [
    "Datasets and annotation",
    "COCO and YOLO label formats, labeling tools (CVAT, Label Studio, Roboflow), augmentation, class balance, train/val leakage",
    ""
   ],
   [
    "Camera calibration",
    "Intrinsics and extrinsics, checkerboard or ChArUco, cv::calibrateCamera, undistort, reprojection error",
    ""
   ],
   [
    "Features and matching",
    "ORB and SIFT, RANSAC, homography, essential matrix, PnP, AprilTag and ArUco pose",
    ""
   ],
   [
    "Stereo and depth basics",
    "Epipolar geometry, disparity, depth from baseline and focal length, depth cameras (RealSense, OAK), point clouds with PCL or Open3D",
    ""
   ],
   [
    "Deployment pipeline",
    "PyTorch to ONNX (opset, dynamic axes), ONNX Runtime, TensorRT FP16 and INT8 with calibration, trtexec, rebuild engines per device and TensorRT version",
    ""
   ],
   [
    "Jetson stack",
    "JetPack contents, power modes and Super Mode, tegrastats, jetson-inference, DeepStream and GStreamer pipelines, VPI; pin one JetPack version and check compatibility for your board",
    ""
   ],
   [
    "Tracking basics (SORT, ByteTrack, Kalman filter) and pose estimation",
    "",
    ""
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
    "AWS Free Tier",
    "https://aws.amazon.com/free/",
    ""
   ],
   [
    "Also",
    "AWS Skill Builder: Exam Prep Plans for Cloud Practitioner",
    "https://skillbuilder.aws/learn",
    ""
   ],
   [
    "Also",
    "Amazon Bedrock User Guide",
    "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
    ""
   ]
  ],
  "steps": [
   [
    "IAM roles vs users, least-privilege policies, MFA, root account hygiene",
    "",
    ""
   ],
   [
    "S3 buckets, bucket policies, presigned URLs, versioning",
    "",
    ""
   ],
   [
    "EC2 basics, instance types, key pairs, security groups",
    "",
    ""
   ],
   [
    "VPC: subnets, route tables, NAT gateway, VPC endpoints",
    "",
    ""
   ],
   [
    "Lambda and API Gateway basics",
    "",
    ""
   ],
   [
    "CloudWatch Logs, billing alarms and AWS Budgets",
    "",
    ""
   ],
   [
    "AWS CLI and boto3",
    "",
    ""
   ],
   [
    "Certification path",
    "Cloud Practitioner (CLF-C02), then AI Practitioner (AIF-C01), then Solutions Architect Associate (SAA-C03)",
    ""
   ],
   [
    "Amazon Bedrock",
    "Model access, InvokeModel vs Converse API, streaming, inference profiles",
    ""
   ],
   [
    "Bedrock Knowledge Bases (RAG) with a vector store (OpenSearch Serverless, pgvector on Aurora",
    "Or S3 Vectors)",
    ""
   ],
   [
    "Bedrock Agents and AgentCore",
    "Tools and action groups",
    ""
   ],
   [
    "Bedrock Guardrails",
    "Content filters, PII, denied topics",
    ""
   ],
   [
    "Prompt management, evaluation of foundation models",
    "Model cost (on-demand vs provisioned throughput vs batch inference)",
    ""
   ],
   [
    "SageMaker AI",
    "Endpoints, JumpStart, training jobs, model registry (conceptual)",
    ""
   ],
   [
    "ECS with Fargate or App Runner to run containerised LLM apps; ECR",
    "",
    ""
   ],
   [
    "Secrets Manager and SSM Parameter Store for API keys",
    "",
    ""
   ],
   [
    "DynamoDB, RDS and Aurora basics, SQS, SNS, EventBridge, Step Functions",
    "",
    ""
   ],
   [
    "CloudWatch metrics, logs and alarms for Bedrock invocations; CloudTrail",
    "",
    ""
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
    "Observability primer + Python getting started",
    "https://opentelemetry.io/docs/concepts/observability-primer/",
    ""
   ],
   [
    "Also",
    "Google SRE Book ch. 6 Monitoring Distributed Systems, then SRE Workboo",
    "https://sre.google/sre-book/monitoring-distributed-systems/",
    ""
   ],
   [
    "Also",
    "Prometheus overview + Grafana tutorials",
    "https://prometheus.io/docs/introduction/overview/",
    ""
   ]
  ],
  "steps": [
   [
    "Logs vs metrics vs traces; structured JSON logging with correlation or request IDs",
    "",
    ""
   ],
   [
    "Golden signals",
    "Latency, traffic, errors, saturation; percentiles p50, p95, p99",
    ""
   ],
   [
    "Health checks; cloud-native tools (CloudWatch, Azure Monitor and Application Insights",
    "Cloud Logging and Monitoring)",
    ""
   ],
   [
    "Alerting basics",
    "Thresholds, severity, avoiding alert fatigue",
    ""
   ],
   [
    "Basic dashboards",
    "Request rate, error rate and latency panels for one service",
    ""
   ],
   [
    "OpenTelemetry",
    "SDK, spans, attributes, context propagation, exporters, OTel Collector, OTLP",
    ""
   ],
   [
    "Prometheus",
    "Scrape model, counters, gauges, histograms, PromQL basics; Grafana dashboards and alerting",
    ""
   ],
   [
    "SLI, SLO and error budget definitions for an LLM API (p95 latency, success rate",
    "Time to first token)",
    ""
   ],
   [
    "LLM trace anatomy",
    "Root span, retrieval span, LLM span, tool span; session and user IDs",
    ""
   ],
   [
    "Per-call tracking",
    "Latency, time to first token, input, output and cached tokens, cost (tokens x price), error type and rate, finish reason, model and prompt version",
    ""
   ],
   [
    "Langfuse or Phoenix instrumentation",
    "Traces, sessions, scores, prompt management, datasets",
    ""
   ],
   [
    "Evals in monitoring",
    "LLM-as-judge, groundedness and relevance, offline datasets in CI plus online sampling in production, user feedback scores",
    ""
   ],
   [
    "Cost dashboards and budget alerts per user or feature; rate-limit and 429 monitoring",
    "",
    ""
   ],
   [
    "Safety signals",
    "Guardrail triggers, PII, prompt-injection flags",
    ""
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
    ""
   ],
   [
    "Also",
    "Kubernetes for the Absolute Beginners - Hands-on",
    "https://kodekloud.com/courses/kubernetes-for-the-absolute-beginners-hands-on",
    ""
   ],
   [
    "Also",
    "Introduction to Kubernetes",
    "https://training.linuxfoundation.org/training/introduction-to-kubernetes/",
    ""
   ]
  ],
  "steps": [
   [
    "Cluster architecture",
    "Control plane, nodes, kubelet, etcd (conceptual)",
    ""
   ],
   [
    "Kubectl get, describe, logs, exec, apply; minikube or kind setup",
    "",
    ""
   ],
   [
    "Pods and YAML manifests",
    "",
    ""
   ],
   [
    "Deployments, ReplicaSets, rolling updates and rollbacks",
    "",
    ""
   ],
   [
    "Services",
    "ClusterIP, NodePort, LoadBalancer",
    ""
   ],
   [
    "Namespaces and labels with selectors",
    "",
    ""
   ],
   [
    "ConfigMaps and Secrets (environment variables, volume mounts)",
    "",
    ""
   ],
   [
    "Resource requests and limits; HPA autoscaling",
    "",
    ""
   ],
   [
    "Liveness, readiness and startup probes",
    "",
    ""
   ],
   [
    "Ingress and Gateway API basics",
    "",
    ""
   ],
   [
    "PersistentVolumes and PersistentVolumeClaims",
    "",
    ""
   ],
   [
    "Jobs and CronJobs (batch embedding and ingestion)",
    "",
    ""
   ],
   [
    "Helm charts basics and Kustomize",
    "",
    ""
   ],
   [
    "Debugging",
    "CrashLoopBackOff, ImagePullBackOff, OOMKilled, events",
    ""
   ],
   [
    "Managed Kubernetes",
    "EKS, AKS, GKE",
    ""
   ]
  ]
 },
 "serving": {
  "track": "infra",
  "name": "Serving models",
  "goal": "Serve an open model and measure its speed.",
  "res": [
   [
    "Also",
    "Efficiently Serving LLMs",
    "https://www.deeplearning.ai/short-courses/efficiently-serving-llms/",
    ""
   ],
   [
    "Also",
    "vLLM documentation",
    "https://docs.vllm.ai/en/latest/",
    ""
   ]
  ],
  "steps": [
   [
    "Transformer inference anatomy",
    "Prefill vs decode, compute-bound vs memory-bound",
    ""
   ],
   [
    "Latency metrics",
    "TTFT, ITL or TPOT, end-to-end latency, throughput (tokens per second), p50 and p99, goodput",
    ""
   ],
   [
    "KV cache",
    "What it stores, memory formula (layers x heads x dim x seq x batch x bytes), why long context is expensive",
    ""
   ],
   [
    "GPU memory budgeting",
    "Weights vs KV cache vs activations; precision sizes (FP16, BF16, INT8, INT4)",
    ""
   ],
   [
    "Calling hosted APIs efficiently",
    "Streaming, max_tokens, caching, batching APIs",
    ""
   ],
   [
    "Run a model locally with Ollama or llama.cpp using a GGUF file",
    "",
    ""
   ],
   [
    "VLLM: vllm serve, the OpenAI-compatible endpoint, key flags (max-model-len",
    "Gpu-memory-utilization, tensor-parallel-size)",
    ""
   ],
   [
    "PagedAttention and continuous batching",
    "Why they raise throughput",
    ""
   ],
   [
    "Automatic prefix caching and chunked prefill",
    "",
    ""
   ],
   [
    "Quantization",
    "GGUF vs AWQ vs GPTQ vs FP8, calibration, accuracy vs memory trade-off; validate with your own evals on the quantized model",
    ""
   ],
   [
    "Speculative decoding",
    "Draft model, acceptance rate, when it helps (low batch, latency-bound)",
    ""
   ],
   [
    "Benchmarking",
    "Vllm bench serve, load tests with realistic prompt and output length distributions, find the saturation point",
    ""
   ],
   [
    "Parallelism basics",
    "Tensor vs pipeline parallelism and when a model must be sharded",
    ""
   ],
   [
    "Alternatives and fit",
    "TGI, SGLang, llama.cpp, Triton or TensorRT-LLM, managed endpoints; choose by hardware and workload",
    ""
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
    ""
   ],
   [
    "Also",
    "StatQuest with Josh Starmer",
    "https://www.youtube.com/@statquest",
    ""
   ],
   [
    "Also",
    "OpenIntro Statistics",
    "https://www.openintro.org/book/os/",
    ""
   ]
  ],
  "steps": [
   [
    "Descriptive statistics",
    "Mean, median, variance, quantiles, skew, outliers, robust summaries",
    ""
   ],
   [
    "Probability basics",
    "Conditional probability, Bayes' rule, independence, expectation",
    ""
   ],
   [
    "Core distributions",
    "Bernoulli, binomial, Poisson, normal, exponential, uniform, and when each applies",
    ""
   ],
   [
    "Law of large numbers and central limit theorem",
    "",
    ""
   ],
   [
    "Sampling, bias types (selection, survivorship), correlation vs causation, Simpson's paradox",
    "",
    ""
   ],
   [
    "Visual EDA",
    "Histograms, box plots, scatter plots, q-q plots",
    ""
   ],
   [
    "Standard error and confidence intervals",
    "Meaning and common misreadings",
    ""
   ],
   [
    "Hypothesis testing",
    "Null and alternative, p-value meaning, Type I and II errors, one- vs two-sided",
    ""
   ],
   [
    "Z and t tests, two-proportion test, chi-square test",
    "Mann-Whitney (non-parametric) and when to choose each",
    ""
   ],
   [
    "Statistical power, effect size, sample-size calculation",
    "",
    ""
   ],
   [
    "Multiple-comparison corrections",
    "Bonferroni and Benjamini-Hochberg FDR",
    ""
   ],
   [
    "Bootstrap and permutation tests for arbitrary metrics",
    "",
    ""
   ],
   [
    "Maximum likelihood estimation and why log-loss and MSE arise from it (Gaussian, Bernoulli)",
    "",
    ""
   ],
   [
    "Linear regression inference",
    "Coefficients, p-values, multicollinearity, residual diagnostics",
    ""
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
    ""
   ],
   [
    "Also",
    "Trustworthy Online Controlled Experiments: A Practical Guide to A/B Te",
    "https://www.cambridge.org/core/books/trustworthy-online-controlled-experiments/D97B26382EB0EB2DC2019A7A7B518F59",
    "Paid"
   ],
   [
    "Also",
    "Evan's Awesome A/B Tools",
    "https://www.evanmiller.org/ab-testing/sample-size.html",
    ""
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
    ""
   ],
   [
    "Two-proportion z-test and two-sample t-test for conversion and mean metrics",
    "",
    ""
   ],
   [
    "Confidence interval on the lift (absolute vs relative)",
    "",
    ""
   ],
   [
    "Reading a result",
    "Statistical vs practical significance",
    ""
   ],
   [
    "Pre-experiment power analysis",
    "Baseline, MDE, variance, duration, weekly cycles",
    ""
   ],
   [
    "Sample ratio mismatch",
    "Chi-square check and common causes",
    ""
   ],
   [
    "A/A tests and validating the platform",
    "",
    ""
   ],
   [
    "The peeking problem and sequential testing or alpha spending",
    "",
    ""
   ],
   [
    "Multiple metrics and variants",
    "Bonferroni vs FDR",
    ""
   ],
   [
    "Novelty and primacy effects and how long to run",
    "",
    ""
   ],
   [
    "Variance reduction",
    "CUPED and stratification",
    ""
   ],
   [
    "Delta method for ratio metrics and bootstrap confidence intervals",
    "",
    ""
   ],
   [
    "Ship or no-ship decisions with guardrails and trade-offs",
    "",
    ""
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
    ""
   ],
   [
    "Also",
    "dlt documentation and dlt Fundamentals / Advanced courses",
    "https://dlthub.com/docs/tutorial/education",
    ""
   ],
   [
    "Also",
    "Apache Airflow official tutorial",
    "https://airflow.apache.org/docs/apache-airflow/stable/tutorial/fundamentals.html",
    ""
   ]
  ],
  "steps": [
   [
    "Reading files, JSON and APIs with SQL and Python",
    "",
    ""
   ],
   [
    "Batch vs streaming processing",
    "",
    ""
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
    ""
   ],
   [
    "DAG concept",
    "Tasks, dependencies, retries and schedules in Airflow (or Kestra)",
    ""
   ],
   [
    "Incremental loads with a watermark or cursor",
    "",
    ""
   ],
   [
    "Idempotent loads and upserts with MERGE",
    "",
    ""
   ],
   [
    "Backfills and reruns",
    "",
    ""
   ],
   [
    "Schema drift and normalization of nested JSON (dlt-style ingestion)",
    "",
    ""
   ],
   [
    "Layered design",
    "Raw, staging and marts (medallion naming)",
    ""
   ],
   [
    "Loading into a warehouse (BigQuery or Snowflake) with partitioning and clustering",
    "",
    ""
   ],
   [
    "Secrets and configuration handling",
    "",
    ""
   ],
   [
    "Logging, alerting and SLAs for pipelines",
    "",
    ""
   ],
   [
    "Analytics engineering with dbt",
    "Models, ref(), materializations, tests and docs",
    ""
   ]
  ]
 }
});
