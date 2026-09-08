import { Quote } from 'lucide-react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const TestimonialsSection = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    const testimonials = [
        {
            name: "Sarah K.",
            role: "Fondatrice EcoWater",
            badge: "Participante PriMI 2024",
            quote: "L'accompagnement de l'AIE a été décisif pour structurer notre modèle économique et lever nos premiers fonds. Une expertise unique au Bénin.",
            delay: 0.2
        },
        {
            name: "Dr. Marc D.",
            role: "Directeur Innovation",
            badge: "Partenaire Stratégique",
            quote: "L'AIE a réussi à créer un pont vital entre la recherche académique et le monde de l'entreprise. C'est le catalyseur qu'il manquait à l'écosystème.",
            delay: 0.4
        },
        {
            name: "Amina T.",
            role: "Étudiante-Entrepreneur",
            badge: "Alumni LYFE",
            quote: "Le programme LYFE m'a donné la confiance et les outils pour transformer mon projet de recherche en une véritable start-up à impact.",
            delay: 0.6
        }
    ];

    return (
        <section ref={ref} className="relative w-full py-24 bg-muted/30 overflow-hidden">
            {/* Background elements */}
            <div className="absolute inset-0 opacity-5">
                <div
                    className="absolute inset-0"
                    style={{
                        backgroundImage: `
              linear-gradient(to right, hsl(var(--lime) / 0.1) 1px, transparent 1px),
              linear-gradient(to bottom, hsl(var(--lime) / 0.1) 1px, transparent 1px)
            `,
                        backgroundSize: '40px 40px',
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
                    <span className="font-syne text-xl tracking-[0.25em] text-muted-foreground uppercase font-normal">Témoignages</span>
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
                    className="max-w-4xl mb-16"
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
                            L'impact de l'AIE
                        </motion.span>
                        <br />
                        <motion.span
                            className="text-lime"
                            initial={{ opacity: 0, x: -20 }}
                            animate={isInView ? { opacity: 1, x: 0 } : {}}
                            transition={{ duration: 0.8, delay: 0.6 }}
                        >
                            vu par notre communauté.
                        </motion.span>
                    </h2>
                </motion.div>

                {/* Testimonials Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((item, index) => (
                        <motion.div
                            key={index}
                            className="relative group"
                            initial={{ opacity: 0, y: 50 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.8, delay: item.delay, ease: [0.22, 1, 0.36, 1] }}
                        >
                            <div className="glass-card p-8 rounded-2xl h-full flex flex-col justify-between transition-all duration-300 hover:border-lime/40 hover:-translate-y-2">
                                {/* Quote Icon */}
                                <div className="mb-6">
                                    <Quote className="w-10 h-10 text-lime/40" />
                                </div>

                                {/* Content */}
                                <p className="font-display text-lg text-foreground italic mb-8 leading-relaxed">
                                    "{item.quote}"
                                </p>

                                {/* Author */}
                                <div className="mt-auto">
                                    <div className="flex items-center justify-between mb-2">
                                        <h4 className="font-medium text-foreground text-base">{item.name}</h4>
                                        <span className="text-[10px] tracking-[0.1em] text-lime font-medium uppercase border border-lime/30 px-2 py-1 rounded-full">{item.badge}</span>
                                    </div>
                                    <p className="text-sm text-muted-foreground">{item.role}</p>
                                </div>

                                {/* Decorative corner */}
                                <div className="absolute top-0 right-0 w-16 h-16 overflow-hidden rounded-tr-2xl">
                                    <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-bl from-lime/10 to-transparent" />
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TestimonialsSection;
