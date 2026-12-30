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
    "I’m exploring what AI can do when it has to work with real constraints. I’m especially interested in what a model can do locally when an internet connection isn’t available.",
    "I watch a lot of cricket and football. A question I kept coming back to during the World Cup was whether the underdog really had a chance.",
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
export const projects: Project[] = [];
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
