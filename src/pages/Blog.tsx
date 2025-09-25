import React, { useMemo, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, Search } from 'lucide-react';
import GradientButton from '../components/UI/GradientButton';
import { blogPosts, BlogPost } from '../data/blog';
import { staggerContainer, fadeInUp, taglineReveal, hoverLift, useScrollParallax } from '../lib/motion';

interface BlogProps {
  onNavigate: (page: string) => void;
}

const Blog: React.FC<BlogProps> = ({ onNavigate }) => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [selected, setSelected] = useState<BlogPost | null>(null);
  const allPosts = useMemo(() => [...blogPosts].sort((a, b) => b.publishDate.localeCompare(a.publishDate)), []);
  useEffect(() => {
    const baseTitle = 'Blog — Syntax9';
    document.title = selected ? `${selected.title} — Syntax9` : baseTitle;

    const ensureMeta = (name: string) => {
      let el = document.querySelector(`meta[name="${name}"]`) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute('name', name);
        document.head.appendChild(el);
      }
      return el!;
    };
    const ensureOg = (property: string) => {
      let el = document.querySelector(`meta[property="${property}"]`) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute('property', property);
        document.head.appendChild(el);
      }
      return el!;
    };

    const desc =
      selected
        ? selected.excerpt
        : 'Insights from Syntax9 on AI, design, and modern web engineering.';
    ensureMeta('description').setAttribute('content', desc);
    ensureOg('og:title').setAttribute('content', selected ? selected.title : baseTitle);
    ensureOg('og:description').setAttribute('content', desc);
    ensureOg('og:type').setAttribute('content', selected ? 'article' : 'website');
    if (selected?.image) {
      ensureOg('og:image').setAttribute('content', selected.image);
    }

    // JSON-LD structured data
    const id = 's9-blog-jsonld';
    let script = document.getElementById(id) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = id;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    const jsonld = selected
      ? {
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline: selected.title,
          description: selected.excerpt,
          datePublished: selected.publishDate,
          author: { '@type': 'Person', name: selected.author },
          image: selected.image
        }
      : {
          '@context': 'https://schema.org',
          '@type': 'Blog',
          name: 'Syntax9 Blog',
          description: desc
        };
    script.text = JSON.stringify(jsonld);
  }, [selected]);

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(allPosts.map((post) => post.category)))],
    [allPosts]
  );

  const filteredPosts = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    return allPosts.filter((post) => {
      const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
      const matchesSearch =
        term.length === 0 ||
        post.title.toLowerCase().includes(term) ||
        post.excerpt.toLowerCase().includes(term) ||
        post.tags.some((t) => t.toLowerCase().includes(term));
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchTerm, allPosts]);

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
          className="pointer-events-none absolute -bottom-24 -right-24 w-[65vw] md:w-[45vw] aspect-square rounded-full bg-gradient-to-tr from-cyan-500/20 via-blue-600/20 to-purple-600/25 blur-3xl"
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.6)_100%)]" />

        <motion.div
          variants={staggerContainer(0.08, 0.15)}
          initial="hidden"
          animate="show"
          className="relative z-10 h-full max-w-7xl mx-auto px-4 sm:px-6 flex flex-col items-center justify-center text-center"
        >
          <motion.h1 variants={taglineReveal} className="text-4xl md:text-6xl font-semibold md:font-bold tracking-tightest">
            Blog
          </motion.h1>
          <motion.p variants={fadeInUp} className="mt-4 text-gray-300 text-sm md:text-base max-w-2xl">
            Minimal insights on AI, design, and modern web engineering.
          </motion.p>
        </motion.div>
      </section>

      {/* Controls: Search + Category */}
      {!selected && (<section className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Search */}
            <div className="relative w-full md:max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search articles"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-white/30"
              />
            </div>

            {/* Categories */}
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                    selectedCategory === category
                      ? 'bg-white text-black'
                      : 'bg-white/5 text-gray-300 hover:bg-white/10'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>)}

      {/* Minimal Cards */}
      {!selected && (<section className="py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {filteredPosts.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-400 text-lg">No articles found.</p>
            </div>
          ) : (
            <motion.div
              variants={staggerContainer(0.08, 0.1)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
            >
              {filteredPosts.map((post) => (
                <motion.article
                  key={post.id}
                  variants={fadeInUp}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.3 }}
                  whileHover="hover"
                  whileTap="tap"
                  onClick={() => setSelected(post)}
                  onKeyDown={(e) => { if (e.key === 'Enter') setSelected(post); }}
                  role="button"
                  tabIndex={0}
                  className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] cursor-pointer"
                >
                  <motion.div variants={hoverLift}>
                    <div className="aspect-[16/9] relative overflow-hidden">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                    </div>
                    <div className="p-6">
                      <div className="flex items-center gap-4 text-xs text-gray-400 mb-3">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          <span>
                            {new Date(post.publishDate).toLocaleDateString('en-US', {
                              year: 'numeric',
                              month: 'short',
                              day: 'numeric',
                            })}
                          </span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          <span>{post.readTime}</span>
                        </div>
                      </div>
                      <h3 className="text-lg md:text-xl font-semibold tracking-tight text-white mb-2 group-hover:text-white/90 transition-colors">
                        {post.title}
                      </h3>
                      <p className="text-gray-400 text-sm overflow-hidden text-ellipsis" style={{ display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical' } as React.CSSProperties}>{post.excerpt}</p>

                      <div className="mt-5 flex flex-wrap gap-2">
                        {post.tags.slice(0, 3).map((t, i) => (
                          <span
                            key={i}
                            className="px-3 py-1 rounded-full border border-white/15 bg-white/5 text-gray-200 text-xs"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </motion.article>
              ))}
            </motion.div>
          )}
        </div>
      </section>)}
      
      {/* Detail View */}
      {selected && (
        <section className="py-12 md:py-16">
          <div className="max-w-3xl mx-auto px-4 sm:px-6">
            <button
              onClick={() => setSelected(null)}
              className="mb-6 inline-flex items-center text-gray-300 hover:text-white transition-colors"
            >
              ← Back to all articles
            </button>

            <div className="rounded-3xl overflow-hidden border border-white/10 bg-white/[0.03]">
              <div className="aspect-[16/9] relative">
                <img
                  src={selected.image}
                  alt={selected.title}
                  loading="eager"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              </div>
              <div className="p-6 md:p-8">
                <div className="flex flex-wrap items-center gap-4 text-xs text-gray-400 mb-3">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    <span>
                      {new Date(selected.publishDate).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                      })}
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>{selected.readTime}</span>
                  </div>
                  <span className="px-2 py-0.5 rounded-full border border-white/10 bg-white/5 text-gray-300">
                    {selected.category}
                  </span>
                </div>

                <h1 className="text-3xl md:text-5xl font-semibold tracking-tightest mb-4">
                  {selected.title}
                </h1>

                <div className="mb-6 flex items-center gap-3">
                  <img
                    src={selected.authorImage}
                    alt={selected.author}
                    className="w-8 h-8 rounded-full object-cover"
                  />
                  <span className="text-sm text-gray-300">{selected.author}</span>
                </div>

                <div className="prose prose-invert max-w-none">
                  {selected.content.split('\\n\\n').map((para, i) => (
                    <p key={i} className="text-gray-300 leading-relaxed mb-4">
                      {para}
                    </p>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {selected.tags.map((t, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 rounded-full border border-white/15 bg-white/5 text-gray-200 text-xs"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-8 flex flex-col sm:flex-row gap-3">
                  <GradientButton onClick={() => setSelected(null)}>Back to Articles</GradientButton>
                  <GradientButton variant="secondary" onClick={() => onNavigate('contact')}>
                    Start a Project
                  </GradientButton>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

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
              Work with Syntax9
            </motion.h3>
            <motion.p variants={fadeInUp} className="mt-4 text-gray-300 text-lg">
              Elegant, future-forward experiences that perform.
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

export default Blog;