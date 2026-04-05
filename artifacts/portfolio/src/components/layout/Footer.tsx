import { PORTFOLIO_DATA } from "@/data/portfolio";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 bg-background border-t border-border/50 text-center relative z-10">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center justify-center gap-4">
          <a href="#hero" className="text-xl font-bold font-sans tracking-tight text-foreground flex items-center gap-2 mb-2">
            <span className="w-6 h-6 rounded bg-primary text-primary-foreground flex items-center justify-center font-mono text-[10px]">AM</span>
            {PORTFOLIO_DATA.personal.name}
          </a>
          <p className="text-muted-foreground text-sm font-mono">
            Built with React & Tailwind CSS
          </p>
          <p className="text-muted-foreground/60 text-sm">
            © {currentYear} {PORTFOLIO_DATA.personal.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
