// EDIT THIS FILE to replace all placeholder content.
export const profile = {
  name: "authatharv",
  role: "{{ROLE}}",
  location: "{{CITY}}",
  tagline: "{{TAGLINE}}",
};
export const about = {
  paragraphs: [
    "Lorem placeholder paragraph 1...",
    "Lorem placeholder paragraph 2...",
  ],
  skills: ["Skill 1", "Skill 2", "Skill 3"],
};
export const experience = Array.from({ length: 3 }, (_, i) => ({
  title: `Role ${i + 1}`,
  org: `Organization ${i + 1}`,
  period: "{{PERIOD}}",
  points: ["Placeholder responsibility.", "Placeholder achievement."],
}));
export interface Project {
  title: string;
  description: string;
  tags: string[];
  liveUrl: string;
  githubUrl: string;
}
export const projects: Project[] = Array.from({ length: 7 }, (_, i) => ({
  title: `Project ${i + 1}`,
  description: "Placeholder project description.",
  tags: ["Tag 1", "Tag 2"],
  liveUrl: "#",
  githubUrl: "#",
}));
export const publications = Array.from({ length: 2 }, (_, i) => ({
  title: `Publication ${i + 1}`,
  venue: "{{VENUE}}",
  year: "{{YEAR}}",
  link: "#",
}));
export const contact = {
  email: "you@example.com",
  links: [
    { label: "GitHub", url: "#" },
    { label: "LinkedIn", url: "#" },
    { label: "Codeforces", url: "#" },
  ],
  resumeUrl: "/resume.pdf",
};
export const stickers = ["STICKER 1", "STICKER 2"];
export const sections = [
  "About",
  "Experience",
  "Projects",
  "Publications",
  "Contact",
] as const;
export type Section = (typeof sections)[number];
export const apps = [
  ...sections,
  "Resume.pdf",
  "GitHub",
  "Terminal",
  "Portfolio",
] as const;
export type AppName = (typeof apps)[number];
