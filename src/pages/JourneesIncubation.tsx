import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Cpu, Network, Target } from 'lucide-react';
import { motion, useInView } from 'framer-motion';
import Layout from '../components/custom/Layout';

const JourneesIncubation = () => {
  const [heroVisible, setHeroVisible] = useState(false);

  useEffect(() => {
    setHeroVisible(true);
  }, []);

  const pillars = [
    {
      num: '01',
      title: 'Technical Reinforcement',
      description: 'Our program provides an unparalleled platform for innovators to refine their concepts, access critical resources, and scale their impact, bridging the gap between groundbreaking ideas and viable, market-ready solutions.',
      icon: Cpu,
      modules: 'EXPLORE MODULES'
    },
    {
      num: '02',
      title: 'Market Readiness',
      description: 'Our program provides an unparalleled platform for innovators to refine their concepts, access critical resources, and scale their impact, bridging the gap between groundbreaking ideas and viable, market-ready solutions.',
      icon: Target,
      modules: 'EXPLORE MODULES'
    },
    {
      num: '03',
      title: 'Network Access',
      description: 'Network Access connects innovators to mentors, investors, and industry leaders, creating opportunities for collaboration and growth in a supportive ecosystem.',
      icon: Network,
      modules: 'EXPLORE MODULES'
    },
  ];

  const ecosystemItems = [
    { label: 'Research & Talent', angle: 0 },
    { label: 'UAC (University)', angle: 90 },
    { label: 'INDUSTRY', angle: 180 },
    { label: 'Collaboration', angle: 270 },
  ];

  const PillarCard = ({ pillar, index }: { pillar: typeof pillars[0]; index: number }) => {
    const Icon = pillar.icon;
    const cardRef = useRef(null);
    const isInView = useInView(cardRef, { once: true, margin: "-100px" });
    
    return (
      <motion.div 
        ref={cardRef}
        className="group relative bg-[#1a1d24] border border-gray-600/40 hover:border-gray-500/60 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl"
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: index * 0.2, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Decorative corner lines */}
        <motion.div 
          className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-gray-500/40"
          initial={{ opacity: 0, scale: 0 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.5, delay: index * 0.2 + 0.3 }}
        />
        <motion.div 
          className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-gray-500/40"
          initial={{ opacity: 0, scale: 0 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.5, delay: index * 0.2 + 0.4 }}
        />
        <motion.div 
          className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-gray-500/40"
          initial={{ opacity: 0, scale: 0 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.5, delay: index * 0.2 + 0.5 }}
        />
        <motion.div 
          className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-gray-500/40"
          initial={{ opacity: 0, scale: 0 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.5, delay: index * 0.2 + 0.6 }}
        />
        
        <div className="p-8">
          {/* Number and Icon Row */}
          <div className="flex items-start justify-between mb-6">
            {/* Large outline number - Police Display (Serif) */}
            <span 
              className="font-display text-7xl leading-none"
              style={{ 
                WebkitTextStroke: '2px rgba(255,255,255,0.3)',
                WebkitTextFillColor: 'transparent',
                fontWeight: 300,
                letterSpacing: '-0.02em'
              }}
            >
              {pillar.num}
            </span>
            
            {/* Icon in circle */}
            <div className="w-12 h-12 rounded-full border-2 border-gray-500/50 flex items-center justify-center group-hover:border-gray-400/70 transition-all duration-300 group-hover:rotate-180">
              <Icon className="w-5 h-5 text-gray-400 group-hover:text-gray-200 transition-colors duration-300" />
            </div>
          </div>
          
          {/* Title - Police Display (Serif) */}
          <h3 className="font-display text-2xl font-normal mb-4 tracking-tight text-white">
            {pillar.title}
          </h3>
          
          {/* Description - Police Sans-serif */}
          <p className="text-gray-400 text-xs leading-relaxed mb-8 font-light">
            {pillar.description}
          </p>
          
          {/* Explore Modules Button - Police Sans-serif */}
          <button className="w-full py-3 border border-gray-600/60 text-gray-400 text-[10px] tracking-[0.25em] font-medium hover:border-gray-400/80 hover:text-white hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2 group/btn uppercase">
            {pillar.modules}
            <ArrowRight className="w-3 h-3 transform group-hover/btn:translate-x-1 transition-transform duration-300" />
          </button>
        </div>
        
        {/* Hover glow effect */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-t from-gray-700/10 to-transparent" />
        </div>
      </motion.div>
    );
  };

  return (
    <Layout>
      <div className="overflow-x-hidden">
      {/* Animated gradient background */}
      <div className="fixed inset-0 pointer-events-none">
        <div 
          className="absolute top-0 left-1/4 w-[800px] h-[800px] rounded-full opacity-20"
          style={{
            background: 'radial-gradient(circle, rgba(100,150,200,0.1) 0%, transparent 70%)',
            filter: 'blur(100px)',
            animation: 'float 25s ease-in-out infinite',
          }}
        />
        <div 
          className="absolute bottom-0 right-1/4 w-[600px] h-[600px] rounded-full opacity-15"
          style={{
            background: 'radial-gradient(circle, rgba(100,150,200,0.08) 0%, transparent 70%)',
            filter: 'blur(80px)',
            animation: 'float 20s ease-in-out infinite reverse',
          }}
        />
      </div>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20">
        {/* Background image */}
        <div className="absolute inset-0">
          {/* Real lab image */}
          <img 
            src="/Incubation/WhatsApp Image 2026-01-30 at 16.00.30.jpeg"
            alt="Innovation Lab"
            className="absolute inset-0 w-full h-full object-cover"
          />
          {/* Dark overlay */}
          <div className="absolute inset-0 bg-black/60" />
        </div>

        {/* Hero content - Centered */}
        <div className="relative z-20 px-6 lg:px-12 max-w-5xl mx-auto text-center">
          <h1 
            className={`font-display text-5xl md:text-6xl lg:text-7xl leading-tight mb-6 transition-all duration-1000 ${
              heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
            }`}
            style={{
              WebkitTextStroke: '2px rgba(255,255,255,0.8)',
              WebkitTextFillColor: 'transparent',
              fontWeight: 300,
              letterSpacing: '0.02em',
              textShadow: '0 0 40px rgba(255,255,255,0.1)'
            }}
          >
            <span className="block">L'Incubateur</span>
            <span className="block">WaterPro Africa</span>
          </h1>
          
          <p 
            className={`text-white text-base md:text-lg mb-8 font-light tracking-wide transition-all duration-1000 delay-300 ${
              heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            Accelerating Innovation in Water & Sustainability
          </p>
          
          {/* Decorative line - centered */}
          <div className="flex justify-center">
            <div 
              className={`w-16 h-[2px] bg-gradient-to-r from-transparent via-white to-transparent transition-all duration-700 delay-500 ${
                heroVisible ? 'opacity-100 w-16' : 'opacity-0 w-0'
              }`}
            />
          </div>
        </div>
      </section>

      {/* The Pillars Section */}
      <section className="py-24 px-6 lg:px-16 border-t border-white/5 relative">
        {/* Background subtle grid */}
        <div className="absolute inset-0 opacity-5">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `
                linear-gradient(to right, rgba(255, 255, 255, 0.05) 1px, transparent 1px),
                linear-gradient(to bottom, rgba(255, 255, 255, 0.05) 1px, transparent 1px)
              `,
              backgroundSize: '80px 80px',
            }}
          />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          {/* Section Title - Style serif élégant */}
          <motion.div 
            className="mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-white font-light tracking-tight">
              THE PILLARS
            </h2>
          </motion.div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {pillars.map((pillar, index) => (
              <PillarCard key={index} pillar={pillar} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* The Ecosystem Section */}
      <section id="ecosystem" className="py-20 px-6 lg:px-12 border-t border-white/5">
        <div className="max-w-4xl mx-auto">
          <motion.div 
            className="mb-16 text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-white font-light tracking-tight mb-2">
              THE ECOSYSTEM
            </h2>
          </motion.div>

          {/* Circular Ecosystem Diagram - Centered */}
          <div className="flex items-center justify-center">
            <motion.div 
              className="relative w-[500px] h-[500px]"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            >
            {/* Outer ring */}
            <div className="absolute inset-0 rounded-full border border-gray-800" />
            
            {/* Rotating inner elements */}
            <div className="absolute inset-4">
              {/* Connection lines */}
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100">
                <circle 
                  cx="50" cy="50" r="35" 
                  fill="none" 
                  stroke="rgba(255,255,255,0.1)" 
                  strokeWidth="0.2"
                  strokeDasharray="2 2"
                />
                {/* Spokes */}
                {[0, 90, 180, 270].map((angle, i) => (
                  <line
                    key={i}
                    x1="50"
                    y1="50"
                    x2={50 + 35 * Math.cos((angle - 90) * Math.PI / 180)}
                    y2={50 + 35 * Math.sin((angle - 90) * Math.PI / 180)}
                    stroke="rgba(255,255,255,0.1)"
                    strokeWidth="0.2"
                  />
                ))}
              </svg>
            </div>

            {/* Center hub */}
            <motion.div 
              className="absolute w-28 h-28 rounded-full border border-gray-600 bg-[#05070a] flex items-center justify-center"
              style={{
                top: '42%',
                left: '44%',
                transform: 'translate(-50%, -50%)'
              }}
              initial={{ scale: 0, rotate: -180 }}
              whileInView={{ scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="text-white font-display text-base font-normal tracking-wide">AIE HUB</span>
            </motion.div>

            {/* Ecosystem nodes */}
            {ecosystemItems.map((item, index) => {
              const angle = (item.angle - 90) * Math.PI / 180;
              const x = 50 + 42 * Math.cos(angle);
              const y = 50 + 42 * Math.sin(angle);
              
              return (
                <motion.div
                  key={index}
                  className="absolute transform -translate-x-1/2 -translate-y-1/2 text-center"
                  style={{ 
                    left: `${x}%`, 
                    top: `${y}%`,
                  }}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.5 + index * 0.1, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="w-4 h-4 rounded-full bg-gray-600 mb-2 mx-auto" />
                  <span className="text-gray-400 text-xs font-light tracking-wide whitespace-nowrap">
                    {item.label}
                  </span>
                </motion.div>
              );
            })}
          </motion.div>
          </div>
        </div>
      </section>

      {/* Value Proposition Section */}
      <section className="py-20 px-6 lg:px-12 border-t border-white/5">
        <div className="max-w-3xl mx-auto text-center">
          <motion.h2 
            className="font-display text-4xl md:text-5xl lg:text-6xl text-white font-light tracking-tight mb-8"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            VALUE PROPOSITION
          </motion.h2>
          
          <motion.blockquote 
            className="mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="font-display text-2xl md:text-3xl text-white leading-relaxed italic">
              "We transition academic brilliance into commercial reality, forging sustainable futures."
            </p>
          </motion.blockquote>
          
          <motion.p 
            className="text-gray-500 text-sm leading-relaxed max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            Our program provides an unparalleled platform for innovators to refine their concepts, 
            access critical resources, and scale their impact, bridging the gap between 
            groundbreaking ideas and viable, market-ready solutions.
          </motion.p>
        </div>
      </section>

      {/* Global animations */}
      <style>{`
        @keyframes float {
          0%, 100% {
            transform: translate(0, 0);
          }
          33% {
            transform: translate(30px, -20px);
          }
          66% {
            transform: translate(-20px, 20px);
          }
        }
      `}</style>
      </div>
    </Layout>
  );
};

export default JourneesIncubation;
