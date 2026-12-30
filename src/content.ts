// Edit this file to update portfolio content.
export const profile = {
  name: "Atharv Bacchewar",
  role: "Computer engineering student",
  location: "Pune, Maharashtra",
  tagline:
    "Open to internships and full-time opportunities in AI and software engineering.",
};
export const about = {
  paragraphs: [
    "I grew up in Nanded, where I went to primary school. Now I live in Pune and I’m in my third year of computer engineering at Vishwakarma Institute of Technology.",
    "I’m exploring what AI can do when it has to work with real constraints. For Wild Quest, I built a voice-driven hiking companion that runs on my laptop even when the trail has no internet connection.",
    "I watch a lot of cricket and football. A question I kept coming back to during the World Cup was whether the underdog really had a chance. I turned that into a project, comparing team rankings with expected goals and match results to estimate the odds of an upset.",
  ],
  photos: [
    {
      src: "/atharv-portrait.webp",
      alt: "Atharv taking a mirror selfie",
      caption: "Atharv Bacchewar",
    },
    {
      src: "/atharv-presenting.webp",
      alt: "Atharv presenting with a microphone at the Zero Latency Builder Sprint finale",
      caption: "At the Zero Latency Builder Sprint finale",
    },
  ],
  skills: ["Python", "LangGraph", "RAG", "FastAPI", "scikit-learn", "React"],
};
export const experience = [
  {
    title: "SecureIQ",
    org: "MIT Cipathon · Team DomainDiggers",
    period: "April–May 2026",
    points: [
      "Built a local AI workflow that explains security findings and suggests fixes without sending data to external APIs.",
      "Our team placed eighth out of 300 teams.",
    ],
  },
  {
    title: "FIFA World Cup Upset Predictor",
    org: "Independent project",
    period: "June 2026",
    points: [
      "Combined rankings, historical results and event-level match data to estimate upset probabilities.",
      "A class-weighted random forest reached a ROC-AUC of 0.70. I used SHAP to explore which signals influenced its predictions.",
    ],
  },
];
export interface Project {
  title: string;
  description: string;
  tags: string[];
}
export const projects: Project[] = [
  {
    title: "Recall",
    description:
      "I built a shared workspace where people collaborate with planner, executor and reviewer agents on long-running tasks. Recall placed in the top ten at the Moss hackathon in Bangalore.",
    tags: ["LangGraph", "FastAPI", "React"],
  },
  {
    title: "Wild Quest",
    description:
      "A voice-only game master turns a hiking trail into a spoken adventure. Speech recognition, narration and the language model all run on-device.",
    tags: ["whisper.cpp", "Local LLM", "Offline TTS"],
  },
  {
    title: "DermAI",
    description:
      "I trained a model to classify three skin types from images, then used vector search to retrieve recommendations. Caching embeddings sped up repeat queries.",
    tags: ["scikit-learn", "LanceDB", "Python"],
  },
  {
    title: "World Cup Upset Predictor",
    description:
      "A football forecasting project that brings team rankings, shot quality and historical results into one model and explains its predictions with SHAP.",
    tags: ["Random forest", "SHAP", "Football"],
  },
  {
    title: "SecureIQ",
    description:
      "Our hackathon team built a privacy-first security dashboard with local explanations and a phishing detector tuned to scams reported in India.",
    tags: ["Ollama", "React", "FastAPI"],
  },
];
export const publications = [
  {
    title:
      "Sanjeevani: A Predictive Failure Detection and Self-Healing Software Using AIOps",
    year: "2026",
    venue: "ICIMIA · IEEE Xplore",
    description:
      "We combined Isolation Forest and PCA to flag unusual software behaviour, then used logistic regression to forecast failures. A retrieval-based assistant explains likely causes, and a person approves each proposed fix.",
    link: "https://ieeexplore.ieee.org/document/11745074",
  },
  {
    title:
      "Nura: An AI-Driven Skincare Recommendation System for Personalized Skincare",
    year: "2025",
    venue: "IMACSI · SCITEPRESS",
    description:
      "We built a recommendation system that uses a person’s skin profile to suggest a personalised skincare routine.",
    link: "https://www.scitepress.org/PublicationsDetail.aspx?ID=Ub7WeEMzYRg=&t=1",
  },
];
export const contact = {
  email: "bachhewaratharva@gmail.com",
  links: [
    { label: "GitHub", url: "https://github.com/Atharva14518" },
    {
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/atharv-bacchewar-25b939322/",
    },
  ],
  resumeUrl: "/resume.pdf",
};
export const sections = [
  "About",
  "Experience",
  "Projects",
  "Publications",
  "Contact",
] as const;
export type Section = (typeof sections)[number];
export const shortcuts = [
  "Showcase",
  "Crease Clock",
  "Pass Map",
  "Resume.pdf",
  "GitHub",
  "Terminal",
] as const;
export const apps = [...shortcuts, ...sections] as const;
export type AppName = (typeof apps)[number];
