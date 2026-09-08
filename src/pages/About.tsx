import { motion } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';
import Layout from '../components/custom/Layout';
import useScrollAnimation from '../hooks/useScrollAnimation';

const About = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const [heroVisible, setHeroVisible] = useState(false);

  useEffect(() => {
    setHeroVisible(true);
  }, []);

  const ValueCard = ({ value, index }: { value: { title: string; description: string }; index: number }) => {
    const { ref, isVisible } = useScrollAnimation(0.2);

    return (
      <div
        ref={ref}
        className={`group transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
        }`}
        style={{ transitionDelay: `${index * 200}ms` }}
      >
        <div className="relative p-8 glass-card hover:glass-card-lime transition-all duration-500">
          {/* Corner accent */}
          <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-[#b8e600]/0 group-hover:border-[#b8e600]/60 transition-all duration-500" />
          <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-[#b8e600]/0 group-hover:border-[#b8e600]/60 transition-all duration-500" />

          <h3 className="text-xl font-medium text-foreground mb-4 tracking-wide">
            {value.title}
          </h3>
          <p className="text-muted-foreground text-sm leading-relaxed">
            {value.description}
          </p>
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
              src="/hero.jpg"
              alt="À propos de l'AIE"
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
            <h1
              className={`font-display text-4xl md:text-5xl lg:text-6xl text-white leading-tight transition-all duration-1000 ${
                heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
            >
              <span className="block">Notre Vision</span>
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

        {/* Mission Section */}
        <section className="py-20 px-6 lg:px-12 bg-background relative overflow-hidden">
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-[#b8e600]/5 blur-[100px] pointer-events-none" />

          <div className="max-w-4xl mx-auto relative z-10">
            <div className="mb-10 text-center">
              <p className="text-[10px] tracking-[0.3em] text-muted-foreground uppercase">
                QUI SOMMES-NOUS
              </p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="font-display text-3xl md:text-4xl text-foreground mb-8">
                L'Association pour l'Innovation et l'Entrepreneuriat (AIE)
              </h2>
              <p className="text-lg leading-relaxed text-muted-foreground">
                L'AIE est une organisation non gouvernementale (ONG) pensée, mise en place, animée par les acteurs 
                de l'INE et engagée dans la promotion de l'innovation et de l'entrepreneuriat. En tant qu'ONG, 
                l'Association pour l'Innovation et l'Entrepreneuriat incarne une force de mobilisation exemplaire, 
                tant financière qu'humaine. Grâce à son approche, elle contribue activement à bâtir un environnement 
                favorable à l'émergence de solutions innovantes et durables à l'INE en particulier et l'UAC en général.
              </p>
            </motion.div>

            <div className="flex justify-center mb-16">
              <div className="h-[1px] w-32 bg-gradient-to-r from-transparent via-[#b8e600]/60 to-transparent" />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div>
                <h3 className="text-xl font-medium text-lime mb-4">Notre Mission</h3>
                <p className="text-lg leading-relaxed text-muted-foreground mb-4">
                  L'AIE est une ONG qui accompagne les jeunes, les étudiants, les professionnels et les porteurs 
                  de projets dans :
                </p>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-lime mt-2 flex-shrink-0" />
                    <span>Le développement de compétences entrepreneuriales</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-lime mt-2 flex-shrink-0" />
                    <span>La promotion de l'innovation dans tous les secteurs</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-lime mt-2 flex-shrink-0" />
                    <span>La création et la pérennisation d'entreprises</span>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-medium text-lime mb-4">Nos Missions Spécifiques</h3>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-lime mt-2 flex-shrink-0" />
                    <span>Organiser les concours d'identification des meilleures innovations portées par les étudiants et chercheurs</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-lime mt-2 flex-shrink-0" />
                    <span>Organiser le coaching et l'incubation des meilleures innovations</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-lime mt-2 flex-shrink-0" />
                    <span>Identifier les technologies, inventions, et innovations réalisées présentant un potentiel commercial ou/et social</span>
                  </li>
                </ul>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Objectives Section */}
        <section className="py-20 px-6 lg:px-12 bg-background border-t border-border/30">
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
              <ValueCard
                value={{
                  title: 'Stimuler l\'innovation',
                  description: 'Encourager l\'esprit d\'innovation et de créativité chez les jeunes, étudiants et professionnels.',
                }}
                index={0}
              />
              <ValueCard
                value={{
                  title: 'Former à l\'entrepreneuriat',
                  description: 'Former les jeunes à l\'entrepreneuriat et au leadership pour bâtir la prochaine génération de leaders.',
                }}
                index={1}
              />
              <ValueCard
                value={{
                  title: 'Soutenir l\'incubation',
                  description: 'Soutenir l\'incubation des projets innovants et faciliter l\'accès aux ressources nécessaires.',
                }}
                index={2}
              />
              <ValueCard
                value={{
                  title: 'Accompagner la création',
                  description: 'Accompagner la création d\'entreprises durables et leur développement sur le long terme.',
                }}
                index={3}
              />
              <ValueCard
                value={{
                  title: 'Favoriser les partenariats',
                  description: 'Créer des synergies entre acteurs de l\'innovation pour amplifier l\'impact collectif.',
                }}
                index={4}
              />
              <ValueCard
                value={{
                  title: 'Développer l\'écosystème',
                  description: 'Contribuer au développement d\'un écosystème entrepreneurial dynamique et inclusif.',
                }}
                index={5}
              />
            </div>
          </div>
        </section>

        {/* Activities Section */}
        <section className="py-20 px-6 lg:px-12 bg-background border-t border-border/30 relative overflow-hidden">
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-[#b8e600]/5 blur-[100px] pointer-events-none" />

          <div className="max-w-4xl mx-auto relative z-10">
            <div className="mb-16 text-center">
              <p className="text-[10px] tracking-[0.3em] text-muted-foreground uppercase mb-4">
                NOS ACTIVITÉS
              </p>
              <h2 className="font-display text-3xl md:text-4xl text-foreground">
                Comment nous agissons
              </h2>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-3 gap-8"
            >
              <div className="group">
                <div className="relative p-8 glass-card hover:glass-card-lime transition-all duration-500 h-full">
                  <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-[#b8e600]/0 group-hover:border-[#b8e600]/60 transition-all duration-500" />
                  <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-[#b8e600]/0 group-hover:border-[#b8e600]/60 transition-all duration-500" />
                  
                  <h3 className="text-xl font-medium text-foreground mb-4">
                    Ateliers & Formations
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Ateliers et formations pratiques pour développer les compétences entrepreneuriales et techniques.
                  </p>
                </div>
              </div>

              <div className="group">
                <div className="relative p-8 glass-card hover:glass-card-lime transition-all duration-500 h-full">
                  <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-[#b8e600]/0 group-hover:border-[#b8e600]/60 transition-all duration-500" />
                  <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-[#b8e600]/0 group-hover:border-[#b8e600]/60 transition-all duration-500" />
                  
                  <h3 className="text-xl font-medium text-foreground mb-4">
                    Mentorat & Coaching
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Programmes de mentorat et coaching personnalisés pour accompagner les porteurs de projets.
                  </p>
                </div>
              </div>

              <div className="group">
                <div className="relative p-8 glass-card hover:glass-card-lime transition-all duration-500 h-full">
                  <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-[#b8e600]/0 group-hover:border-[#b8e600]/60 transition-all duration-500" />
                  <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-[#b8e600]/0 group-hover:border-[#b8e600]/60 transition-all duration-500" />
                  
                  <h3 className="text-xl font-medium text-foreground mb-4">
                    Concours & Hackathons
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Concours d'innovation et hackathons pour identifier et récompenser les meilleures idées.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Vision Section - Simplified */}
        <section className="py-20 px-6 lg:px-12 bg-background border-t border-border/30 relative overflow-hidden">
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-[#b8e600]/5 blur-[100px] pointer-events-none" />

          <div className="max-w-4xl mx-auto text-center relative z-10">
            <div className="mb-10">
              <p className="text-[10px] tracking-[0.3em] text-muted-foreground uppercase">
                NOTRE VISION
              </p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <blockquote>
                <p className="font-display text-2xl md:text-3xl text-foreground leading-relaxed italic">
                  "Être le catalyseur de l'innovation et de l'entrepreneuriat en Afrique, 
                  en créant un écosystème dynamique où les jeunes talents peuvent transformer 
                  leurs idées en solutions concrètes pour un avenir durable."
                </p>
              </blockquote>
            </motion.div>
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

export default About;
