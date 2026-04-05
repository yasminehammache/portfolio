import { SiGithub } from "react-icons/si";
import { Mail, Linkedin } from "lucide-react";
import project1Img from "@/assets/images/project-1.png";
import project2Img from "@/assets/images/project-2.png";
import project3Img from "@/assets/images/project-3.png";

export const PORTFOLIO_DATA = {
  personal: {
    name: "Alex Morgan",
    role: "Full Stack Developer",
    tagline: "Full Stack Developer crafting modern websites and web applications with clean design, responsive layouts, and user-focused experiences.",
    shortIntro: "I build fast, accessible, and scalable digital products that deliver real value. Specializing in modern web technologies and polished user interfaces.",
    email: "alex@email.com",
  },
  social: [
    {
      name: "GitHub",
      url: "https://github.com",
      icon: SiGithub,
    },
    {
      name: "LinkedIn",
      url: "https://linkedin.com",
      icon: Linkedin,
    },
    {
      name: "Email",
      url: "mailto:alex@email.com",
      icon: Mail,
    },
  ],
  about: {
    title: "About Me",
    bio: [
      "I am a passionate Full Stack Developer with a keen eye for design and a drive for solving complex problems. Over the years, I've honed my skills in creating modern, scalable web applications from end to end.",
      "My approach is user-centric: I believe that great code should serve a great experience. Whether I'm designing a database schema, building an API, or perfecting a CSS animation, I keep the end-user in mind.",
      "Currently based in San Francisco, I'm always looking for the next challenging project to tackle."
    ]
  },
  skills: {
    frontend: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Tailwind CSS", "Framer Motion"],
    backend: ["Node.js", "Express", "Next.js", "REST APIs"],
    database: ["MongoDB", "MySQL", "PostgreSQL", "Prisma"],
    tools: ["Git", "GitHub", "Figma", "Replit", "Docker", "Vite"]
  },
  projects: [
    {
      id: "wanderly",
      title: "Wanderly — Travel Platform",
      description: "Smart travel discovery platform helping users find destinations, plan trips, book stays, and discover activities based on budget and personal preferences.",
      tech: ["React", "Node.js", "MongoDB", "Express", "REST APIs"],
      image: project1Img,
      link: "https://example.com"
    },
    {
      id: "dentalcare",
      title: "DentalCare Pro — Booking System",
      description: "Multilingual dentist clinic website with online appointment booking, patient management, and admin dashboard.",
      tech: ["React", "Node.js", "MySQL", "Express", "Tailwind"],
      image: project2Img,
      link: "https://example.com"
    },
    {
      id: "shopflow",
      title: "ShopFlow — E-commerce App",
      description: "Modern online store with product browsing, categories, shopping cart, checkout flow, and fully responsive UI.",
      tech: ["React", "Node.js", "MongoDB", "Express", "Stripe"],
      image: project3Img,
      link: "https://example.com"
    }
  ],
  services: [
    {
      title: "Portfolio Websites",
      description: "Custom, high-performance portfolios that showcase your work and help you stand out to clients and employers."
    },
    {
      title: "Business Websites",
      description: "Professional web presence for your brand, optimized for conversion and designed to build trust."
    },
    {
      title: "Web Application Development",
      description: "End-to-end full stack development for complex digital products and SaaS platforms."
    },
    {
      title: "UI/UX Redesign",
      description: "Modernizing outdated interfaces to improve usability, accessibility, and visual appeal."
    }
  ],
  experience: [
    {
      role: "Full Stack Developer",
      company: "Freelance",
      date: "2021 - Present",
      description: "Designed and developed custom web applications for various clients, from e-commerce platforms to internal management dashboards."
    },
    {
      role: "Master's in Computer Science / AI",
      company: "Tech University",
      date: "2019 - 2021",
      description: "Specialized in Artificial Intelligence and modern web architectures. Graduated with Honors."
    },
    {
      role: "Frontend Developer",
      company: "Digital Studio",
      date: "2018 - 2019",
      description: "Collaborated with designers to build pixel-perfect, responsive marketing websites."
    }
  ]
};
