import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, MapPin, Phone, Mail, Link2 } from 'lucide-react';

// <!-- CLIENT CONTENT SWAP: Studio contact details -->
const studioInfo = {
  address: "2840 NW Thurman Street\nPortland, OR 97210",
  phone: "+1 (503) 555-0192",
  email: "studio@lumineinteriors.com",
  instagram: "@lumineinteriors",
};

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    project: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [focused, setFocused] = useState(null);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // <!-- CLIENT CONTENT SWAP: Replace with your form handler / API endpoint -->
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="relative py-24 md:py-36 bg-brand-charcoal px-6 md:px-12 overflow-hidden"
    >
      {/* Noise overlay */}
      <div className="noise-overlay" />

      {/* Large bg text — decorative */}
      <span
        className="absolute bottom-0 right-0 font-serif text-[16rem] leading-none text-brand-bg/[0.03] select-none pointer-events-none whitespace-nowrap"
        aria-hidden="true"
      >
        Talk
      </span>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Giant Headline */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16 md:mb-24 select-none"
        >
          <h2 className="font-serif text-5xl md:text-8xl xl:text-9xl font-light text-brand-bg leading-[0.9] tracking-tight">
            Let's{' '}
            <span className="italic text-brand-terracotta">talk</span>
            <span className="text-brand-bg">.</span>
          </h2>
        </motion.div>

        {/* Two-column: Info + Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-start">
          {/* Left: Studio Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="lg:col-span-4 flex flex-col space-y-10"
          >
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-brand-bg/40 font-sans font-semibold mb-6">
                Find Us
              </p>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <MapPin size={16} className="text-brand-terracotta mt-1 shrink-0" />
                  <p className="font-sans text-brand-bg/70 text-sm leading-relaxed whitespace-pre-line">
                    {studioInfo.address}
                  </p>
                </div>
                <div className="flex items-center space-x-4">
                  <Phone size={16} className="text-brand-terracotta shrink-0" />
                  <a
                    href={`tel:${studioInfo.phone}`}
                    className="font-sans text-brand-bg/70 text-sm hover:text-brand-terracotta transition-colors"
                  >
                    {studioInfo.phone}
                  </a>
                </div>
                <div className="flex items-center space-x-4">
                  <Mail size={16} className="text-brand-terracotta shrink-0" />
                  <a
                    href={`mailto:${studioInfo.email}`}
                    className="font-sans text-brand-bg/70 text-sm hover:text-brand-terracotta transition-colors"
                  >
                    {studioInfo.email}
                  </a>
                </div>
                <div className="flex items-center space-x-4">
                  <Link2 size={16} className="text-brand-terracotta shrink-0" />
                  <a
                    href="#"
                    className="font-sans text-brand-bg/70 text-sm hover:text-brand-terracotta transition-colors"
                  >
                    {studioInfo.instagram}
                  </a>
                </div>
              </div>
            </div>

            {/* Subtle divider */}
            <div className="h-[1px] w-16 bg-brand-bg/20" />

            <p className="font-sans text-brand-bg/40 text-xs leading-relaxed">
              Studio hours: Monday–Friday, 9am–6pm PST. Response within 24 hours.
            </p>
          </motion.div>

          {/* Right: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
            className="lg:col-span-8"
          >
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-col items-start justify-center py-20 border border-brand-bg/10 px-10"
                >
                  <div className="w-12 h-12 rounded-full bg-brand-terracotta flex items-center justify-center mb-8">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                      <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <h3 className="font-serif text-3xl md:text-4xl text-brand-bg font-light mb-3">
                    Message received.
                  </h3>
                  <p className="font-sans text-brand-bg/50 text-sm leading-relaxed max-w-sm">
                    Thank you for reaching out. A member of our studio will be in touch within 24 hours.
                  </p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  className="space-y-8"
                >
                  {/* Name + Email row */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {[
                      { name: 'name', label: 'Your Name', type: 'text', required: true },
                      { name: 'email', label: 'Email Address', type: 'email', required: true },
                    ].map((field) => (
                      <div key={field.name} className="relative">
                        <label
                          htmlFor={field.name}
                          className={`absolute left-0 font-sans text-xs uppercase tracking-[0.2em] transition-all duration-300 pointer-events-none select-none ${
                            focused === field.name || formData[field.name]
                              ? 'top-0 text-brand-terracotta opacity-100'
                              : 'top-4 text-brand-bg/40 opacity-70'
                          }`}
                        >
                          {field.label}
                        </label>
                        <input
                          id={field.name}
                          name={field.name}
                          type={field.type}
                          required={field.required}
                          value={formData[field.name]}
                          onChange={handleChange}
                          onFocus={() => setFocused(field.name)}
                          onBlur={() => setFocused(null)}
                          className="w-full pt-6 pb-2 bg-transparent border-b border-brand-bg/20 focus:border-brand-terracotta text-brand-bg font-sans text-sm outline-none transition-colors duration-300 placeholder-transparent"
                          placeholder={field.label}
                          autoComplete="off"
                        />
                      </div>
                    ))}
                  </div>

                  {/* Project type */}
                  <div className="relative">
                    <label
                      htmlFor="project"
                      className={`absolute left-0 font-sans text-xs uppercase tracking-[0.2em] transition-all duration-300 pointer-events-none select-none ${
                        focused === 'project' || formData.project
                          ? 'top-0 text-brand-terracotta opacity-100'
                          : 'top-4 text-brand-bg/40 opacity-70'
                      }`}
                    >
                      Project Type
                    </label>
                    <input
                      id="project"
                      name="project"
                      type="text"
                      value={formData.project}
                      onChange={handleChange}
                      onFocus={() => setFocused('project')}
                      onBlur={() => setFocused(null)}
                      placeholder="Project Type"
                      className="w-full pt-6 pb-2 bg-transparent border-b border-brand-bg/20 focus:border-brand-terracotta text-brand-bg font-sans text-sm outline-none transition-colors duration-300 placeholder-transparent"
                    />
                  </div>

                  {/* Message */}
                  <div className="relative">
                    <label
                      htmlFor="message"
                      className={`absolute left-0 font-sans text-xs uppercase tracking-[0.2em] transition-all duration-300 pointer-events-none select-none ${
                        focused === 'message' || formData.message
                          ? 'top-0 text-brand-terracotta opacity-100'
                          : 'top-4 text-brand-bg/40 opacity-70'
                      }`}
                    >
                      Tell us about your project
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      onFocus={() => setFocused('message')}
                      onBlur={() => setFocused(null)}
                      placeholder="Tell us about your project"
                      className="w-full pt-6 pb-2 bg-transparent border-b border-brand-bg/20 focus:border-brand-terracotta text-brand-bg font-sans text-sm outline-none transition-colors duration-300 placeholder-transparent resize-none"
                    />
                  </div>

                  {/* Submit */}
                  <div className="pt-4">
                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="group inline-flex items-center space-x-4 bg-brand-terracotta text-brand-bg font-sans text-xs uppercase tracking-[0.25em] font-semibold px-10 py-5 hover:bg-brand-bg hover:text-brand-charcoal transition-colors duration-400"
                    >
                      <span>Send Enquiry</span>
                      <Send size={14} className="group-hover:translate-x-1 transition-transform duration-300" />
                    </motion.button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
