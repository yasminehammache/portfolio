import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  imageUrl: string;
  liveUrl: string;
  githubUrl: string;
  featured: boolean;
}

export interface SkillCategory {
  id: string;
  name: string;
  description: string;
  skills: string[];
}

export interface ProcessStep {
  id: string;
  number: string;
  title: string;
  description: string;
}

export interface ContactItem {
  id: string;
  label: string;
  value: string;
}

export interface SectionVisibility {
  hero: boolean;
  about: boolean;
  projects: boolean;
  skills: boolean;
  process: boolean;
  contact: boolean;
  footer: boolean;
}

export interface PortfolioContent {
  general: {
    siteTitle: string;
    metaDescription: string;
    logoText: string;
    primaryColor: string;
    secondaryColor: string;
    accentColor: string;
    bgColor: string;
    textColor: string;
  };
  navbar: {
    logoText: string;
    logoMark: string;
    links: { label: string; href: string }[];
    ctaLabel: string;
  };
  hero: {
    badge: string;
    heading: string;
    headingHighlight: string;
    headingSuffix: string;
    description: string;
    ctaPrimary: string;
    ctaPrimaryLink: string;
    ctaSecondary: string;
    ctaSecondaryLink: string;
    stat1Value: string;
    stat1Label: string;
    stat2Value: string;
    stat2Label: string;
    stat3Value: string;
    stat3Label: string;
    miniCard1Tag: string;
    miniCard1Title: string;
    miniCard1Text: string;
    miniCard2Tag: string;
    miniCard2Title: string;
    miniCard2Text: string;
    miniCard3Tag: string;
    miniCard3Title: string;
    miniCard3Text: string;
  };
  about: {
    badge: string;
    title: string;
    subtitle: string;
    card1Title: string;
    card1Text: string;
    card2Title: string;
    card2Text: string;
  };
  projects: {
    badge: string;
    title: string;
    subtitle: string;
    items: Project[];
  };
  skills: {
    badge: string;
    title: string;
    subtitle: string;
    categories: SkillCategory[];
  };
  process: {
    badge: string;
    title: string;
    subtitle: string;
    steps: ProcessStep[];
  };
  contact: {
    badge: string;
    title: string;
    subtitle: string;
    cardTitle: string;
    cardText: string;
    contactItems: ContactItem[];
    formTitle: string;
    formNamePlaceholder: string;
    formEmailPlaceholder: string;
    formMessagePlaceholder: string;
    formButtonLabel: string;
  };
  footer: {
    copyright: string;
    socialLinks: { id: string; label: string; url: string }[];
  };
  visibility: SectionVisibility;
}

