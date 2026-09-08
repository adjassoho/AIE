import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { Award, Target, TrendingUp, CheckCircle2 } from 'lucide-react';

const PrimiSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const criteria = [
    {
      icon: Award,
      title: 'Innovation & Originalité',
      description: 'Caractère novateur de la solution et rupture par rapport aux solutions existantes',
    },
    {
      icon: Target,
      title: 'Pertinence',
      description: 'Adéquation avec les enjeux sociaux, économiques et environnementaux actuels',
    },
    {
      icon: TrendingUp,
      title: 'Impact Social & Environnemental',
      description: 'Capacité à générer un changement positif, durable et mesurable',
    },
    {
      icon: CheckCircle2,
      title: 'Faisabilité',
      description: 'Réalisme du projet et viabilité à court, moyen et long terme',
    },
  ];

  return (
    <section ref={ref} className="relative w-full py-24 bg-background overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute top-1/4 -right-1/4 w-[600px] h-[600px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(184, 230, 0, 0.06) 0%, transparent 60%)',
            filter: 'blur(80px)',
          }}
        />
        <div
          className="absolute -bottom-1/4 -left-1/4 w-[500px] h-[500px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(184, 230, 0, 0.04) 0%, transparent 60%)',
            filter: 'blur(60px)',
          }}
        />
      </div>

      {/* Subtle grid pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(to right, hsl(var(--lime) / 0.15) 1px, transparent 1px),
              linear-gradient(to bottom, hsl(var(--lime) / 0.15) 1px, transparent 1px)
            `,
            backgroundSize: '80px 80px',
          }}
        />
      </div>

      <div className="relative z-10 w-full px-8 lg:px-16">
        {/* Section header */}
        <motion.div
          className="max-w-4xl mx-auto mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center justify-center gap-3 mb-6">
            <motion.div
              className="decorative-dot"
              initial={{ scale: 0 }}
              animate={isInView ? { scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.2 }}
            />
            <span className="text-[10px] tracking-[0.3em] text-muted-foreground uppercase">
              Concours Annuel
            </span>
            <motion.div
              className="decorative-dot"
              initial={{ scale: 0 }}
              animate={isInView ? { scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.2 }}
            />
          </div>

          <motion.h2
            className="font-display text-4xl md:text-5xl lg:text-6xl text-center text-foreground mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Prix des Meilleures
            <br />
            <span className="gradient-text">Innovations</span>
          </motion.h2>

          <motion.div
            className="flex justify-center mb-8"
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 1, delay: 0.5 }}
          >
            <div className="h-[2px] w-32 bg-gradient-to-r from-transparent via-lime to-transparent" />
          </motion.div>

          <motion.p
            className="text-lg md:text-xl text-center text-muted-foreground leading-relaxed max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            Le Prix des Meilleures Innovations (PriMI) constitue le principal canal d'identification 
            et de sélection des projets incubés. Organisé chaque année, ce concours vise à récompenser 
            les trois projets les plus prometteurs à travers un appui financier et un accompagnement 
            structuré en incubation.
          </motion.p>
        </motion.div>

        {/* Main content grid */}
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            {/* Left: Image */}
            <motion.div
              className="relative"
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.7 }}
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
                <img
                  src="/concour-primi.jpeg"
                  alt="Concours PriMI"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
                
                {/* Floating badge */}
                <motion.div
                  className="absolute top-6 right-6 glass-card-lime p-4"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.6, delay: 1 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                >
                  <p className="text-[10px] tracking-[0.2em] text-muted-foreground mb-1">
                    RÉCOMPENSE
                  </p>
                  <p className="text-2xl font-display text-lime">TOP 3</p>
                  <p className="text-[10px] tracking-[0.1em] text-muted-foreground">
                    Projets lauréats
                  </p>
                </motion.div>

                {/* Corner accents */}
                <div className="absolute top-0 left-0 w-12 h-12 border-t-2 border-l-2 border-lime/60" />
                <div className="absolute bottom-0 right-0 w-12 h-12 border-b-2 border-r-2 border-lime/60" />
              </div>
            </motion.div>

            {/* Right: Objective */}
            <motion.div
              className="space-y-6"
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <div className="inline-block px-4 py-2 border border-lime/30 rounded-full">
                <span className="text-xs tracking-[0.15em] text-lime uppercase">
                  Objectif du Concours
                </span>
              </div>

              <h3 className="font-display text-3xl text-foreground">
                Distinguer l'excellence et l'impact
              </h3>

              <p className="text-lg text-muted-foreground leading-relaxed">
                La phase finale du concours a pour objectif de distinguer les projets présentant 
                les meilleurs niveaux d'innovation, de pertinence et de potentiel d'impact social 
                et environnemental.
              </p>

              <div className="pt-4">
                <div className="flex items-start gap-3 mb-4">
                  <div className="w-1.5 h-1.5 rounded-full bg-lime mt-2 flex-shrink-0" />
                  <p className="text-muted-foreground">
                    <span className="text-lime font-medium">Appui financier</span> pour les trois projets lauréats
                  </p>
                </div>
                <div className="flex items-start gap-3 mb-4">
                  <div className="w-1.5 h-1.5 rounded-full bg-lime mt-2 flex-shrink-0" />
                  <p className="text-muted-foreground">
                    <span className="text-lime font-medium">Accompagnement structuré</span> en incubation
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-lime mt-2 flex-shrink-0" />
                  <p className="text-muted-foreground">
                    <span className="text-lime font-medium">Renforcement</span> entrepreneurial, technique et stratégique
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Evaluation criteria */}
          <motion.div
            className="mt-20"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.9 }}
          >
            <div className="text-center mb-12">
              <h3 className="font-display text-3xl md:text-4xl text-foreground mb-4">
                Critères d'Évaluation
              </h3>
              <p className="text-muted-foreground">
                Les projets candidats sont évalués par un jury selon les critères suivants
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {criteria.map((criterion, index) => {
                const Icon = criterion.icon;
                return (
                  <motion.div
                    key={index}
                    className="group relative"
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 1 + index * 0.1 }}
                    whileHover={{ y: -8 }}
                  >
                    <div className="relative h-full p-6 glass-card hover:glass-card-lime transition-all duration-500">
                      {/* Corner accents */}
                      <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-[#b8e600]/0 group-hover:border-[#b8e600]/60 transition-all duration-500" />
                      <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-[#b8e600]/0 group-hover:border-[#b8e600]/60 transition-all duration-500" />

                      <div className="mb-4">
                        <div className="w-12 h-12 rounded-full bg-lime/10 flex items-center justify-center group-hover:bg-lime/20 transition-colors duration-300">
                          <Icon className="w-6 h-6 text-lime" />
                        </div>
                      </div>

                      <h4 className="text-lg font-medium text-foreground mb-3">
                        {criterion.title}
                      </h4>

                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {criterion.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* CTA */}
          <motion.div
            className="mt-16 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 1.4 }}
          >
            <Link to="/primi">
              <motion.button
                className="btn-lime-filled px-10 py-4 text-sm tracking-[0.15em]"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                EN SAVOIR PLUS SUR LE PRIMI
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default PrimiSection;
