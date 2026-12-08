import type { SkillCategory } from "~/types/data";

const DI = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons";
const SI = "https://cdn.simpleicons.org";

export const skillCategories: SkillCategory[] = [
  {
    category: "Languages",
    skills: [
      { name: "Java", icon: `${DI}/java/java-original.svg` },
      { name: "Python", icon: `${DI}/python/python-original.svg` },
      { name: "C++", icon: `${DI}/cplusplus/cplusplus-original.svg` },
      { name: "JavaScript", icon: `${DI}/javascript/javascript-original.svg` },
      { name: "TypeScript", icon: `${DI}/typescript/typescript-original.svg` },
      { name: "SQL" },
    ],
  },
  {
    category: "AI / GenAI",
    skills: [
      { name: "Generative AI" },
      { name: "LLMs" },
      { name: "RAG" },
      { name: "LoRA/PEFT" },
      { name: "Hugging Face", icon: `${SI}/huggingface/FFD21E` },
      { name: "LangChain", icon: `${SI}/langchain/white` },
      { name: "FAISS" },
      { name: "Google Gemini API", icon: `${SI}/googlegemini/white` },
      { name: "Vector Search" },
      { name: "PyTorch", icon: `${DI}/pytorch/pytorch-original.svg` },
      { name: "TensorFlow", icon: `${DI}/tensorflow/tensorflow-original.svg` },
      { name: "OpenCV", icon: `${DI}/opencv/opencv-original.svg` },
      { name: "MediaPipe", icon: `${SI}/mediapipe/4285F4` },
    ],
  },
  {
    category: "Full-Stack & APIs",
    skills: [
      { name: "React.js", icon: `${DI}/react/react-original.svg` },
      { name: "React Native", icon: `${DI}/react/react-original.svg` },
      { name: "Tailwind CSS", icon: `${DI}/tailwindcss/tailwindcss-original.svg` },
      { name: "Node.js", icon: `${DI}/nodejs/nodejs-original.svg` },
      { name: "Express.js", icon: `${SI}/express/white` },
      { name: "FastAPI", icon: `${DI}/fastapi/fastapi-original.svg` },
      { name: "REST APIs" },
      { name: "JWT Authentication" },
      { name: "RBAC" },
      { name: "API Integration" },
      { name: "Vite", icon: `${DI}/vitejs/vitejs-original.svg` },
    ],
  },
  {
    category: "Databases",
    skills: [
      { name: "PostgreSQL", icon: `${DI}/postgresql/postgresql-original.svg` },
      { name: "MongoDB", icon: `${DI}/mongodb/mongodb-original.svg` },
      { name: "SQLAlchemy", icon: `${DI}/sqlalchemy/sqlalchemy-original.svg` },
      { name: "Alembic" },
      { name: "Schema/ERD Design" },
    ],
  },
  {
    category: "Cloud & DevOps",
    skills: [
      { name: "AWS (EC2, S3)", icon: `${DI}/amazonwebservices/amazonwebservices-original-wordmark.svg` },
      { name: "Docker", icon: `${DI}/docker/docker-original.svg` },
      { name: "Docker Compose", icon: `${DI}/docker/docker-original.svg` },
      { name: "Git", icon: `${DI}/git/git-original.svg` },
      { name: "Linux", icon: `${DI}/linux/linux-original.svg` },
    ],
  },
];
