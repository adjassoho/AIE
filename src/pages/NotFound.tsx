import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Home } from 'lucide-react';

const NotFound = () => {
    return (
        <div className="min-h-screen bg-background flex items-center justify-center relative overflow-hidden">
            {/* Background grid */}
            <div className="absolute inset-0 opacity-[0.03]">
                <div
                    className="absolute inset-0"
                    style={{
                        backgroundImage: `
              linear-gradient(rgba(184, 230, 0, 0.3) 1px, transparent 1px),
              linear-gradient(90deg, rgba(184, 230, 0, 0.3) 1px, transparent 1px)
            `,
                        backgroundSize: '60px 60px',
                    }}
                />
            </div>

            <div className="text-center px-6 relative z-10">
                {/* 404 number */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                >
                    <h1 className="font-display text-[120px] md:text-[180px] lg:text-[220px] font-bold leading-none text-transparent bg-clip-text bg-gradient-to-b from-lime/40 to-lime/5">
                        404
                    </h1>
                </motion.div>

                {/* Message */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                >
                    <p className="text-[10px] tracking-[0.3em] text-lime uppercase mb-3">
                        PAGE INTROUVABLE
                    </p>
                    <h2 className="font-display text-2xl md:text-3xl text-foreground mb-4">
                        Cette page n'existe pas
                    </h2>
                    <p className="text-muted-foreground text-sm max-w-md mx-auto mb-10">
                        La page que vous recherchez a peut-être été déplacée, supprimée, ou
                        n'a jamais existé.
                    </p>
                </motion.div>

                {/* Actions */}
                <motion.div
                    className="flex flex-col sm:flex-row items-center justify-center gap-4"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.5 }}
                >
                    <Link
                        to="/"
                        className="btn-lime-filled text-xs tracking-[0.1em] flex items-center gap-2"
                    >
                        <Home className="w-4 h-4" />
                        RETOUR À L'ACCUEIL
                    </Link>
                    <button
                        onClick={() => window.history.back()}
                        className="btn-lime text-xs tracking-[0.1em] flex items-center gap-2"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        PAGE PRÉCÉDENTE
                    </button>
                </motion.div>

                {/* Decorative dot */}
                <motion.div
                    className="mt-16 flex items-center justify-center gap-3"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.7 }}
                >
                    <div className="w-1.5 h-1.5 rounded-full bg-lime/40" />
                    <span className="text-[10px] tracking-[0.2em] text-muted-foreground">
                        AIE — COTONOU, BÉNIN
                    </span>
                    <div className="w-1.5 h-1.5 rounded-full bg-lime/40" />
                </motion.div>
            </div>
        </div>
    );
};

export default NotFound;