const DEFAULT_CONTENT: PortfolioContent = {
  general: {
    siteTitle: "3D Portfolio | Alex Morgan",
    metaDescription: "Modern 3D portfolio for a full-stack developer with creative UI, smooth animations, and responsive design.",
    logoText: "Alex.dev",
    primaryColor: "#8b5cf6",
    secondaryColor: "#22d3ee",
    accentColor: "#f59e0b",
    bgColor: "#0b1020",
    textColor: "#f8fafc",
  },
  navbar: {
    logoText: "Alex.dev",
    logoMark: "A",
    links: [
      { label: "Home", href: "#home" },
      { label: "About", href: "#about" },
      { label: "Projects", href: "#projects" },
      { label: "Skills", href: "#skills" },
      { label: "Process", href: "#process" },
      { label: "Contact", href: "#contact" },
    ],
    ctaLabel: "Let's Talk",
  },
  hero: {
    badge: "Available for freelance projects",
    heading: "Building",
    headingHighlight: "creative digital experiences",
    headingSuffix: "with modern 3D style",
    description: "I'm Alex, a full-stack developer focused on elegant interfaces, user-friendly experiences, and high-impact websites that look modern, feel smooth, and help brands stand out.",
    ctaPrimary: "View Projects",
    ctaPrimaryLink: "#projects",
    ctaSecondary: "Contact Me",
    ctaSecondaryLink: "#contact",
    stat1Value: "10+",
    stat1Label: "Modern website concepts",
    stat2Value: "3D UI",
    stat2Label: "Interactive user-first design",
    stat3Value: "100%",
    stat3Label: "Responsive experience",
    miniCard1Tag: "UI / UX",
    miniCard1Title: "Clean Interface",
    miniCard1Text: "Elegant layouts with smooth interactions.",
    miniCard2Tag: "Frontend",
    miniCard2Title: "Responsive Code",
    miniCard2Text: "Fast, mobile-friendly, and modern websites.",
    miniCard3Tag: "Creative Dev",
    miniCard3Title: "3D Portfolio Style",
    miniCard3Text: "Subtle motion, depth, glow, and premium feel.",
  },
  about: {
    badge: "About Me",
    title: "Modern design with real usability",
    subtitle: "A portfolio should feel impressive without becoming confusing. This concept keeps the 3D look creative, while staying readable, smooth, and easy to navigate.",
    card1Title: "Who I am",
    card1Text: "I create websites and web apps with a strong focus on modern UI, visual identity, and clean development. I enjoy transforming ideas into polished digital products that feel professional and engaging.",
    card2Title: "What I do",
    card2Text: "I design landing pages, business websites, portfolio sites, and custom web interfaces with responsive layouts, soft animations, and a premium visual style.",
  },
  projects: {
    badge: "Featured Projects",
    title: "Selected work",
    subtitle: "Example project cards with a 3D hover effect. Replace these with your real work, screenshots, and links.",
    items: [
      {
        id: "1",
        title: "Travel Platform",
        description: "A smart travel website concept helping users discover destinations, book stays, and explore activities based on budget and preferences.",
        tags: ["HTML", "CSS", "JavaScript"],
        imageUrl: "",
        liveUrl: "#",
        githubUrl: "#",
        featured: true,
      },
      {
        id: "2",
        title: "Dentist Website",
        description: "A clean and multilingual medical website with appointment flow, service sections, and a modern admin-friendly structure.",
        tags: ["UI Design", "Responsive", "Booking"],
        imageUrl: "",
        liveUrl: "#",
        githubUrl: "#",
        featured: true,
      },
      {
        id: "3",
        title: "Organic Marketplace",
        description: "A marketplace concept for local organic products with modern branding, product cards, and a simple user-friendly browsing experience.",
        tags: ["Branding", "E-commerce", "UX"],
        imageUrl: "",
        liveUrl: "#",
        githubUrl: "#",
        featured: false,
      },
    ],
  },
  skills: {
    badge: "Skills",
    title: "What I work with",
    subtitle: "Group your skills in a way that feels easy to scan instead of showing one long boring list.",
    categories: [
      {
        id: "1",
        name: "Frontend",
        description: "Interfaces that are modern, responsive, and visually polished.",
        skills: ["HTML", "CSS", "JavaScript", "React"],
      },
      {
        id: "2",
        name: "Backend",
        description: "Structured logic and scalable features for real projects.",
        skills: ["Node.js", "Express", "REST API"],
      },
      {
        id: "3",
        name: "Database",
        description: "Data modeling and integration for practical applications.",
        skills: ["MySQL", "PostgreSQL", "Supabase"],
      },
      {
        id: "4",
        name: "Design",
        description: "Beautiful layout systems, color balance, and user-centered details.",
        skills: ["Figma", "UI/UX", "Branding"],
      },
    ],
  },
  process: {
    badge: "Work Process",
    title: "How I build projects",
    subtitle: "A simple process keeps the experience professional for both the client and the end user.",
    steps: [
      { id: "1", number: "01", title: "Discover", description: "I understand the goal, audience, and visual direction before starting." },
      { id: "2", number: "02", title: "Design", description: "I plan a clean structure with modern UI and strong user experience." },
      { id: "3", number: "03", title: "Develop", description: "I turn the design into responsive and maintainable code." },
      { id: "4", number: "04", title: "Launch", description: "I optimize, test, and prepare the project for publishing and growth." },
    ],
  },
  contact: {
    badge: "Contact",
    title: "Let's build something creative",
    subtitle: "This contact section is simple, clear, and friendly. Replace the placeholders with your real links and email.",
    cardTitle: "Let's work together",
    cardText: "I'm available for portfolio websites, landing pages, business websites, and modern web interfaces with a premium look and user-friendly feel.",
    contactItems: [
      { id: "1", label: "Email", value: "yourname@email.com" },
      { id: "2", label: "GitHub", value: "github.com/yourusername" },
      { id: "3", label: "LinkedIn", value: "linkedin.com/in/yourusername" },
      { id: "4", label: "Location", value: "San Francisco, CA" },
    ],
    formTitle: "Send a message",
    formNamePlaceholder: "Your name",
    formEmailPlaceholder: "Your email",
    formMessagePlaceholder: "Tell me about your project",
    formButtonLabel: "Send Message",
  },
  footer: {
    copyright: "© 2026 Alex Morgan — Creative Developer Portfolio",
    socialLinks: [
      { id: "1", label: "GitHub", url: "https://github.com" },
      { id: "2", label: "LinkedIn", url: "https://linkedin.com" },
      { id: "3", label: "Twitter", url: "https://twitter.com" },
    ],
  },
  visibility: {
    hero: true,
    about: true,
    projects: true,
    skills: true,
    process: true,
    contact: true,
    footer: true,
  },
};

