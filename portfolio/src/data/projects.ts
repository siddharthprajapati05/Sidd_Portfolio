import { Project } from "~/types/data";

export const projects: Project[] = [
  {
    id: "mgrs",
    title: "Municipal Grievance Redressal System (MGRS)",
    description:
      "An AI-powered multilingual civic grievance management platform. Fine-tuned IndicBERTv2 classifies citizen complaints and predicts urgency, while rules route complaints to municipal departments, estimate deadlines, and escalate hazards.",
    techStack: ["Deep Learning", "Multilingual NLP", "Full-Stack", "Transformer Fine-Tuning", "GovTech"],
    caseStudyUrl: "/projects/mgrs",
    githubUrl: "https://github.com/siddharthprajapati05/Multilingual-NLP-Triage-for-Municipal-Grievance-Redressal",
    featured: true,
    highlights: [
      { icon: "Sparkles", label: "277.46M parameters", detail: "Fine-tuned IndicBERTv2" },
      { icon: "Database", label: "37,831 records", detail: "Multilingual grievance training corpus" },
      { icon: "TrendingUp", label: "93.8% peak accuracy", detail: "Complaint category classification" },
      { icon: "Users", label: "10 languages + Hinglish", detail: "Multilingual citizen submissions" },
      { icon: "Waypoints", label: "8 complaint categories", detail: "Automatic municipal department routing" },
      { icon: "Package", label: "4 services", detail: "Containerized with Docker Compose" },
    ],
  },
  {
    id: "ziva",
    title: "Ziva — AI Short Video Ads Generator",
    description:
      "A full-stack Generative AI SaaS that turns product photos and creative prompts into advertisement images and short social videos. Built with the PERN stack, Google GenAI, Clerk, and Cloudinary, with a credit-based generation workflow.",
    techStack: ["Generative AI", "Full-Stack SaaS", "PERN Stack", "Multimodal AI", "Cloud Integration"],
    githubUrl: "https://github.com/siddharthprajapati05/ziva-video-ads-generator",
    caseStudyUrl: "/projects/ziva",
    featured: true,
    highlights: [
      { icon: "Sparkles", label: "2 AI generation workflows", detail: "Ad images and image-to-video generation" },
      { icon: "Camera", label: "3 aspect ratios", detail: "9:16, 16:9, and 1:1" },
      { icon: "Zap", label: "20 starting credits", detail: "Allocated on registration" },
      { icon: "Package", label: "5-second default", detail: "Target video duration" },
      { icon: "Waypoints", label: "9 API endpoints", detail: "Includes the Clerk authentication webhook" },
      { icon: "Database", label: "4 service integrations", detail: "Google GenAI, Clerk, Cloudinary, and Sentry" },
    ],
  },
  {
    id: "ocr-doc-extractor",
    title: "LoRA Fine-Tuned Document Field Extractor",
    description:
      "OCR-robust structured information extraction using Qwen2.5 and QLoRA. The model corrects noisy text from synthetic Indian identity documents and extracts names, dates of birth, ID numbers, and addresses as JSON.",
    techStack: ["Generative AI", "LLM Fine-Tuning", "QLoRA", "NLP", "Document Intelligence"],
    githubUrl: "https://github.com/siddharthprajapati05/OCR-Document-Field-Extractor---LoRA-Fine-Tuning",
    caseStudyUrl: "/projects/ocr-doc-extractor",
    image: "/projects/ocr-doc-extractor.jpg",
    featured: true,
    highlights: [
      { icon: "Sparkles", label: "1.56B base parameters", detail: "Qwen2.5-1.5B-Instruct" },
      { icon: "Zap", label: "18.5M trainable parameters", detail: "1.18% of the model" },
      { icon: "TrendingUp", label: "92.0% validation exact match", detail: "15.0% zero-shot baseline" },
      { icon: "FlaskConical", label: "78.5% OOD exact match", detail: "7.5% zero-shot baseline" },
      { icon: "Database", label: "3,400 synthetic records", detail: "Training, validation, and testing" },
      { icon: "ShieldCheck", label: "100% JSON validity", detail: "Across both evaluation sets" },
    ],
  },

  {
    id: "lexarag",
    title: "LexaRAG — AI-Powered News Research Assistant",
    description:
      "Research up to three news articles and three PDFs in one conversation. LexaRAG uses semantic search and Google Gemini to answer questions, compare sources, and summarize documents with citations.",
    techStack: ["Python", "Streamlit", "LangChain", "Gemini 2.5 Flash", "Sentence Transformers", "FAISS"],
    githubUrl: "https://github.com/siddharthprajapati05/url_scrapper.git",
    caseStudyUrl: "/projects/lexarag",
    image: "/projects/rockybot.jpg",
    featured: false,
  },
  {
    id: "retail-analytics",
    title: "Retail Analytics & AI Text-to-SQL Agent",
    description:
      "Ask retail business questions in plain English. Gemini generates schema-grounded SQL, and PostgreSQL returns results for business recommendations. The platform also benchmarks indexes and partitioning with EXPLAIN ANALYZE.",
    techStack: ["Python", "PostgreSQL", "Gemini 2.0 Flash", "Streamlit", "Plotly", "Docker"],
    githubUrl: "https://github.com/siddharthprajapati05/Retail-Analytics---AI-Text-to-SQL-Agent",
    caseStudyUrl: "/projects/retail-analytics",
    featured: false,
  },
];
