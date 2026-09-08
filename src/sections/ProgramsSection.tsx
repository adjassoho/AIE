import { ArrowRight, Calendar } from 'lucide-react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Link } from 'react-router-dom';

const ProgramsSection = () => {
  const ref = useRef(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const scrollCarousel = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 300;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  const programs = [
    {
      date: '5 OCT. 2024',
      title: 'Concours PriMI',
      subtitle: 'Prix de la Meilleure Innovation',
      description: 'Compétition - Innovation - Récompenses',
      featured: false,
      image: '/WhatsApp Image 2026-01-30 at 15.50.58 (4).jpeg',
      link: '/primi',
    },
    {
      date: 'DÉC. 2024',
      title: 'Journées d\'Inspiration',
      subtitle: 'Conférences & panels d\'experts',
      description: 'Mentorat - Networking - Partage',
      featured: false,
      image: '/WhatsApp Image 2026-01-30 at 15.50.57 (4).jpeg',
      link: '/journees-inspiration',
    },
    {
      date: 'JAN. 2025',
      title: 'Programme d\'Incubation',
      subtitle: 'Accompagnement de 6 mois',
      description: 'Incubation - Accélération - Financement',
      featured: true,
      image: '/Programme_incubation2.jpeg',
      link: '/journees-incubation',
    },
    {
      date: 'MAR. 2025',
      title: 'Journées d\'Incubation',
      subtitle: 'Ateliers intensifs & pratiques',
      description: 'Formation - Prototypage - Pitch',
      featured: false,
      image: '/Programme_incubation3.jpeg',
      link: '/journees-incubation',
    },
    {
      date: 'JUN. 2025',
      title: 'LYFE Innovation',
      subtitle: 'Leadership, climat & durabilité',
      description: 'Environnement - Science - Leadership',
      featured: false,
      image: '/innovation.jpg',
      link: '/lyfe-innovation',
    },
  ];

  return (
    <section ref={ref} id="programs" className="relative w-full py-24 bg-muted/40 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(to right, hsl(var(--lime) / 0.1) 1px, transparent 1px),
              linear-gradient(to bottom, hsl(var(--lime) / 0.1) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <div className="relative z-10 w-full">
        {/* Section header */}
        <div className="px-8 lg:px-16 mb-12">
          <motion.div
            className="flex items-center justify-between"
            initial={{ opacity: 0, y: -20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-4">
              <span className="font-syne text-xl tracking-[0.25em] text-muted-foreground uppercase font-normal">Programmes</span>
              <motion.div
                className="decorative-line w-[100px]"
                initial={{ scaleX: 0 }}
                animate={isInView ? { scaleX: 1 } : {}}
                transition={{ duration: 1, delay: 0.3 }}
                style={{ originX: 0 }}
              />
              <motion.div
                className="decorative-dot"
                initial={{ scale: 0 }}
                animate={isInView ? { scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.8 }}
              />
            </div>
          </motion.div>
        </div>

        {/* Programs carousel */}
        <div className="relative">
          <motion.div
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto pb-8 px-8 lg:px-16 scrollbar-hide"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            {programs.map((program, index) => (
              <motion.div
                key={index}
                className={`flex-shrink-0 w-[280px] ${program.featured ? 'lg:w-[320px]' : 'lg:w-[260px]'
                  }`}
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                animate={isInView ? {
                  opacity: 1,
                  y: 0,
                  scale: 1
                } : {}}
                transition={{
                  duration: 0.6,
                  delay: 0.6 + index * 0.1,
                  ease: [0.22, 1, 0.36, 1]
                }}
                whileHover={{
                  y: -10,
                  transition: { duration: 0.3 }
                }}
              >
                <Link to={program.link}>
                  <motion.div
                    className={`relative h-full rounded-lg overflow-hidden transition-all duration-300 ${program.featured
                      ? 'glass-card-lime glow-border-lime scale-105'
                      : 'glass-card hover:border-lime/30'
                      }`}
                    whileHover={{
                      boxShadow: program.featured
                        ? '0 20px 60px rgba(184, 230, 0, 0.3)'
                        : '0 10px 40px rgba(184, 230, 0, 0.15)',
                    }}
                  >
                    {/* Date badge */}
                    <motion.div
                      className="absolute top-4 left-4 z-10 flex items-center gap-2"
                      initial={{ opacity: 0, x: -20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                    >
                      <Calendar className="w-3 h-3 text-lime" />
                      <span className="text-[10px] tracking-[0.1em] text-lime">
                        {program.date}
                      </span>
                    </motion.div>

                    {/* Image */}
                    <div className="aspect-[3/4] relative">
                      <img
                        src={program.image}
                        alt={program.title}
                        loading="lazy"
                        className="absolute inset-0 w-full h-full object-cover"
                      />

                      {/* Overlay gradient */}
                      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />

                      {/* Content */}
                      <div className="absolute bottom-0 left-0 right-0 p-5">
                        <p className="text-[10px] tracking-[0.15em] text-muted-foreground mb-1">
                          {program.subtitle}
                        </p>
                        <h3 className="font-display text-xl text-foreground mb-2">
                          {program.title}
                        </h3>
                        <p className="text-[10px] tracking-[0.1em] text-muted-foreground">
                          {program.description}
                        </p>

                        {program.featured && (
                          <motion.button
                            className="mt-4 btn-lime-filled w-full text-center text-xs tracking-[0.1em]"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                          >
                            CANDIDATER
                          </motion.button>
                        )}
                      </div>
                    </div>
                  </motion.div>
                </Link>
              </motion.div>
            ))}
          </motion.div>

          {/* Navigation arrows */}
          <motion.div
            className="absolute right-8 lg:right-16 top-0 flex gap-2"
            initial={{ opacity: 0, x: 20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 1 }}
          >
            <motion.button
              onClick={() => scrollCarousel('left')}
              className="w-8 h-8 rounded-full border border-lime/50 flex items-center justify-center text-lime hover:bg-lime hover:text-background transition-all"
              whileHover={{ scale: 1.1, rotate: -5 }}
              whileTap={{ scale: 0.9 }}
            >
              <ArrowRight className="w-4 h-4 rotate-180" />
            </motion.button>
            <motion.button
              onClick={() => scrollCarousel('right')}
              className="w-8 h-8 rounded-full border border-lime/50 flex items-center justify-center text-lime hover:bg-lime hover:text-background transition-all"
              whileHover={{ scale: 1.1, rotate: 5 }}
              whileTap={{ scale: 0.9 }}
            >
              <ArrowRight className="w-4 h-4" />
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ProgramsSection;
