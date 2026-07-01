import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

// <!-- CLIENT CONTENT SWAP: Process steps -->
const steps = [
  {
    number: "01",
    phase: "Discovery",
    title: "Listening to the Space",
    description:
      "We begin with an immersive studio consultation — understanding how you live, move, and feel at home. We study the architecture, light behavior, and material context before a single line is drawn.",
    image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=800&q=80",
  },
  {
    number: "02",
    phase: "Concept",
    title: "Drafting the Vision",
    description:
      "We translate insights into visual language: mood boards, material relationships, spatial sketches. This phase defines the palette, key materials, and spatial rhythm that will run through the project.",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=800&q=80",
  },
  {
    number: "03",
    phase: "Design",
    title: "Precision at Every Scale",
    description:
      "Technical drawings, custom millwork specifications, lighting layouts, and furniture blueprints are produced in-house. Every detail — from socket placement to stone joint — is resolved before construction begins.",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80",
  },
  {
    number: "04",
    phase: "Build & Reveal",
    title: "Orchestrating the Outcome",
    description:
      "We manage contractors, artisans, and suppliers as a single point of coordination. White-glove installation of furniture and art closes each project — ending with a final editorial styling session.",
    image: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=800&q=80",
  },
];

export default function Process() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Animate the vertical progress bar
  const lineHeight = useTransform(scrollYProgress, [0.05, 0.9], ["0%", "100%"]);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="py-24 md:py-36 bg-brand-charcoal px-6 md:px-12 relative overflow-hidden"
    >
      {/* Subtle noise overlay */}
      <div className="noise-overlay" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <div className="mb-20 md:mb-28 select-none">
          <span className="text-xs uppercase tracking-[0.3em] text-brand-bg/40 font-sans font-semibold block mb-3">
            How We Work
          </span>
          <h2 className="font-serif text-5xl md:text-7xl font-light text-brand-bg">
            The <span className="italic text-brand-terracotta">Process</span>
          </h2>
        </div>

        {/* Timeline Layout */}
        <div className="relative">
          {/* Vertical progress line */}
          <div className="absolute left-[calc(theme(spacing.8)+1px)] md:left-1/2 top-0 bottom-0 w-[1px] bg-brand-bg/10">
            <motion.div
              style={{ height: lineHeight }}
              className="w-full bg-brand-terracotta origin-top"
            />
          </div>

          {/* Steps */}
          <div className="flex flex-col space-y-24 md:space-y-0">
            {steps.map((step, index) => {
              const isEven = index % 2 === 0;
              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 60 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
                  className={`relative grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 md:mb-28 ${
                    isEven ? "" : "md:direction-rtl"
                  }`}
                >
                  {/* Content side */}
                  <div
                    className={`flex flex-col justify-center pl-16 md:pl-0 ${
                      isEven
                        ? "md:col-start-1 md:pr-16 md:text-right"
                        : "md:col-start-2 md:pl-16 md:row-start-1"
                    }`}
                  >
                    {/* Phase label */}
                    <span className="text-[10px] uppercase tracking-[0.35em] text-brand-terracotta/80 font-sans font-semibold mb-3 block">
                      Phase {step.number} — {step.phase}
                    </span>
                    <h3 className="font-serif text-3xl md:text-4xl font-light text-brand-bg mb-4 leading-tight">
                      {step.title}
                    </h3>
                    <p className="font-sans text-sm md:text-base text-brand-bg/60 leading-relaxed font-light max-w-sm md:max-w-none">
                      {step.description}
                    </p>
                  </div>

                  {/* Image side */}
                  <div
                    className={`overflow-hidden aspect-[4/3] md:aspect-auto md:h-80 ${
                      isEven
                        ? "md:col-start-2 md:row-start-1"
                        : "md:col-start-1 md:row-start-1"
                    }`}
                  >
                    <img
                      src={step.image}
                      alt={step.title}
                      className="w-full h-full object-cover filter brightness-[0.7] grayscale-[20%] group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>

                  {/* Circle dot on the timeline */}
                  <div className="absolute left-8 md:left-1/2 top-0 -translate-x-1/2 flex flex-col items-center">
                    <motion.div
                      initial={{ scale: 0, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3, duration: 0.6, ease: "backOut" }}
                      className="w-4 h-4 rounded-full bg-brand-terracotta border-4 border-brand-charcoal z-10"
                    />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
