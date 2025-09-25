import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import GradientButton from '../components/UI/GradientButton';
import { projects } from '../data/portfolio';
import { staggerContainer, fadeInUp, taglineReveal, useScrollParallax } from '../lib/motion';

interface PortfolioProps {
  onNavigate: (page: string) => void;
}

const Portfolio: React.FC<PortfolioProps> = ({ onNavigate }) => {
  const total = projects.length;
  const [index, setIndex] = useState(0);
  // Optional override images from public/portfolio (e.g., /portfolio/1.jpg, 2.jpg, ... or .jpeg/.png/.webp)
  const [overrideImages, setOverrideImages] = useState<string[]>([]);

  const goNext = () => setIndex((prev) => (prev + 1) % total);
  const goPrev = () => setIndex((prev) => (prev - 1 + total) % total);

  // Keyboard navigation
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft') goPrev();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [total]);

  // Preload images from /public/portfolio if present (e.g., /portfolio/1.jpg, /portfolio/2.jpg ...)
  useEffect(() => {
    const max = 30;
    const candidates: string[] = [];
    for (let i = 1; i <= max; i++) {
      candidates.push(`/portfolio/${i}.jpg`);
      candidates.push(`/portfolio/${i}.jpeg`);
      candidates.push(`/portfolio/${i}.png`);
      candidates.push(`/portfolio/${i}.webp`);
    }
    let alive = true;
    const test = (url: string) =>
      new Promise<string | null>((res) => {
        const img = new Image();
        img.onload = () => res(url);
        img.onerror = () => res(null);
        img.src = url;
      });

    Promise.all(candidates.map(test)).then((results) => {
      if (!alive) return;
      const unique: string[] = [];
      for (const url of results) {
        if (url && !unique.includes(url)) unique.push(url);
      }
      if (unique.length) setOverrideImages(unique);
    });

    return () => {
      alive = false;
    };
  }, []);

  // Auto-advance the slider
  useEffect(() => {
    const id = setInterval(() => setIndex((prev) => (prev + 1) % total), 6000);
    return () => clearInterval(id);
  }, [total]);

  // Precompute translateX string for smooth slide animation
  const xTranslate = useMemo(() => `-${index * 100}vw`, [index]);

  // Background cinematic glows with subtle parallax
  const glowA = useScrollParallax(90);
  const glowB = useScrollParallax(60);

  return (
    <div className="min-h-screen bg-black">
      {/* Hero-esque static layer for page identity */}
      <section className="relative h-[24vh] md:h-[30vh] overflow-hidden">
        <motion.div
          ref={glowA.ref as React.RefObject<HTMLDivElement>}
          style={{ y: glowA.y as any }}
          className="pointer-events-none absolute -top-24 -left-24 w-[55vw] md:w-[40vw] aspect-square rounded-full bg-[radial-gradient(60%_60%_at_50%_50%,rgba(255,255,255,0.08),transparent)] blur-3xl"
        />
        <motion.div
          ref={glowB.ref as React.RefObject<HTMLDivElement>}
          style={{ y: glowB.y as any }}
          className="pointer-events-none absolute -bottom-24 -right-24 w-[65vw] md:w-[45vw] aspect-square rounded-full bg-[radial-gradient(60%_60%_at_50%_50%,rgba(239,68,68,0.16),transparent)] blur-3xl"
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.6)_100%)]" />

        <motion.div
          variants={staggerContainer(0.08, 0.15)}
          initial="hidden"
          animate="show"
          className="relative z-10 h-full max-w-7xl mx-auto px-4 sm:px-6 flex flex-col items-center justify-center text-center"
        >
          <motion.h1 variants={taglineReveal} className="text-3xl md:text-5xl font-semibold md:font-bold tracking-tightest">
            Portfolio
          </motion.h1>
          <motion.p variants={fadeInUp} className="mt-3 text-gray-300 text-sm md:text-base max-w-2xl">
            Cinematic case studies showcasing AI + Web craft.
          </motion.p>
        </motion.div>
      </section>

      {/* Fullscreen Slider */}
      <section className="relative overflow-hidden">
        {/* Controls */}
        <div className="pointer-events-none absolute inset-y-0 left-0 right-0 z-20 flex items-center justify-between px-2 md:px-4">
          <button
            aria-label="Previous project"
            onClick={goPrev}
            className="pointer-events-auto inline-flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white transition-all"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            aria-label="Next project"
            onClick={goNext}
            className="pointer-events-auto inline-flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white transition-all"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Slides Container */}
        <motion.div
          className="flex will-change-transform"
          style={{ width: `${total * 100}vw`, transform: `translateX(${xTranslate})` }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          {projects.map((project, i) => (
            <div key={project.id} className="relative w-[100vw] h-[76vh] md:h-[70vh] lg:h-[72vh] overflow-hidden">
              {/* Background Visual */}
              <div className="absolute inset-0">
                <img
                  src={overrideImages.length ? overrideImages[i % overrideImages.length] : project.image}
                  alt={project.title}
                  className="h-full w-full object-cover scale-105 blur-sm brightness-75 md:blur-0 md:brightness-100"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/10" />
              </div>

              {/* Slide Content */}
              <div className="relative z-10 h-full max-w-7xl mx-auto px-4 sm:px-6 flex items-center">
                <motion.div
                  variants={staggerContainer(0.08, 0.1)}
                  initial="hidden"
                  animate="show"
                  className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
                >
                  {/* Textual Block */}
                  <div className="lg:col-span-6 bg-black/40 backdrop-blur-sm rounded-2xl p-4 -mx-1 md:bg-transparent md:backdrop-blur-0 md:p-0 md:rounded-none md:mx-0">
                    <motion.div variants={fadeInUp} className="text-blue-300/90 text-xs md:text-sm font-medium mb-3">
                      {project.category}
                    </motion.div>
                    <motion.h2
                      variants={taglineReveal}
                      className="text-3xl md:text-5xl font-semibold md:font-bold tracking-tightest"
                    >
                      {project.title}
                    </motion.h2>
                    <motion.p variants={fadeInUp} className="mt-4 text-gray-300 max-w-xl">
                      {project.description}
                    </motion.p>

                    {/* Tech Tags */}
                    <motion.div variants={fadeInUp} className="mt-6 flex flex-wrap gap-2">
                      {project.technologies.slice(0, 6).map((t, ti) => (
                        <span
                          key={ti}
                          className="px-3 py-1 rounded-full border border-white/15 bg-white/5 text-gray-200 text-xs"
                        >
                          {t}
                        </span>
                      ))}
                    </motion.div>

                    {/* CTAs */}
                    <motion.div variants={fadeInUp} className="mt-8 flex flex-col sm:flex-row gap-3">
                      {project.url && (
                        <a href={project.url} target="_blank" rel="noopener noreferrer">
                          <GradientButton>
                            Visit Site <ExternalLink className="ml-2 w-4 h-4" />
                          </GradientButton>
                        </a>
                      )}
                      <GradientButton variant="secondary" onClick={() => onNavigate('contact')}>
                        Start Your Project
                      </GradientButton>
                    </motion.div>
                  </div>

                  {/* Visual Focus Panel */}
                  <div className="lg:col-span-6">
                    <motion.div
                      whileHover={{ scale: 1.02, y: -4 }}
                      transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
                      className="relative rounded-3xl border border-white/10 bg-white/[0.03] overflow-hidden shadow-2xl"
                    >
                      <div className="aspect-[16/9] relative">
                        <img
                          src={project.image}
                          alt={project.title}
                          className="absolute inset-0 h-full w-full object-cover"
                          loading="lazy"
                        />
                        {/* Sheen overlay */}
                        <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent mix-blend-overlay" />
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Progress Indicators */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3">
          {projects.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`h-1 rounded-full transition-all duration-300 ${
                index === i ? 'w-8 bg-white' : 'w-3 bg-white/40 hover:bg-white/70'
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 bg-black">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <motion.div
            variants={staggerContainer(0.06, 0.1)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.4 }}
            className="rounded-3xl border border-white/10 bg-white/[0.03] p-10 md:p-12"
          >
            <motion.h3 variants={taglineReveal} className="text-3xl md:text-5xl font-semibold tracking-tightest">
              Explore more of our work
            </motion.h3>
            <motion.p variants={fadeInUp} className="mt-4 text-gray-300 text-lg">
              We combine elegant aesthetics with robust engineering for measurable business impact.
            </motion.p>
            <motion.div variants={fadeInUp} className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <GradientButton size="lg" onClick={() => onNavigate('contact')}>
                Start a Conversation
              </GradientButton>
              <GradientButton variant="secondary" size="lg" onClick={() => onNavigate('services')}>
                View Services
              </GradientButton>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Portfolio;