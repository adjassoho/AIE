import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/custom/Layout';

// Custom hook for scroll animations
const useScrollAnimation = (threshold = 0.2) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [threshold]);

  return { ref, isVisible };
};

const LyfeInnovation = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const [heroVisible, setHeroVisible] = useState(false);

  useEffect(() => {
    setHeroVisible(true);
  }, []);

  const pillars = [
    {
      title: 'INNOVATION',
      subtitle: '& INCUBATION',
      description: 'Developing sustainable solutions through cutting-edge technology and entrepreneurial spirit.',
      image: '/INNOVATION_INCUBATION.jpg',
    },
    {
      title: 'TRAINING',
      subtitle: '& SCIENCE',
      description: 'Empowering the next generation of scientists and leaders with knowledge.',
      image: '/TRAINING_SCIENCE.jpg',
    },
    {
      title: 'ENGAGEMENT',
      subtitle: '& LEADERSHIP',
      description: 'Mobilising communities for climate action and social impact.',
      image: '/ENGAGEMENT.jpeg',
    },
  ];

  const PillarCard = ({ pillar, index }: { pillar: typeof pillars[0]; index: number }) => {
    const { ref, isVisible } = useScrollAnimation(0.2);
    
    return (
      <div
        ref={ref}
        className={`group transition-all duration-700 ${
          isVisible 
            ? 'opacity-100 translate-y-0' 
            : 'opacity-0 translate-y-16'
        }`}
        style={{ transitionDelay: `${index * 200}ms` }}
      >
        {/* Title with green accent */}
        <div className="mb-5 relative overflow-hidden">
          <h3 
            className={`text-white text-xl font-medium tracking-wide transform transition-transform duration-500 ${
              isVisible ? 'translate-x-0' : '-translate-x-8'
            }`}
            style={{ transitionDelay: `${index * 200 + 100}ms` }}
          >
            {pillar.title}
          </h3>
          <div className="flex items-center gap-2">
            <span 
              className={`text-white text-xl font-medium tracking-wide transform transition-transform duration-500 ${
                isVisible ? 'translate-x-0' : '-translate-x-8'
              }`}
              style={{ transitionDelay: `${index * 200 + 150}ms` }}
            >
              {pillar.subtitle}
            </span>
            <div 
              className={`w-[3px] h-5 bg-[#b8e600] transform transition-all duration-500 ${
                isVisible ? 'scale-y-100' : 'scale-y-0'
              }`}
              style={{ transitionDelay: `${index * 200 + 250}ms`, transformOrigin: 'bottom' }}
            />
          </div>
        </div>

        {/* Image placeholder with hover effect */}
        <div className="relative aspect-[4/3] mb-5 overflow-hidden bg-[#1a1d24] border border-white/5 group-hover:border-[#b8e600]/30 transition-all duration-500">
          <img 
            src={pillar.image}
            alt={`${pillar.title} ${pillar.subtitle}`}
            className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
          />
          
          {/* Animated overlay on hover */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0c10]/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-500" />
          
          {/* Corner accent */}
          <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-[#b8e600]/0 group-hover:border-[#b8e600]/60 transition-all duration-500 transform translate-x-2 -translate-y-2 group-hover:translate-x-0 group-hover:translate-y-0" />
          <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-[#b8e600]/0 group-hover:border-[#b8e600]/60 transition-all duration-500 transform -translate-x-2 translate-y-2 group-hover:translate-x-0 group-hover:translate-y-0" />
        </div>

        {/* Description */}
        <p 
          className={`text-gray-400 text-sm leading-relaxed transform transition-all duration-500 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
          style={{ transitionDelay: `${index * 200 + 300}ms` }}
        >
          {pillar.description}
        </p>

        {/* Read more link */}
        <div className="mt-4 flex items-center gap-2 text-[#b8e600] text-xs tracking-wider opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
          <span>EN SAVOIR PLUS</span>
          <ArrowUpRight className="w-3 h-3" />
        </div>
      </div>
    );
  };

  return (
    <Layout>
      <div className="overflow-x-hidden">
      {/* Animated background elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div 
          className="absolute -top-1/4 -right-1/4 w-[800px] h-[800px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(184, 230, 0, 0.08) 0%, transparent 60%)',
            filter: 'blur(100px)',
            animation: 'drift 25s ease-in-out infinite',
          }}
        />
        <div 
          className="absolute -bottom-1/4 -left-1/4 w-[600px] h-[600px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(184, 230, 0, 0.05) 0%, transparent 60%)',
            filter: 'blur(80px)',
            animation: 'drift 20s ease-in-out infinite reverse',
          }}
        />
      </div>

      {/* Hero Section */}
      <section 
        ref={heroRef}
        className="relative min-h-[70vh] flex items-center justify-center overflow-hidden"
      >
        {/* Background image with parallax effect */}
        <div 
          className="absolute inset-0 transform transition-transform duration-1000"
          style={{
            transform: heroVisible ? 'scale(1)' : 'scale(1.1)',
          }}
        >
          <div 
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(180deg, rgba(10, 12, 16, 0.4) 0%, rgba(10, 12, 16, 0.8) 100%), linear-gradient(135deg, #0d1218 0%, #1a1f28 50%, #0d1218 100%)',
            }}
          />
          {/* Subtle pattern overlay */}
          <div 
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: `radial-gradient(circle at 2px 2px, rgba(184, 230, 0, 0.3) 1px, transparent 0)`,
              backgroundSize: '40px 40px',
            }}
          />
        </div>

        {/* Hero content */}
        <div className="relative z-10 text-center px-6 pt-20">
          <h1 
            className={`font-display text-4xl md:text-5xl lg:text-6xl text-white leading-tight transition-all duration-1000 ${
              heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
            }`}
          >
            <span className="block">LYFE Innovation:</span>
            <span className="block mt-2">Agir pour le climat</span>
          </h1>
          
          {/* Animated decorative elements */}
          <div className="mt-8 flex flex-col items-center gap-3">
            <div 
              className={`h-[2px] bg-[#b8e600] transition-all duration-700 delay-500 ${
                heroVisible ? 'w-20 opacity-100' : 'w-0 opacity-0'
              }`}
            />
            <div 
              className={`w-[2px] bg-gradient-to-b from-[#b8e600] to-transparent transition-all duration-700 delay-700 ${
                heroVisible ? 'h-10 opacity-100' : 'h-0 opacity-0'
              }`}
            />
          </div>
        </div>

        {/* Scroll indicator */}
        <div 
          className={`absolute bottom-8 left-1/2 transform -translate-x-1/2 transition-all duration-1000 delay-1000 ${
            heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <div className="flex flex-col items-center gap-2">
            <span className="text-[10px] tracking-[0.2em] text-gray-500">DÉFILER</span>
            <div className="w-[1px] h-8 bg-gradient-to-b from-[#b8e600] to-transparent animate-pulse" />
          </div>
        </div>
      </section>

      {/* Three Pillars Section */}
      <section className="py-20 px-6 lg:px-12 bg-[#0a0c10] relative">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-16">
            {pillars.map((pillar, index) => (
              <PillarCard key={index} pillar={pillar} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Vision & Mission Section */}
      <section className="py-20 px-6 lg:px-12 bg-[#0a0c10] border-t border-white/5 relative overflow-hidden">
        {/* Decorative background element */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-[#b8e600]/5 blur-[100px] pointer-events-none" />
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          {/* Section label */}
          <div className="mb-10">
            <p 
              className={`text-[10px] tracking-[0.3em] text-gray-500 uppercase transition-all duration-700 ${
                heroVisible ? 'opacity-100 tracking-[0.3em]' : 'opacity-0 tracking-[0.5em]'
              }`}
            >
              VISION & MISSION
            </p>
          </div>

          {/* Vision quote */}
          <div className="mb-10">
            <blockquote 
              className={`transition-all duration-1000 delay-200 ${
                heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <p className="font-display text-xl md:text-2xl lg:text-3xl text-white leading-relaxed italic">
                "To be the global catalyst for youth-led environmental innovation, bridging the gap
                between ambition and tangible climate action."
              </p>
            </blockquote>
          </div>

          {/* Decorative line with animation */}
          <div className="flex justify-center mb-10">
            <div 
              className={`h-[1px] bg-gradient-to-r from-transparent via-[#b8e600]/60 to-transparent transition-all duration-1000 delay-400 ${
                heroVisible ? 'w-32 opacity-100' : 'w-0 opacity-0'
              }`}
            />
          </div>

          {/* Mission quote */}
          <div>
            <blockquote 
              className={`transition-all duration-1000 delay-600 ${
                heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <p className="font-display text-xl md:text-2xl lg:text-3xl text-white leading-relaxed italic">
                "Our mission is to nurture talent, accelerate research, and amplify voices for a resilient, sustainable
                future—starting in Benin and reaching across borders."
              </p>
            </blockquote>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-6 lg:px-12 bg-[#0a0c10]">
        <div className="max-w-4xl mx-auto text-center">
          <Link
            to="/"
            className="group relative inline-flex items-center gap-3 px-8 py-4 border-2 border-[#b8e600] text-[#b8e600] text-sm tracking-[0.15em] font-medium overflow-hidden transition-all duration-500 hover:text-[#0a0c10] rounded-full"
          >
            <span className="absolute inset-0 bg-[#b8e600] transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out" />
            <span className="relative z-10">DÉCOUVRIR NOS PROGRAMMES</span>
            <ArrowRight className="relative z-10 w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300" />
          </Link>
        </div>
      </section>

      {/* Global animations */}
      <style>{`
        @keyframes drift {
          0%, 100% {
            transform: translate(0, 0) rotate(0deg);
          }
          33% {
            transform: translate(30px, -30px) rotate(120deg);
          }
          66% {
            transform: translate(-20px, 20px) rotate(240deg);
          }
        }
      `}</style>
      </div>
    </Layout>
  );
};

export default LyfeInnovation;
