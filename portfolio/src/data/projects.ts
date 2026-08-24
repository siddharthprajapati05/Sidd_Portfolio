import { Project } from "~/types/data";

export const projects: Project[] = [
  // ── Main Projects (top row: left + right) ──
  {
    id: "FRAMS",
    title: "Face Recognition Attendance Management System",
    description:
      "AI-powered attendance system using real-time face recognition with OpenCV. Automates attendance marking with trained ML models, MySQL storage, and CSV export.",
    techStack: ["Python", "OpenCV", "Tkinter", "NumPy", "Pandas", "MySQL", "Computer Vision"],
    image: "/projects/face-attendance.jpg",
    featured: true,
    githubUrl: "https://github.com/siddharthprajapati05/Face_Attendence.git",
    highlights: [
      {
        icon: "Camera",
        label: "Face Recognition",
        detail: "OpenCV + LBPH for real-time detection",
      },
      {
        icon: "Database",
        label: "Dual Storage",
        detail: "MySQL + CSV backup",
      },
      {
        icon: "Waypoints",
        label: "ML Training",
        detail: "Auto image capture & model training",
      },
      {
        icon: "ShieldCheck",
        label: "Admin Panel",
        detail: "Secure login & student management",
      },
    ],
  },
  {
    id: "ocr-doc-extractor",
    title: "OCR Document Field Extractor — LoRA Fine-Tuning",
    description:
      "QLoRA fine-tuned Qwen2.5-1.5B to extract structured JSON from noisy OCR output of identity documents. Achieves 78.5% exact match on out-of-distribution data — up from 7.5% zero-shot.",
    techStack: [
      "Python",
      "PyTorch",
      "Transformers",
      "LoRA / PEFT",
      "bitsandbytes",
      "trl (SFTTrainer)",
      "Qwen2.5-1.5B-Instruct",
      "QLoRA (4-bit NF4)",
    ],
    githubUrl: "https://github.com/siddharthprajapati05/OCR-Document-Field-Extractor---LoRA-Fine-Tuning",
    image: "/projects/ocr-doc-extractor.jpg",
    featured: true,
    highlights: [
      {
        icon: "Sparkles",
        label: "QLoRA 4-bit",
        detail: "1.18% params trained, ~4 GB VRAM",
      },
      {
        icon: "FlaskConical",
        label: "Synthetic Data",
        detail: "Custom noise generator (3–18% error)",
      },
      {
        icon: "TrendingUp",
        label: "78.5% Exact Match",
        detail: "Up from 7.5% zero-shot baseline",
      },
      {
        icon: "ShieldCheck",
        label: "Completion Masking",
        detail: "Loss on output only, not prompts",
      },
    ],
  },

  // ── Secondary Projects (bottom row: 3 equal columns) ──
  {
    id: "AI News Research Tool",
    title: "AI News Research Tool",
    description:
      "An AI-powered news research assistant that allows users to extract insights from multiple online articles using Retrieval-Augmented Generation (RAG). It processes URLs, creates vector embeddings, and enables users to ask questions with accurate, context-based answers powered by Google Gemini.",
    techStack: [
      "Python",
      "Streamlit",
      "LangChain",
      "Google Gemini API",
      "FAISS",
      "HuggingFace Embeddings",
      "RAG",
    ],
    githubUrl: "https://github.com/siddharthprajapati05/url_scrapper.git",
    image: "/projects/rockybot.jpg",
    featured: false,
  },
  {
    id: "AI Virtual Mouse using Hand Gestures",
    title: "AI Virtual Mouse using Hand Gestures",
    description:
      "An AI-based virtual mouse system that enables users to control the computer cursor using real-time hand gestures. Built with computer vision and hand tracking, it allows cursor movement, clicking, and scrolling without physical hardware.",
    techStack: [
      "Python",
      "OpenCV",
      "MediaPipe",
      "PyAutoGUI",
      "Computer Vision",
      "Gesture Recognition",
    ],
    image: "/projects/secondbrain.jpg",
    featured: false,
  },
  {
    id: "coming-soon",
    title: "Coming Soon",
    description:
      "Another innovative project is on the way. Check back soon.",
    techStack: ["???"],
    image: "/projects/placeholder.jpg",
    featured: false,
    disabled: true,
  },
];

