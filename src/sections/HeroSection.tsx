import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const HeroSection = () => {

  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-[#0a0c10]">
      {/* Background grid pattern - subtle */}
      <motion.div 
        className="absolute inset-0 opacity-15"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.15 }}
        transition={{ duration: 1.5 }}
      >
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(to right, rgba(184, 230, 0, 0.08) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(184, 230, 0, 0.08) 1px, transparent 1px)
            `,
            backgroundSize: '100px 100px',
          }}
        />
      </motion.div>

      {/* Decorative vertical lines */}
      <motion.div 
        className="absolute left-[8%] top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[#b8e600]/20 to-transparent"
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 1, delay: 0.2 }}
        style={{ originY: 0 }}
      />
      <motion.div 
        className="absolute left-[28%] top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[#b8e600]/15 to-transparent"
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 1, delay: 0.4 }}
        style={{ originY: 0 }}
      />
      <motion.div 
        className="absolute right-[32%] top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[#b8e600]/15 to-transparent"
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 1, delay: 0.6 }}
        style={{ originY: 0 }}
      />

      {/* Left side vertical accent line */}
      <motion.div 
        className="absolute left-8 top-1/3 w-[2px] h-[120px] bg-[#b8e600]"
        initial={{ scaleY: 0, opacity: 0 }}
        animate={{ scaleY: 1, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.8 }}
        style={{ originY: 0 }}
      />

      <div className="relative z-10 w-full min-h-screen flex flex-col">
        {/* Top info - right side */}
        <motion.div 
          className="absolute top-20 right-12 text-right"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <p className="text-[9px] tracking-[0.2em] text-gray-500">
            EST. 2024 — COTONOU, BENIN
          </p>
          <p className="text-[9px] tracking-[0.15em] text-gray-500 mt-0.5">
            6°22'N 2°25'E
          </p>
        </motion.div>

        {/* Main content */}
        <div className="flex-1 flex items-center pt-16">
          <div className="w-full px-12 lg:px-16">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
              {/* Left: Title and CTA */}
              <div className="space-y-6 pt-4">
                <motion.h1 
                  className="font-display text-[56px] md:text-[64px] lg:text-[72px] leading-[1.05] tracking-tight"
                  style={{ 
                    color: '#f0f0f0',
                    fontWeight: 300,
                    letterSpacing: '-0.02em'
                  }}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                >
                  <motion.span
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                  >
                    Innover pour un
                  </motion.span>
                  <br />
                  <motion.span
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                  >
                    avenir durable.
                  </motion.span>
                </motion.h1>

                {/* Green underline */}
                <motion.div 
                  className="h-[2px] bg-[#b8e600]"
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: 280, opacity: 1 }}
                  transition={{ duration: 1, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
                />

                {/* CTA Button - square corners */}
                <motion.div 
                  className="pt-2"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 1 }}
                >
                  <motion.a
                    href="#about"
                    className="inline-flex items-center gap-3 px-8 py-3.5 border-2 border-[#b8e600] text-[#b8e600] text-xs tracking-[0.15em] font-medium rounded-full group"
                    whileHover={{ 
                      backgroundColor: '#b8e600',
                      color: '#0a0c10',
                      scale: 1.05,
                      boxShadow: '0 0 30px rgba(184, 230, 0, 0.5)',
                      transition: { duration: 0.3 }
                    }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <span>DÉCOUVRIR NOTRE VISION</span>
                    <motion.div
                      animate={{ x: [0, 4, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                    >
                      <ArrowRight className="w-4 h-4" />
                    </motion.div>
                  </motion.a>
                </motion.div>
              </div>

              {/* Right: Image with overlays */}
              <motion.div 
                className="relative"
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                {/* Partners card - positioned at top right of image area */}
                <motion.div 
                  className="absolute -top-2 right-0 z-20 p-4 min-w-[140px]"
                  style={{ 
                    background: 'rgba(20, 22, 28, 0.85)',
                    backdropFilter: 'blur(8px)',
                  }}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 1.2 }}
                  whileHover={{ 
                    y: -4,
                    boxShadow: '0 8px 30px rgba(184, 230, 0, 0.2)',
                    transition: { duration: 0.3 }
                  }}
                >
                  <p className="text-[8px] tracking-[0.2em] text-gray-500 mb-0.5">
                    PARTENAIRES
                  </p>
                  <p className="text-[8px] tracking-[0.2em] text-gray-500 mb-3">
                    STRATÉGIQUES
                  </p>
                  <p 
                    className="text-xl font-display"
                    style={{ 
                      color: '#f0f0f0',
                      fontWeight: 400,
                      letterSpacing: '0.02em'
                    }}
                  >
                    INE & UAC
                  </p>
                </motion.div>

                {/* Main image container */}
                <div className="relative aspect-[16/10] overflow-hidden" style={{ borderRadius: 0 }}>
                  {/* Hero image */}
                  <img 
                    src="/hero.jpg"
                    alt="WaterPro Africa Team"
                    className="absolute inset-0 w-full h-full object-cover"
                  />

                  {/* 3D Geometric cubes overlay */}
                  <div className="absolute bottom-0 left-0 right-0 h-[55%] pointer-events-none">
                    <svg
                      viewBox="0 0 800 200"
                      className="absolute bottom-0 left-0 w-full h-full"
                      preserveAspectRatio="none"
                    >
                      <defs>
                        <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
                          <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                          <feMerge>
                            <feMergeNode in="coloredBlur"/>
                            <feMergeNode in="SourceGraphic"/>
                          </feMerge>
                        </filter>
                        <linearGradient id="limeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#b8e600" stopOpacity="1" />
                          <stop offset="100%" stopColor="#7a9900" stopOpacity="0.6" />
                        </linearGradient>
                      </defs>
                      
                      {/* 3D Wireframe cubes - main layer */}
                      <g filter="url(#glow)">
                        {/* Cube 1 - left */}
                        <polygon 
                          points="20,200 60,120 100,140 60,200" 
                          fill="none" 
                          stroke="#b8e600" 
                          strokeWidth="2"
                        />
                        <polygon 
                          points="60,120 100,100 140,120 100,140" 
                          fill="none" 
                          stroke="#b8e600" 
                          strokeWidth="1.5"
                          strokeOpacity="0.7"
                        />
                        <line x1="100" y1="140" x2="100" y2="200" stroke="#b8e600" strokeWidth="1.5" />
                        <line x1="140" y1="120" x2="140" y2="180" stroke="#b8e600" strokeWidth="1" strokeOpacity="0.5" />
                        
                        {/* Cube 2 */}
                        <polygon 
                          points="100,200 140,130 180,150 140,200" 
                          fill="none" 
                          stroke="#b8e600" 
                          strokeWidth="2"
                        />
                        <polygon 
                          points="140,130 180,110 220,130 180,150" 
                          fill="none" 
                          stroke="#b8e600" 
                          strokeWidth="1.5"
                          strokeOpacity="0.7"
                        />
                        <line x1="180" y1="150" x2="180" y2="200" stroke="#b8e600" strokeWidth="1.5" />
                        
                        {/* Cube 3 - center prominent */}
                        <polygon 
                          points="180,200 230,100 280,125 230,200" 
                          fill="none" 
                          stroke="#b8e600" 
                          strokeWidth="2.5"
                        />
                        <polygon 
                          points="230,100 280,80 330,100 280,125" 
                          fill="none" 
                          stroke="#b8e600" 
                          strokeWidth="2"
                          strokeOpacity="0.8"
                        />
                        <line x1="280" y1="125" x2="280" y2="200" stroke="#b8e600" strokeWidth="2" />
                        <line x1="330" y1="100" x2="330" y2="175" stroke="#b8e600" strokeWidth="1.5" strokeOpacity="0.6" />
                        
                        {/* Cube 4 */}
                        <polygon 
                          points="280,200 320,140 360,160 320,200" 
                          fill="none" 
                          stroke="#b8e600" 
                          strokeWidth="2"
                        />
                        <polygon 
                          points="320,140 360,120 400,140 360,160" 
                          fill="none" 
                          stroke="#b8e600" 
                          strokeWidth="1.5"
                          strokeOpacity="0.7"
                        />
                        <line x1="360" y1="160" x2="360" y2="200" stroke="#b8e600" strokeWidth="1.5" />
                        
                        {/* Cube 5 */}
                        <polygon 
                          points="360,200 400,130 440,150 400,200" 
                          fill="none" 
                          stroke="#b8e600" 
                          strokeWidth="2"
                        />
                        <polygon 
                          points="400,130 440,110 480,130 440,150" 
                          fill="none" 
                          stroke="#b8e600" 
                          strokeWidth="1.5"
                          strokeOpacity="0.7"
                        />
                        <line x1="440" y1="150" x2="440" y2="200" stroke="#b8e600" strokeWidth="1.5" />
                        
                        {/* Cube 6 - right */}
                        <polygon 
                          points="440,200 480,120 520,140 480,200" 
                          fill="none" 
                          stroke="#b8e600" 
                          strokeWidth="2"
                        />
                        <polygon 
                          points="480,120 520,100 560,120 520,140" 
                          fill="none" 
                          stroke="#b8e600" 
                          strokeWidth="1.5"
                          strokeOpacity="0.7"
                        />
                        <line x1="520" y1="140" x2="520" y2="200" stroke="#b8e600" strokeWidth="1.5" />
                        
                        {/* Cube 7 - far right */}
                        <polygon 
                          points="520,200 560,140 600,160 560,200" 
                          fill="none" 
                          stroke="#b8e600" 
                          strokeWidth="2"
                        />
                        <polygon 
                          points="560,140 600,120 640,140 600,160" 
                          fill="none" 
                          stroke="#b8e600" 
                          strokeWidth="1.5"
                          strokeOpacity="0.7"
                        />
                        <line x1="600" y1="160" x2="600" y2="200" stroke="#b8e600" strokeWidth="1.5" />
                        
                        {/* Cube 8 - edge */}
                        <polygon 
                          points="600,200 640,130 680,150 640,200" 
                          fill="none" 
                          stroke="#b8e600" 
                          strokeWidth="2"
                        />
                        <polygon 
                          points="640,130 680,110 720,130 680,150" 
                          fill="none" 
                          stroke="#b8e600" 
                          strokeWidth="1.5"
                          strokeOpacity="0.7"
                        />
                        <line x1="680" y1="150" x2="680" y2="200" stroke="#b8e600" strokeWidth="1.5" />
                        
                        {/* Cube 9 - far edge */}
                        <polygon 
                          points="680,200 720,150 760,170 720,200" 
                          fill="none" 
                          stroke="#b8e600" 
                          strokeWidth="1.5"
                          strokeOpacity="0.8"
                        />
                        <polygon 
                          points="720,150 760,130 800,150 760,170" 
                          fill="none" 
                          stroke="#b8e600" 
                          strokeWidth="1.2"
                          strokeOpacity="0.5"
                        />
                      </g>
                      
                      {/* Secondary faint layer */}
                      <g stroke="#b8e600" strokeWidth="1" strokeOpacity="0.3" fill="none">
                        <polygon points="0,200 30,150 60,165 30,200" />
                        <polygon points="750,170 780,140 800,155 780,185" />
                      </g>
                    </svg>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Bottom section label */}
        <motion.div 
          className="px-12 lg:px-16 pb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.4 }}
        >
          <div className="flex items-center gap-4">
            <span className="text-[10px] tracking-[0.25em] text-gray-500 uppercase">Qui sommes-nous</span>
            <motion.div 
              className="h-px w-[120px] bg-gradient-to-r from-[#b8e600] via-[#b8e600]/50 to-transparent"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1, delay: 1.6 }}
              style={{ originX: 0 }}
            />
            <motion.div 
              className="w-1.5 h-1.5 bg-[#b8e600]"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, delay: 2 }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
