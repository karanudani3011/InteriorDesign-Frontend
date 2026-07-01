import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export default function Hero() {
  const heroRef = useRef(null);
  
  // Parallax scroll tracking
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });
  
  // Map scroll to slight translation & scale
  const imgY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.05]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -80]);

  // <!-- CLIENT CONTENT SWAP: Hero Text & Image -->
  const heroData = {
    subTitle: "Bespoke Architecture & Design",
    titleLine1: "Quiet",
    titleLine2: "Confidence",
    titleLine3: "In Space.",
    imageSrc: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Minimalist living space designed by Lumine Interiors"
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 60, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 1.2,
        ease: [0.16, 1, 0.3, 1] // Custom cubic bezier (easeOutExpo-like)
      }
    }
  };

  return (
    <section 
      ref={heroRef}
      className="relative min-h-[90vh] md:min-h-screen flex items-center pt-24 md:pt-32 overflow-hidden bg-brand-bg px-6 md:px-12"
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
        
        {/* Left Side: Editorial Typography */}
        <motion.div 
          style={{ y: textY }}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-6 flex flex-col justify-center select-none"
        >
          {/* Subtitle */}
          <motion.p 
            variants={itemVariants}
            className="text-xs uppercase tracking-[0.3em] text-brand-charcoal/60 font-sans mb-6 font-semibold"
          >
            {heroData.subTitle}
          </motion.p>
          
          {/* Large Editorial Title */}
          <h1 className="font-serif leading-[0.9] text-brand-charcoal tracking-tight">
            <span className="block overflow-hidden pb-1">
              <motion.span variants={itemVariants} className="block text-6xl md:text-8xl xl:text-[7.5rem] font-light">
                {heroData.titleLine1}
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-1">
              <motion.span variants={itemVariants} className="block text-6xl md:text-8xl xl:text-[7.5rem] italic font-normal text-brand-terracotta pr-4">
                {heroData.titleLine2}
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-2">
              <motion.span variants={itemVariants} className="block text-6xl md:text-8xl xl:text-[7.5rem] font-light">
                {heroData.titleLine3}
              </motion.span>
            </span>
          </h1>

          {/* Description Callout */}
          <motion.div 
            variants={itemVariants}
            className="mt-8 max-w-sm border-l border-brand-charcoal/20 pl-6"
          >
            <p className="font-sans text-brand-charcoal/80 text-sm md:text-base leading-relaxed font-light">
              Crafting residential sanctuaries that embody warm minimalism. Combining material integrity, geometric precision, and custom curation.
            </p>
          </motion.div>
        </motion.div>

        {/* Right Side: Oversized Image Bleeding Off-screen */}
        <div className="lg:col-span-6 relative w-full h-[50vh] lg:h-[75vh] mt-8 lg:mt-0 lg:left-8">
          <motion.div 
            initial={{ clipPath: 'polygon(0 100%, 100% 100%, 100% 100%, 0% 100%)', scale: 1.15 }}
            animate={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0% 100%)', scale: 1 }}
            transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
            className="w-full h-full overflow-hidden"
            style={{ 
              width: '100%',
              maxWidth: '120%' // Allows the image to bleed off screen on desktop
            }}
          >
            <motion.img 
              style={{ y: imgY, scale: imgScale }}
              src={heroData.imageSrc} 
              alt={heroData.imageAlt}
              className="w-full h-full object-cover filter brightness-[0.93] contrast-[1.02]"
            />
          </motion.div>

          {/* Decorative design details: thin lines mapping architectural grid */}
          <div className="absolute top-0 left-0 right-0 h-[1px] bg-brand-charcoal/10" />
          <div className="absolute bottom-0 left-0 w-[1px] h-32 bg-brand-charcoal/10" />
        </div>
      </div>

      {/* Vertical Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-6 md:left-12 hidden lg:flex items-center space-x-4 cursor-pointer"
        onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
      >
        <span className="text-[10px] uppercase tracking-[0.3em] font-sans text-brand-charcoal/60 select-none">
          Scroll to explore
        </span>
        <motion.div 
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
          className="w-[1px] h-12 bg-brand-charcoal/40"
        />
      </motion.div>
    </section>
  );
}
