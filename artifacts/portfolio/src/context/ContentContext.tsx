import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { useLanguage, type Lang } from "./LanguageContext";

export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  imageUrl: string;
  videoUrl: string;
  videoStorageKey: string;
  videoEnabled: boolean;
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

export type MultiLangContent = Record<Lang, PortfolioContent>;

const BASE_PROJECTS: Project[] = [
  { id: "1", title: "Travel Platform", description: "A smart travel website concept helping users discover destinations, book stays, and explore activities based on budget and preferences.", tags: ["HTML", "CSS", "JavaScript"], imageUrl: "", videoUrl: "", videoStorageKey: "", videoEnabled: false, liveUrl: "#", githubUrl: "#", featured: true },
  { id: "2", title: "Dentist Website", description: "A clean and multilingual medical website with appointment flow, service sections, and a modern admin-friendly structure.", tags: ["UI Design", "Responsive", "Booking"], imageUrl: "", videoUrl: "", videoStorageKey: "", videoEnabled: false, liveUrl: "#", githubUrl: "#", featured: true },
  { id: "3", title: "Organic Marketplace", description: "A marketplace concept for local organic products with modern branding, product cards, and a simple user-friendly browsing experience.", tags: ["Branding", "E-commerce", "UX"], imageUrl: "", videoUrl: "", videoStorageKey: "", videoEnabled: false, liveUrl: "#", githubUrl: "#", featured: false },
];

const BASE_SKILLS: SkillCategory[] = [
  { id: "1", name: "Frontend", description: "Interfaces that are modern, responsive, and visually polished.", skills: ["HTML", "CSS", "JavaScript", "React"] },
  { id: "2", name: "Backend", description: "Structured logic and scalable features for real projects.", skills: ["Node.js", "Express", "REST API"] },
  { id: "3", name: "Database", description: "Data modeling and integration for practical applications.", skills: ["MySQL", "PostgreSQL", "Supabase"] },
  { id: "4", name: "Design", description: "Beautiful layout systems, color balance, and user-centered details.", skills: ["Figma", "UI/UX", "Branding"] },
];

const BASE_STEPS: ProcessStep[] = [
  { id: "1", number: "01", title: "Discover", description: "I understand the goal, audience, and visual direction before starting." },
  { id: "2", number: "02", title: "Design", description: "I plan a clean structure with modern UI and strong user experience." },
  { id: "3", number: "03", title: "Develop", description: "I turn the design into responsive and maintainable code." },
  { id: "4", number: "04", title: "Launch", description: "I optimize, test, and prepare the project for publishing and growth." },
];

const BASE_CONTACTS: ContactItem[] = [
  { id: "1", label: "Email", value: "yourname@email.com" },
  { id: "2", label: "GitHub", value: "github.com/yourusername" },
  { id: "3", label: "LinkedIn", value: "linkedin.com/in/yourusername" },
  { id: "4", label: "Location", value: "Algeria" },
];

const SOCIAL_LINKS = [
  { id: "1", label: "GitHub", url: "https://github.com" },
  { id: "2", label: "LinkedIn", url: "https://linkedin.com" },
  { id: "3", label: "Twitter", url: "https://twitter.com" },
];

const VISIBILITY: SectionVisibility = { hero: true, about: true, projects: true, skills: true, process: true, contact: true, footer: true };

const GENERAL = {
  siteTitle: "3D Portfolio | Alex Morgan",
  metaDescription: "Modern 3D portfolio for a full-stack developer with creative UI, smooth animations, and responsive design.",
  logoText: "Alex.dev",
  primaryColor: "#306DCA",
  secondaryColor: "#5CB5F4",
  accentColor: "#ADE5FD",
  bgColor: "#050A1A",
  textColor: "#f8fafc",
};

