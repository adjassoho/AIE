import { ArrowUpRight, Target, Users, Lightbulb, Heart, Award, MessageSquare } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import Layout from '../components/custom/Layout';
import useScrollAnimation from '../hooks/useScrollAnimation';

const LyfeInnovation = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const [heroVisible, setHeroVisible] = useState(false);

  useEffect(() => {
    setHeroVisible(true);
  }, []);

  const objectives = [
    {
      icon: Users,
      title: 'Structurer une communauté',
      description: 'Créer une communauté de jeunes engagés sur les thématiques eau–climat–environnement',
    },
    {
      icon: Lightbulb,
      title: 'Développer les compétences',
      description: 'Renforcer les compétences techniques, entrepreneuriales et citoyennes des jeunes',
    },
    {
      icon: Target,
      title: 'Encourager l\'innovation',
      description: 'Favoriser la création et l\'expérimentation de solutions environnementales à impact',
    },
    {
      icon: Heart,
      title: 'Engagement communautaire',
      description: 'Promouvoir le volontariat environnemental et l\'action locale',
    },
    {
      icon: Award,
      title: 'Valoriser les initiatives',
      description: 'Mettre en lumière les innovations et les savoirs scientifiques portés par la jeunesse',
    },
    {
      icon: MessageSquare,
      title: 'Contribuer au plaidoyer',
      description: 'Participer aux réflexions et actions liées aux politiques environnementales',
    },
  ];

  const pillars = [
    {
      title: 'INNOVATION',
      subtitle: '& INCUBATION',
      description: 'Développer des solutions durables grâce aux technologies de pointe et à l\'esprit entrepreneurial.',
      image: '/INNOVATION_INCUBATION.jpg',
    },
    {
      title: 'FORMATION',
      subtitle: '& SCIENCE',
      description: 'Former la prochaine génération de scientifiques et de leaders avec des connaissances de pointe.',
      image: '/TRAINING_SCIENCE.jpg',
    },
    {
      title: 'ENGAGEMENT',
      subtitle: '& LEADERSHIP',
      description: 'Mobiliser les communautés pour l\'action climatique et l\'impact social.',
      image: '/ENGAGEMENT.jpeg',
    },
  ];

  const ObjectiveCard = ({ objective, index }: { objective: typeof objectives[0]; index: number }) => {
    const { ref, isVisible } = useScrollAnimation(0.2);

    const Icon = objective.icon;

    return (
      <div
        ref={ref}
        className={`group transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
        }`}
        style={{ transitionDelay: `${index * 100}ms` }}
      >
        <div className="relative h-full p-6 glass-card hover:glass-card-lime transition-all duration-500">
          <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-[#b8e600]/0 group-hover:border-[#b8e600]/60 transition-all duration-500" />
          <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-[#b8e600]/0 group-hover:border-[#b8e600]/60 transition-all duration-500" />

          <div className="mb-4">
            <div className="w-12 h-12 rounded-full bg-lime/10 flex items-center justify-center group-hover:bg-lime/20 transition-colors duration-300">
              <Icon className="w-6 h-6 text-lime" />
            </div>
          </div>

          <h3 className="text-lg font-medium text-foreground mb-3">
            {objective.title}
          </h3>

          <p className="text-sm text-muted-foreground leading-relaxed">
            {objective.description}
          </p>
        </div>
      </div>
    );
  };

  const PillarCard = ({ pillar, index }: { pillar: typeof pillars[0]; index: number }) => {
    const { ref, isVisible } = useScrollAnimation(0.2);

    return (
      <div
        ref={ref}
        className={`group transition-all duration-700 ${isVisible
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-16'
          }`}
        style={{ transitionDelay: `${index * 200}ms` }}
      >
        {/* Title with green accent */}
        <div className="mb-5 relative overflow-hidden">
          <h3
            className={`text-foreground text-xl font-medium tracking-wide transform transition-transform duration-500 ${isVisible ? 'translate-x-0' : '-translate-x-8'
              }`}
            style={{ transitionDelay: `${index * 200 + 100}ms` }}
          >
            {pillar.title}
          </h3>
          <div className="flex items-center gap-2">
            <span
              className={`text-foreground text-xl font-medium tracking-wide transform transition-transform duration-500 ${isVisible ? 'translate-x-0' : '-translate-x-8'
                }`}
              style={{ transitionDelay: `${index * 200 + 150}ms` }}
            >
              {pillar.subtitle}
            </span>
            <div
              className={`w-[3px] h-5 bg-[#b8e600] transform transition-all duration-500 ${isVisible ? 'scale-y-100' : 'scale-y-0'
                }`}
              style={{ transitionDelay: `${index * 200 + 250}ms`, transformOrigin: 'bottom' }}
            />
          </div>
        </div>

        {/* Image placeholder with hover effect */}
        <div className="relative aspect-[4/3] mb-5 overflow-hidden bg-card border border-border/30 group-hover:border-[#b8e600]/30 transition-all duration-500">
          <img
            src={pillar.image}
            alt={`${pillar.title} ${pillar.subtitle}`}
            className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
          />

          {/* Animated overlay on hover */}
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-500" />

          {/* Corner accent */}
          <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-[#b8e600]/0 group-hover:border-[#b8e600]/60 transition-all duration-500 transform translate-x-2 -translate-y-2 group-hover:translate-x-0 group-hover:translate-y-0" />
          <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-[#b8e600]/0 group-hover:border-[#b8e600]/60 transition-all duration-500 transform -translate-x-2 translate-y-2 group-hover:translate-x-0 group-hover:translate-y-0" />
        </div>

        {/* Description */}
        <p
          className={`text-muted-foreground text-sm leading-relaxed transform transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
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
            <img
              src="/projet_lyfe.jpeg"
              alt="Lyfe Innovation"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/50" />
            <div
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage: `radial-gradient(circle at 2px 2px, rgba(184, 230, 0, 0.3) 1px, transparent 0)`,
                backgroundSize: '40px 40px',
              }}
            />
          </div>

          {/* Hero content */}
          <div className="relative z-10 text-center px-6 pt-20">
            <div
              className={`inline-block px-4 py-2 border border-lime/30 rounded-full mb-6 transition-all duration-1000 ${heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                }`}
            >
              <span className="text-xs tracking-[0.15em] text-lime uppercase">
                Leading Youth For Environmental Innovation
              </span>
            </div>

            <h1
              className={`font-display text-4xl md:text-5xl lg:text-6xl text-white leading-tight transition-all duration-1000 delay-200 ${heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                }`}
            >
              <span className="block">LYFE Innovation</span>
            </h1>

            <p
              className={`mt-6 text-lg md:text-xl text-white/90 max-w-2xl mx-auto transition-all duration-1000 delay-400 ${heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                }`}
            >
              Mobiliser et outiller les jeunes pour devenir des acteurs de solutions face aux défis environnementaux
            </p>

            {/* Animated decorative elements */}
            <div className="mt-8 flex flex-col items-center gap-3">
              <div
                className={`h-[2px] bg-[#b8e600] transition-all duration-700 delay-500 ${heroVisible ? 'w-20 opacity-100' : 'w-0 opacity-0'
                  }`}
              />
              <div
                className={`w-[2px] bg-gradient-to-b from-[#b8e600] to-transparent transition-all duration-700 delay-700 ${heroVisible ? 'h-10 opacity-100' : 'h-0 opacity-0'
                  }`}
              />
            </div>
          </div>

          {/* Scroll indicator */}
          <div
            className={`absolute bottom-8 left-1/2 transform -translate-x-1/2 transition-all duration-1000 delay-1000 ${heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
          >
            <div className="flex flex-col items-center gap-2">
              <span className="text-[10px] tracking-[0.2em] text-gray-500">DÉFILER</span>
              <div className="w-[1px] h-8 bg-gradient-to-b from-[#b8e600] to-transparent animate-pulse" />
            </div>
          </div>
        </section>

        {/* Introduction Section */}
        <section className="py-20 px-6 lg:px-12 bg-background relative overflow-hidden">
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-[#b8e600]/5 blur-[100px] pointer-events-none" />

          <div className="max-w-4xl mx-auto relative z-10">
            <div className="mb-10 text-center">
              <p className="text-[10px] tracking-[0.3em] text-muted-foreground uppercase">
                QU'EST-CE QUE LYFE INNOVATION ?
              </p>
            </div>

            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>
                Dans la continuité de la mission de l'AIE et face aux défis croissants liés à l'eau, 
                au climat et à l'environnement, est née <span className="text-lime font-medium">LYFE Innovation</span> (Leading Youth For Environmental Innovation).
              </p>
              <p>
                LYFE Innovation est un pôle jeunes thématique de l'AIE. Elle vise à mobiliser, structurer 
                et accompagner les jeunes autour des enjeux environnementaux, en faisant d'eux des acteurs 
                de solutions, capables d'innover, d'expérimenter et d'agir concrètement sur leurs territoires.
              </p>
              <p>
                Loin d'une approche uniquement théorique ou militante, LYFE Innovation s'inscrit dans une 
                logique <span className="text-lime font-medium">pratico-pratique</span> : comprendre les problèmes environnementaux, 
                mais surtout concevoir et mettre en œuvre des réponses adaptées, qu'elles soient technologiques, 
                organisationnelles, sociales ou pédagogiques.
              </p>
            </div>
          </div>
        </section>

        {/* Three Pillars Section */}
        <section className="py-20 px-6 lg:px-12 bg-background border-t border-border/30 relative">
          <div className="max-w-6xl mx-auto">
            <div className="mb-16 text-center">
              <p className="text-[10px] tracking-[0.3em] text-muted-foreground uppercase mb-4">
                NOS AXES STRATÉGIQUES
              </p>
              <h2 className="font-display text-3xl md:text-4xl text-foreground">
                Trois piliers d'action
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-16">
              {pillars.map((pillar, index) => (
                <PillarCard key={index} pillar={pillar} index={index} />
              ))}
            </div>
          </div>
        </section>

        {/* Vision & Mission Section */}
        <section className="py-20 px-6 lg:px-12 bg-background border-t border-border/30 relative overflow-hidden">
          {/* Decorative background element */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-[#b8e600]/5 blur-[100px] pointer-events-none" />

          <div className="max-w-4xl mx-auto relative z-10">
            {/* Section label */}
            <div className="mb-10 text-center">
              <p className="text-[10px] tracking-[0.3em] text-muted-foreground uppercase">
                VISION & MISSION
              </p>
            </div>

            {/* Vision */}
            <div className="mb-16">
              <h3 className="text-xl font-medium text-lime mb-6 text-center tracking-wide">Notre Vision</h3>
              <blockquote className="text-center">
                <p className="font-display text-2xl md:text-3xl text-foreground leading-relaxed italic">
                  "Une jeunesse engagée, compétente et innovante, capable de contribuer activement 
                  à la transition écologique et au développement durable au Bénin."
                </p>
              </blockquote>
            </div>

            {/* Decorative line */}
            <div className="flex justify-center mb-16">
              <div className="h-[1px] w-32 bg-gradient-to-r from-transparent via-[#b8e600]/60 to-transparent" />
            </div>

            {/* Mission */}
            <div>
              <h3 className="text-xl font-medium text-lime mb-6 text-center tracking-wide">Notre Mission</h3>
              <p className="text-lg text-center text-muted-foreground mb-6">
                Mobiliser et outiller les jeunes afin de :
              </p>
              <div className="space-y-4 max-w-2xl mx-auto">
                <div className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-lime mt-2 flex-shrink-0" />
                  <p className="text-muted-foreground">
                    Renforcer leur compréhension des enjeux liés à l'eau, au climat et à l'environnement
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-lime mt-2 flex-shrink-0" />
                  <p className="text-muted-foreground">
                    Développer des compétences pratiques et professionnelles
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-lime mt-2 flex-shrink-0" />
                  <p className="text-muted-foreground">
                    Concevoir, tester et déployer des solutions innovantes
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-lime mt-2 flex-shrink-0" />
                  <p className="text-muted-foreground">
                    Agir concrètement dans les communautés
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-lime mt-2 flex-shrink-0" />
                  <p className="text-muted-foreground">
                    Nourrir les dynamiques nationales et internationales par des initiatives portées par la jeunesse
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Objectives Section */}
        <section className="py-20 px-6 lg:px-12 bg-background border-t border-border/30 relative">
          <div className="max-w-6xl mx-auto">
            <div className="mb-16 text-center">
              <p className="text-[10px] tracking-[0.3em] text-muted-foreground uppercase mb-4">
                NOS OBJECTIFS
              </p>
              <h2 className="font-display text-3xl md:text-4xl text-foreground">
                Ce que nous visons
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {objectives.map((objective, index) => (
                <ObjectiveCard key={index} objective={objective} index={index} />
              ))}
            </div>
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
