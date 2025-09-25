export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  authorImage: string;
  publishDate: string;
  readTime: string;
  category: string;
  tags: string[];
  image: string;
  featured: boolean;
}

export const blogPosts: BlogPost[] = [
  // 2025 — Recent articles for SEO freshness
  {
    id: 'ai-agents-for-sme-2025',
    title: 'AI Agents for Sri Lankan SMEs: A 2025 Playbook',
    excerpt: 'Deploying copilots and autonomous agents to cut costs and increase conversion—what works in Sri Lanka right now.',
    content:
      'AI agents are moving from demos to dependable systems. In this 2025 playbook, we outline high-impact use cases for Sri Lankan SMEs—lead qualification, post-sale support, inventory triage, and multilingual knowledge bots. We share architecture baselines, guardrails, and a phased rollout to get value in weeks, not months.',
    author: 'Kavin Arul',
    authorImage: 'https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&w=100',
    publishDate: '2025-08-10',
    readTime: '7 min read',
    category: 'AI & Technology',
    tags: ['AI Agents', 'Sri Lanka', 'SME', 'Autonomous', 'ROI'],
    image: 'https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=1200',
    featured: true
  },
  {
    id: 'core-web-vitals-sri-lanka-2025',
    title: 'Crushing Core Web Vitals in Sri Lanka: Real-world Results',
    excerpt: 'Real budgets, real devices: how to hit LCP < 2.5s and INP < 200ms in low-bandwidth contexts.',
    content:
      'We detail a pragmatic approach to web performance across Colombo and Jaffna networks: image policy with AVIF/WebP, edge rendering, preconnect discipline, and hydration minimization. Benchmarks show 35–60% LCP reductions and meaningful INP gains with small code changes.',
    author: 'Sarah Chen',
    authorImage: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100',
    publishDate: '2025-07-30',
    readTime: '6 min read',
    category: 'Web Performance',
    tags: ['Core Web Vitals', 'LCP', 'INP', 'Edge', 'Optimization'],
    image: 'https://images.pexels.com/photos/3861943/pexels-photo-3861943.jpeg?auto=compress&cs=tinysrgb&w=1200',
    featured: true
  },
  {
    id: 'brand-ux-apple-grade-clarity',
    title: 'Apple‑grade Clarity: Brand Systems that Convert',
    excerpt: 'Fewer choices, stronger hierarchy, and tactile motion—how clarity drives conversion.',
    content:
      'We share a system for brand clarity: ruthless hierarchy, typographic restraint, and tactile motion. Examples show how micro-decisions around density and color discipline lift conversion without dark patterns.',
    author: 'Lisa Thompson',
    authorImage: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=100',
    publishDate: '2025-07-12',
    readTime: '5 min read',
    category: 'UX Design',
    tags: ['Brand', 'UX', 'Conversion', 'Motion', 'Design System'],
    image: 'https://images.pexels.com/photos/251225/pexels-photo-251225.jpeg?auto=compress&cs=tinysrgb&w=1200',
    featured: false
  },
  {
    id: 'edge-cloud-colombo-jaffna',
    title: 'Edge + Cloud Between Colombo and Jaffna: An Architecture Primer',
    excerpt: 'Hybrid edge patterns for resilient, low-latency apps across regions.',
    content:
      'We outline a reference for Sri Lankan deployments that blend edge functions with regional cloud. Topics: cache key strategy, failover routes, data tier patterns, and observability to keep SLAs realistic and costs predictable.',
    author: 'David Kim',
    authorImage: 'https://images.pexels.com/photos/874158/pexels-photo-874158.jpeg?auto=compress&cs=tinysrgb&w=100',
    publishDate: '2025-06-28',
    readTime: '8 min read',
    category: 'Cloud & Security',
    tags: ['Edge', 'Cloud', 'Resilience', 'Latency', 'Observability'],
    image: 'https://images.pexels.com/photos/267614/pexels-photo-267614.jpeg?auto=compress&cs=tinysrgb&w=1200',
    featured: false
  },
  {
    id: 'seo-content-playbook-2025',
    title: 'SEO Playbook 2025: Content that Actually Ranks (Without Keyword Stuffing)',
    excerpt: 'Topical authority, fresh imagery, and structured data that search engines can trust.',
    content:
      'We focus on entity-first writing, authentic images, and JSON-LD. Learn how to cluster topics, update content for freshness, and avoid thin pages. Includes a checklist we use at Syntax9 for on-page and technical SEO.',
    author: 'Emily Watson',
    authorImage: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=100',
    publishDate: '2025-06-10',
    readTime: '9 min read',
    category: 'Business Strategy',
    tags: ['SEO', 'Content', 'Schema', 'Topical Authority', 'Images'],
    image: 'https://images.pexels.com/photos/590016/pexels-photo-590016.jpeg?auto=compress&cs=tinysrgb&w=1200',
    featured: false
  },

  // Existing 2024 articles
  {
    id: 'ai-future-web-development',
    title: 'The Future of Web Development: How AI is Reshaping the Industry',
    excerpt: 'Explore how artificial intelligence is revolutionizing web development, from automated code generation to intelligent user experiences.',
    content: 'Artificial Intelligence is fundamentally transforming how we approach web development...',
    author: 'Sarah Chen',
    authorImage: 'https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?auto=compress&cs=tinysrgb&w=100',
    publishDate: '2024-01-15',
    readTime: '8 min read',
    category: 'AI & Technology',
    tags: ['AI', 'Web Development', 'Future Tech', 'Innovation'],
    image: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=800',
    featured: true
  },
  {
    id: 'machine-learning-business-growth',
    title: 'Leveraging Machine Learning for Sustainable Business Growth',
    excerpt: 'Discover practical ways businesses can implement machine learning to drive growth, improve efficiency, and enhance customer experiences.',
    content: 'Machine learning has evolved from a buzzword to a critical business tool...',
    author: 'Emily Watson',
    authorImage: 'https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?auto=compress&cs=tinysrgb&w=100',
    publishDate: '2024-01-10',
    readTime: '6 min read',
    category: 'Business Strategy',
    tags: ['Machine Learning', 'Business Growth', 'Strategy', 'ROI'],
    image: 'https://images.pexels.com/photos/3861458/pexels-photo-3861458.jpeg?auto=compress&cs=tinysrgb&w=800',
    featured: true
  },
  {
    id: 'responsive-design-2024',
    title: 'Responsive Design Best Practices for 2024',
    excerpt: 'Learn the latest techniques and strategies for creating responsive web designs that work flawlessly across all devices.',
    content: 'Responsive design continues to evolve with new devices and screen sizes...',
    author: 'Mike Rodriguez',
    authorImage: 'https://images.pexels.com/photos/3785077/pexels-photo-3785077.jpeg?auto=compress&cs=tinysrgb&w=100',
    publishDate: '2024-01-08',
    readTime: '5 min read',
    category: 'Web Design',
    tags: ['Responsive Design', 'CSS', 'Mobile First', 'UX'],
    image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800',
    featured: false
  },
  {
    id: 'cloud-security-best-practices',
    title: 'Cloud Security: Essential Best Practices for Modern Applications',
    excerpt: 'A comprehensive guide to securing your cloud infrastructure and protecting your applications from emerging threats.',
    content: 'Cloud security is more critical than ever as businesses move their operations online...',
    author: 'David Kim',
    authorImage: 'https://images.pexels.com/photos/3785077/pexels-photo-3785077.jpeg?auto=compress&cs=tinysrgb&w=100',
    publishDate: '2024-01-05',
    readTime: '7 min read',
    category: 'Cloud & Security',
    tags: ['Cloud Security', 'DevOps', 'Best Practices', 'Infrastructure'],
    image: 'https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg?auto=compress&cs=tinysrgb&w=800',
    featured: false
  },
  {
    id: 'user-experience-ai-era',
    title: 'Designing User Experiences in the AI Era',
    excerpt: 'How AI is changing user experience design and what designers need to know to create intuitive AI-powered interfaces.',
    content: 'The integration of AI into user interfaces presents both opportunities and challenges...',
    author: 'Lisa Thompson',
    authorImage: 'https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?auto=compress&cs=tinysrgb&w=100',
    publishDate: '2024-01-03',
    readTime: '6 min read',
    category: 'UX Design',
    tags: ['UX Design', 'AI', 'User Interface', 'Design Thinking'],
    image: 'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=800',
    featured: false
  }
];