const NAVBAR_EN = { logoText: "Alex.dev", logoMark: "A", links: [{ label: "Home", href: "#home" }, { label: "About", href: "#about" }, { label: "Projects", href: "#projects" }, { label: "Skills", href: "#skills" }, { label: "Process", href: "#process" }, { label: "Contact", href: "#contact" }], ctaLabel: "Let's Talk" };
const NAVBAR_FR = { ...NAVBAR_EN, links: [{ label: "Accueil", href: "#home" }, { label: "À propos", href: "#about" }, { label: "Projets", href: "#projects" }, { label: "Compétences", href: "#skills" }, { label: "Processus", href: "#process" }, { label: "Contact", href: "#contact" }], ctaLabel: "Discutons" };
const NAVBAR_AR = { ...NAVBAR_EN, links: [{ label: "الرئيسية", href: "#home" }, { label: "عني", href: "#about" }, { label: "المشاريع", href: "#projects" }, { label: "المهارات", href: "#skills" }, { label: "العملية", href: "#process" }, { label: "التواصل", href: "#contact" }], ctaLabel: "لنتحدث" };

export const DEFAULT_CONTENT_EN: PortfolioContent = {
  general: GENERAL,
  navbar: NAVBAR_EN,
  hero: {
    badge: "Available for freelance projects",
    heading: "Building",
    headingHighlight: "creative digital experiences",
    headingSuffix: "with modern 3D style",
    description: "I'm Alex, a full-stack developer focused on elegant interfaces, user-friendly experiences, and high-impact websites that look modern, feel smooth, and help brands stand out.",
    ctaPrimary: "View Projects", ctaPrimaryLink: "#projects",
    ctaSecondary: "Contact Me", ctaSecondaryLink: "#contact",
    stat1Value: "10+", stat1Label: "Modern website concepts",
    stat2Value: "3D UI", stat2Label: "Interactive user-first design",
    stat3Value: "100%", stat3Label: "Responsive experience",
    miniCard1Tag: "UI / UX", miniCard1Title: "Clean Interface", miniCard1Text: "Elegant layouts with smooth interactions.",
    miniCard2Tag: "Frontend", miniCard2Title: "Responsive Code", miniCard2Text: "Fast, mobile-friendly, and modern websites.",
    miniCard3Tag: "Creative Dev", miniCard3Title: "3D Portfolio Style", miniCard3Text: "Subtle motion, depth, glow, and premium feel.",
  },
  about: {
    badge: "About Me", title: "Modern design with real usability",
    subtitle: "A portfolio should feel impressive without becoming confusing. This concept keeps the 3D look creative, while staying readable, smooth, and easy to navigate.",
    card1Title: "Who I am", card1Text: "I create websites and web apps with a strong focus on modern UI, visual identity, and clean development. I enjoy transforming ideas into polished digital products that feel professional and engaging.",
    card2Title: "What I do", card2Text: "I design landing pages, business websites, portfolio sites, and custom web interfaces with responsive layouts, soft animations, and a premium visual style.",
  },
  projects: { badge: "Featured Projects", title: "Selected work", subtitle: "Example project cards with a 3D hover effect. Replace these with your real work, screenshots, and links.", items: BASE_PROJECTS },
  skills: { badge: "Skills", title: "What I work with", subtitle: "Group your skills in a way that feels easy to scan instead of showing one long boring list.", categories: BASE_SKILLS },
  process: { badge: "Work Process", title: "How I build projects", subtitle: "A simple process keeps the experience professional for both the client and the end user.", steps: BASE_STEPS },
  contact: {
    badge: "Contact", title: "Let's build something creative",
    subtitle: "This contact section is simple, clear, and friendly. Replace the placeholders with your real links and email.",
    cardTitle: "Let's work together", cardText: "I'm available for portfolio websites, landing pages, business websites, and modern web interfaces with a premium look and user-friendly feel.",
    contactItems: BASE_CONTACTS,
    formTitle: "Send a message", formNamePlaceholder: "Your name", formEmailPlaceholder: "Your email", formMessagePlaceholder: "Tell me about your project", formButtonLabel: "Send Message",
  },
  footer: { copyright: "© 2026 Alex Morgan — Creative Developer Portfolio", socialLinks: SOCIAL_LINKS },
  visibility: VISIBILITY,
};

