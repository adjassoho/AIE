import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const ParallaxBackground = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, 300]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [1, 0.5, 0]);

  return (
    <div ref={ref} className="fixed inset-0 pointer-events-none overflow-hidden">
      {/* Layer 1 - Fastest */}
      <motion.div
        className="absolute inset-0"
        style={{ y: y1, opacity }}
      >
        <div className="absolute top-[10%] left-[5%] w-64 h-64 rounded-full bg-lime/5 blur-3xl" />
        <div className="absolute top-[30%] right-[10%] w-96 h-96 rounded-full bg-lime/3 blur-3xl" />
      </motion.div>

      {/* Layer 2 - Medium */}
      <motion.div
        className="absolute inset-0"
        style={{ y: y2, opacity }}
      >
        <div className="absolute top-[50%] left-[15%] w-80 h-80 rounded-full bg-lime/4 blur-3xl" />
        <div className="absolute top-[70%] right-[20%] w-72 h-72 rounded-full bg-lime/3 blur-3xl" />
      </motion.div>

      {/* Layer 3 - Slowest */}
      <motion.div
        className="absolute inset-0"
        style={{ y: y3, opacity }}
      >
        <div className="absolute top-[20%] right-[5%] w-56 h-56 rounded-full bg-lime/2 blur-3xl" />
        <div className="absolute top-[60%] left-[10%] w-64 h-64 rounded-full bg-lime/2 blur-3xl" />
      </motion.div>

      {/* Animated particles */}
      <motion.div
        className="absolute top-[15%] left-[25%] w-2 h-2 rounded-full bg-lime/40"
        animate={{
          y: [0, -20, 0],
          opacity: [0.4, 0.8, 0.4],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div
        className="absolute top-[45%] right-[30%] w-1.5 h-1.5 rounded-full bg-lime/30"
        animate={{
          y: [0, -15, 0],
          opacity: [0.3, 0.7, 0.3],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1
        }}
      />
      <motion.div
        className="absolute top-[75%] left-[40%] w-1 h-1 rounded-full bg-lime/30"
        animate={{
          y: [0, -10, 0],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: 3.5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2
        }}
      />
    </div>
  );
};

export default ParallaxBackground;
