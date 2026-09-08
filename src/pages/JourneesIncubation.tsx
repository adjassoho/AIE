import { useEffect, useRef, useState } from 'react';
import { Cpu, Network, Target } from 'lucide-react';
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
      title: 'Renforcement Technique',
      description: 'Notre programme offre une plateforme unique aux innovateurs pour affiner leurs concepts, accéder à des ressources critiques et amplifier leur impact, comblant le fossé entre les idées novatrices et les solutions viables prêtes pour le marché.',
      icon: Cpu,
      
    },
    {
      num: '02',
      title: 'Préparation au Marché',
      description: 'Nous accompagnons les porteurs de projets dans la validation de leur modèle économique, l\'identification de leur marché cible et la construction d\'une stratégie de croissance solide pour passer de l\'idée au produit commercialisable.',
      icon: Target,
      
    },
    {
      num: '03',
      title: 'Accès au Réseau',
      description: 'L\'Accès au Réseau connecte les innovateurs à des mentors, investisseurs et leaders de l\'industrie, créant des opportunités de collaboration et de croissance dans un écosystème bienveillant.',
      icon: Network,
      
    },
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
              className={`font-display text-5xl md:text-6xl lg:text-7xl leading-tight mb-6 transition-all duration-1000 ${heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                }`}
              style={{
                WebkitTextStroke: '2px rgba(255,255,255,0.8)',
                WebkitTextFillColor: 'transparent',
                fontWeight: 300,
                letterSpacing: '0.02em',
                textShadow: '0 0 40px rgba(255,255,255,0.1)'
              }}
            >
              <span className="block">Programme</span>
              <span className="block">d'Incubation</span>
            </h1>

            <p
              className={`text-white text-base md:text-lg mb-8 font-light tracking-wide transition-all duration-1000 delay-300 ${heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
            >
              Transformer les idées innovantes en solutions viables pour le marché
            </p>

            {/* Decorative line - centered */}
            <div className="flex justify-center">
              <div
                className={`w-16 h-[2px] bg-gradient-to-r from-transparent via-white to-transparent transition-all duration-700 delay-500 ${heroVisible ? 'opacity-100 w-16' : 'opacity-0 w-0'
                  }`}
              />
            </div>
          </div>
        </section>

        {/* Context Section */}
        <section className="py-20 px-6 lg:px-12 bg-background relative overflow-hidden border-t border-white/5">
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-[#b8e600]/5 blur-[100px] pointer-events-none" />

          <div className="max-w-4xl mx-auto relative z-10">
            <div className="mb-10 text-center">
              <p className="text-[10px] tracking-[0.3em] text-muted-foreground uppercase">
                CONTEXTE & DÉFIS
              </p>
            </div>

            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>
                Malgré un fort potentiel créatif et scientifique, les jeunes porteurs de projets issus du milieu 
                universitaire font face à plusieurs contraintes structurelles, notamment une faible maîtrise des 
                démarches entrepreneuriales, des difficultés à transformer des idées innovantes en projets 
                économiquement viables, un accès limité aux réseaux professionnels et aux opportunités de financement, 
                ainsi qu'un déficit d'accompagnement spécialisé dans les phases précoces de maturation des projets.
              </p>
              <p>
                Le programme d'incubation mis en place par le C2EA vise à répondre à ces problématiques en offrant 
                un cadre structuré d'accompagnement, permettant de combler les écarts entre la production académique, 
                l'innovation technologique et les exigences du marché.
              </p>
            </div>
          </div>
        </section>

        {/* Value Proposition Section */}
        <section className="py-20 px-6 lg:px-12 border-t border-white/5 bg-background">
          <div className="max-w-6xl mx-auto">
            <div className="mb-16 text-center">
              <p className="text-[10px] tracking-[0.3em] text-muted-foreground uppercase mb-4">
                VALEUR AJOUTÉE
              </p>
              <h2 className="font-display text-3xl md:text-4xl text-foreground">
                Notre approche intégrée
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="group">
                <div className="relative p-8 glass-card hover:glass-card-lime transition-all duration-500 h-full">
                  <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-[#b8e600]/0 group-hover:border-[#b8e600]/60 transition-all duration-500" />
                  <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-[#b8e600]/0 group-hover:border-[#b8e600]/60 transition-all duration-500" />
                  
                  <h3 className="text-xl font-medium text-foreground mb-4">
                    Sélection rigoureuse
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Identification des meilleures idées issues du concours PriMI pour garantir 
                    un accompagnement ciblé et efficace
                  </p>
                </div>
              </div>

              <div className="group">
                <div className="relative p-8 glass-card hover:glass-card-lime transition-all duration-500 h-full">
                  <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-[#b8e600]/0 group-hover:border-[#b8e600]/60 transition-all duration-500" />
                  <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-[#b8e600]/0 group-hover:border-[#b8e600]/60 transition-all duration-500" />
                  
                  <h3 className="text-xl font-medium text-foreground mb-4">
                    Encadrement complet
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Accompagnement technique et entrepreneurial personnalisé pour chaque projet incubé
                  </p>
                </div>
              </div>

              <div className="group">
                <div className="relative p-8 glass-card hover:glass-card-lime transition-all duration-500 h-full">
                  <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-[#b8e600]/0 group-hover:border-[#b8e600]/60 transition-all duration-500" />
                  <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-[#b8e600]/0 group-hover:border-[#b8e600]/60 transition-all duration-500" />
                  
                  <h3 className="text-xl font-medium text-foreground mb-4">
                    Réseau de partenaires
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Accès à un écosystème d'acteurs académiques et industriels pour maximiser les opportunités
                  </p>
                </div>
              </div>

              <div className="group">
                <div className="relative p-8 glass-card hover:glass-card-lime transition-all duration-500 h-full">
                  <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-[#b8e600]/0 group-hover:border-[#b8e600]/60 transition-all duration-500" />
                  <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-[#b8e600]/0 group-hover:border-[#b8e600]/60 transition-all duration-500" />
                  
                  <h3 className="text-xl font-medium text-foreground mb-4">
                    Mise en relation
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Connexion avec des structures d'accompagnement et d'investissement pour accélérer la croissance
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-12 text-center">
              <p className="text-lg text-muted-foreground italic">
                Cette dynamique est renforcée par la création de l'incubateur <span className="text-lime font-medium">WaterPro Africa</span>, 
                appuyé par l'Association pour l'Innovation et l'Entrepreneuriat (AIE), qui assure le lien entre 
                l'écosystème universitaire et le monde professionnel.
              </p>
            </div>
          </div>
        </section>

        {/* Objectives Section */}
        <section className="py-20 px-6 lg:px-12 border-t border-white/5 bg-background">
          <div className="max-w-6xl mx-auto">
            <div className="mb-16 text-center">
              <p className="text-[10px] tracking-[0.3em] text-muted-foreground uppercase mb-4">
                OBJECTIFS DU PROGRAMME
              </p>
              <h2 className="font-display text-3xl md:text-4xl text-foreground">
                Ce que nous visons
              </h2>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4 p-6 glass-card hover:glass-card-lime transition-all duration-500">
                <div className="w-2 h-2 rounded-full bg-lime mt-2 flex-shrink-0" />
                <p className="text-muted-foreground leading-relaxed">
                  Renforcer les capacités techniques, entrepreneuriales et managériales des porteurs de projets
                </p>
              </div>

              <div className="flex items-start gap-4 p-6 glass-card hover:glass-card-lime transition-all duration-500">
                <div className="w-2 h-2 rounded-full bg-lime mt-2 flex-shrink-0" />
                <p className="text-muted-foreground leading-relaxed">
                  Accompagner la structuration et la viabilisation des modèles économiques des innovations sélectionnées
                </p>
              </div>

              <div className="flex items-start gap-4 p-6 glass-card hover:glass-card-lime transition-all duration-500">
                <div className="w-2 h-2 rounded-full bg-lime mt-2 flex-shrink-0" />
                <p className="text-muted-foreground leading-relaxed">
                  Soutenir la maturation technologique et opérationnelle des projets, depuis l'idée jusqu'au prototype ou à la preuve de concept
                </p>
              </div>

              <div className="flex items-start gap-4 p-6 glass-card hover:glass-card-lime transition-all duration-500">
                <div className="w-2 h-2 rounded-full bg-lime mt-2 flex-shrink-0" />
                <p className="text-muted-foreground leading-relaxed">
                  Faciliter l'accès des porteurs de projets à l'écosystème de l'innovation, incluant les acteurs académiques, institutionnels, industriels et financiers
                </p>
              </div>

              <div className="flex items-start gap-4 p-6 glass-card hover:glass-card-lime transition-all duration-500">
                <div className="w-2 h-2 rounded-full bg-lime mt-2 flex-shrink-0" />
                <p className="text-muted-foreground leading-relaxed">
                  Promouvoir la valorisation des résultats de la recherche et le transfert de technologies vers le secteur productif
                </p>
              </div>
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
                LES PILIERS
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
