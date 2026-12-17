export const categories = [
  { id: "all", label: "All" },
  { id: "llm", label: "LLMs & RAG" },
  { id: "production", label: "Production Systems" },
  { id: "computer-vision", label: "Computer Vision" },
  { id: "ml-dl", label: "ML & Deep Learning" },
]

export const projects = [
  {
    id: "knowledgebase-ai",
    title: "Knowledgebase-AI — Multi-Agent Agentic RAG",
    category: "llm",
    year: "2026",
    context: "Applied AI Project",
    description:
      "A local-first 9-agent RAG system built in pure Python with semantic, BM25, and hybrid search, live execution timelines, and a 3-mode evaluation suite.",
    decision:
      "Implemented 9 specialized agents (Supervisor, Router, Planner, Rewriter, Retriever, Reranker, Grader, Generator, Verifier) without external agent frameworks, combining all-MiniLM-L6-v2 embeddings and BM25 (0.65 hybrid weight) with schema-validated Groq JSON state and bounded retries (max 3 retrieval rounds, 1 revision).",
    outcome:
      "Eliminated unbounded retry loops and ungrounded claims via chunk-ID citation verification and explicit abstention, backed by a 6-view Streamlit UI and benchmarks comparing Direct LLM, Traditional RAG, and Agentic RAG across 20+ cases.",
    highlights: ["9-agent pure-Python orchestration", "Bounded retries & citation verification", "3-mode RAG benchmark suite"],
    tags: ["Python", "Agentic RAG", "Groq API", "Sentence-Transformers", "BM25", "Streamlit", "Pytest"],
    image: null,
    liveUrl: null,
    repoUrl: "https://github.com/ahmad-fouad1/Knowledgebase-AI",
    featured: true,
  },
  {
    id: "talk-like-elon",
    title: "Talk Like Elon — LLM Comparison Platform",
    category: "llm",
    year: "2026",
    context: "LLM Fine-Tuning & Quantization",
    description:
      "FastAPI service and web UI comparing base Qwen3-1.7B, a PEFT/LoRA fine-tuned adapter, and a Q4_K_M GGUF quantized model on identical prompts.",
    decision:
      "Attached the LoRA adapter to a single in-memory bfloat16 base model (toggling via disable_adapter()) alongside a separate llama-cpp-python GGUF engine, and split 1,259 interview QA pairs by interview_group_id (20% held-out).",
    outcome:
      "Avoided duplicating base model weights in CPU memory, prevented same-interview data leakage between training and evaluation views, and exposed side-by-side output quality, health diagnostics, and latency_ms benchmarks.",
    highlights: ["1,259 QA pairs (leakage-free group split)", "Shared-memory Base + LoRA inference", "Q4_K_M GGUF CPU runtime"],
    tags: ["Python", "FastAPI", "PyTorch", "Transformers", "PEFT / LoRA", "llama.cpp", "GGUF"],
    image: null,
    liveUrl: null,
    repoUrl: "https://github.com/ahmad-fouad1/Like_Elon_Mask",
    featured: true,
  },
  {
    id: "alosra-training",
    title: "AlosraTraining — Pharmacy Learning Portal",
    category: "production",
    year: "2026",
    context: "Alosra Pharmacies · Production",
    description:
      "Full-stack training platform for pharmacy staff featuring video courses, ordered learning paths, timed checkpoint quizzes, and graded image/voice submissions.",
    decision:
      "Built an Express 5 + TypeScript + Prisma 6 + PostgreSQL 16 API (OpenAPI 3.1) and React 19 SPA; re-validated user role/status per JWT request, enforced streaming 5 MB upload budgets with magic-byte file verification outside static roots, and wired Web Push (VAPID), node-cron, and n8n webhooks.",
    outcome:
      "Guaranteed immediate access revocation for suspended accounts, blocked spoofed MIME/SVG uploads mid-flight, and automated Linux VPS releases via Docker Compose and GitHub Actions over SSH.",
    highlights: ["Express 5 + Prisma 6 + PostgreSQL 16", "Magic-byte verified streaming uploads", "Docker Compose + GitHub Actions CI/CD"],
    tags: ["TypeScript", "Express 5", "PostgreSQL", "Prisma", "React 19", "Docker", "n8n", "OpenAPI 3.1"],
    image: null,
    liveUrl: null,
    repoUrl: "https://github.com/ahmad-fouad1/Pharmacies-Training-Project-resume",
    featured: true,
  },
  {
    id: "attendance-service",
    title: "Multi-Branch Biometric Attendance Platform",
    category: "production",
    year: "2026",
    context: "Alosra Pharmacies · Production",
    description:
      "End-to-end attendance platform connecting branch ZKTeco fingerprint devices to a central Express/Prisma API and Arabic RTL React administration interface.",
    decision:
      "Packaged a dependency-free Python 3.13 Windows Service (PyInstaller, WinSW, Inno Setup) storing punches in a local SQLite outbox with machine-scope Windows DPAPI token encryption before commit-acknowledged sync to the server.",
    outcome:
      "Prevented punch loss or duplication during branch network outages via store-and-forward queuing and idempotent recordKey deduplication, validated by 61 automated agent tests and health-gated VPS CI/CD.",
    highlights: ["Offline-first SQLite store-and-forward", "DPAPI encryption & automatic rollback", "61 automated Windows agent tests"],
    tags: ["Python", "TypeScript", "Express 5", "Prisma", "React", "SQLite", "Docker", "WinSW"],
    image: null,
    liveUrl: null,
    repoUrl: "https://github.com/ahmad-fouad1/Attendanceservice",
    featured: true,
  },
  {
    id: "research-paper-rag",
    title: "Lecture Slide & Research Paper Hybrid RAG",
    category: "llm",
    year: "2026",
    context: "DEPI Microsoft ML Track · Team Project",
    description:
      "Streamlit Q&A assistant over 28 AI/ML lecture PDFs combining ChromaDB semantic search, BM25 keyword retrieval, and grounded Gemini generation.",
    decision:
      "Fused ChromaDB cosine search and BM25Okapi via Reciprocal Rank Fusion (RRF); personally authored the google-genai AnswerGenerator with temperature 0.2, untrusted-passage prompt-injection guardrails, and bracketed page citations, plus pre-built index deployment.",
    outcome:
      "Hybrid RRF reached 0.908 Recall@5, 0.825 MAP@5, and 1.00 Hit Rate@5 on the project benchmark (beating keyword 0.776 and semantic 0.895 Recall@5) with zero-cold-build cloud startup.",
    highlights: ["0.908 Recall@5 & 0.825 MAP@5 (Hybrid RRF)", "Prompt-injection & citation guardrails", "ChromaDB + BM25 + Gemini API"],
    tags: ["Python", "ChromaDB", "BM25", "RRF", "Google Gemini API", "Streamlit"],
    image: null,
    liveUrl: null,
    repoUrl: "https://github.com/ahmad-fouad1/RAG_Based_Chat_agent",
    featured: true,
  },
  {
    id: "visionpro",
    title: "VisionPro — Computer Vision Library",
    category: "computer-vision",
    year: "2026",
    context: "Academic Project",
    description:
      "Custom Python and OpenCV library implementing adaptive auto-enhancement, medical X-ray processing, HDR fusion, panorama stitching, stereo depth, and document cleaning.",
    decision:
      "Built a diagnostic ImageAnalyzer (Shannon entropy, Laplacian sharpness variance, intensity percentiles) routing images to 4 condition-specific strategies (gamma, CLAHE, bilateral filter, morphological top-hat), alongside 4-exposure MTB HDR fusion, ORB+RANSAC homography stitching, and StereoBM disparity.",
    outcome:
      "Automated exposure- and contrast-aware image enhancement without manual per-image tuning across modular computational photography, X-ray, and document pipelines.",
    highlights: ["Entropy & sharpness diagnostic router", "4-exposure MTB HDR & X-ray pipelines", "ORB + RANSAC & StereoBM depth"],
    tags: ["Python", "OpenCV", "NumPy", "scikit-image", "Image Processing"],
    image: null,
    liveUrl: null,
    repoUrl: "https://github.com/ahmad-fouad1/Visionpro",
    featured: true,
  },
  {
    id: "panel-splitter",
    title: "Panel Splitter — OpenCV Cropping Microservice",
    category: "computer-vision",
    year: "2026",
    context: "Alosra Pharmacies · Media Automation",
    description:
      "Containerized FastAPI and OpenCV service that detects grid dividers in composite 6-panel graphics and returns cropped panels as Base64 JSON or a ZIP archive.",
    decision:
      "Measured central horizontal and vertical white-pixel intensity ratios while masking out a 5% outer border margin, grouping continuous divider pixels to crop margin-trimmed panels.",
    outcome:
      "Eliminated false border detections and manual slicing when feeding multi-panel AI-generated graphics into downstream media and advertising automation workflows.",
    highlights: ["Border-safe pixel-ratio line detection", "ZIP & Base64 JSON API modes", "Dockerized FastAPI microservice"],
    tags: ["Python", "FastAPI", "OpenCV", "NumPy", "Docker"],
    image: null,
    liveUrl: null,
    repoUrl: "https://github.com/ahmad-fouad1/panel-splitter",
    featured: false,
  },
  {
    id: "adversarial-nlp-and-seq",
    title: "Adversarial NLP & Recurrent Language Modeling",
    category: "ml-dl",
    year: "2026",
    context: "Applied AI Notebooks",
    description:
      "Empirical evaluation of IMDb sentiment robustness under text attacks/defenses alongside comparative RNN, Attention-RNN, LSTM, and GRU next-token language modeling.",
    decision:
      "Probed a 50,000-review TF-IDF + Logistic Regression model with typo, synonym, and poisoning attacks across L2/normalization, DP-SGD, and adversarial defenses; trained 4 recurrent architectures (20k vocab, 120-token windows, BatchNorm, Dropout) in TensorFlow/Keras.",
    outcome:
      "Quantified poisoning drops (88.8% to 86.5% accuracy) and restored 88.3% accuracy (0.884 F1) via normalization/L2 defenses while benchmarking gated recurrent convergence and exporting .keras artifacts.",
    highlights: ["50k IMDb attack & defense benchmark", "RNN, Attention-RNN, LSTM & GRU compared", "DP-SGD vs. normalization tradeoffs"],
    tags: ["Python", "Scikit-learn", "TensorFlow / Keras", "PyTorch", "NLP"],
    image: null,
    liveUrl: null,
    repoUrl: "https://github.com/ahmad-fouad1/applied-ai-notebooks",
    featured: false,
  },
  {
    id: "dna-and-applied-ml",
    title: "DNA Sequence Classification & Applied ML",
    category: "ml-dl",
    year: "2026",
    context: "Applied AI Notebooks",
    description:
      "Human DNA sequence classification with PCA/LDA and SVM/Random Forest, paired with VGG16 waste-image transfer learning and retail store clustering.",
    decision:
      "Cleaned 3,629 DNA sequences (IUPAC ambiguous symbol resolution, gap removal, padding, correlation feature selection across 1,733 encoded features) to compare grid-searched PCA vs. LDA pipelines, and fine-tuned VGG16 on 2,527 6-class waste images.",
    outcome:
      "Showed PCA preserved 7-class DNA separability far better than LDA (0.31–0.33 macro F1 ceiling on sparse encodings) and lifted waste classification validation accuracy from 64.0% (baseline CNN) to 69.1% with VGG16.",
    highlights: ["3,629 DNA sequences · PCA vs. LDA", "SVM & Random Forest grid search", "VGG16 transfer learning (+5.1% val acc)"],
    tags: ["Scikit-learn", "PCA / LDA", "SVM", "Random Forest", "VGG16", "Pandas"],
    image: null,
    liveUrl: null,
    repoUrl: "https://github.com/ahmad-fouad1/applied-ai-notebooks",
    featured: false,
  },
]
