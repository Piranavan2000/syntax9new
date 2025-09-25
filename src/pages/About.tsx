import React from 'react';
import { Target, Eye, Heart, Users, Award, Zap } from 'lucide-react';
import GlassCard from '../components/UI/GlassCard';
import GradientButton from '../components/UI/GradientButton';

interface AboutProps {
  onNavigate: (page: string) => void;
}

const About: React.FC<AboutProps> = ({ onNavigate }) => {
  const values = [
    {
      icon: Zap,
      title: 'Innovation First',
      description: 'We embrace cutting-edge technologies and push the boundaries of what\'s possible in AI and web development.'
    },
    {
      icon: Users,
      title: 'Client-Centric',
      description: 'Every solution we create is tailored to our clients\' unique needs and business objectives.'
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'We maintain the highest standards in code quality, design, and project delivery.'
    },
    {
      icon: Heart,
      title: 'Passion',
      description: 'We love what we do and it shows in every project we deliver and every relationship we build.'
    }
  ];

  const stats = [
    { number: '50+', label: 'Projects Completed' },
    { number: '25+', label: 'Happy Clients' },
    { number: '5+', label: 'Years Experience' },
    { number: '99%', label: 'Client Satisfaction' }
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-black relative overflow-hidden">
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            About <span className="bg-gradient-to-r from-red-600 to-red-500 bg-clip-text text-transparent">Syntax9</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto">
            We are a forward-thinking AI and web innovation firm dedicated to transforming businesses
            through cutting-edge technology solutions and exceptional digital experiences.
          </p>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-white mb-6">Our Story</h2>
<div className="space-y-4 text-gray-300">
  <p>
    Syntax9 was not built overnight—it was imagined, challenged, and finally born in 2024. 
    In the beginning, not everyone believed in us. Some doubted us, some ignored us, and 
    even some friends turned into critics. But instead of breaking us, those moments 
    shaped our fire.
  </p>
  <p>
    The bond between our founders—Thivakar, Piranavan, and Piranesh—was more than just 
    business. It was friendship, trust, and a shared dream. While others laughed at our 
    vision, we kept building. While others questioned our path, we doubled down on our 
    commitment. Every bit of jealousy we faced, we turned into victory. Every doubt 
    became our fuel.
  </p>
  <p>
    We learned one truth early: we don’t exist to prove anything to the world—we exist 
    for our customers. Our focus has never shifted. We are here to serve, to innovate, 
    and to stand by the businesses that trust us. This is what makes Syntax9 different. 
    This is what makes us unstoppable.
  </p>
</div>

            </div>
            <div className="relative">
              <GlassCard className="p-8">
                <img 
                  src="https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=800" 
                  alt="Team collaboration"
                  className="w-full h-64 object-cover rounded-lg"
                />
              </GlassCard>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-black/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <GlassCard className="p-8 text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-red-600 to-red-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Our Mission</h3>
              <p className="text-gray-300">
                To empower businesses with intelligent technology solutions that drive growth, 
                improve efficiency, and create exceptional user experiences. We believe that 
                AI and modern web technologies should be accessible to businesses of all sizes.
              </p>
            </GlassCard>

            <GlassCard className="p-8 text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-red-500 to-red-400 rounded-full flex items-center justify-center mx-auto mb-6">
                <Eye className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Our Vision</h3>
              <p className="text-gray-300">
                To be the leading AI and web innovation firm that shapes the future of digital 
                business. We envision a world where intelligent technology seamlessly integrates 
                with human creativity to solve complex challenges.
              </p>
            </GlassCard>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Our <span className="bg-gradient-to-r from-red-600 to-red-500 bg-clip-text text-transparent">Values</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              The principles that guide everything we do and every decision we make
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <GlassCard key={index} className="p-6 text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-red-600 to-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">{value.title}</h3>
                <p className="text-gray-400">{value.description}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-black/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Our <span className="bg-gradient-to-r from-red-600 to-red-500 bg-clip-text text-transparent">Impact</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Numbers that reflect our commitment to excellence and client success
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-red-600 to-red-500 bg-clip-text text-transparent mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <GlassCard className="p-12">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Work With Us?
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Let's discuss how we can help transform your business with AI and modern web technologies
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <GradientButton size="lg" onClick={() => onNavigate('contact')}>
                Get In Touch
              </GradientButton>
              <GradientButton variant="secondary" size="lg" onClick={() => onNavigate('team')}>
                Meet Our Team
              </GradientButton>
            </div>
          </GlassCard>
        </div>
      </section>
    </div>
  );
};

export default About;