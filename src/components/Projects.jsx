import { motion } from 'framer-motion';

// <!-- CLIENT CONTENT SWAP: Project List -->
const projectsData = [
  {
    id: 1,
    title: "Oakridge Residence",
    location: "Portland, OR",
    year: "2024",
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80",
    size: "large-vertical" // controls grid layout sizing
  },
  {
    id: 2,
    title: "The Loft Gallery",
    location: "Seattle, WA",
    year: "2023",
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1000&q=80",
    size: "small-horizontal"
  },
  {
    id: 3,
    title: "Sage Hill House",
    location: "Bend, OR",
    year: "2024",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80",
    size: "small-vertical"
  },
  {
    id: 4,
    title: "Terracotta Apartment",
    location: "San Francisco, CA",
    year: "2023",
    image: "https://images.unsplash.com/photo-1615529182904-14819c35db37?auto=format&fit=crop&w=1200&q=80",
    size: "large-horizontal"
  }
];

export default function Projects() {
  
  // Custom cursor triggers
  const handleMouseEnter = () => {
    window.dispatchEvent(new CustomEvent('cursorHoverStart', { detail: 'project' }));
  };

  const handleMouseLeave = () => {
    window.dispatchEvent(new CustomEvent('cursorHoverEnd'));
  };

  return (
    <section id="projects" className="py-24 md:py-36 bg-brand-bg px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 md:mb-24 border-b border-brand-charcoal/10 pb-8">
          <div>
            <span className="text-xs uppercase tracking-[0.3em] text-brand-charcoal/60 font-sans font-semibold block mb-3">
              Selected Works
            </span>
            <h2 className="font-serif text-5xl md:text-7xl font-light text-brand-charcoal">
              Featured <span className="italic">Portfolios</span>
            </h2>
          </div>
          <p className="font-sans text-brand-charcoal/60 max-w-sm mt-6 md:mt-0 text-sm md:text-base leading-relaxed">
            A curated showcase of residential spaces designed to stand the test of time, marrying structural honesty with soft minimalism.
          </p>
        </div>

        {/* Asymmetrical Masonry Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-y-16 md:gap-x-12 lg:gap-x-16 items-start">
          
          {projectsData.map((project) => {
            // Determine grid column span classes based on size layout
            let colSpanClass = "";
            let marginClass = "";
            
            if (project.size === "large-vertical") {
              colSpanClass = "md:col-span-7 lg:col-span-8";
            } else if (project.size === "small-horizontal") {
              colSpanClass = "md:col-span-5 lg:col-span-4 md:mt-24";
            } else if (project.size === "small-vertical") {
              colSpanClass = "md:col-span-5 lg:col-span-4";
            } else if (project.size === "large-horizontal") {
              colSpanClass = "md:col-span-7 lg:col-span-8 md:-mt-12";
            }

            return (
              <motion.div
                key={project.id}
                className={`group cursor-pointer relative ${colSpanClass} ${marginClass}`}
                initial={{ opacity: 0, y: 80 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              >
                {/* Project Image Container */}
                <div 
                  className="overflow-hidden relative aspect-[4/3] md:aspect-auto md:h-[500px] xl:h-[600px]"
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                >
                  {/* Subtle color overlay */}
                  <div className="absolute inset-0 bg-brand-charcoal/0 group-hover:bg-brand-charcoal/10 transition-colors duration-700 z-10 pointer-events-none" />
                  
                  {/* Image */}
                  <motion.img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover filter brightness-[0.95] contrast-[1.02] transition-transform duration-1000 ease-out group-hover:scale-105"
                  />

                  {/* Mobile-only visible metadata indicator */}
                  <div className="absolute bottom-4 left-4 right-4 bg-brand-bg/90 backdrop-blur-sm p-4 z-20 flex justify-between items-center md:hidden border border-brand-charcoal/5">
                    <div>
                      <h3 className="font-serif text-lg font-medium text-brand-charcoal">{project.title}</h3>
                      <p className="font-sans text-xs text-brand-charcoal/60">{project.location}</p>
                    </div>
                    <span className="font-sans text-xs font-semibold text-brand-terracotta">{project.year}</span>
                  </div>
                </div>

                {/* Desktop-only details below image */}
                <div className="hidden md:flex justify-between items-start mt-6 select-none">
                  <div>
                    <h3 className="font-serif text-2xl font-light text-brand-charcoal group-hover:text-brand-terracotta transition-colors duration-300">
                      {project.title}
                    </h3>
                    <p className="font-sans text-xs uppercase tracking-widest text-brand-charcoal/40 mt-1">
                      {project.location}
                    </p>
                  </div>
                  <span className="font-serif italic text-lg text-brand-charcoal/60">
                    {project.year}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
