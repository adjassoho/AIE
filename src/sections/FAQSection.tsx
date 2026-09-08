import { Plus, Minus } from 'lucide-react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { useState, useRef } from 'react';

const FAQItem = ({ question, answer, index }: { question: string; answer: string; index: number }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <motion.div
            className="border-b border-border/40 last:border-0"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
        >
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full py-6 flex items-center justify-between group text-left"
            >
                <span className="font-display text-lg lg:text-xl text-foreground group-hover:text-lime transition-colors">
                    {question}
                </span>
                <div className={`w-8 h-8 rounded-full border border-border flex items-center justify-center transition-colors group-hover:border-lime ${isOpen ? 'bg-lime border-lime' : 'glass-card'}`}>
                    {isOpen ? (
                        <Minus className="w-4 h-4 text-black" />
                    ) : (
                        <Plus className="w-4 h-4 text-foreground group-hover:text-lime transition-colors" />
                    )}
                </div>
            </button>
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden"
                    >
                        <p className="pb-8 text-muted-foreground leading-relaxed pr-8">
                            {answer}
                        </p>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
};

const FAQSection = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    const faqs = [
        {
            question: "Qui peut candidater au programme PriMI ?",
            answer: "Le concours PriMI est ouvert à tout jeune étudiant porteur de projet innovant résidant au Bénin. Les projets doivent apporter une réponse concrète aux défis liés à l'eau et à l'environnement."
        },
        {
            question: "Comment se déroule l'incubation LYFE ?",
            answer: "Le programme d'incubation dure 6 mois et alterne phases de formation intensive, mentorat personnalisé avec des experts du secteur, et accès à des opportunités de financement."
        },
        {
            question: "L'AIE propose-t-elle des financements directs ?",
            answer: "Oui, à travers nos programmes compétitifs, les lauréats peuvent bénéficier de subventions d'amorçage. Nous facilitons également la mise en relation avec des investisseurs et partenaires financiers."
        },
    ];

    return (
        <section ref={ref} className="relative w-full py-24 bg-muted/20">
            <div className="relative z-10 w-full px-8 lg:px-16 max-w-5xl mx-auto">

                {/* Header */}
                <motion.div
                    className="text-center mb-16"
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8 }}
                >
                    <span className="font-syne text-xl tracking-[0.25em] text-muted-foreground uppercase font-normal mb-4 block">FAQ</span>
                    <h2 className="font-display text-4xl lg:text-5xl text-foreground font-light mb-6">
                        Questions fréquentes
                    </h2>
                    <p className="text-muted-foreground max-w-lg mx-auto">
                        Retrouvez les réponses aux questions les plus courantes sur nos programmes et notre fonctionnement.
                    </p>
                </motion.div>

                {/* FAQ List */}
                <div className="glass-card p-8 lg:p-12 rounded-3xl">
                    {faqs.map((faq, index) => (
                        <FAQItem key={index} {...faq} index={index} />
                    ))}
                </div>

            </div>
        </section>
    );
};

export default FAQSection;
