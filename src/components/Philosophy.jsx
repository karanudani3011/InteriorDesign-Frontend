import { motion } from 'framer-motion';

export default function Philosophy() {
  
  // <!-- CLIENT CONTENT SWAP: Philosophy Text -->
  const philosophyText = "We believe that a space should not yell. It should whisper. By focusing on raw texture, structural honesty, and generous proportions, we create environments that invite stillness. Warm minimalism is not about the lack of character—it is about finding the essential.";
  
  // <!-- CLIENT CONTENT SWAP: Portrait Image details -->
  const philosophyData = {
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Bespoke stone and wood detailing by Lumine Interiors",
    title: "Philosophy",
    tag: "Design Ethos",
    authorName: "Marcus Sterling",
    authorTitle: "Founder & Creative Director"
  };

  const words = philosophyText.split(" ");

  // Container variants to stagger word reveals
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.03,
        delayChildren: 0.3
      }
    }
  };

  // Individual word animation
  const wordVariants = {
    hidden: { 
      opacity: 0, 
      y: 12,
      filter: "blur(4px)"
    },
    visible: { 
      opacity: 1, 
      y: 0,
      filter: "blur(0px)",
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1]
      }
    }
  };

  return (
    <section id="philosophy" className="py-24 md:py-36 bg-[#EFECE6] border-y border-brand-charcoal/5 px-6 md:px-12 relative overflow-hidden">
      
      {/* Subtle background overlay */}
      <div className="absolute inset-0 bg-brand-charcoal/[0.01] pointer-events-none" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-center relative z-10">
        
        {/* Left Side: Portrait Image with grain/duotone */}
        <div className="lg:col-span-5 flex flex-col items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full aspect-[3/4] max-w-sm md:max-w-md overflow-hidden bg-brand-charcoal/10 border border-brand-charcoal/10"
          >
            {/* Soft grain/duotone styling wrappers */}
            <div className="absolute inset-0 z-20 pointer-events-none mix-blend-overlay opacity-30 bg-noise" />
            <div className="absolute inset-0 z-10 bg-brand-terracotta/5 mix-blend-color pointer-events-none" />
            
            <img 
              src={philosophyData.image} 
              alt={philosophyData.imageAlt}
              className="w-full h-full object-cover filter sepia-[0.12] contrast-[1.04] brightness-[0.96]"
            />
          </motion.div>
          
          {/* Portrait Caption */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6, duration: 1 }}
            className="mt-6 text-center select-none"
          >
            <p className="font-serif text-lg text-brand-charcoal/80 font-light italic">{philosophyData.authorName}</p>
            <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-brand-charcoal/40 mt-1">{philosophyData.authorTitle}</p>
          </motion.div>
        </div>

        {/* Right Side: Scroll-Triggered Text Reveal */}
        <div className="lg:col-span-7 flex flex-col justify-center">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 0.6 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-xs uppercase tracking-[0.3em] text-brand-charcoal font-sans font-semibold mb-6 block"
          >
            {philosophyData.tag}
          </motion.span>

          {/* Philosophy Statement */}
          <motion.h3 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="font-serif text-3xl md:text-4xl xl:text-5xl font-light leading-[1.3] text-brand-charcoal tracking-tight"
          >
            {words.map((word, index) => (
              <span key={index} className="inline-block mr-[0.25em] whitespace-nowrap">
                <motion.span variants={wordVariants} className="inline-block">
                  {word}
                </motion.span>
              </span>
            ))}
          </motion.h3>

          {/* Detailed Paragraph */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 0.7 }}
            viewport={{ once: true }}
            transition={{ delay: 1, duration: 1 }}
            className="mt-8 border-t border-brand-charcoal/10 pt-8 max-w-xl"
          >
            <p className="font-sans text-brand-charcoal text-sm md:text-base leading-relaxed font-light">
              By designing custom millwork, specifying artisanal fixtures, and emphasizing architectural geometry, we craft environments that remain relevant for decades. Each project is treated as an editorial study in proportion, texture, and light.
            </p>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
