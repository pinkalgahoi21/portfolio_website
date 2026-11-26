export interface Project {
  title: string;
  date: string;
  stack: string[];
  bullets: string[];
  pitch: string;
  architecture?: string[];
  github: string;
  demo: string;
}
export const portfolio = {
  name: "Pinkal Gahoi",
  tagline: "Aspiring SDE-1 | Backend & Generative AI Developer",
  location: "India",
  email: "pinkalgahoi786@gmail.com",
  phone: "+91 83170 26272",
  status: "Open to SDE-1 roles",
  value:
    "I build backend systems and AI applications that turn real-world inputs into useful answers.",
  summary:
    "Information Technology undergraduate with strong foundations in software engineering, data structures and algorithms, backend development, machine learning, and generative AI. Experienced in building scalable applications and solving real-world problems through software development.",
  links: {
    GitHub: "https://github.com/pinkalgahoi21",
    LinkedIn: "https://www.linkedin.com/in/pinkal-gahoi-53137b321/",
    LeetCode: "https://leetcode.com/u/coding_ranger007/",
    resume: "/Pinkal_Gahoi_Resume.pdf",
  },
  skills: {
    Languages: ["Python", "C++", "Java"],
    "Core CS": ["Data Structures and Algorithms", "OOPs", "DBMS", "OS", "CN"],
    "Generative AI": [
      "LangChain",
      "LangGraph",
      "RAG",
      "Prompt Engineering",
      "LangSmith",
    ],
    Backend: ["FastAPI", "REST APIs"],
    Databases: ["MySQL/PostgreSQL", "SQLite", "ChromaDB", "FAISS"],
    Tools: ["Git/GitHub", "Docker"],
  },
  education: [
    [
      "Vellore Institute of Technology, Vellore",
      "B.Tech in Information Technology",
      "July 2023 – July 2027",
      "CGPA 8.14",
    ],
    [
      "B.K.D. Aldrich Public School, Orai",
      "Class XII (CBSE)",
      "May 2021 – July 2022",
      "86.0%",
    ],
    [
      "B.K.D. Aldrich Public School, Orai",
      "Class X (CBSE)",
      "May 2019 – July 2020",
      "92.8%",
    ],
  ],
  cert: [
    "Oracle Certified Professional: Java SE 11 Developer",
    "Jul 2026 – Aug 2026",
    "Covered Java fundamentals, OOP, exception handling.",
  ],
  contact: "Have an SDE-1 opportunity? I’d love to hear about it.",
  nav: ["About", "Projects", "Skills", "Education", "Certification", "Contact"],
  projects: [
    {
      title: "PlacementPilot",
      date: "June 2026 – July 2026",
      stack: [
        "Python",
        "LangChain",
        "Google Gemini API",
        "OAuth 2.0",
        "REST APIs",
      ],
      bullets: [
        "Built an AI placement assistant using the Gmail API (OAuth 2.0) to securely auto-fetch placement emails, eliminating manual inbox tracking.",
        "Engineered an LLM-driven (Gemini, LangChain) eligibility evaluation pipeline matching job requirements to student profiles with 90% classification accuracy.",
        "Integrated the Telegram Bot API for real-time alerts, cutting notification time from hours to under 60 seconds.",
        "Processed 50+ placement emails/day end-to-end with zero manual intervention.",
      ],
      pitch:
        "An AI assistant that screens placement emails for eligibility and sends matching opportunities to Telegram.",
      architecture: [
        "Gmail",
        "OAuth 2.0 fetch",
        "Gemini + LangChain",
        "Telegram alert",
      ],
      github: "",
      demo: "",
    },
    {
      title: "FarmerBot",
      date: "Feb 2026 – April 2026",
      stack: [
        "Python",
        "LLaMA 4 Scout",
        "OpenAI Whisper",
        "gTTS",
        "ChromaDB",
        "SQLite",
      ],
      bullets: [
        "Built a multilingual Telegram bot supporting text, voice and image inputs across 38 Indian languages for AI-driven agricultural advisory.",
        "Designed a multimodal pipeline using Groq-hosted LLaMA 4 Scout, Whisper (speech-to-text) and gTTS (multilingual voice output) for end-to-end conversational reasoning.",
        "Built a 3-tier medicine retrieval system (curated datasets, ChromaDB semantic search, LLM fallback), improving recommendation coverage by 40%.",
        "Integrated the OpenWeatherMap API for weather-aware crop advisory and SQLite-based farmer profile management for personalised, context-aware responses.",
      ],
      pitch:
        "A multilingual Telegram assistant for personalised, weather-aware agricultural advice.",
      architecture: [
        "Text / voice / image",
        "Whisper for speech",
        "LLaMA 4 Scout",
        "Curated data → ChromaDB → LLM fallback",
        "Text or gTTS reply",
      ],
      github: "",
      demo: "",
    },
    {
      title: "Pedestrian Detection",
      date: "Nov 2025 – Dec 2025",
      stack: ["Python", "TensorFlow", "OpenCV", "NumPy", "Matplotlib"],
      bullets: [
        "Built a binary image classification system to detect pedestrians using the WiderPerson dataset (15K+ images).",
        "Trained and benchmarked 5 architectures (VGG19, ResNet50, Xception, InceptionV3, ViT), achieving up to 94% test accuracy with the best-performing model.",
        "Improved model robustness via preprocessing, class balancing and data augmentation (rotation, flip, zoom) using TensorFlow and OpenCV.",
        "Visualised training/validation metrics using Matplotlib to benchmark architectures and select the optimal model.",
      ],
      pitch:
        "An image classifier that compares five architectures for pedestrian detection.",
      architecture: [
        "WiderPerson images",
        "Preprocessing & augmentation",
        "Train five architectures",
        "Compare test accuracy",
      ],
      github: "",
      demo: "",
    },
  ],
};
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
export const siteUrl =
  (process.env.NEXT_PUBLIC_SITE_URL || "https://pinkal-gahoi-portfolio.neoninlet2.chatgpt.site").replace(
    /\/$/,
    "",
  ) + basePath;
