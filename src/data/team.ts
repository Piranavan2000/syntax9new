export interface TeamMember {
  id: string;
  name: string;
  position: string;
  department: string;
  bio: string;
  image: string;
  skills: string[];
  social: {
    linkedin?: string;
    twitter?: string;
    github?: string;
  };
}

export const teamMembers: TeamMember[] = [
  {
    id: 'thivakar',
    name: 'Thivakar',
    position: 'Founder & CEO',
    department: 'Leadership',
    bio: 'Visionary founder of Syntax9, driving innovation and strategy. Passionate about building AI and web solutions that create real-world impact.',
    image: '/thiva.jpg',
    skills: ['Leadership', 'AI Strategy', 'Business Growth', 'Team Building'],
    social: {
      linkedin: 'https://www.linkedin.com/in/thivakar123/'
    }
  },
  {
    id: 'piranavan',
    name: 'Piranavan',
    position: 'Co-Founder & CTO',
    department: 'Leadership',
    bio: 'Tech-driven co-founder leading engineering and product vision, client success, and scaling Syntax9 into a trusted AI and web innovation partner.',
    image: 'piranav.jpg',
    skills: ['R & D','Operations', 'AI/ML','Cloud Engineering' ],
    social: {
      linkedin: 'https://www.linkedin.com/in/piranavan2000/'
    }
  },
  {
    id: 'piranesh',
    name: 'Piranesh',
    position: 'Co-Founder & CMO',
    department: 'Leadership',
    bio: 'Tech-driven co-founder leading engineering and product vision. Specializes in scalable systems and cutting-edge AI applications.',
    image: 'piranesh.jpg',
    skills: ['System Architecture', 'Full-Stack Development' ,'Client Success', 'Project Management', 'Innovation'],
    social: {
      linkedin: 'https://www.linkedin.com/in/piranes-muralitharan-5a5716264/'
    }
  },
    {
    id: 'Jathudshan Rajenthiran',
    name: 'Jathudshan Rajenthiran',
    position: 'Tech Director',
    department: 'Leadership',
    bio: 'Tech-driven director leading engineering and product vision. Specializes in  visionary technology leader with a strong foundation in AI, Cloud, and Scalable Architectures. With expertise spanning machine learning, cybersecurity, and full-stack engineering.',
    image: 'https://media.licdn.com/dms/image/v2/D5635AQGlXcBDgXKE1A/profile-framedphoto-shrink_400_400/profile-framedphoto-shrink_400_400/0/1727154676614?e=1756184400&v=beta&t=QbBakpFa4bVKZdyGoKkN6DHLH0HW18GIXfrjv5qd6aI',
    skills: ['DevOps & Automation', 'Full-Stack Development' ,'Product Innovation & Strategy', 'Project Management', 'Innovation'],
    social: {
      linkedin: 'https://www.linkedin.com/in/jathudshan-rajenthiran-3029722a4/'
    }
  }
];
