export interface Project {
  id: string;
  title: string;
  client: string;
  category: string;
  image: string;
  description: string;
  challenge: string;
  solution: string;
  technologies: string[];
  outcome: string;
  metrics: {
    label: string;
    value: string;
  }[];
  url?: string;
}

export const projects: Project[] = [
  {
    id: 'sjphotography',
    title: 'SJ Photography Portfolio',
    client: 'SJ Photography',
    category: 'Web Development',
    image: '/sj.png',
    description: 'A stunning photography portfolio website showcasing professional photography services.',
    challenge: 'Create a visually striking portfolio that highlights the photographer\'s work while maintaining fast loading times.',
    solution: 'Developed a modern, image-optimized website with lazy loading, gallery features, and seamless navigation.',
    technologies: ['React', 'Next.js', 'Tailwind CSS', 'Framer Motion', 'Cloudinary'],
    outcome: 'Increased client inquiries by 150% and improved online presence significantly.',
    metrics: [
      { label: 'Page Load Speed', value: '2.1s' },
      { label: 'Client Inquiries', value: '+150%' },
      { label: 'Mobile Performance', value: '95/100' }
    ],
    url: 'https://sjphotography.lk'
  },
  {
    id: 'syntax9',
    title: 'Syntax9 Corporate Website',
    client: 'Syntax9',
    category: 'Branding & Web Development',
    image: '/syntax9c.png',
    description: 'Modern corporate website for AI and web innovation firm with futuristic design.',
    challenge: 'Create a professional yet innovative website that reflects the company\'s AI expertise.',
    solution: 'Designed a futuristic interface with glassmorphism effects, smooth animations, and AI-inspired elements.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Three.js'],
    outcome: 'Enhanced brand credibility and attracted high-value enterprise clients.',
    metrics: [
      { label: 'Brand Recognition', value: '+200%' },
      { label: 'Enterprise Leads', value: '+180%' },
      { label: 'User Engagement', value: '+120%' }
    ],
    url: 'https://syntax9.com'
  },
  {
    id: 'syntaxmania',
    title: 'SyntaxMania Learning Platform',
    client: 'SyntaxMania',
    category: 'AI Development & Web Development',
    image: 'syntaxmania.png',
    description: 'AI-powered coding education platform with personalized learning paths.',
    challenge: 'Build an intelligent learning platform that adapts to individual student needs.',
    solution: 'Integrated AI algorithms for personalized content delivery and progress tracking.',
    technologies: ['React', 'Node.js', 'Python', 'TensorFlow', 'MongoDB', 'Socket.io'],
    outcome: 'Achieved 85% course completion rate and positive student feedback.',
    metrics: [
      { label: 'Course Completion', value: '85%' },
      { label: 'Student Satisfaction', value: '4.8/5' },
      { label: 'Learning Efficiency', value: '+60%' }
    ],
    url: 'https://syntaxmania.com'
  },
  {
    id: 'medicare',
    title: 'Modern New Medicare Portal',
    client: 'Modern New Medicare',
    category: 'Web Development & Cloud',
    image: 'medicare.png',
    description: 'Comprehensive healthcare management system with patient portal and admin dashboard.',
    challenge: 'Develop a secure, HIPAA-compliant healthcare platform with complex user roles.',
    solution: 'Built a robust system with advanced security, role-based access, and real-time data sync.',
    technologies: ['React', 'Node.js', 'PostgreSQL', 'AWS', 'Redis', 'Docker'],
    outcome: 'Streamlined healthcare operations and improved patient satisfaction.',
    metrics: [
      { label: 'Processing Time', value: '-70%' },
      { label: 'Patient Satisfaction', value: '92%' },
      { label: 'System Uptime', value: '99.9%' }
    ],
    url: 'https://modernnewmedicare.com'
  },
  {
    id: 'a9tours',
    title: 'A9 Tours Booking Platform',
    client: 'A9 Tours',
    category: 'Web Development & AI',
    image: 'A9.png',
    description: 'AI-powered travel booking platform with personalized recommendations.',
    challenge: 'Create an intelligent booking system that provides personalized travel recommendations.',
    solution: 'Implemented AI recommendation engine and seamless booking workflow with payment integration.',
    technologies: ['React', 'Node.js', 'Python', 'Stripe', 'Google Maps API', 'MongoDB'],
    outcome: 'Increased bookings by 220% and improved customer experience significantly.',
    metrics: [
      { label: 'Booking Increase', value: '+220%' },
      { label: 'Customer Retention', value: '78%' },
      { label: 'Revenue Growth', value: '+180%' }
    ],
    url: 'https://a9tours.com'
  },
  {
    id: 'royal-bakery',
    title: 'Royal Bakery Jaffna',
    client: 'Royal Bakery Jaffna',
    category: 'Branding & Web Development',
    image: 'https://images.pexels.com/photos/1070850/pexels-photo-1070850.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Modern bakery website with online ordering system and brand refresh.',
    challenge: 'Modernize traditional bakery brand and enable online ordering capabilities.',
    solution: 'Created warm, inviting design with integrated e-commerce and delivery tracking.',
    technologies: ['React', 'Shopify', 'Tailwind CSS', 'Stripe', 'Google Analytics'],
    outcome: 'Expanded customer base and increased online sales significantly.',
    metrics: [
      { label: 'Online Sales', value: '+300%' },
      { label: 'Customer Base', value: '+150%' },
      { label: 'Order Efficiency', value: '+80%' }
    ]
  }
];