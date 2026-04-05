import { motion } from "framer-motion";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { ExternalLink } from "lucide-react";

export function Projects() {
  return (
    <section id="projects" className="py-32 relative">
      <div className="container mx-auto px-6 md:px-12">
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="mb-20"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 flex items-center gap-4">
            <span className="text-primary font-mono text-xl">03.</span> 
            Selected Work
          </h2>
          <div className="w-20 h-1 bg-primary rounded-full"></div>
        </motion.div>

        <div className="space-y-32">
          {PORTFOLIO_DATA.projects.map((project, index) => (
            <motion.div 
              key={project.id}
              className={`flex flex-col ${index % 2 !== 0 ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-8 lg:gap-16 group`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7 }}
            >
              
              {/* Project Image */}
              <div className="w-full lg:w-3/5 relative">
                <a 
                  href={project.link} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="block relative rounded-xl overflow-hidden aspect-[16/9] border border-border/50 shadow-2xl transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-primary/20 group-hover:border-primary/50"
                  data-testid={`project-image-${project.id}`}
                >
                  <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 mix-blend-overlay"></div>
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </a>
              </div>

              {/* Project Details */}
              <div className={`w-full lg:w-2/5 ${index % 2 !== 0 ? 'lg:text-left' : 'lg:text-right'}`}>
                <p className="text-primary font-mono text-sm mb-2">Featured Project</p>
                <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-6 hover:text-primary transition-colors">
                  <a href={project.link} target="_blank" rel="noopener noreferrer">
                    {project.title}
                  </a>
                </h3>
                
                <div className={`bg-card/90 backdrop-blur-sm p-6 md:p-8 rounded-xl shadow-xl border border-border/50 mb-6 relative z-20 ${index % 2 !== 0 ? 'lg:-mr-12' : 'lg:-ml-12'}`}>
                  <p className="text-muted-foreground text-base md:text-lg">
                    {project.description}
                  </p>
                </div>
                
                <ul className={`flex flex-wrap gap-4 text-sm font-mono text-muted-foreground mb-8 ${index % 2 !== 0 ? 'justify-start' : 'justify-start lg:justify-end'}`}>
                  {project.tech.map((tech) => (
                    <li key={tech} className="px-2 py-1 rounded bg-secondary/30">{tech}</li>
                  ))}
                </ul>
                
                <div className={`flex gap-4 ${index % 2 !== 0 ? 'justify-start' : 'justify-start lg:justify-end'}`}>
                  <a 
                    href={project.link} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-foreground hover:text-primary transition-colors flex items-center gap-2 text-sm font-medium"
                    data-testid={`project-link-${project.id}`}
                  >
                    View Project <ExternalLink size={16} />
                  </a>
                </div>
              </div>
              
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
