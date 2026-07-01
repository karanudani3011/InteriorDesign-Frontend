import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

// <!-- CLIENT CONTENT SWAP: Testimonials list -->
const testimonials = [
  {
    id: 1,
    quote:
      "Lumine didn't just redesign our home — they gave it a soul. The way they handled every proportion, every junction of material and light, was extraordinary.",
    client: "Catherine & James Harrow",
    project: "Oakridge Residence, Portland",
    year: "2024",
  },
  {
    id: 2,
    quote:
      "We asked for warmth, structure, and calm. What we received was a space that feels like breathing. It's the first time a home has truly felt like ours.",
    client: "Priya & Oliver Reeve",
    project: "Sage Hill House, Bend",
    year: "2024",
  },
  {
    id: 3,
    quote:
      "Their process is unlike any other design firm we've worked with. The attention to the architectural bones of the space before any styling began was a revelation.",
    client: "Sofia Maretti",
    project: "The Loft Gallery, Seattle",
    year: "2023",
  },
  {
    id: 4,
    quote:
      "Every room tells a coherent story. The palette, the scale, the quiet luxuries — everything reads as a single, deliberate editorial gesture.",
    client: "David & Yuki Tanaka",
    project: "Terracotta Apartment, San Francisco",
    year: "2023",
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1); // 1 = forward, -1 = backward

  const goNext = useCallback(() => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % testimonials.length);
  }, []);

  const goPrev = () => {
    setDirection(-1);
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  // Auto-advance every 5 seconds
  useEffect(() => {
    const interval = setInterval(goNext, 5000);
    return () => clearInterval(interval);
  }, [goNext]);

  const variants = {
    enter: (dir) => ({
      x: dir > 0 ? 80 : -80,
      opacity: 0,
      filter: "blur(8px)",
    }),
    center: {
      x: 0,
      opacity: 1,
      filter: "blur(0px)",
      transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] },
    },
    exit: (dir) => ({
      x: dir > 0 ? -80 : 80,
      opacity: 0,
      filter: "blur(8px)",
      transition: { duration: 0.5, ease: [0.4, 0, 1, 1] },
    }),
  };

  const t = testimonials[current];

  return (
    <section
      id="testimonials"
      className="py-24 md:py-36 bg-brand-bg border-y border-brand-charcoal/5 px-6 md:px-12 overflow-hidden"
    >
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 md:mb-24 select-none">
          <div>
            <span className="text-xs uppercase tracking-[0.3em] text-brand-charcoal/60 font-sans font-semibold block mb-3">
              Client Voices
            </span>
            <h2 className="font-serif text-5xl md:text-7xl font-light text-brand-charcoal">
              What They <span className="italic">Say</span>
            </h2>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center space-x-3 mt-8 md:mt-0">
            <button
              onClick={goPrev}
              aria-label="Previous testimonial"
              className="w-12 h-12 border border-brand-charcoal/20 flex items-center justify-center hover:bg-brand-charcoal hover:text-brand-bg hover:border-brand-charcoal transition-all duration-300 group"
            >
              <ChevronLeft size={18} className="text-brand-charcoal group-hover:text-brand-bg" />
            </button>
            <button
              onClick={goNext}
              aria-label="Next testimonial"
              className="w-12 h-12 border border-brand-charcoal/20 flex items-center justify-center hover:bg-brand-charcoal hover:text-brand-bg hover:border-brand-charcoal transition-all duration-300 group"
            >
              <ChevronRight size={18} className="text-brand-charcoal group-hover:text-brand-bg" />
            </button>
          </div>
        </div>

        {/* Quote Body */}
        <div className="relative min-h-[280px] md:min-h-[240px] flex items-start">
          {/* Large decorative quote mark */}
          <span
            className="absolute -top-6 -left-2 md:-left-6 font-serif text-[8rem] leading-none text-brand-terracotta/15 select-none pointer-events-none"
            aria-hidden="true"
          >
            "
          </span>

          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={t.id}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              className="w-full"
            >
              {/* Quote */}
              <blockquote className="font-serif text-2xl md:text-4xl xl:text-5xl font-light text-brand-charcoal leading-[1.35] tracking-tight mb-10 max-w-4xl">
                "{t.quote}"
              </blockquote>

              {/* Attribution */}
              <div className="flex flex-col md:flex-row md:items-center md:space-x-6 border-t border-brand-charcoal/10 pt-6">
                <div className="w-8 h-[1px] bg-brand-terracotta mb-4 md:mb-0 hidden md:block" />
                <p className="font-sans font-semibold text-brand-charcoal text-sm tracking-wide uppercase">
                  {t.client}
                </p>
                <span className="hidden md:block text-brand-charcoal/20">·</span>
                <p className="font-sans text-xs uppercase tracking-[0.2em] text-brand-charcoal/50 mt-1 md:mt-0">
                  {t.project}
                </p>
                <span className="hidden md:block text-brand-charcoal/20">·</span>
                <p className="font-sans text-xs uppercase tracking-[0.2em] text-brand-sage italic mt-1 md:mt-0">
                  {t.year}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Progress Dots */}
        <div className="flex space-x-2 mt-12">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i); }}
              aria-label={`Go to testimonial ${i + 1}`}
              className="h-[3px] transition-all duration-500"
              style={{
                width: i === current ? 32 : 12,
                backgroundColor: i === current ? '#C1633A' : 'rgba(28,26,23,0.15)',
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