export const DEFAULT_CONTENT_FR: PortfolioContent = {
  general: { ...GENERAL, siteTitle: "Portfolio 3D | Alex Morgan", metaDescription: "Portfolio 3D moderne pour un développeur full-stack avec une UI créative, des animations fluides et un design responsive." },
  navbar: NAVBAR_FR,
  hero: {
    badge: "Disponible pour des projets freelance",
    heading: "Créer",
    headingHighlight: "des expériences numériques créatives",
    headingSuffix: "avec un style 3D moderne",
    description: "Je suis Alex, développeur full-stack axé sur les interfaces élégantes, les expériences conviviales et les sites web à fort impact, qui semblent modernes, fluides et aident les marques à se démarquer.",
    ctaPrimary: "Voir les projets", ctaPrimaryLink: "#projects",
    ctaSecondary: "Me contacter", ctaSecondaryLink: "#contact",
    stat1Value: "10+", stat1Label: "Concepts de sites modernes",
    stat2Value: "3D UI", stat2Label: "Design interactif centré utilisateur",
    stat3Value: "100%", stat3Label: "Expérience responsive",
    miniCard1Tag: "UI / UX", miniCard1Title: "Interface Soignée", miniCard1Text: "Mises en page élégantes avec des interactions fluides.",
    miniCard2Tag: "Frontend", miniCard2Title: "Code Responsive", miniCard2Text: "Sites modernes, rapides et adaptés aux mobiles.",
    miniCard3Tag: "Créatif Dev", miniCard3Title: "Style Portfolio 3D", miniCard3Text: "Mouvement subtil, profondeur, lueur et sensation premium.",
  },
  about: {
    badge: "À propos de moi", title: "Design moderne avec une vraie utilisabilité",
    subtitle: "Un portfolio doit sembler impressionnant sans devenir confus. Ce concept garde le look 3D créatif, tout en restant lisible, fluide et facile à naviguer.",
    card1Title: "Qui je suis", card1Text: "Je crée des sites et des applications web avec un fort accent sur l'interface moderne, l'identité visuelle et le développement propre. J'aime transformer des idées en produits numériques soignés.",
    card2Title: "Ce que je fais", card2Text: "Je conçois des landing pages, des sites d'entreprise, des portfolios et des interfaces web personnalisées avec des layouts responsives, des animations douces et un style visuel premium.",
  },
  projects: {
    badge: "Projets en vedette", title: "Travaux sélectionnés",
    subtitle: "Cartes de projets avec un effet de survol 3D. Remplacez-les par vos vrais travaux, captures d'écran et liens.",
    items: BASE_PROJECTS.map((p) => ({
      ...p,
      title: p.id === "1" ? "Plateforme de Voyage" : p.id === "2" ? "Site Dentiste" : "Marché Bio",
      description: p.id === "1" ? "Un concept de site de voyage intelligent aidant les utilisateurs à découvrir des destinations, réserver des séjours et explorer des activités selon leur budget." : p.id === "2" ? "Un site médical propre et multilingue avec flux de prise de rendez-vous, sections de services et structure moderne." : "Un concept de marché pour les produits bio locaux avec un branding moderne et une navigation conviviale.",
    })),
  },
  skills: {
    badge: "Compétences", title: "Ce avec quoi je travaille",
    subtitle: "Regroupez vos compétences d'une manière facile à parcourir plutôt qu'une longue liste ennuyeuse.",
    categories: BASE_SKILLS.map((c) => ({
      ...c,
      name: c.id === "1" ? "Frontend" : c.id === "2" ? "Backend" : c.id === "3" ? "Base de données" : "Design",
      description: c.id === "1" ? "Interfaces modernes, responsives et visuellement soignées." : c.id === "2" ? "Logique structurée et fonctionnalités évolutives pour de vrais projets." : c.id === "3" ? "Modélisation des données et intégration pour des applications pratiques." : "Systèmes de mise en page, équilibre des couleurs et détails centrés utilisateur.",
    })),
  },
  process: {
    badge: "Processus de travail", title: "Comment je construis les projets",
    subtitle: "Un processus simple maintient l'expérience professionnelle pour le client et l'utilisateur final.",
    steps: [
      { id: "1", number: "01", title: "Découvrir", description: "Je comprends l'objectif, le public et la direction visuelle avant de commencer." },
      { id: "2", number: "02", title: "Concevoir", description: "Je planifie une structure propre avec une UI moderne et une forte expérience utilisateur." },
      { id: "3", number: "03", title: "Développer", description: "Je transforme la conception en code responsive et maintenable." },
      { id: "4", number: "04", title: "Lancer", description: "J'optimise, teste et prépare le projet pour la publication et la croissance." },
    ],
  },
  contact: {
    badge: "Contact", title: "Construisons quelque chose de créatif",
    subtitle: "Cette section de contact est simple, claire et conviviale. Remplacez les espaces réservés par vos vrais liens et email.",
    cardTitle: "Travaillons ensemble", cardText: "Je suis disponible pour des sites portfolios, des landing pages, des sites d'entreprise et des interfaces web modernes avec un aspect premium et une utilisation conviviale.",
    contactItems: BASE_CONTACTS,
    formTitle: "Envoyer un message", formNamePlaceholder: "Votre nom", formEmailPlaceholder: "Votre email", formMessagePlaceholder: "Parlez-moi de votre projet", formButtonLabel: "Envoyer le message",
  },
  footer: { copyright: "© 2026 Alex Morgan — Portfolio Développeur Créatif", socialLinks: SOCIAL_LINKS },
  visibility: VISIBILITY,
};

