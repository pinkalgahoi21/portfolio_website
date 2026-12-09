export interface Project {
  title: string;
  subtitle?: string;
  date: string;
  stack: string[];
  bullets: string[];
  pitch: string;
  architecture?: string[];
  github: string;
  demo: string;
}

export interface AchievementItem {
  title: string;
  meta: string;
  detail?: string;
  kind: "cert" | "achievement";
}

export const portfolio = {
  name: "Pinkal Gahoi",
  tagline: "Aspiring SDE-1 | Backend, Distributed Systems & AI Developer",
  location: "India",
  email: "pinkalgahoi786@gmail.com",
  phone: "+91 83170 26272",
  status: "Open to SDE-1 roles",
  value:
    "I build reliable backend systems, distributed infrastructure, and production-style LLM applications.",
  summary:
    "Final-year B.Tech IT student targeting SDE-1 roles, with a backend and distributed-systems focus. Built a multi-tenant webhook delivery platform (leases, fencing tokens, retries, circuit breakers) benchmarked at 108+ deliveries/sec, plus two LLM-powered applications in production-style setups. Strong in Python, FastAPI, PostgreSQL, Redis and Docker.",
  links: {
    GitHub: "https://github.com/pinkalgahoi21",
    LinkedIn: "https://www.linkedin.com/in/pinkal-gahoi-53137b321/",
    LeetCode: "https://leetcode.com/u/coding_ranger007/",
    resume: "/Pinkal_Gahoi_Resume.pdf",
  },
  skills: {
    Languages: ["Python", "C++", "Java", "SQL"],
    Backend: [
      "FastAPI",
      "REST APIs",
      "SQLAlchemy",
      "AsyncIO",
      "JWT",
      "OAuth 2.0",
      "Webhooks",
    ],
    "Databases & Caching": [
      "PostgreSQL",
      "MySQL",
      "SQLite",
      "Redis",
      "ChromaDB",
    ],
    "AI / LLM Applications": [
      "LangChain",
      "LangGraph",
      "RAG",
      "Gemini API",
      "Groq API",
    ],
    "Tools & DevOps": ["Git", "GitHub", "Docker", "Docker Compose"],
    "Core CS": [
      "Data Structures & Algorithms",
      "OOP",
      "DBMS",
      "Operating Systems",
      "Computer Networks",
    ],
    "System Design Fundamentals": [
      "Load Balancing",
      "Caching",
      "Rate Limiting",
      "Consistent Hashing",
      "Sharding & Replication",
      "CAP Theorem",
      "Message Queues",
      "Event Streaming",
    ],
  },
  education: [
    [
      "Vellore Institute of Technology, Vellore",
      "B.Tech in Information Technology",
      "July 2023 – July 2027",
      "CGPA: 8.14",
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
  achievements: [
    {
      title: "Oracle Certified Professional: Java SE 11 Developer",
      meta: "Jul 2026 – Aug 2026",
      kind: "cert",
    },
    {
      title: "Solved 250 problems on LeetCode",
      meta: "Data Structures & Algorithms",
      detail: "Across data structures and algorithms.",
      kind: "achievement",
    },
  ] as AchievementItem[],
  contact: "Have an SDE-1 opportunity? I’d love to hear about it.",
  nav: ["About", "Projects", "Skills", "Education", "Achievements", "Contact"],
  projects: [
    {
      title: "HookRelay",
      subtitle: "Multi-Tenant Webhook Delivery Platform",
      date: "2026",
      stack: ["Python", "FastAPI", "PostgreSQL", "Redis", "Docker"],
      bullets: [
        "Designed a reliable webhook delivery system with atomic event fan-out, durable PostgreSQL delivery records and producer-side idempotency.",
        "Built concurrent workers using expiring leases and claim-token fencing to prevent stale worker state updates; added exponential-backoff retries, per-destination circuit breakers and manual replay.",
        "Hardened the platform with HMAC-SHA256 payload signing, SSRF protection on destinations and admission limits; added a dashboard for monitoring deliveries.",
        "Achieved 108.47 deliveries/sec with 8 workers and reconciled 4,380 deliveries during continuous-load testing.",
      ],
      pitch:
        "A reliable multi-tenant webhook delivery platform with lease-based workers, fencing tokens, circuit breakers, and 108+ deliveries/sec throughput.",
      architecture: [
        "Producer + idempotency key",
        "Atomic PostgreSQL fan-out",
        "Leased workers + fencing tokens",
        "HMAC-SHA256 + SSRF guard",
        "Retries, circuit breakers & replay",
      ],
      github: "https://github.com/pinkalgahoi21/webhook-relay",
      demo: "https://hookrelay.pinkalgahoi.me/login",
    },
    {
      title: "FarmerBot (Agri-Bot)",
      subtitle: "Multilingual Agricultural Advisor",
      date: "Feb 2026 – Apr 2026",
      stack: [
        "Python",
        "LangGraph",
        "FastAPI",
        "ChromaDB",
        "Groq",
        "Whisper",
      ],
      bullets: [
        "Built a multilingual AI advisory platform for Indian farmers, delivered through a web interface and a Telegram bot with text, voice and image inputs.",
        "Implemented LangGraph agent routing across tools (weather API, government-scheme search, ChromaDB RAG) so recommendations are grounded in curated agricultural references.",
        "Added crop-disease diagnosis from uploaded photos with Groq Vision, plus voice interaction via Whisper transcription and gTTS responses; stored farmer profiles in SQLite.",
      ],
      pitch:
        "A multilingual AI advisory platform via web and Telegram supporting text, voice, and crop-disease image inputs.",
      architecture: [
        "Web / Telegram (text, voice, photo)",
        "Whisper STT + Groq Vision",
        "LangGraph agent routing",
        "Weather, Schemes & ChromaDB RAG",
        "SQLite profiles + gTTS reply",
      ],
      github: "https://github.com/pinkalgahoi21/agri-bot-system",
      demo: "",
    },
    {
      title: "PlacementPilot",
      subtitle: "Placement Email Automation",
      date: "Jun 2026 – Jul 2026",
      stack: [
        "Python",
        "LangChain",
        "Gemini API",
        "Gmail API",
        "OAuth 2.0",
      ],
      bullets: [
        "Automated ingestion of Gmail placement emails via OAuth 2.0 and extracted structured job criteria using LLM-based parsing.",
        "Built a Gemini + LangChain pipeline matching job requirements to student profiles, reaching 90% eligibility classification accuracy.",
        "Sends targeted Telegram alerts and processes 50+ placement emails/day with no manual effort.",
      ],
      pitch:
        "An automated Gmail-to-Telegram pipeline that parses placement emails and matches eligibility at 90% accuracy.",
      architecture: [
        "Gmail API (OAuth 2.0)",
        "LLM job criteria parsing",
        "Gemini + LangChain matching",
        "Targeted Telegram alerts",
      ],
      github: "https://github.com/pinkalgahoi21/placement-pilot",
      demo: "",
    },
  ] satisfies Project[],
};
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
export const siteUrl =
  (process.env.NEXT_PUBLIC_SITE_URL || "https://pinkalgahoi21.github.io").replace(
    /\/$/,
    "",
  ) + basePath;
