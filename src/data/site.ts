export type NavItem = {
  label: string;
  href: `#${string}`;
};

export const siteConfig = {
  name: "Asif Nazir",
  role: "MERN Stack Full-Stack Developer",
  title: "Asif Nazir — MERN Stack Full-Stack Developer",
  description:
    "I build modern web applications and responsive digital experiences using React, Next.js, Node.js, Express, MongoDB and WordPress.",
  technologies: [
    "React.js",
    "Next.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "WordPress",
  ],
} as const;

export const navItems: readonly NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
] as const;

export const heroContent = {
  statusLabel: "Currently building",
  eyebrow: "MERN STACK FULL-STACK DEVELOPER",
  headingLine1: "Building Digital Experiences",
  headingLine2: "That Make an Impact.",
  description:
    "I build modern web applications and responsive digital experiences using React, Next.js, Node.js, Express, MongoDB and WordPress.",
  primaryCta: {
    label: "Explore My Work",
    href: "#projects",
  },
  secondaryCta: {
    label: "Let's Connect",
    href: "#contact",
  },
} as const;
