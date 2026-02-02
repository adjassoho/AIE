import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const features = [
    { num: '01', title: 'INNOVATION EAU', label: 'SOLUTIONS VERTES' },
    { num: '02', title: 'LEADERSHIP', label: 'DÉV. PERSONNEL' },
    { num: '03', title: 'MENTORAT', label: 'ACCOMPAGNEMENT' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1] as any
      }
    }
  };

  return (
    <section ref={ref} id="about" className="relative w-full py-24 bg-[#1a1d24] overflow-hidden">
      {/* Background elements */}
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

      <div className="relative z-10 w-full px-8 lg:px-16">
        {/* Section header */}
        <motion.div 
          className="flex items-center gap-4 mb-16"
          initial={{ opacity: 0, x: -30 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <span className="font-display text-sm tracking-[0.3em] text-gray-400 uppercase font-normal">Qui sommes-nous</span>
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

        <motion.div 
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-stretch"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {/* Left: Image */}
          <motion.div 
            className="relative flex flex-col"
            variants={itemVariants}
          >
            {/* Info badge */}
            <motion.div 
              className="absolute -top-4 left-4 z-20 glass-card px-4 py-2 rounded-full"
              initial={{ opacity: 0, y: -20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
              whileHover={{ 
                y: -8, 
                boxShadow: '0 10px 40px rgba(184, 230, 0, 0.2)',
                transition: { duration: 0.3 }
              }}
            >
              <p className="text-[9px] tracking-[0.15em] text-muted-foreground">
                EST. 2024 — COTONOU, BENIN
              </p>
              <p className="text-[9px] tracking-[0.1em] text-muted-foreground">
                6°22'N 2°25'E
              </p>
            </motion.div>

            {/* Main video */}
            <motion.div 
              className="relative w-full h-full rounded-2xl overflow-hidden"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.4 }}
            >
              <video 
                src="/qui_sommes_nous.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="absolute inset-0 w-full h-full object-cover"
              />
              
              {/* Optional overlay for better text visibility */}
              <div className="absolute inset-0 bg-black/10" />

              {/* Decorative lime elements */}
              <motion.div 
                className="absolute bottom-8 left-8"
                initial={{ scale: 0, rotate: -180 }}
                animate={isInView ? { scale: 1, rotate: 0 } : {}}
                transition={{ duration: 1, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="w-16 h-16 border border-lime/40 rounded-full flex items-center justify-center">
                  <motion.div 
                    className="w-2 h-2 bg-lime rounded-full"
                    animate={{ 
                      scale: [1, 1.5, 1],
                      opacity: [1, 0.7, 1]
                    }}
                    transition={{ 
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  />
                </div>
              </motion.div>

              {/* Curved line decoration */}
              <motion.svg
                className="absolute bottom-0 right-0 w-32 h-32"
                viewBox="0 0 100 100"
                initial={{ opacity: 0, pathLength: 0 }}
                animate={isInView ? { opacity: 1, pathLength: 1 } : {}}
                transition={{ duration: 1.5, delay: 1 }}
              >
                <motion.path
                  d="M 100 100 Q 50 100 50 50 Q 50 0 0 0"
                  fill="none"
                  stroke="hsl(var(--lime))"
                  strokeWidth="1"
                  strokeOpacity="0.4"
                />
              </motion.svg>
            </motion.div>
          </motion.div>

          {/* Right: Content */}
          <motion.div 
            className="flex flex-col justify-between h-full"
            variants={itemVariants}
          >
            <div className="flex-1 flex flex-col justify-between">
              <div>
                <motion.h2 
                  className="font-display text-4xl lg:text-5xl text-foreground leading-tight mb-6 font-light"
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.8, delay: 0.3 }}
                >
                  <motion.span
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.8, delay: 0.5 }}
                  >
                    Catalyser le potentiel
                  </motion.span>
                  <br />
                  <motion.span 
                    className="text-lime"
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.8, delay: 0.7 }}
                  >
                    entrepreneurial.
                  </motion.span>
                </motion.h2>

                <motion.p 
                  className="text-muted-foreground text-xs leading-relaxed mb-8 font-light"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.8, delay: 0.9 }}
                >
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                  eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
                  ad minim, quis nostrud exercitation ullamco laboris nisi ut
                  aliquip ex ea commodo consequat.
                </motion.p>
              </div>

              {/* Features list */}
              <div className="space-y-4 mt-auto">
                {features.map((feature, index) => (
                  <motion.div
                    key={index}
                    className="flex items-center justify-between py-3 border-b border-border/50 group hover:border-lime/50 transition-colors"
                    initial={{ opacity: 0, x: -30 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.6, delay: 1.1 + index * 0.1 }}
                    whileHover={{ 
                      x: 10,
                      transition: { duration: 0.3 }
                    }}
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2">
                        <motion.div 
                          className="w-1.5 h-1.5 rounded-full bg-lime"
                          animate={{ 
                            scale: [1, 1.3, 1],
                          }}
                          transition={{ 
                            duration: 2,
                            repeat: Infinity,
                            delay: index * 0.3
                          }}
                        />
                        <span className="text-lime text-sm font-medium">
                          {feature.num}
                        </span>
                      </div>
                      <span className="text-foreground text-sm tracking-wide">
                        {feature.title}
                      </span>
                    </div>
                    <span className="text-[10px] tracking-[0.15em] text-muted-foreground">
                      {feature.label}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
