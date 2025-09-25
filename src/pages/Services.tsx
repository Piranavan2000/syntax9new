import React from 'react';
import { motion } from 'framer-motion';
import GradientButton from '../components/UI/GradientButton';
import { services } from '../data/services';
import { staggerContainer, fadeInUp, hoverLift, useScrollParallax } from '../lib/motion';

interface ServicesProps {
  onNavigate: (page: string) => void;
}

const bgByService: Record<string, string> = {
  'ai-development':
    'https://images.pexels.com/photos/8438920/pexels-photo-8438920.jpeg?auto=compress&cs=tinysrgb&w=1400',
  'web-development':
    'https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg?auto=compress&cs=tinysrgb&w=1400',
  'branding-uiux':
    'https://images.pexels.com/photos/4348403/pexels-photo-4348403.jpeg?auto=compress&cs=tinysrgb&w=1400',
  'cloud-hosting':
    'https://images.pexels.com/photos/57007/pexels-photo-57007.jpeg?auto=compress&cs=tinysrgb&w=1400',
};

const Services: React.FC<ServicesProps> = ({ onNavigate }) => {
  const glowA = useScrollParallax(80);
  const glowB = useScrollParallax(60);

  return (
    <div className="min-h-screen pt-20">
      {/* Hero: minimalist cinematic */}
      <section className="relative overflow-hidden h-[60vh] md:h-[70vh]">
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
          <motion.h1
            variants={fadeInUp}
            className="text-4xl md:text-6xl lg:text-7xl font-semibold md:font-bold tracking-tightest"
          >
            Services
          </motion.h1>
          <motion.p
            variants={fadeInUp}
            className="mt-4 text-gray-300 text-base md:text-lg max-w-2xl"
          >
            Minimal, cinematic, and engineered for impact. From applied AI to modern web, we build
            elegant systems that perform.
          </motion.p>
        </motion.div>
      </section>

      {/* Immersive image-backed panels */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8 md:space-y-12">
          {services.map((service, idx) => {
            const bg = bgByService[service.id] ?? bgByService['web-development'];
            const isEven = idx % 2 === 0;

            return (
              <motion.article
                key={service.id}
                variants={hoverLift}
                initial="initial"
                whileHover="hover"
                whileTap="tap"
                className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03]"
              >
                {/* Background image with cinematic gradient overlay */}
                <div className="relative h-[56vh] md:h-[64vh]">
                  <img
                    src={bg}
                    alt={service.title}
                    className="absolute inset-0 h-full w-full object-cover scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/10" />

                  {/* Content */}
                  <div
                    className={`relative z-10 h-full flex items-center ${
                      isEven ? 'justify-start' : 'justify-end'
                    }`}
                  >
                    <div
                      className={`w-full md:w-1/2 p-6 md:p-10 lg:p-14 ${
                        isEven ? '' : 'text-right'
                      }`}
                    >
                      <motion.h2
                        variants={fadeInUp}
                        className="text-3xl md:text-5xl font-semibold md:font-bold tracking-tightest"
                      >
                        {service.title}
                      </motion.h2>
                      <motion.p
                        variants={fadeInUp}
                        className={`mt-4 text-gray-300 ${isEven ? '' : 'ml-auto'} max-w-xl`}
                      >
                        {service.description}
                      </motion.p>

                      {/* Features */}
                      <motion.ul
                        variants={fadeInUp}
                        className={`mt-6 grid grid-cols-1 sm:grid-cols-2 gap-2 text-gray-300 text-sm ${
                          isEven ? '' : 'ml-auto max-w-xl'
                        }`}
                      >
                        {service.features.slice(0, 4).map((f, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="mt-2 block w-1.5 h-1.5 rounded-full bg-gradient-to-r from-blue-400 to-purple-500" />
                            <span className="leading-relaxed">{f}</span>
                          </li>
                        ))}
                      </motion.ul>

                      {/* Technologies */}
                      <motion.div
                        variants={fadeInUp}
                        className={`mt-6 flex flex-wrap gap-2 ${isEven ? '' : 'justify-end'}`}
                      >
                        {service.technologies.slice(0, 6).map((t, i) => (
                          <span
                            key={i}
                            className="px-3 py-1 rounded-full border border-white/15 bg-white/5 text-gray-200 text-xs"
                          >
                            {t}
                          </span>
                        ))}
                      </motion.div>

                      {/* CTAs */}
                      <motion.div
                        variants={fadeInUp}
                        className={`mt-8 flex flex-col sm:flex-row gap-3 ${
                          isEven ? '' : 'sm:flex-row-reverse'
                        }`}
                      >
                        <GradientButton onClick={() => onNavigate('contact')}>Get Started</GradientButton>
                        <GradientButton
                          variant="secondary"
                          onClick={() => onNavigate('portfolio')}
                        >
                          View Work
                        </GradientButton>
                      </motion.div>
                    </div>

                    {/* Device mockups (decorative) */}
                    <div
                      className={`pointer-events-none absolute inset-y-0 hidden md:flex items-center ${
                        isEven ? 'right-6 lg:right-12' : 'left-6 lg:left-12'
                      }`}
                    >
                      <div className="relative">
                        {/* MacBook mockup */}
                        <div className="relative w-[44vw] max-w-[620px] aspect-[16/10] rounded-2xl bg-black/60 border border-white/15 shadow-2xl overflow-hidden">
                          <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-white/0" />
                          <div className="absolute inset-[10px] rounded-xl bg-black/80 overflow-hidden">
                            <div className="absolute inset-0 opacity-60 mix-blend-screen bg-[radial-gradient(100%_60%_at_50%_0%,rgba(56,189,248,0.15),transparent),radial-gradient(60%_100%_at_100%_100%,rgba(168,85,247,0.15),transparent)]" />
                            <div className="p-4 text-[10px] md:text-xs font-mono text-gray-200/90">
                              <pre className="opacity-90 leading-relaxed">{`$ init ai --project syntax9
✓ Model linked: gpt-4o
✓ Realtime stream: enabled
$ deploy web --target edge
✓ Build optimized
✓ SSR enabled
— shipping cinematic experiences…`}</pre>
                            </div>
                          </div>
                          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-[70%] h-2 rounded-b-full bg-black/50 blur-sm" />
                        </div>

                        {/* iPhone mockup */}
                        <div className="absolute -right-10 -bottom-6 w-[22vw] max-w-[220px] aspect-[9/19] rounded-[2rem] bg-black/70 border border-white/15 shadow-2xl overflow-hidden rotate-6">
                          <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-white/0" />
                          <div className="absolute inset-[8px] rounded-[1.6rem] bg-black/85 overflow-hidden">
                            <div className="h-full w-full bg-[radial-gradient(60%_60%_at_50%_40%,rgba(59,130,246,0.18),transparent),radial-gradient(60%_60%_at_60%_70%,rgba(236,72,153,0.18),transparent)]" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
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
            <motion.h3 variants={fadeInUp} className="text-3xl md:text-5xl font-semibold tracking-tightest">
              Ready to build something elegant?
            </motion.h3>
            <motion.p variants={fadeInUp} className="mt-4 text-gray-300 text-lg">
              Tell us about your goals. We’ll propose a pragmatic path forward.
            </motion.p>
            <motion.div variants={fadeInUp} className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <GradientButton size="lg" onClick={() => onNavigate('contact')}>Start a Conversation</GradientButton>
              <GradientButton variant="secondary" size="lg" onClick={() => onNavigate('portfolio')}>View Portfolio</GradientButton>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Services;