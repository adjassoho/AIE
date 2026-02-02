import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const SectionDivider = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <div ref={ref} className="relative w-full h-24 flex items-center justify-center overflow-hidden">
      {/* Animated line */}
      <motion.div
        className="relative w-full max-w-4xl h-px"
        initial={{ scaleX: 0, opacity: 0 }}
        animate={isInView ? { scaleX: 1, opacity: 1 } : {}}
        transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-lime/60 to-transparent" />
      </motion.div>

      {/* Center dot */}
      <motion.div
        className="absolute w-3 h-3 rounded-full bg-lime"
        initial={{ scale: 0, opacity: 0 }}
        animate={isInView ? { scale: 1, opacity: 1 } : {}}
        transition={{ duration: 0.6, delay: 0.8, type: "spring", stiffness: 200 }}
      >
        {/* Pulsing ring */}
        <motion.div
          className="absolute inset-0 rounded-full border-2 border-lime"
          animate={{
            scale: [1, 2, 2],
            opacity: [1, 0.5, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeOut"
          }}
        />
      </motion.div>

      {/* Side decorative elements */}
      <motion.div
        className="absolute left-[20%] w-1 h-1 rounded-full bg-lime/60"
        initial={{ scale: 0, opacity: 0 }}
        animate={isInView ? { scale: 1, opacity: 1 } : {}}
        transition={{ duration: 0.4, delay: 1 }}
      />
      <motion.div
        className="absolute right-[20%] w-1 h-1 rounded-full bg-lime/60"
        initial={{ scale: 0, opacity: 0 }}
        animate={isInView ? { scale: 1, opacity: 1 } : {}}
        transition={{ duration: 0.4, delay: 1 }}
      />
    </div>
  );
};

export default SectionDivider;
