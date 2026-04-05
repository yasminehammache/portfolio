import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Download } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import avatarImg from "@/assets/images/avatar.png";

export function Hero() {
  return (
    <section id="hero" className="min-h-screen pt-32 pb-20 flex items-center relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/4 -right-1/4 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[120px] pointer-events-none opacity-50"></div>
      <div className="absolute -bottom-1/4 -left-1/4 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[100px] pointer-events-none opacity-40"></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          <div className="flex-1 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20 text-sm font-medium mb-6 font-mono">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                Available for new opportunities
              </div>
            </motion.div>

            <motion.h1 
              className="text-5xl md:text-7xl font-bold tracking-tight text-foreground mb-6 leading-[1.1]"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              Hi, I'm <span className="text-primary">Alex Morgan</span>.<br />
              I build <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400">digital experiences</span>.
            </motion.h1>

            <motion.p 
              className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto lg:mx-0"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              {PORTFOLIO_DATA.personal.tagline}
            </motion.p>

            <motion.div 
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <Button size="lg" className="w-full sm:w-auto gap-2 group h-12 px-8 text-base shadow-lg shadow-primary/25" onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}>
                View Projects
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button size="lg" variant="outline" className="w-full sm:w-auto gap-2 h-12 px-8 text-base border-border hover:bg-muted" onClick={() => window.open('#', '_blank')}>
                <Download className="w-4 h-4" />
                Download CV
              </Button>
            </motion.div>

            <motion.div 
              className="mt-12 flex items-center justify-center lg:justify-start gap-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              {PORTFOLIO_DATA.social.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors p-2"
                  aria-label={social.name}
                  data-testid={`link-social-${social.name.toLowerCase()}`}
                >
                  <social.icon size={24} />
                </a>
              ))}
            </motion.div>
          </div>

          <motion.div 
            className="flex-1 max-w-md w-full relative"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="relative aspect-square rounded-[2rem] overflow-hidden border border-border/50 bg-card p-2 shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent opacity-50 z-10 pointer-events-none mix-blend-overlay"></div>
              <img 
                src={avatarImg} 
                alt="Alex Morgan" 
                className="w-full h-full object-cover rounded-2xl filter contrast-[1.05] brightness-95"
              />
            </div>
            
            {/* Floating badges */}
            <motion.div 
              className="absolute -right-6 top-1/4 bg-card/80 backdrop-blur-md border border-border py-3 px-4 rounded-xl shadow-xl flex items-center gap-3"
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            >
              <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-500">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinelinejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5Z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>
              </div>
              <div>
                <p className="text-xs text-muted-foreground font-medium">Full Stack</p>
                <p className="text-sm font-bold text-foreground">Developer</p>
              </div>
            </motion.div>
            
            <motion.div 
              className="absolute -left-8 bottom-1/4 bg-card/80 backdrop-blur-md border border-border py-3 px-4 rounded-xl shadow-xl flex items-center gap-3"
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
            >
              <div className="text-3xl font-bold text-primary">5+</div>
              <div>
                <p className="text-xs text-muted-foreground font-medium">Years of</p>
                <p className="text-sm font-bold text-foreground">Experience</p>
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>
      
      {/* Scroll indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
      >
        <span className="text-xs font-mono text-muted-foreground tracking-widest uppercase">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-primary/50 to-transparent"></div>
      </motion.div>
    </section>
  );
}
