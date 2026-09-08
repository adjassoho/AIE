import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Link } from 'react-router-dom';

const LyfeSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return (
    <section ref={ref} id="lyfe" className="relative w-full py-24 bg-background overflow-hidden">
      {/* Background with green glow effect */}
      <div className="absolute inset-0">
        {/* Radial green glow - top left */}
        <div
          className="absolute top-0 left-0 w-[600px] h-[600px] opacity-20"
          style={{
            background: 'radial-gradient(circle, hsl(var(--lime) / 0.15) 0%, transparent 70%)',
            filter: 'blur(80px)',
          }}
        />
        {/* Radial green glow - center */}
        <div
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] opacity-15"
          style={{
            background: 'radial-gradient(circle, hsl(var(--lime) / 0.12) 0%, transparent 70%)',
            filter: 'blur(100px)',
          }}
        />
        {/* Radial green glow - bottom right */}
        <div
          className="absolute bottom-0 right-0 w-[500px] h-[500px] opacity-10"
          style={{
            background: 'radial-gradient(circle, hsl(var(--lime) / 0.1) 0%, transparent 70%)',
            filter: 'blur(60px)',
          }}
        />
      </div>

      {/* Background grid */}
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

      {/* Decorative lines */}
      <motion.div
        className="absolute top-32 right-[15%] w-[200px] h-px bg-lime/60"
        initial={{ scaleX: 0 }}
        animate={isInView ? { scaleX: 1 } : {}}
        transition={{ duration: 1, delay: 0.3 }}
        style={{ originX: 1 }}
      />
      <motion.div
        className="absolute top-32 right-[15%] w-2 h-2 bg-lime rounded-full -mt-[3px]"
        initial={{ scale: 0 }}
        animate={isInView ? { scale: 1 } : {}}
        transition={{ duration: 0.5, delay: 1 }}
      />

      <motion.div
        className="absolute top-[45%] left-[5%] w-[150px] h-px bg-lime/40"
        initial={{ scaleX: 0 }}
        animate={isInView ? { scaleX: 1 } : {}}
        transition={{ duration: 1, delay: 0.5 }}
        style={{ originX: 0 }}
      />
      <motion.div
        className="absolute top-[45%] left-[5%] w-1.5 h-1.5 bg-lime rounded-full -mt-[2px]"
        initial={{ scale: 0 }}
        animate={isInView ? { scale: 1 } : {}}
        transition={{ duration: 0.5, delay: 1.2 }}
      />

      <motion.div
        className="absolute bottom-[35%] right-[5%] w-[100px] h-px bg-lime/40"
        initial={{ scaleX: 0 }}
        animate={isInView ? { scaleX: 1 } : {}}
        transition={{ duration: 1, delay: 0.7 }}
        style={{ originX: 1 }}
      />
      <motion.div
        className="absolute bottom-[35%] right-[5%] w-1.5 h-1.5 bg-lime rounded-full -mt-[2px]"
        initial={{ scale: 0 }}
        animate={isInView ? { scale: 1 } : {}}
        transition={{ duration: 0.5, delay: 1.4 }}
      />

      <div className="relative z-10 w-full px-8 lg:px-16">
        {/* Section header */}
        <motion.div
          className="flex items-center gap-4 mb-8"
          initial={{ opacity: 0, x: -30 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <span className="font-syne text-xl tracking-[0.25em] text-muted-foreground uppercase font-normal">Pôle LYFE</span>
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

        {/* Main content area */}
        {/* MOBILE LAYOUT (stacked flow) */}
        <div className="block lg:hidden">
          {/* Large outline title */}
          <motion.div
            className="mb-6"
            style={{ y }}
          >
            <motion.h2
              className="font-display text-[70px] sm:text-[100px] leading-[0.85] tracking-tight"
              style={{
                WebkitTextStroke: '2px hsl(var(--lime))',
                WebkitTextFillColor: 'transparent',
                textShadow: '0 0 30px hsl(var(--lime) / 0.5), 0 0 60px hsl(var(--lime) / 0.3)',
              }}
              initial={{ opacity: 0, x: -100 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 1.2, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              Pôle
            </motion.h2>
            <motion.h2
              className="font-display text-[70px] sm:text-[100px] leading-[0.85] tracking-tight"
              style={{
                WebkitTextStroke: '2px hsl(var(--lime))',
                WebkitTextFillColor: 'transparent',
                textShadow: '0 0 30px hsl(var(--lime) / 0.5), 0 0 60px hsl(var(--lime) / 0.3)',
              }}
              initial={{ opacity: 0, x: -100 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 1.2, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              LYFE
            </motion.h2>
          </motion.div>

          {/* Image */}
          <motion.div
            className="mb-6 w-full"
            initial={{ opacity: 0, scale: 0.8, y: 50 }}
            animate={isInView ? { opacity: 1, scale: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="relative aspect-[4/3] sm:aspect-[3/4] max-w-[400px] mx-auto">
              <img
                src="/projet_lyfe.jpeg"
                alt="Projet LYFE"
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover rounded-lg"
              />
            </div>
          </motion.div>

          {/* Description card */}
          <motion.div
            className="mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="glass-card-lime p-5 rounded-lg border-lime/40">
              <p className="text-sm leading-relaxed text-muted-foreground">
                LYFE (Leaders for Youth, Future & Environment) est notre programme
                phare qui réunit innovation, science et engagement communautaire. À
                travers l'incubation de projets, la formation scientifique et le
                développement du leadership, LYFE prépare la prochaine génération
                d'innovateurs africains à relever les défis climatiques et
                environnementaux avec des solutions concrètes et durables.
              </p>
            </div>
          </motion.div>

          {/* Quote */}
          <motion.div
            className="text-center mb-8"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 1.2 }}
          >
            <p className="font-display text-xl italic text-foreground">
              "Innover pour un avenir durable et prospère."
            </p>
            <div className="flex justify-center mt-2">
              <motion.div
                className="h-[2px] bg-lime shadow-[0_0_10px_hsl(var(--lime))]"
                initial={{ width: 0 }}
                animate={isInView ? { width: '60%' } : {}}
                transition={{ duration: 1, delay: 1.6, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
          </motion.div>
        </div>

        {/* DESKTOP LAYOUT (absolute positioned, editorial overlap) */}
        <div className="hidden lg:block relative min-h-[500px]">
          {/* Top right info */}
          <motion.div
            className="absolute top-0 right-0 text-right z-20"
            initial={{ opacity: 0, x: 20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <p className="text-[10px] tracking-[0.2em] text-muted-foreground">
              EST. 2026 — COTONOU, BENIN
            </p>
            <p className="text-[10px] tracking-[0.15em] text-muted-foreground">
              6°22'N 2°25'E
            </p>
          </motion.div>

          {/* Description card - top right */}
          <motion.div
            className="absolute top-12 right-0 z-20 w-[280px]"
            initial={{ opacity: 0, x: 40, y: -20 }}
            animate={isInView ? { opacity: 1, x: 0, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{
              scale: 1.05,
              boxShadow: '0 20px 60px rgba(184, 230, 0, 0.3)',
              transition: { duration: 0.3 }
            }}
          >
            <div className="glass-card-lime p-5 rounded-lg border-lime/40">
              <p className="text-[11px] leading-relaxed text-muted-foreground">
                LYFE (Leaders for Youth, Future & Environment) est notre programme
                phare qui réunit innovation, science et engagement communautaire. À
                travers l'incubation de projets, la formation scientifique et le
                développement du leadership, LYFE prépare la prochaine génération
                d'innovateurs africains à relever les défis climatiques et
                environnementaux avec des solutions concrètes et durables.
              </p>
            </div>
          </motion.div>

          {/* Large outline title - positioned left with parallax */}
          <motion.div
            className="absolute top-16 left-0 z-10"
            style={{ y }}
          >
            <motion.h2
              className="font-display text-[160px] leading-[0.85] tracking-tight"
              style={{
                WebkitTextStroke: '2px hsl(var(--lime))',
                WebkitTextFillColor: 'transparent',
                textShadow: '0 0 30px hsl(var(--lime) / 0.5), 0 0 60px hsl(var(--lime) / 0.3)',
              }}
              initial={{ opacity: 0, x: -100 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 1.2, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              Pôle
            </motion.h2>
            <motion.h2
              className="font-display text-[160px] leading-[0.85] tracking-tight"
              style={{
                WebkitTextStroke: '2px hsl(var(--lime))',
                WebkitTextFillColor: 'transparent',
                textShadow: '0 0 30px hsl(var(--lime) / 0.5), 0 0 60px hsl(var(--lime) / 0.3)',
              }}
              initial={{ opacity: 0, x: -100 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 1.2, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              LYFE
            </motion.h2>
          </motion.div>

          {/* Portrait image - positioned to overlap with title */}
          <motion.div
            className="absolute top-0 left-[30%] z-15 w-[380px]"
            initial={{ opacity: 0, scale: 0.8, y: 50 }}
            animate={isInView ? { opacity: 1, scale: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{
              scale: 1.05,
              rotate: 2,
              transition: { duration: 0.4 }
            }}
          >
            <div className="relative aspect-[3/4]">
              <img
                src="/projet_lyfe.jpeg"
                alt="Pôle LYFE"
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover rounded-lg"
              />
            </div>
          </motion.div>

          {/* Quote with underline - positioned at bottom */}
          <motion.div
            className="absolute bottom-[120px] left-1/2 transform -translate-x-1/2 z-20 text-center w-full max-w-4xl px-8"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 1.2 }}
          >
            <motion.p
              className="font-display text-2xl italic text-foreground"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 1, delay: 1.4 }}
            >
              "Innover pour un avenir durable et prospère."
            </motion.p>
            <div className="flex justify-center mt-2">
              <motion.div
                className="h-[2px] bg-lime shadow-[0_0_10px_hsl(var(--lime))]"
                initial={{ width: 0 }}
                animate={isInView ? { width: '60%' } : {}}
                transition={{ duration: 1, delay: 1.6, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
          </motion.div>
        </div>

        {/* CTA Button */}
        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 2.2 }}
        >
          <Link to="/lyfe-innovation">
            <motion.button
              className="btn-lime-filled px-10 py-4 text-sm tracking-[0.15em]"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              DÉCOUVRIR LYFE INNOVATION
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default LyfeSection;