const STORAGE_KEY = "portfolio_content";

interface ContentContextType {
  content: PortfolioContent;
  updateContent: (newContent: PortfolioContent) => void;
  updateSection: <K extends keyof PortfolioContent>(section: K, data: PortfolioContent[K]) => void;
  resetToDefault: () => void;
  exportJSON: () => string;
  importJSON: (json: string) => boolean;
}

const ContentContext = createContext<ContentContextType | null>(null);

export function ContentProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<PortfolioContent>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        return {
          general: { ...DEFAULT_CONTENT.general, ...(parsed.general || {}) },
          navbar: { ...DEFAULT_CONTENT.navbar, ...(parsed.navbar || {}) },
          hero: { ...DEFAULT_CONTENT.hero, ...(parsed.hero || {}) },
          about: { ...DEFAULT_CONTENT.about, ...(parsed.about || {}) },
          projects: { ...DEFAULT_CONTENT.projects, ...(parsed.projects || {}) },
          skills: { ...DEFAULT_CONTENT.skills, ...(parsed.skills || {}) },
          process: { ...DEFAULT_CONTENT.process, ...(parsed.process || {}) },
          contact: { ...DEFAULT_CONTENT.contact, ...(parsed.contact || {}) },
          footer: { ...DEFAULT_CONTENT.footer, ...(parsed.footer || {}) },
          visibility: { ...DEFAULT_CONTENT.visibility, ...(parsed.visibility || {}) },
        };
      }
    } catch {
    }
    return DEFAULT_CONTENT;
  });

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--primary", content.general.primaryColor);
    root.style.setProperty("--secondary", content.general.secondaryColor);
    root.style.setProperty("--accent", content.general.accentColor);
    root.style.setProperty("--bg", content.general.bgColor);
    root.style.setProperty("--text", content.general.textColor);
    document.title = content.general.siteTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", content.general.metaDescription);
    } else {
      const meta = document.createElement("meta");
      meta.name = "description";
      meta.content = content.general.metaDescription;
      document.head.appendChild(meta);
    }
  }, [content.general]);

  const updateContent = (newContent: PortfolioContent) => {
    setContent(newContent);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newContent));
  };

  const updateSection = <K extends keyof PortfolioContent>(section: K, data: PortfolioContent[K]) => {
    const newContent = { ...content, [section]: data };
    updateContent(newContent);
  };

  const resetToDefault = () => {
    setContent(DEFAULT_CONTENT);
    localStorage.removeItem(STORAGE_KEY);
  };

  const exportJSON = () => JSON.stringify(content, null, 2);

  const importJSON = (json: string): boolean => {
    try {
      const parsed = JSON.parse(json);
      const merged: PortfolioContent = {
        general: { ...DEFAULT_CONTENT.general, ...(parsed.general || {}) },
        navbar: { ...DEFAULT_CONTENT.navbar, ...(parsed.navbar || {}) },
        hero: { ...DEFAULT_CONTENT.hero, ...(parsed.hero || {}) },
        about: { ...DEFAULT_CONTENT.about, ...(parsed.about || {}) },
        projects: { ...DEFAULT_CONTENT.projects, ...(parsed.projects || {}) },
        skills: { ...DEFAULT_CONTENT.skills, ...(parsed.skills || {}) },
        process: { ...DEFAULT_CONTENT.process, ...(parsed.process || {}) },
        contact: { ...DEFAULT_CONTENT.contact, ...(parsed.contact || {}) },
        footer: { ...DEFAULT_CONTENT.footer, ...(parsed.footer || {}) },
        visibility: { ...DEFAULT_CONTENT.visibility, ...(parsed.visibility || {}) },
      };
      updateContent(merged);
      return true;
    } catch {
      return false;
    }
  };

  return (
    <ContentContext.Provider value={{ content, updateContent, updateSection, resetToDefault, exportJSON, importJSON }}>
      {children}
    </ContentContext.Provider>
  );
}

export function useContent() {
  const ctx = useContext(ContentContext);
  if (!ctx) throw new Error("useContent must be used within ContentProvider");
  return ctx;
}

export { DEFAULT_CONTENT };
