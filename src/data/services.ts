export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  features: string[];
  technologies: string[];
}

export const services: Service[] = [
  {
    id: 'ai-development',
    title: 'AI Development',
    description: 'Cutting-edge artificial intelligence solutions that transform your business operations and drive intelligent automation.',
    icon: 'Brain',
    features: [
      'Machine Learning Models',
      'Natural Language Processing',
      'Computer Vision',
      'Predictive Analytics',
      'AI Chatbots & Assistants',
      'Process Automation'
    ],
    technologies: ['Python', 'TensorFlow', 'PyTorch', 'OpenAI', 'Hugging Face', 'AWS AI/ML']
  },
  {
    id: 'web-development',
    title: 'Web Development',
    description: 'Modern, scalable web applications built with the latest technologies to deliver exceptional user experiences.',
    icon: 'Code',
    features: [
      'Custom Web Applications',
      'E-commerce Platforms',
      'Progressive Web Apps',
      'API Development',
      'Database Design',
      'Performance Optimization'
    ],
    technologies: ['React', 'Next.js', 'Node.js', 'TypeScript', 'MongoDB', 'PostgreSQL']
  },
  {
    id: 'branding-uiux',
    title: 'Branding & UI/UX',
    description: 'Strategic brand development and intuitive user interface design that creates memorable digital experiences.',
    icon: 'Palette',
    features: [
      'Brand Identity Design',
      'User Experience Research',
      'Interface Design',
      'Prototyping & Testing',
      'Design Systems',
      'Brand Guidelines'
    ],
    technologies: ['Figma', 'Adobe Creative Suite', 'Sketch', 'InVision', 'Principle', 'Framer']
  },
  {
    id: 'cloud-hosting',
    title: 'Cloud & Hosting',
    description: 'Reliable, scalable cloud infrastructure solutions that ensure your applications perform at their best.',
    icon: 'Cloud',
    features: [
      'Cloud Architecture',
      'DevOps & CI/CD',
      'Server Management',
      'Security Implementation',
      'Performance Monitoring',
      'Backup & Recovery'
    ],
    technologies: ['AWS', 'Google Cloud', 'Azure', 'Docker', 'Kubernetes', 'Terraform']
  }
];