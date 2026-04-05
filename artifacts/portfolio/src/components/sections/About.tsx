import { motion } from "framer-motion";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row gap-16 items-start">
          
          <motion.div 
            className="lg:w-1/3"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 flex items-center gap-4">
              <span className="text-primary font-mono text-xl">01.</span> 
              About Me
            </h2>
            <div className="w-20 h-1 bg-primary rounded-full"></div>
          </motion.div>
          
          <motion.div 
            className="lg:w-2/3 space-y-6 text-lg text-muted-foreground"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            {PORTFOLIO_DATA.about.bio.map((paragraph, index) => (
              <p key={index} className="leading-relaxed">{paragraph}</p>
            ))}
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
