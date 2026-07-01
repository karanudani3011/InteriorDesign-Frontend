import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

// <!-- CLIENT CONTENT SWAP: Services list -->
const servicesData = [
  {
    id: "01",
    title: "Spatial Architecture & Planning",
    tagline: "Volumetric mapping & blueprint optimization",
    description: "Before selecting materials, we study the volume. We optimize spatial flow, redefine structural openings, and align views to create architectural coherence. This includes full layout drafts, electrical planning, and partition architecture."
  },
  {
    id: "02",
    title: "Bespoke Millwork & Detailing",
    tagline: "Custom joinery, cabinetry & architectural hardware",
    description: "We design custom furniture, integrated shelving, and architectural woodwork tailored precisely to your walls. We specify material junctions—where stone meets wood, where metal merges with plaster—ensuring micro-details are perfectly executed."
  },
  {
    id: "03",
    title: "Art Curation & Editorial Styling",
    tagline: "Art sourcing, textile curation & finishing touches",
    description: "We curate the final, tactile layer of the space. This includes sourcing antique items from around the globe, selecting custom textiles, and commissioning original art pieces. Our styling approach balances visual quietness with rich texture."
  },
  {
    id: "04",
    title: "Materialization & FF&E Curation",
    tagline: "Furniture, fixtures & material specification",
    description: "We curate the complete material palette: selecting natural marbles, hand-applied plasters, premium hardwoods, and bespoke lighting fixtures. We manage the specification, purchasing, and white-glove setup of all furniture and decor."
  }
];

export default function Services() {
  const [expandedId, setExpandedId] = useState("01"); // First item open by default

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section id="services" className="py-24 md:py-36 bg-brand-bg px-6 md:px-12 border-b border-brand-charcoal/5">
      <div className="max-w-5xl mx-auto">
        
        {/* Section Header */}
        <div className="mb-16 md:mb-24 select-none">
          <span className="text-xs uppercase tracking-[0.3em] text-brand-charcoal/60 font-sans font-semibold block mb-3">
            Our Expertise
          </span>
          <h2 className="font-serif text-5xl md:text-7xl font-light text-brand-charcoal">
            Design <span className="italic">Capabilities</span>
          </h2>
        </div>

        {/* Numbered List Accordion */}
        <div className="border-t border-brand-charcoal/10">
          {servicesData.map((service) => {
            const isOpen = expandedId === service.id;

            return (
              <div 
                key={service.id}
                className="border-b border-brand-charcoal/10"
              >
                {/* Accordion Trigger */}
                <button
                  onClick={() => toggleExpand(service.id)}
                  className="w-full py-8 md:py-10 flex items-start text-left focus:outline-none group relative transition-colors duration-300"
                >
                  <div className="flex items-start w-full">
                    
                    {/* Giant Number */}
                    <span className="font-serif text-2xl md:text-3xl font-light text-brand-terracotta mr-8 md:mr-16 block pt-1 select-none">
                      {service.id}
                    </span>

                    {/* Title & Tagline */}
                    <div className="flex-1">
                      <h3 className="font-serif text-2xl md:text-3.5xl font-light text-brand-charcoal group-hover:text-brand-terracotta transition-colors duration-300">
                        {service.title}
                      </h3>
                      <p className="font-sans text-[11px] md:text-xs uppercase tracking-widest text-brand-charcoal/40 mt-2">
                        {service.tagline}
                      </p>
                    </div>

                    {/* Expand Icon */}
                    <div className="ml-4 p-2 border border-brand-charcoal/10 rounded-full group-hover:border-brand-terracotta group-hover:bg-brand-terracotta/5 transition-colors duration-300 select-none">
                      {isOpen ? (
                        <Minus size={18} className="text-brand-charcoal group-hover:text-brand-terracotta transition-colors" />
                      ) : (
                        <Plus size={18} className="text-brand-charcoal group-hover:text-brand-terracotta transition-colors" />
                      )}
                    </div>

                  </div>
                </button>

                {/* Expanded Content */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pl-16 md:pl-24 pr-4 pb-8 md:pb-12 max-w-3xl">
                        <p className="font-sans text-brand-charcoal/80 text-sm md:text-base leading-relaxed font-light">
                          {service.description}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
