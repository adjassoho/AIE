import { Calendar, MapPin, ArrowRight } from 'lucide-react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const AgendaSection = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    const events = [
        {
            date: "NOV 2024",
            title: "Sommet de l'Innovation",
            location: "Cotonou",
            type: "Conférence",
            status: "Phare"
        },
        {
            date: "MAR 2024",
            title: "Avenirs Durables",
            location: "Cotonou",
            type: "Panel",
            status: "Terminé"
        },
        {
            date: "EN COURS",
            title: "Concours PriMI 2025",
            location: "National",
            type: "Compétition",
            status: "Terminé"
        },
        {
            date: "2024-2025",
            title: "Incubateur WaterPro",
            location: "AIE Hub",
            type: "Incubation",
            status: "Ouvert"
        },
        {
            date: "2025-2026",
            title: "Concours PriMI",
            location: "National",
            type: "ICompétition",
            status: "A venir"
        },
        {
            date: "2025-2026",
            title: "Water Week",
            location: "Palai des Congrets",
            type: "Incubation",
            status: "A venir"
        }
    ];

    return (
        <section ref={ref} className="relative w-full py-24 bg-background overflow-hidden border-t border-border/40">
            <div className="relative z-10 w-full px-8 lg:px-16 max-w-7xl mx-auto">

                {/* Header */}
                <motion.div
                    className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8"
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8 }}
                >
                    <div>
                        <div className="flex items-center gap-4 mb-6">
                            <span className="font-syne text-xl tracking-[0.25em] text-muted-foreground uppercase font-normal">Agenda</span>
                            <motion.div
                                className="w-[80px] h-[1px] bg-lime"
                                initial={{ scaleX: 0 }}
                                animate={isInView ? { scaleX: 1 } : {}}
                                transition={{ duration: 1, delay: 0.3 }}
                                style={{ originX: 0 }}
                            />
                        </div>
                        <h2 className="font-display text-4xl lg:text-5xl text-foreground font-light">
                            Prochains évènements
                        </h2>
                    </div>

                    <motion.button
                        className="group flex items-center gap-4 px-6 py-3 rounded-full border border-border hover:border-lime/50 transition-colors"
                        whileHover={{ scale: 1.02 }}
                    >
                        <span className="text-sm uppercase tracking-wider text-foreground">Voir tout le calendrier</span>
                        <ArrowRight className="w-4 h-4 text-lime group-hover:translate-x-1 transition-transform" />
                    </motion.button>
                </motion.div>

                {/* Timeline Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {events.map((event, index) => (
                        <motion.div
                            key={index}
                            className="group relative"
                            initial={{ opacity: 0, y: 30 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                        >
                            <div className="glass-card p-6 rounded-2xl h-full border-t-2 border-t-transparent hover:border-t-lime transition-all duration-300">
                                <div className="flex items-start justify-between mb-6">
                                    <div className="flex flex-col">
                                        <span className="text-3xl font-display text-foreground font-light">{event.date.split(' ')[0]}</span>
                                        <span className="text-sm uppercase tracking-wider text-lime">{event.date.split(' ').slice(1).join(' ')}</span>
                                    </div>
                                    <span className={`text-[10px] uppercase tracking-widest px-2 py-1 rounded-full border ${event.status === 'Actif' || event.status === 'Ouvert' || event.status === 'Phare'
                                        ? 'border-lime text-lime'
                                        : 'border-muted-foreground/30 text-muted-foreground'
                                        }`}>
                                        {event.status}
                                    </span>
                                </div>

                                <h3 className="text-xl font-display text-foreground mb-4 group-hover:text-lime transition-colors">
                                    {event.title}
                                </h3>

                                <div className="space-y-2 text-sm text-muted-foreground">
                                    <div className="flex items-center gap-2">
                                        <MapPin className="w-4 h-4 text-lime/70" />
                                        <span>{event.location}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Calendar className="w-4 h-4 text-lime/70" />
                                        <span>{event.type}</span>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default AgendaSection;
