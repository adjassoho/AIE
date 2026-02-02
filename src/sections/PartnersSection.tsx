import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const PartnersSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const partners = [
    { name: 'C2EA', logo: '/Nos_partenaire/logo c2ea.png' },
    { name: 'INE', logo: '/Nos_partenaire/LOGO INE (1).jpeg' },
    { name: 'LC2AI', logo: '/Nos_partenaire/logo LC2AI.jpeg' },
    { name: 'LYFE', logo: '/Nos_partenaire/LOGO Lyfe sombre.jpeg' },
    { name: 'WaterPro Africa', logo: '/Nos_partenaire/water pro Africa.jpeg' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1] as any
      }
    }
  };

  return (
    <section ref={ref} className="relative w-full py-24 bg-background overflow-hidden border-t border-white/5">
      {/* Background elements */}
      <div className="absolute inset-0 opacity-5">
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

      <div className="relative z-10 w-full px-8 lg:px-16">
        {/* Section header */}
        <motion.div 
          className="flex items-center gap-4 mb-16"
          initial={{ opacity: 0, x: -30 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <span className="font-display text-sm tracking-[0.3em] text-gray-400 uppercase font-normal">Nos partenaires</span>
          <motion.div 
            className="flex-1 decorative-line max-w-[150px]"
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
        </motion.div>

        {/* Title */}
        <motion.div
          className="max-w-4xl mx-auto text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h2 className="font-display text-4xl lg:text-5xl text-foreground leading-tight mb-6 font-light">
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Ensemble pour un
            </motion.span>
            <br />
            <motion.span 
              className="text-lime"
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              avenir durable.
            </motion.span>
          </h2>
          <motion.p 
            className="text-muted-foreground text-xs leading-relaxed font-light max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            Nos partenaires stratégiques partagent notre vision d'un écosystème d'innovation 
            durable et nous accompagnent dans notre mission de catalyser le potentiel entrepreneurial.
          </motion.p>
        </motion.div>

        {/* Partners Grid */}
        <motion.div
          className="max-w-6xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-12">
            {partners.map((partner, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="group relative"
                whileHover={{ y: -8 }}
                transition={{ duration: 0.3 }}
              >
                {/* Card container */}
                <div className="relative aspect-square flex items-center justify-center p-6 glass-card rounded-2xl overflow-hidden">
                  {/* Hover glow effect */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className="absolute inset-0 bg-gradient-to-t from-lime/10 to-transparent" />
                  </div>
                  
                  {/* Logo */}
                  <div className="relative z-10 w-full h-full flex items-center justify-center">
                    <img
                      src={partner.logo}
                      alt={partner.name}
                      className="max-w-full max-h-full object-contain transition-all duration-500"
                    />
                  </div>

                  {/* Decorative corner */}
                  <motion.div 
                    className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-lime/0 group-hover:border-lime/50 transition-colors duration-500"
                    initial={{ scale: 0 }}
                    animate={isInView ? { scale: 1 } : {}}
                    transition={{ duration: 0.5, delay: 1 + index * 0.1 }}
                  />
                </div>

                {/* Partner name - appears on hover */}
                <motion.div 
                  className="absolute -bottom-8 left-0 right-0 text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  initial={{ y: -10 }}
                  whileHover={{ y: 0 }}
                >
                  <span className="text-xs text-muted-foreground font-light tracking-wide">
                    {partner.name}
                  </span>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Decorative elements */}
        <motion.div
          className="absolute bottom-12 left-12 w-24 h-24 border border-lime/20 rounded-full"
          initial={{ scale: 0, rotate: -180 }}
          animate={isInView ? { scale: 1, rotate: 0 } : {}}
          transition={{ duration: 1.2, delay: 1.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div 
            className="absolute inset-0 flex items-center justify-center"
            animate={{ 
              rotate: 360,
            }}
            transition={{ 
              duration: 20,
              repeat: Infinity,
              ease: "linear"
            }}
          >
            <div className="w-2 h-2 bg-lime rounded-full" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default PartnersSection;
