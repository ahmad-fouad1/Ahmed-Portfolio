// Grouped competencies backed by verified projects, repositories, and training.

export const skillGroups = [
  {
    id: "llm-rag",
    title: "LLMs, RAG & NLP",
    note: "Multi-agent retrieval, fine-tuning, and grounded generation",
    items: [
      "Retrieval-Augmented Generation (Agentic & Hybrid RAG)",
      "Prompt Engineering",
      "LangChain",
      "LoRA / PEFT",
      "GGUF Quantization (llama.cpp)",
      "Hugging Face (Transformers, PEFT, Datasets)",
      "Sentence-Transformers",
      "ChromaDB",
      "BM25 & Reciprocal Rank Fusion (RRF)",
      "Google Gemini API",
      "Groq API",
    ],
  },
  {
    id: "ml-dl",
    title: "Machine Learning & Deep Learning",
    note: "Sequence modeling, neural architectures, and robustness",
    items: [
      "PyTorch",
      "TensorFlow / Keras",
      "Scikit-learn",
      "RNN / Attention-RNN / LSTM / GRU",
      "CNN Architectures (VGG16, ResNet, MobileNet, EfficientNet)",
      "Transfer Learning",
      "Adversarial NLP & Defenses",
      "SVM & Random Forest",
    ],
  },
  {
    id: "cv",
    title: "Computer Vision & Image Processing",
    note: "Computational photography and automated OpenCV pipelines",
    items: [
      "OpenCV",
      "scikit-image",
      "Adaptive Enhancement (CLAHE, Gamma, Bilateral, Top-Hat)",
      "HDR Alignment & Exposure Fusion",
      "ORB + RANSAC Panorama Stitching",
      "StereoBM Disparity & Depth Estimation",
      "X-Ray & Document Cleaning Pipelines",
    ],
  },
  {
    id: "data",
    title: "Data Science & Feature Engineering",
    note: "Dimensionality reduction, clustering, and evaluation",
    items: [
      "PCA & LDA",
      "TF-IDF & Case-Based Retrieval (k-NN)",
      "K-Means Clustering & Segmentation",
      "Feature Selection & EDA",
      "Pandas",
      "NumPy",
      "SciPy",
      "Matplotlib & Seaborn",
    ],
  },
  {
    id: "eng",
    title: "Backend, Full-Stack & Automation",
    note: "Production APIs, databases, and workflow automation",
    items: [
      "Python",
      "TypeScript & JavaScript",
      "SQL",
      "Java",
      "FastAPI",
      "Streamlit",
      "Node.js & Express 5",
      "Prisma ORM",
      "PostgreSQL & SQLite",
      "REST APIs (OpenAPI 3.1, Zod)",
      "React 19, Vite & Tailwind CSS",
      "n8n Workflow Automation",
    ],
  },
  {
    id: "infra",
    title: "DevOps, Deployment & Testing",
    note: "Containerized Linux VPS delivery and edge packaging",
    items: [
      "Docker & Docker Compose",
      "Linux VPS Deployment",
      "Nginx",
      "GitHub Actions (CI/CD)",
      "Git & GitHub",
      "PyInstaller & Windows Services (WinSW, DPAPI)",
      "PowerShell Automation",
      "Automated Testing (pytest, node:test)",
    ],
  },
]

export const aiTools = [
  {
    name: "Custom Python Agentic & Hybrid RAG",
    use: "9-agent supervisor workflows, ChromaDB + BM25 Reciprocal Rank Fusion, and citation verification",
  },
  {
    name: "PEFT / LoRA & llama.cpp (GGUF)",
    use: "Shared-memory base/LoRA CPU inference alongside Q4_K_M quantized GGUF benchmarking",
  },
  {
    name: "Google Gemini & Groq APIs",
    use: "Schema-validated JSON agent routing and low-temperature grounded Q&A with injection guardrails",
  },
  {
    name: "LangChain",
    use: "Prompt templates, chains, and LLM workflow pipelines (NVIDIA DLI)",
  },
  {
    name: "PyTorch & TensorFlow / Keras",
    use: "LLM inference adapters, recurrent language modeling (RNN/LSTM/GRU), and CNN transfer learning",
  },
  {
    name: "OpenCV & scikit-image",
    use: "Diagnostic auto-enhancement, HDR tone mapping, panorama stitching, and FastAPI panel splitting",
  },
  {
    name: "n8n & FastAPI Microservices",
    use: "Production RAG agents, webhook deadline reminders, and automated media processing pipelines",
  },
  {
    name: "Docker Compose & GitHub Actions",
    use: "Health-gated database migrations and automated SSH deployments to Linux VPS environments",
  },
]
