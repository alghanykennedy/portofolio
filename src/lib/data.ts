export interface Project {
  id: string;
  name: string;
  description: string;
  tags: string[];
  status: string;
  year: string;
  link: string;
}

export interface Technology {
  name: string;
  size: "sm" | "md" | "lg";
  icon: string;
}

export interface Experience {
  dateRange: string;
  company: string;
  role: string;
  description: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: string;
  color?: string;
}

export interface ContactLink {
  label: string;
  description: string;
  href: string;
  icon: string;
  color: string;
}

export const projects: Project[] = [
  {
    id: "freightos",
    name: "FreightOS",
    description:
      "A digital operations platform for freight forwarders, streamlining import-export workflows with real-time tracking.",
    tags: ["React", "Vite", "TypeScript", "PostgreSQL"],
    status: "Enterprise",
    year: "2026",
    link: "https://freight-os-seven.vercel.app/",
  },
  {
    id: "myroyal",
    name: "MyRoyal",
    description:
      "An integrated HR platform that bringing essential workflows into one system for greater efficiency and less complexity.",
    tags: ["Flutter", "Laravel", "PostgreSQL", "Firebase"],
    status: "Production",
    year: "2024",
    link: "https://play.google.com/store/apps/details?id=com.myroyal",
  },
  {
    id: "m-syariah",
    name: "M-Syariah",
    description:
      "A mobile banking platform that brings financial services into one seamless digital experience.",
    tags: ["Flutter", "Python", "Java", "Docker", "AWS", "Firebase"],
    status: "Production",
    year: "2023",
    link: "https://apps.apple.com/id/app/m-syariah/id1530760308",
  },
];

export const technologies: Technology[] = [
  { name: "Go", size: "lg", icon: "Go" },
  { name: "React", size: "lg", icon: "Re" },
  { name: "Next.js", size: "lg", icon: "N" },
  { name: "TypeScript", size: "md", icon: "TS" },
  { name: "Node.js", size: "md", icon: "No" },
  { name: "Python", size: "md", icon: "Py" },
  { name: "PostgreSQL", size: "md", icon: "Pg" },
  { name: "Docker", size: "md", icon: "Dk" },
  { name: "AWS", size: "sm", icon: "AWS" },
  { name: "Git", size: "sm", icon: "Git" },
  { name: "GitHub", size: "sm", icon: "GH" },
  { name: "Postman", size: "sm", icon: "Po" },
  { name: "OpenAPI", size: "sm", icon: "API" },
  { name: "Claude", size: "sm", icon: "Cl" },
  { name: "Astro", size: "sm", icon: "As" },
];

export const experiences: Experience[] = [
  {
    dateRange: "FEB 2024 — PRESENT",
    company: "PT Royal Abadi Sejahtera",
    role: "Mobile Developer",
    description:
      "Detail oriented Mobile Application Developer experienced in building high-performance iOS and Android apps. Recognized for launching top-rated apps on Productivity Category Play Store and reducing app sizes by 40% through strict asset and code optimization.",
  },
  {
    dateRange: "2024 — PRESENT",
    company: "Freelance",
    role: "Software Engineer",
    description:
      "Built end-to-end web applications from scratch using any tech stacks and cloud native architectures. Adept at automating CI/CD pipelines to slash deployment times while consistently delivering complex software projects ahead of deadlines with a focus on practical delivery, clean implementation, and maintainable production workflows.",
  },
  {
    dateRange: "JUL 2023 — FEB 2024",
    company: "Bank Mega Syariah",
    role: "E-channel & Branch Delivery System Application Specialist",
    description:
      "Worked on the M-Syariah digital banking platform, supporting and maintaining digital financial services including online account opening, account information, fund transfers, e-wallet top-ups, bill payments, ZISWAF, and other customer-facing banking features. Contributed to ensuring reliable digital transaction workflows and a seamless banking experience for customers.",
  },
];

export const socialLinks: SocialLink[] = [
  {
    label: "GitHub",
    href: "https://github.com/alghanykennedy",
    icon: "github",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/alghanykennedyadam/",
    icon: "linkedin",
  },
  {
    label: "Email",
    href: "mailto:alghanyka@gmail.com",
    icon: "mail",
  },
  {
    label: "Instagram",
    href: "https://instagram.com/alghanykennedy",
    icon: "instagram",
  },
];

export const contactLinks: ContactLink[] = [
  {
    label: "LinkedIn",
    description: "Connect professionally",
    href: "https://www.linkedin.com/in/alghanykennedyadam/",
    icon: "linkedin",
    color: "#0A66C2",
  },
  {
    label: "Email",
    description: "alghanyka@gmail.com",
    href: "mailto:alghanyka@gmail.com",
    icon: "mail",
    color: "#F04438",
  },
  {
    label: "Instagram",
    description: "@alghanykennedy",
    href: "https://instagram.com/alghanykennedy",
    icon: "instagram",
    color: "#E1306C",
  },
];
