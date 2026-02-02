import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import Layout from '../components/custom/Layout';

// Custom hook for intersection observer animation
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

const Primi = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const [heroVisible, setHeroVisible] = useState(false);

  useEffect(() => {
    setHeroVisible(true);
  }, []);

  const criteria = [
    {
      title: 'INNOVATION',
      description: 'Rupture technologique, créativité conceptuelle, approche inédite.',
      image: '/innovation.jpg',
    },
    {
      title: 'RELEVANCE',
      description: 'Alignement stratégique avec les enjeux AIE, réponse aux besoins industriels.',
      image: '/Relevance.jpg',
    },
    {
      title: 'IMPACT',
      description: 'Potentiel de croissance, bénéfice sociétal, transformation du marché.',
      image: '/Impact.jpg',
    },
    {
      title: 'FEASIBILITY',
      description: 'Viabilité technique, ressources nécessaires, plan de mise en œuvre réaliste.',
      image: '/FEASIBILITY.jpg',
    },
  ];

  const processSteps = [
    {
      title: 'DÉCOUVERTE',
      description: 'Identification des projets prometteurs au sein d\'AIE.',
    },
    {
      title: 'PRÉSÉLECTION',
      description: 'Analyse initiale par le comité technique.',
    },
    {
      title: 'MENTORAT & DÉVELOPPEMENT',
      description: 'Accompagnement des équipes pour affiner les concepts.',
    },
    {
      title: 'PITCH FINAL',
      description: 'Présentation devant le jury de haut niveau.',
    },
    {
      title: 'PROCLAMATION DES RÉSULTATS',
      description: 'Célébration et soutien des lauréats.',
    },
  ];

  const CriteriaCard = ({ item, index }: { item: typeof criteria[0]; index: number }) => {
    const { ref, isVisible } = useScrollAnimation(0.2);
    
    return (
      <div
        ref={ref}
        className={`group relative overflow-hidden border border-[#1a3d3d] bg-[#0d1117]/80 backdrop-blur-sm transition-all duration-700 ${
          isVisible 
            ? 'opacity-100 translate-y-0' 
            : 'opacity-0 translate-y-12'
        }`}
        style={{ transitionDelay: `${index * 150}ms` }}
      >
        <div className="flex flex-col md:flex-row">
          {/* Text content */}
          <div className="flex-1 p-6 md:p-8">
            <h3 className="font-display text-2xl md:text-3xl text-white mb-3 tracking-wide">
              {item.title}
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              {item.description}
            </p>
          </div>
          
          {/* Image placeholder */}
          <div className="relative w-full md:w-48 h-40 md:h-auto overflow-hidden">
            <img 
              src={item.image}
              alt={item.title}
              className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
            />
            {/* Hover overlay */}
            <div className="absolute inset-0 bg-[#00d4aa]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </div>
        </div>
        
        {/* Bottom accent line */}
        <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-gradient-to-r from-[#00d4aa] to-[#00a884] group-hover:w-full transition-all duration-700" />
      </div>
    );
  };

  const ProcessStep = ({ step, index }: { step: typeof processSteps[0]; index: number }) => {
    const { ref, isVisible } = useScrollAnimation(0.3);
    
    return (
      <div
        ref={ref}
        className={`relative flex items-start gap-6 transition-all duration-700 ${
          isVisible 
            ? 'opacity-100 translate-x-0' 
            : 'opacity-0 -translate-x-8'
        }`}
        style={{ transitionDelay: `${index * 200}ms` }}
      >
        {/* Timeline dot and line */}
        <div className="relative flex flex-col items-center">
          {/* Glowing dot */}
          <div className="relative">
            <div className="w-4 h-4 rounded-full bg-[#00d4aa] shadow-[0_0_15px_rgba(0,212,170,0.6)] animate-pulse" />
            <div className="absolute inset-0 w-4 h-4 rounded-full bg-[#00d4aa] animate-ping opacity-30" />
          </div>
          {/* Connecting line */}
          {index < processSteps.length - 1 && (
            <div className="w-[2px] h-16 bg-gradient-to-b from-[#00d4aa] to-[#00d4aa]/20 mt-2" />
          )}
        </div>
        
        {/* Content */}
        <div className="flex-1 pb-8">
          <h4 className="text-white font-medium text-sm tracking-wider mb-1">
            {step.title}
          </h4>
          <p className="text-gray-500 text-xs leading-relaxed">
            {step.description}
          </p>
        </div>
      </div>
    );
  };

  return (
    <Layout>
      <div className="overflow-x-hidden">
      {/* Animated background gradient */}
      <div className="fixed inset-0 pointer-events-none">
        <div 
          className="absolute top-0 left-0 w-[600px] h-[600px] rounded-full opacity-20"
          style={{
            background: 'radial-gradient(circle, rgba(0,212,170,0.15) 0%, transparent 70%)',
            filter: 'blur(80px)',
            animation: 'float 20s ease-in-out infinite',
          }}
        />
      </div>

      {/* Hero Section */}
      <section 
        ref={heroRef}
        className="relative min-h-[40vh] flex items-center justify-center pt-20"
      >
        <div className="text-center px-6">
          <h1 
            className={`font-display text-5xl md:text-6xl lg:text-7xl text-white transition-all duration-1000 ${
              heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            PriMI 2024
          </h1>
          
          {/* Animated underline */}
          <div 
            className={`mt-4 mx-auto h-[2px] bg-gradient-to-r from-transparent via-[#00d4aa] to-transparent transition-all duration-1000 delay-300 ${
              heroVisible ? 'w-32 opacity-100' : 'w-0 opacity-0'
            }`}
          />
        </div>
      </section>

      {/* Criteria Section */}
      <section className="py-16 px-6 lg:px-12">
        <div className="max-w-5xl mx-auto">
          {/* Section title */}
          <div className="mb-10">
            <h2 
              className="text-white text-lg tracking-[0.2em] font-light"
            >
              CRITÈRES DE SÉLECTION
            </h2>
            <div className="mt-2 w-16 h-[1px] bg-[#00d4aa]/50" />
          </div>

          {/* Criteria grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {criteria.map((item, index) => (
              <CriteriaCard key={index} item={item} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16 px-6 lg:px-12 border-t border-white/5">
        <div className="max-w-3xl mx-auto">
          {/* Section title */}
          <div className="mb-12">
            <h2 className="text-white text-lg tracking-[0.2em] font-light">
              LE PROCESSUS
            </h2>
            <div className="mt-2 w-16 h-[1px] bg-[#00d4aa]/50" />
          </div>

          {/* Timeline */}
          <div className="relative pl-8">
            {/* Vertical line */}
            <div className="absolute left-[7px] top-2 bottom-20 w-[2px] bg-gradient-to-b from-[#00d4aa] via-[#00d4aa]/50 to-transparent" />
            
            {processSteps.map((step, index) => (
              <ProcessStep key={index} step={step} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 px-6 lg:px-12">
        <div className="max-w-3xl mx-auto text-center">
          <button 
            className="group relative inline-flex items-center gap-3 px-8 py-4 border-2 border-[#00d4aa] text-[#00d4aa] text-sm tracking-[0.15em] font-medium overflow-hidden transition-all duration-500 hover:text-[#05080a] rounded-full"
          >
            {/* Background fill animation */}
            <span className="absolute inset-0 bg-[#00d4aa] transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
            <span className="relative z-10">Soumettre un projet</span>
            <ArrowRight className="relative z-10 w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </section>

      {/* Global styles for animations */}
      <style>{`
        @keyframes float {
          0%, 100% {
            transform: translate(0, 0);
          }
          25% {
            transform: translate(50px, 30px);
          }
          50% {
            transform: translate(20px, 60px);
          }
          75% {
            transform: translate(-30px, 30px);
          }
        }
      `}</style>
      </div>
    </Layout>
  );
};

export default Primi;
