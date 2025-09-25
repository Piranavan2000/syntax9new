import React from 'react';
import { motion } from 'framer-motion';
import { Linkedin, Twitter, Github } from 'lucide-react';
import GradientButton from '../components/UI/GradientButton';
import { teamMembers } from '../data/team';
import { staggerContainer, fadeInUp, taglineReveal, hoverLift, useScrollParallax } from '../lib/motion';

interface TeamProps {
  onNavigate: (page: string) => void;
}

const Team: React.FC<TeamProps> = ({ onNavigate }) => {
  const departments = Array.from(new Set(teamMembers.map((m) => m.department)));

  const glowA = useScrollParallax(80);
  const glowB = useScrollParallax(60);

  return (
    <div className="min-h-screen pt-20">
      {/* Minimal Cinematic Hero */}
      <section className="relative h-[40vh] md:h-[48vh] overflow-hidden">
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
          <motion.h1 variants={taglineReveal} className="text-4xl md:text-6xl font-semibold md:font-bold tracking-tightest">
            Team
          </motion.h1>
          <motion.p variants={fadeInUp} className="mt-4 text-gray-300 text-sm md:text-base max-w-2xl">
            The people crafting cinematic experiences and intelligent systems.
          </motion.p>
        </motion.div>
      </section>

      {/* Team by Department */}
      {departments.map((department) => {
        const departmentMembers = teamMembers.filter((m) => m.department === department);
        return (
          <section key={department} className="py-14 md:py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <div className="text-center mb-10 md:mb-14">
                <h2 className="text-2xl md:text-4xl font-semibold tracking-tighter text-white">{department}</h2>
              </div>

              <motion.div
                variants={staggerContainer(0.08, 0.1)}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
              >
                {departmentMembers.map((member) => (
                  <motion.article
                    key={member.id}
                    variants={fadeInUp}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.3 }}
                    whileHover="hover"
                    whileTap="tap"
                    className="relative rounded-2xl border border-white/10 bg-white/[0.03] p-8"
                  >
                    <motion.div variants={hoverLift}>
                      <div className="flex flex-col items-center text-center">
                        <div className="relative mb-6">
                          <div className="w-28 h-28 md:w-32 md:h-32 rounded-full overflow-hidden">
                            <img
                              src={member.image}
                              alt={member.name}
                              className="w-full h-full object-cover"
                              loading="lazy"
                            />
                          </div>
                        </div>
                        <h3 className="text-lg md:text-xl font-semibold text-white">{member.name}</h3>
                        <div className="text-red-400/90 font-medium mb-3">{member.position}</div>
                        <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-md">{member.bio}</p>

                        {/* Skills (condensed) */}
                        <div className="flex flex-wrap justify-center gap-2 mb-6">
                          {member.skills.slice(0, 4).map((skill, i) => (
                            <span
                              key={i}
                              className="px-3 py-1 rounded-full border border-white/15 bg-white/5 text-gray-200 text-xs"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>

                        {/* Social */}
                        <div className="flex items-center gap-4 text-gray-400">
                          {member.social.linkedin && (
                            <a
                              href={member.social.linkedin}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="hover:text-white transition-colors"
                              aria-label={`${member.name} on LinkedIn`}
                            >
                              <Linkedin className="w-5 h-5" />
                            </a>
                          )}
                          {member.social.twitter && (
                            <a
                              href={member.social.twitter}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="hover:text-white transition-colors"
                              aria-label={`${member.name} on Twitter`}
                            >
                              <Twitter className="w-5 h-5" />
                            </a>
                          )}
                          {member.social.github && (
                            <a
                              href={member.social.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="hover:text-white transition-colors"
                              aria-label={`${member.name} on GitHub`}
                            >
                              <Github className="w-5 h-5" />
                            </a>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  </motion.article>
                ))}
              </motion.div>
            </div>
          </section>
        );
      })}

      {/* Join Us CTA */}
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
              Join our team
            </motion.h3>
            <motion.p variants={fadeInUp} className="mt-4 text-gray-300 text-lg">
              Passionate about AI and modern web? Let’s build elegant systems together.
            </motion.p>
            <motion.div variants={fadeInUp} className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <GradientButton size="lg" onClick={() => onNavigate('contact')}>
                Get in Touch
              </GradientButton>
              <GradientButton variant="secondary" size="lg" onClick={() => onNavigate('about')}>
                Learn More
              </GradientButton>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Team;