export const DEFAULT_CONTENT_AR: PortfolioContent = {
  general: { ...GENERAL, siteTitle: "محفظة ثلاثية الأبعاد | أليكس مورغان", metaDescription: "محفظة ثلاثية الأبعاد حديثة لمطور full-stack مع واجهة إبداعية ورسوم متحركة سلسة وتصميم متجاوب." },
  navbar: NAVBAR_AR,
  hero: {
    badge: "متاح للمشاريع الحرة",
    heading: "أبني",
    headingHighlight: "تجارب رقمية إبداعية",
    headingSuffix: "بأسلوب ثلاثي الأبعاد الحديث",
    description: "أنا أليكس، مطور full-stack أركز على الواجهات الأنيقة والتجارب سهلة الاستخدام والمواقع عالية التأثير التي تبدو حديثة وسلسة وتساعد العلامات التجارية على التميز.",
    ctaPrimary: "عرض المشاريع", ctaPrimaryLink: "#projects",
    ctaSecondary: "تواصل معي", ctaSecondaryLink: "#contact",
    stat1Value: "+10", stat1Label: "مفاهيم مواقع حديثة",
    stat2Value: "UI ثلاثي", stat2Label: "تصميم تفاعلي يركز على المستخدم",
    stat3Value: "100%", stat3Label: "تجربة متجاوبة",
    miniCard1Tag: "UI / UX", miniCard1Title: "واجهة نظيفة", miniCard1Text: "تخطيطات أنيقة مع تفاعلات سلسة.",
    miniCard2Tag: "الواجهة الأمامية", miniCard2Title: "كود متجاوب", miniCard2Text: "مواقع حديثة سريعة ومناسبة للهاتف المحمول.",
    miniCard3Tag: "مطور إبداعي", miniCard3Title: "أسلوب محفظة ثلاثية الأبعاد", miniCard3Text: "حركة خفية وعمق وتوهج وإحساس بالجودة العالية.",
  },
  about: {
    badge: "عني", title: "تصميم حديث مع سهولة استخدام حقيقية",
    subtitle: "يجب أن تبدو المحفظة مثيرة للإعجاب دون أن تصبح محيرة. يحافظ هذا المفهوم على مظهر ثلاثي الأبعاد إبداعي مع البقاء مقروءاً وسلساً وسهل التنقل.",
    card1Title: "من أنا", card1Text: "أقوم بإنشاء مواقع وتطبيقات ويب مع التركيز القوي على واجهة المستخدم الحديثة والهوية البصرية والتطوير النظيف. أستمتع بتحويل الأفكار إلى منتجات رقمية متقنة.",
    card2Title: "ما أفعله", card2Text: "أصمم صفحات الهبوط ومواقع الأعمال ومواقع المحافظ والواجهات المخصصة مع تخطيطات متجاوبة ورسوم متحركة ناعمة وأسلوب بصري راقٍ.",
  },
  projects: {
    badge: "المشاريع المميزة", title: "الأعمال المختارة",
    subtitle: "بطاقات مشاريع بتأثير تحريك ثلاثي الأبعاد. استبدلها بأعمالك الحقيقية وصور الشاشة والروابط.",
    items: BASE_PROJECTS.map((p) => ({
      ...p,
      title: p.id === "1" ? "منصة السفر" : p.id === "2" ? "موقع طبيب الأسنان" : "سوق المنتجات العضوية",
      description: p.id === "1" ? "مفهوم موقع سفر ذكي يساعد المستخدمين على اكتشاف الوجهات وحجز الإقامات واستكشاف الأنشطة وفق الميزانية والتفضيلات." : p.id === "2" ? "موقع طبي متعدد اللغات مع تدفق حجز المواعيد وأقسام الخدمات والهيكل الإداري الحديث." : "مفهوم سوق للمنتجات العضوية المحلية مع علامة تجارية حديثة وبطاقات منتجات وتجربة تصفح سهلة الاستخدام.",
    })),
  },
  skills: {
    badge: "المهارات", title: "ما أعمل به",
    subtitle: "قم بتجميع مهاراتك بطريقة سهلة المسح بدلاً من عرض قائمة طويلة ومملة.",
    categories: BASE_SKILLS.map((c) => ({
      ...c,
      name: c.id === "1" ? "الواجهة الأمامية" : c.id === "2" ? "الواجهة الخلفية" : c.id === "3" ? "قاعدة البيانات" : "التصميم",
      description: c.id === "1" ? "واجهات حديثة ومتجاوبة ومصقولة بصرياً." : c.id === "2" ? "منطق منظم وميزات قابلة للتوسع للمشاريع الحقيقية." : c.id === "3" ? "نمذجة البيانات والتكامل للتطبيقات العملية." : "أنظمة التخطيط وتوازن الألوان والتفاصيل المحورية للمستخدم.",
    })),
  },
  process: {
    badge: "عملية العمل", title: "كيف أبني المشاريع",
    subtitle: "العملية البسيطة تحافظ على الاحترافية لكل من العميل والمستخدم النهائي.",
    steps: [
      { id: "1", number: "01", title: "الاكتشاف", description: "أفهم الهدف والجمهور والاتجاه البصري قبل البدء." },
      { id: "2", number: "02", title: "التصميم", description: "أخطط هيكلاً نظيفاً مع واجهة مستخدم حديثة وتجربة مستخدم قوية." },
      { id: "3", number: "03", title: "التطوير", description: "أحول التصميم إلى كود متجاوب وقابل للصيانة." },
      { id: "4", number: "04", title: "الإطلاق", description: "أحسّن وأختبر وأُعد المشروع للنشر والنمو." },
    ],
  },
  contact: {
    badge: "التواصل", title: "لنبني شيئاً إبداعياً",
    subtitle: "قسم التواصل هذا بسيط وواضح وودي. استبدل العناصر النائبة بروابطك الحقيقية والبريد الإلكتروني.",
    cardTitle: "لنعمل معاً", cardText: "أنا متاح لمواقع المحافظ وصفحات الهبوط ومواقع الأعمال والواجهات الحديثة بمظهر راقٍ وسهولة استخدام.",
    contactItems: BASE_CONTACTS,
    formTitle: "إرسال رسالة", formNamePlaceholder: "اسمك", formEmailPlaceholder: "بريدك الإلكتروني", formMessagePlaceholder: "أخبرني عن مشروعك", formButtonLabel: "إرسال الرسالة",
  },
  footer: { copyright: "© 2026 أليكس مورغان — محفظة مطور إبداعي", socialLinks: SOCIAL_LINKS },
  visibility: VISIBILITY,
};

