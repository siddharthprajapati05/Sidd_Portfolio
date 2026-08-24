import { SkillCategory } from "~/types/data";

const DI = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons";
const SI = "https://cdn.simpleicons.org";

export const skillCategories: SkillCategory[] = [
  {
    category: "Languages",
    skills: [
      { name: "Python", icon: `${DI}/python/python-original.svg` },
      { name: "Java", icon: `${DI}/java/java-original.svg` },
      { name: "C++", icon: `${DI}/cplusplus/cplusplus-original.svg` },
      { name: "JavaScript", icon: `${DI}/javascript/javascript-original.svg` },
      { name: "SQL", icon: `${DI}/mysql/mysql-original.svg` },
    ],
  },
  {
    category: "ML & Deep Learning",
    skills: [
      { name: "PyTorch", icon: `${DI}/pytorch/pytorch-original.svg` },
      { name: "TensorFlow", icon: `${DI}/tensorflow/tensorflow-original.svg` },
      { name: "scikit-learn", icon: `${DI}/scikitlearn/scikitlearn-original.svg` },
      { name: "Transformers", icon: `${SI}/huggingface/FFD21E` },
    ],
  },
  {
    category: "Gen AI & LLMs",
    skills: [
      { name: "LangChain", icon: `${SI}/langchain/1C3C3C` },
      { name: "RAG", icon: `${SI}/semanticweb/white` },
      { name: "LoRA / PEFT", icon: `${SI}/huggingface/FFD21E` },
      { name: "Prompt Eng.", icon: `${SI}/googlegemini/white` },
    ],
  },
  {
    category: "Computer Vision",
    skills: [
      { name: "OpenCV", icon: `${DI}/opencv/opencv-original.svg` },
      { name: "MediaPipe", icon: `${SI}/mediapipe/4285F4` },
    ],
  },
  {
    category: "Full-Stack & Databases",
    skills: [
      { name: "React", icon: `${DI}/react/react-original.svg` },
      { name: "Node.js", icon: `${DI}/nodejs/nodejs-original.svg` },
      { name: "Express", icon: `${SI}/express/white` },
      { name: "FastAPI", icon: `${DI}/fastapi/fastapi-original.svg` },
      { name: "MongoDB", icon: `${DI}/mongodb/mongodb-original.svg` },
      { name: "PostgreSQL", icon: `${DI}/postgresql/postgresql-original.svg` },
    ],
  },
  {
    category: "Tools & Platforms",
    skills: [
      { name: "Git", icon: `${DI}/git/git-original.svg` },
      { name: "Docker", icon: `${DI}/docker/docker-original.svg` },
      { name: "n8n", icon: `${SI}/n8n/EA4B71` },
      { name: "Linux", icon: `${DI}/linux/linux-original.svg` },
      { name: "Vercel", icon: `${SI}/vercel/white` },
    ],
  },
];
