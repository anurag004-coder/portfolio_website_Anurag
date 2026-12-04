export interface FlagshipProject {
  id: string;
  title: string;
  category: string;
  problem: string;
  approach: string;
  measuredResult: {
    value: string;
    label: string;
    method: string;
  };
  designNotes: string;
  stack: string[];
  imageSrc?: string;
  diagramSrc?: string;
  imageAlt?: string;
  diagramAlt?: string;
  liveUrl?: string;
  githubUrl: string;
}

export interface CompactProject {
  id: string;
  title: string;
  category: string;
  problem: string;
  approach: string;
  measuredResult: {
    value: string;
    label: string;
    method: string;
  };
  designNotes: string;
  stack: string[];
  imageSrc?: string;
  imageAlt?: string;
  liveUrl?: string;
  githubUrl: string;
}

export interface InternshipItem {
  role: string;
  company: string;
  period: string;
  location: string;
  description: string;
  bullets: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
}

export const portfolioData = {
  personal: {
    name: "Anurag Ashu",
    shortName: "Anurag",
    roleHeadline: "AI/ML Engineer | RAG, Computer Vision, LLM Applications",
    degree: "B.Tech in Artificial Intelligence & Machine Learning",
    university: "Adamas University",
    availability: "Graduating 2027 · open to ML internships and full-time roles",
    tagline: "Building computer vision, RAG with citations, and NLP systems end to end.",
    bio: "Final-year student specializing in practical AI systems. I focus on spatial computer vision, retrieval-augmented generation with verified source citations, explainable clinical ML, and domain-adapted NLP.",
    location: "Kolkata, India",
    email: "anuragjha724@gmail.com",
    github: "https://github.com/anurag004-coder",
    linkedin: "https://www.linkedin.com/in/anurag-ashu-834837263",
    canonicalUrl: "https://portfolio-website-anurag.vercel.app"
  },

  education: {
    university: "Adamas University",
    degree: "B.Tech in Artificial Intelligence & Machine Learning",
    graduation: "Expected 2027",
    cgpa: "8.08 / 10.0 (through semester 6)",
    location: "Kolkata, India",
    coursework: [
      "Machine Learning & Pattern Recognition",
      "Deep Learning & Computer Vision",
      "Natural Language Processing",
      "Data Structures & Algorithms",
      "Database Management Systems",
      "Operating Systems"
    ]
  },

  internships: [
    {
      role: "Data Scientist Intern",
      company: "Magillabs Technology Private Limited (Second Brain Labs)",
      period: "Jun 2026 – Jul 2026",
      location: "Remote",
      description: "Exploratory data analysis and baseline ML modeling on enterprise datasets.",
      bullets: [
        "Preprocessed multi-source enterprise datasets and conducted exploratory distribution analysis for statistical anomaly detection.",
        "Built predictive machine learning baseline models and assembled interactive reporting dashboards for internal metric tracking."
      ]
    },
    {
      role: "Operations Manager",
      company: "Autoikigai",
      period: "May 2025 – Present",
      location: "Remote (Texas, US)",
      description: "Workflow automation and Agency Management System data pipelines.",
      bullets: [
        "Spearheaded workflow automation and system integrations across US insurance agency clients, eliminating 20+ hours/week of repetitive manual administration.",
        "Engineered automated data pipelines integrating directly with AMS360, Applied Epic, EZLynx, and HawkSoft for COI requests and client intake."
      ]
    },
    {
      role: "Data Analytics Intern",
      company: "InAmigos Foundation",
      period: "Jun 2026",
      location: "Remote",
      description: "Operational metric analysis and structured reporting.",
      bullets: [
        "Analyzed operational engagement metrics and compiled structured summary reports.",
        "Awarded Certificate of Appreciation for technical commitment and timely delivery."
      ]
    }
  ] as InternshipItem[],

  certifications: [
    {
      title: "Oracle Certified Foundations Associate — Agentic AI",
      issuer: "Oracle University",
      date: "Aug 2026",
      credentialId: "330864404AAI26OFA"
    },
    {
      title: "Gen AI Tools Assessment (NSQF Level 5, Gold - 94%)",
      issuer: "IT-ITeS NASSCOM & Govt. of India",
      date: "Sep 2026",
      credentialId: "FSP/2026/9/10375254"
    },
    {
      title: "Model Context Protocol: Advanced Topics",
      issuer: "Anthropic",
      date: "2026",
      credentialId: "gn63wcnfm7nf-1787653034"
    },
    {
      title: "Claude with the Anthropic API",
      issuer: "Anthropic",
      date: "2026",
      credentialId: "ajeropc7do2r-1787637410"
    },
    {
      title: "Introduction to Large Language Models",
      issuer: "Google Cloud",
      date: "2026"
    },
    {
      title: "Elements of AI (2 ECTS Credits)",
      issuer: "University of Helsinki & MinnaLearn",
      date: "Aug 2026",
      credentialId: "mooc.fi: vl3o2m921or"
    },
    {
      title: "Natural Language Processing (NLP) & Text Mining",
      issuer: "Simplilearn",
      date: "Aug 2026",
      credentialId: "10637608"
    },
    {
      title: "Data Science with Python Step by Step",
      issuer: "MindLuster",
      date: "Aug 2026",
      credentialId: "54d049fa"
    }
  ] as CertificationItem[],

  skills: [
    {
      category: "Languages",
      items: ["Python", "C/C++", "SQL", "JavaScript", "TypeScript"]
    },
    {
      category: "ML, Deep Learning & XAI",
      items: ["PyTorch", "TensorFlow", "Scikit-Learn", "XGBoost", "YOLOv11", "ByteTrack", "OpenCV", "SHAP", "LIME", "PCA"]
    },
    {
      category: "RAG, NLP & Backend",
      items: ["FastAPI", "Qdrant Vector DB", "BM25 Retrieval", "Cross-Encoder Reranking", "Hugging Face Transformers", "PostgreSQL", "SQLite", "Docker", "Next.js", "Streamlit"]
    },
    {
      category: "Data & Testing Tools",
      items: ["Pandas", "NumPy", "Matplotlib", "Seaborn", "Plotly", "Pytest", "Git", "Linux / Bash"]
    }
  ],

  // 3 Flagship Projects (AI/ML Job Market Priority: RAG -> Computer Vision -> Explainable ML Benchmark)
  flagshipProjects: [
    {
      id: "studymind",
      title: "StudyMind — Grounded Study Assistant with Verified Citations",
      category: "Retrieval-Augmented Generation (RAG)",
      problem:
        "Conventional conversational LLMs frequently hallucinate facts and lack verbatim citations when students query dense textbooks, lecture slides, and research papers.",
      approach:
        "Engineered a retrieval and verification pipeline combining dense embeddings and BM25Plus via Reciprocal Rank Fusion (k=60), untrusted context fencing to resist prompt injection, deterministic verbatim quote-matching with PDF split-viewer highlighting, and explicit abstention when evidence is weak.",
      measuredResult: {
        value: "100.00% Recall@6 · 100.00% Verbatim Citation Accuracy",
        label: "40-Query Evaluation",
        method: "Evaluated offline in-memory over 20 answerable, 10 unanswerable, and 10 adversarial queries (Dense-only 80.0% vs BM25-only 95.0% vs Hybrid RRF 100.0%; MRR 0.8517; 90.0% abstention correctness; 100.0% injection resistance; 4.66 ms p95; using MockEmbeddingAdapter BoW vectors + extractive fallback)."
      },
      designNotes:
        "FastAPI + SQLAlchemy backend, Qdrant / in-memory vector store + BM25Plus lexical index, RapidFuzz quote verifier, sliding-window rate limiter (60 req/min/user), 71 pytest tests passing.",
      stack: ["Python", "FastAPI", "Qdrant", "BM25", "SQLAlchemy", "PostgreSQL", "Docker", "Pytest"],
      imageSrc: "/projects/studymind.png",
      diagramSrc: "/projects/studymind-arch.svg",
      imageAlt: "StudyMind grounded chat UI displaying verified inline citations and source previews",
      diagramAlt: "StudyMind grounded retrieval and citation verification architecture diagram",
      liveUrl: "https://studymind-app-blue.vercel.app",
      githubUrl: "https://github.com/anurag004-coder/studymind"
    },
    {
      id: "football-analysis-computer-vision",
      title: "Autonomous Football Computer Vision & Tactical Pipeline",
      category: "Computer Vision & Spatial Analytics",
      problem:
        "Single-camera broadcast football footage lacks automated 2D pitch coordinates, space control maps, and player physical telemetry without costly multi-camera stadium rigs.",
      approach:
        "Implemented a two-pass computer vision pipeline coupling YOLOv11 detection with ByteTrack association, HSV pitch-masked K-Means kit clustering, planar homography projection onto 105m × 68m FIFA pitch coordinates, and dynamic Voronoi space control partitions.",
      measuredResult: {
        value: "8.80 FPS (RTX 3050 GPU) · 0.0 Jump Switches/min",
        label: "Proxy Tracking & Throughput Benchmark",
        method: "Live 100-frame run on sample_match.mp4 (1920×1080 @ 25 fps, yolo11n.pt): 13.61 avg players/frame, 41.5% short-track fragmentation (<10f); 30.1%–41.0% fragmentation across saved 500-frame clips. MOTA/IDF1/mAP50 not formally benchmarked (no ground-truth MOT labels)."
      },
      designNotes:
        "YOLOv11 + ByteTrack tracking, 105m × 68m FIFA pitch model, <0.10 px synthetic 4-point unit test, dynamic Voronoi space partitions, directed passing volume graphs.",
      stack: ["Python", "PyTorch", "YOLOv11", "ByteTrack", "OpenCV", "Docker", "Vercel"],
      imageSrc: "/projects/football-cv.jpg",
      diagramSrc: "/projects/football-cv-arch.svg",
      imageAlt: "Football computer vision tracking showing player bounding boxes and tactical radar",
      diagramAlt: "Football analytics computer vision pipeline architecture diagram",
      liveUrl: "https://football-analysis-computer-vision-eight.vercel.app/",
      githubUrl: "https://github.com/anurag004-coder/football-analysis-computer-vision"
    },
    {
      id: "cardio-pulse-diagnostics",
      title: "Cardio Pulse Diagnostics — Clinical ML Benchmark & XAI Simulator",
      category: "Tabular ML Benchmarking & Explainable AI",
      problem:
        "Clinical cardiovascular records contain physiological anomalies and collinear blood-pressure/BMI signals that inflate error rates and obscure bedside risk factors.",
      approach:
        "Built a zero-leakage pipeline filtering 1,437 anomalies out of 70,000 records into a balanced 6,000-patient cohort (14 engineered hemodynamic/BMI features), benchmarking 6 classifiers with 10-component PCA under 5-fold stratified CV and deploying global SHAP & local LIME explanations into an ECG-paper Vercel simulator.",
      measuredResult: {
        value: "0.8035 ROC-AUC (SVM + PCA) · 75.92% Accuracy (RF + PCA)",
        label: "Held-Out Test Benchmark (N = 1,200)",
        method: "Stratified 80/20 split (4,800 train / 1,200 test): RBF-SVM + PCA reached 0.8035 AUC (5-fold CV 0.7835 ± 0.0181); Random Forest + PCA gained +0.0064 AUC to 0.8014 (0.7454 F1). 10 PCA components retained 96.61% variance."
      },
      designNotes:
        "Zero-leakage StandardScaler + PCA fit exclusively on training fold; SVM, Random Forest, XGBoost, Logistic Regression, AdaBoost, Decision Tree compared side by side; static Vercel ECG simulator.",
      stack: ["Python", "Scikit-Learn", "XGBoost", "PCA", "SHAP", "LIME", "Pandas", "Vercel"],
      imageSrc: "/projects/cardio-pulse.png",
      imageAlt: "Cardio Pulse Diagnostics ECG-paper clinical risk simulator and PCA benchmark UI",
      liveUrl: "https://cardio-pulse-diagnostics.vercel.app",
      githubUrl: "https://github.com/anurag004-coder/cardio-pulse-diagnostics"
    }
  ] as FlagshipProject[],

  // Compact Projects (Other Shipped Systems)
  compactProjects: [
    {
      id: "mono-time",
      title: "Mono Time — Timepiece Storefront & Wrist-Fit Concierge",
      category: "Full-Stack Web & Sizing Heuristics",
      problem:
        "Online watch buyers cannot verify whether a specific case diameter and lug-to-lug span will fit their wrist circumference, leading to sizing returns, while standard bots lack catalog-grounded advice.",
      approach:
        "Built a Next.js App Router storefront with a trigonometric wrist-fit calculator evaluating lug overhang against flat wrist width, paired with a FastAPI REST backend, SQLite order persistence, IP rate limiting (6 req/min), and offline local concierge fallback.",
      measuredResult: {
        value: "25 / 25 Backend Tests · Live Storefront",
        label: "Auth, Security & API Suite",
        method: "All 25 pytest checks pass across admin 401/429 rate-limit, toggle-stock auth guard, RAG routing, and GST invoicing; frontend live on Vercel with offline catalog fallback."
      },
      designNotes:
        "Next.js 13 App Router, TypeScript, Tailwind CSS, FastAPI REST API, SQLite/PostgreSQL SQLAlchemy schema, Render blueprint prepared for backend hosting.",
      stack: ["Next.js", "TypeScript", "FastAPI", "SQLite", "Tailwind CSS", "Vercel"],
      liveUrl: "https://frontend-mu-seven-gmmp4fw1jh.vercel.app",
      githubUrl: "https://github.com/anurag004-coder/mono-time"
    },
    {
      id: "financial-sentiment-analyzer",
      title: "Context-Aware Financial Sentiment Analyzer",
      category: "Financial NLP & Sequence Modeling",
      problem:
        "General sentiment models misinterpret financial idioms, treating cost-cutting or restructuring as negative rather than positive investor signals.",
      approach:
        "Deployed and evaluated a pre-trained financial DistilRoBERTa model (mrm8488/distilroberta-finetuned-financial-news-sentiment-analysis); built the batch evaluation interface and benchmark harness against Financial PhraseBank (1–50 items).",
      measuredResult: {
        value: "98.23% Accuracy",
        label: "Benchmark Accuracy",
        method: "Evaluated on Financial PhraseBank (sentences_allagree test set, batch size 1–50)"
      },
      designNotes:
        "Pre-trained DistilRoBERTa backbone (mrm8488/distilroberta-finetuned-financial-news-sentiment-analysis), 3-class softmax (Positive, Negative, Neutral), Streamlit interface with ISO-8859-1 CSV ingestion.",
      stack: ["Python", "DistilRoBERTa", "Hugging Face", "PyTorch", "Streamlit", "Pandas"],
      liveUrl: "https://financialsentimentanalyzer04.streamlit.app/",
      githubUrl: "https://github.com/anurag004-coder/Financial_Sentiment_Analyzer"
    },
    {
      id: "custom-sentiment-dashboard",
      title: "Custom Sentiment Analysis Transformer Dashboard",
      category: "NLP & Sequence Classification",
      problem:
        "Off-the-shelf sentiment heuristics miss negation and context, requiring custom Transformer weights and a clean batch-scoring interface.",
      approach:
        "Fine-tuned a 2-class DistilBERT sequence classification model (Anurag4848/sentiment-analysis-custom), published safetensors weights to Hugging Face Hub, engineered a Streamlit dashboard for single-text and CSV/Excel scoring, and benchmarked weights on SST-2 validation.",
      measuredResult: {
        value: "86.12% Accuracy · 0.8612 Macro-F1",
        label: "External Cross-Dataset Benchmark (SST-2 Validation)",
        method: "Evaluated on all 872 labeled sentences of stanfordnlp/sst2 validation split (Neg F1: 0.8617, Pos F1: 0.8608); original fine-tuning dataset was unrecorded so SST-2 serves as an external benchmark."
      },
      designNotes:
        "DistilBERT encoder (66.95M parameters) hosted on Hugging Face Hub, Streamlit Cloud deployment with Plotly distribution charts and Model Card documentation.",
      stack: ["Python", "PyTorch", "Hugging Face Transformers", "Streamlit", "Plotly"],
      liveUrl: "https://custom-sentiment-analysis-dashboard-fine-tuned-ai-model-pkgxql.streamlit.app/",
      githubUrl: "https://github.com/anurag004-coder/Custom-Sentiment-Analysis-Dashboard"
    }
  ] as CompactProject[],

  // Compact "More Projects" Row
  moreProjects: [
    {
      id: "calories-burnt-prediction",
      title: "Calorie Expenditure Prediction Engine",
      category: "Predictive Modeling & Regression",
      problem:
        "Estimating caloric burn during exercise requires non-linear regression across correlated physiological and workout telemetry signals.",
      approach:
        "Merged 15,000 exercise and calorie samples (80/20 split: 12,000 train / 3,000 test), trained an XGBoost Regressor, migrated model loading from Pickle to Joblib with trusted-source checks, and exported gain feature importance visualizations.",
      measuredResult: {
        value: "MAE = 1.48 kcal (Baseline) · 1.2248 kcal (Tuned)",
        label: "Mean Absolute Error (N = 3,000 Test Split)",
        method: "Initial notebook baseline measured MAE = 1.48 kcal; tuned train_model.py (300 estimators, lr 0.05, max_depth 5) measured MAE = 1.2248 kcal and R² = 0.9992 on the 3,000 held-out test samples."
      },
      designNotes:
        "XGBoost Regressor serialized via Joblib, 7 biometric inputs (Duration accounts for 90.28% of split gain), Streamlit UI with WHO BMI stratification.",
      stack: ["Python", "XGBoost", "Scikit-Learn", "Joblib", "Pandas", "Streamlit"],
      githubUrl: "https://github.com/anurag004-coder/CaloriesBurntPrediction_App"
    }
  ] as CompactProject[]
};