export const DEFAULT_MULTILANG: MultiLangContent = {
  en: DEFAULT_CONTENT_EN,
  fr: DEFAULT_CONTENT_FR,
  ar: DEFAULT_CONTENT_AR,
};

const STORAGE_KEY = "portfolio_multilang_v2";

interface ContentContextType {
  allContent: MultiLangContent;
  updateSection: <K extends keyof PortfolioContent>(lang: Lang, section: K, data: PortfolioContent[K]) => void;
  updateAll: (lang: Lang, content: PortfolioContent) => void;
  resetToDefault: () => void;
  exportJSON: () => string;
  importJSON: (json: string) => boolean;
}

const ContentContext = createContext<ContentContextType | null>(null);

function migrateProjects(items: Project[]): Project[] {
  return items.map((p) => ({
    videoUrl: "",
    videoStorageKey: "",
    videoEnabled: false,
    ...p,
  }));
}

function mergeContent(stored: Partial<MultiLangContent>): MultiLangContent {
  const merge = (lang: Lang, def: PortfolioContent, src: Partial<PortfolioContent> = {}): PortfolioContent => {
    const srcProjects = src.projects || {};
    const mergedProjects = { ...def.projects, ...srcProjects };
    if (srcProjects.items) mergedProjects.items = migrateProjects(srcProjects.items);
    return {
      general: { ...def.general, ...(src.general || {}) },
      navbar: { ...def.navbar, ...(src.navbar || {}) },
      hero: { ...def.hero, ...(src.hero || {}) },
      about: { ...def.about, ...(src.about || {}) },
      projects: mergedProjects,
      skills: { ...def.skills, ...(src.skills || {}) },
      process: { ...def.process, ...(src.process || {}) },
      contact: { ...def.contact, ...(src.contact || {}) },
      footer: { ...def.footer, ...(src.footer || {}) },
      visibility: { ...def.visibility, ...(src.visibility || {}) },
    };
  };
  return {
    en: merge("en", DEFAULT_CONTENT_EN, stored.en),
    fr: merge("fr", DEFAULT_CONTENT_FR, stored.fr),
    ar: merge("ar", DEFAULT_CONTENT_AR, stored.ar),
  };
}

