import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import GradientButton from '../components/UI/GradientButton';
import { heroSlides } from '../data/hero';
import { partners } from '../data/partners';
import { testimonials } from '../data/testimonials';
import { staggerContainer, taglineReveal, fadeInUp, hoverLift, useScrollParallax, bgGlowReveal } from '../lib/motion';

interface HomeProps {
  onNavigate: (page: string) => void;
}

type Slide = {
  image: string;
  title: string;
  subtitle?: string;
};

const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  // Build slides from portfolio images to keep visuals on-brand
  const slides: Slide[] = useMemo(() => {
    return (heroSlides && heroSlides.length
      ? heroSlides
      : [
          {
            image:
              'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=1400',
            title: 'AI + Web Experiences',
            subtitle: 'Elegant • Cinematic • Future-forward',
          },
        ]
    ).map((h) => ({
      image: h.image,
      title: h.title,
      subtitle: h.subtitle,
    }));
  }, []);

  // Partners with logo only (for logo strip)
  const partnerLogos = useMemo(() => partners.filter((p) => p.logo), []);

  const [index, setIndex] = useState(0);
  const total = slides.length;
 
  // Optional override images from /public/portfolio (1.jpg/.jpeg/.png/.webp)
  const [overrideHeroImages, setOverrideHeroImages] = useState<string[]>([]);
  const effectiveTotal = overrideHeroImages.length ? overrideHeroImages.length : slides.length;
 
  const goNext = () => setIndex((p) => (p + 1) % effectiveTotal);
  const goPrev = () => setIndex((p) => (p - 1 + effectiveTotal) % effectiveTotal);
  const goTo = (i: number) => setIndex(i % effectiveTotal);

  // Auto-advance
  useEffect(() => {
    const id = setInterval(goNext, 6000);
    return () => clearInterval(id);
  }, [effectiveTotal]);
 
  // Try to load override images from /public/portfolio as numeric files (1..30)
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
      if (unique.length) setOverrideHeroImages(unique);
    });
    return () => {
      alive = false;
    };
  }, []);

  // Parallax glows
  const glowA = useScrollParallax(80);
  const glowB = useScrollParallax(60);

  return (
    <div className="min-h-screen">
      {/* HERO: Fullscreen cinematic slider */}
      <section className="relative h-[100svh] overflow-hidden">
        {/* Background slider visuals */}
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            <img
              src={overrideHeroImages.length ? overrideHeroImages[index % overrideHeroImages.length] : slides[index].image}
              alt={slides[index].title}
              className="h-full w-full object-cover scale-[1.02]"
              loading="eager"
            />
            {/* Cinematic dark overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/10" />
          </motion.div>
        </AnimatePresence>

        {/* Accent glows tuned for the red-accent brand */}
        <motion.div
          variants={bgGlowReveal}
          initial="hidden"
          animate="show"
          ref={glowA.ref as React.RefObject<HTMLDivElement>}
          style={{ y: glowA.y as any }}
          className="pointer-events-none absolute -top-32 -left-28 w-[55vw] md:w-[38vw] aspect-square rounded-full bg-[radial-gradient(60%_60%_at_50%_50%,rgba(255,255,255,0.08),transparent)] blur-3xl"
        />
        <motion.div
          variants={bgGlowReveal}
          initial="hidden"
          animate="show"
          ref={glowB.ref as React.RefObject<HTMLDivElement>}
          style={{ y: glowB.y as any }}
          className="pointer-events-none absolute -bottom-40 -right-28 w-[60vw] md:w-[42vw] aspect-square rounded-full bg-[radial-gradient(60%_60%_at_50%_50%,rgba(239,68,68,0.16),transparent)] blur-3xl"
        />
        {/* Vignette */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(0,0,0,0.7)_100%)]" />

        {/* Content */}
        <motion.div
          variants={staggerContainer(0.08, 0.15)}
          initial="hidden"
          animate="show"
          className="relative z-10 h-full max-w-7xl mx-auto px-4 sm:px-6 flex flex-col items-center justify-center text-center"
        >
          {/* Brand logo */}
          <motion.div variants={fadeInUp} className="mb-6 md:mb-8">
            <img src="/syntax9.png" alt="Syntax9" className="h-14 md:h-20 w-auto opacity-95" />
          </motion.div>

          <motion.h1
            variants={taglineReveal}
            className="text-5xl md:text-7xl lg:text-8xl font-semibold md:font-bold tracking-tightest leading-[0.95]"
          >
            Build Intelligent Experiences
            <br className="hidden md:block" />
            <span className="ml-2 text-white/90">with</span>{' '}
            <span className="text-white">Syntax9</span>
          </motion.h1>

          <motion.p variants={fadeInUp} className="mt-6 md:mt-8 text-gray-300 text-base md:text-xl max-w-2xl">
            AI + IT firm crafting cinematic, elegant products. Strategy, design, and engineering—built for impact.
          </motion.p>

          <motion.div variants={fadeInUp} className="mt-10 md:mt-12 flex flex-col sm:flex-row gap-4">
            <GradientButton size="lg" onClick={() => onNavigate('services')}>
              Explore Services
            </GradientButton>
            <GradientButton variant="secondary" size="lg" onClick={() => onNavigate('portfolio')}>
              View Portfolio
            </GradientButton>
          </motion.div>

          {/* Slider controls */}
          <motion.div variants={fadeInUp} className="absolute bottom-10 md:bottom-12 flex items-center gap-3">
            <button
              aria-label="Previous"
              onClick={goPrev}
              className="h-8 w-8 rounded-full border border-white/15 text-white/90 hover:text-white hover:border-white/30"
            >
              ‹
            </button>
            <div className="flex items-center gap-2">
              {(overrideHeroImages.length ? overrideHeroImages : slides).map((_, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i)}
                  aria-label={`Go to slide ${i + 1}`}
                  className={`h-1 rounded-full transition-all duration-300 ${
                    index === i ? 'w-8 bg-white' : 'w-3 bg-white/40 hover:bg-white/70'
                  }`}
                />
              ))}
            </div>
            <button
              aria-label="Next"
              onClick={goNext}
              className="h-8 w-8 rounded-full border border-white/15 text-white/90 hover:text-white hover:border-white/30"
            >
              ›
            </button>
          </motion.div>

          {/* Scroll cue */}
          <motion.div variants={fadeInUp} className="absolute bottom-4 left-1/2 -translate-x-1/2 text-gray-400">
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: [0.22, 1, 0.36, 1] }}
              className="w-5 h-8 rounded-full border border-white/20 mx-auto relative"
            >
              <span className="absolute left-1/2 top-1 w-1 h-2 -translate-x-1/2 rounded-full bg-white/70" />
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* PARTNERS (logos only) — below slider */}
      {partnerLogos.length > 0 && (
        <section className="bg-white text-black border-y border-black/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
            <div className="text-center mb-6">
              <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">Who trusts us</h2>
            </div>

            {partnerLogos.length <= 6 ? (
              <div className="flex flex-wrap items-center justify-center gap-10 md:gap-14">
                {partnerLogos.map((p) => (
                  <div
                    key={p.id}
                    className="h-16 md:h-20 w-[140px] md:w-[160px] flex items-center justify-center transition-transform duration-300 hover:scale-105"
                  >
                    <img
                      src={p.logo as string}
                      alt={p.name}
                      className="max-h-full max-w-[90%] object-contain"
                      loading="lazy"
                    />
                  </div>
                ))}
              </div>
            ) : (
              <div className="relative overflow-hidden">
                <motion.div
                  className="flex gap-12 whitespace-nowrap"
                  animate={{ x: ['0%', '-50%'] }}
                  transition={{ repeat: Infinity, duration: 22, ease: 'linear' }}
                >
                  {[...partnerLogos, ...partnerLogos].map((p, i) => (
                    <div
                      key={`${p.id}-${i}`}
                      className="h-14 md:h-16 w-[130px] md:w-[150px] flex items-center justify-center transition-transform duration-300 hover:scale-105"
                    >
                      <img
                        src={p.logo as string}
                        alt={p.name}
                        className="max-h-full max-w-[90%] object-contain"
                        loading="lazy"
                      />
                    </div>
                  ))}
                </motion.div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* SERVICES SNAPSHOT */}
      <section className="py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10 md:mb-14">
            <h3 className="text-3xl md:text-5xl font-semibold tracking-tightest text-white">Strategy • Design • Build</h3>
            <p className="text-gray-300 mt-4">From applied AI to modern web—crafted with elegance.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {[
              { title: 'AI & Intelligent Agents', desc: 'From ML, NLP & CV to autonomous, production-ready AI systems that deliver real business impact' },
              { title: 'Future-Ready Web Systems', desc: 'High-performance, accessible, and scalable web platforms built for tomorrow’s digital economy.' },
              { title: 'Experience Engineering', desc: 'Apple-grade clarity and brand presence—design that cuts noise and amplifies impact' },
            ].map((card) => (
              <motion.article
                key={card.title}
                variants={hoverLift}
                initial="initial"
                whileHover="hover"
                whileTap="tap"
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-8"
              >
                <h4 className="text-xl md:text-2xl font-semibold tracking-tight text-white">{card.title}</h4>
                <p className="text-gray-300 mt-3">{card.desc}</p>
                <div className="mt-6">
                  <GradientButton variant="secondary" onClick={() => onNavigate('services')}>
                    Learn More
                  </GradientButton>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-14 md:py-20 bg-black/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10 md:mb-14">
            <h3 className="text-3xl md:text-5xl font-semibold tracking-tightest text-white">What clients say</h3>
          </div>

          <div className="relative">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
              {testimonials.map((t) => (
                <motion.article
                  key={t.id}
                  variants={hoverLift}
                  initial="initial"
                  whileHover="hover"
                  whileTap="tap"
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-8"
                >
                  <div className="flex items-center gap-4 mb-5">
                    <img
                      src={t.image}
                      alt={t.name}
                      className="h-12 w-12 rounded-full object-cover"
                      loading="lazy"
                    />
                    <div>
                      <div className="text-white font-medium">{t.name}</div>
                      <div className="text-gray-400 text-sm">
                        {t.position}, {t.company}
                      </div>
                    </div>
                  </div>
                  <p className="text-gray-300 leading-relaxed">&ldquo;{t.content}&rdquo;</p>
                  <div className="mt-5 text-red-500">
                    {'★'.repeat(t.rating)}{' '}
                    <span className="text-gray-400">{'★'.repeat(Math.max(0, 5 - t.rating))}</span>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <motion.div
            variants={staggerContainer(0.06, 0.1)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.4 }}
            className="rounded-3xl border border-white/10 bg-white/[0.03] p-12"
          >
            <motion.h3 variants={taglineReveal} className="text-3xl md:text-5xl font-semibold tracking-tightest">
              Let’s build something elegant
            </motion.h3>
            <motion.p variants={fadeInUp} className="mt-4 text-gray-300 text-lg">
              Tell us your goals. We’ll craft a pragmatic, cinematic path forward.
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

export default Home;