export function ContentProvider({ children }: { children: ReactNode }) {
  const [allContent, setAllContent] = useState<MultiLangContent>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) return mergeContent(JSON.parse(stored));
    } catch { /* ignore */ }
    return DEFAULT_MULTILANG;
  });

  const save = (next: MultiLangContent) => {
    setAllContent(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  };

  const updateSection = <K extends keyof PortfolioContent>(lang: Lang, section: K, data: PortfolioContent[K]) => {
    const next: MultiLangContent = { ...allContent, [lang]: { ...allContent[lang], [section]: data } };
    save(next);
  };

  const updateAll = (lang: Lang, content: PortfolioContent) => {
    save({ ...allContent, [lang]: content });
  };

  const resetToDefault = () => {
    setAllContent(DEFAULT_MULTILANG);
    localStorage.removeItem(STORAGE_KEY);
  };

  const exportJSON = () => JSON.stringify(allContent, null, 2);

  const importJSON = (json: string): boolean => {
    try {
      const parsed = JSON.parse(json);
      save(mergeContent(parsed));
      return true;
    } catch { return false; }
  };

  return (
    <ContentContext.Provider value={{ allContent, updateSection, updateAll, resetToDefault, exportJSON, importJSON }}>
      {children}
    </ContentContext.Provider>
  );
}

export function useContent() {
  const ctx = useContext(ContentContext);
  if (!ctx) throw new Error("useContent must be used within ContentProvider");
  return ctx;
}

export function useTranslatedContent(): PortfolioContent {
  const { allContent } = useContent();
  const { lang } = useLanguage();
  return allContent[lang];
}

export function useGeneralSettings() {
  const { allContent } = useContent();
  const { lang } = useLanguage();
  const general = allContent[lang].general;

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--primary", general.primaryColor);
    root.style.setProperty("--secondary", general.secondaryColor);
    root.style.setProperty("--accent", general.accentColor);
    root.style.setProperty("--bg", general.bgColor);
    root.style.setProperty("--text", general.textColor);
    document.title = general.siteTitle;
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement("meta");
      (metaDesc as HTMLMetaElement).name = "description";
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute("content", general.metaDescription);
  }, [general]);
}

export { DEFAULT_MULTILANG as DEFAULT_CONTENT };
