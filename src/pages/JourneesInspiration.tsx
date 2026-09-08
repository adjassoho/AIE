import { useEffect, useState } from 'react';
import { Calendar, MapPin, Users, Mic, Globe } from 'lucide-react';
import { motion } from 'framer-motion';
import Layout from '../components/custom/Layout';
import useScrollAnimation from '../hooks/useScrollAnimation';

const JourneesInspiration = () => {
  const [heroVisible, setHeroVisible] = useState(false);

  useEffect(() => {
    setHeroVisible(true);
  }, []);

  const events = [
    {
      date: 'OCT 2023',
      title: 'Éthique Numérique & IA',
      location: 'Cotonou',
      icon: Calendar,
    },
    {
      date: 'MAR 2024',
      title: 'Avenirs Durables',
      location: 'Cotonou',
      icon: Calendar,
    },
    {
      date: 'NOV 2024',
      title: 'Sommet de l\'Innovation',
      location: 'Cotonou',
      icon: Calendar,
      featured: true,
    },
  ];

  const galleryImages = [
    // Journée d'inspiration 1
    {
      title: 'Journée d\'Inspiration 1',
      span: 'col-span-1 row-span-2',
      src: '/Journées d_inspiration 1/WhatsApp Image 2026-01-30 at 15.52.52.jpeg',
      objectFit: 'cover'
    },
    {
      title: 'Journée d\'Inspiration 1',
      span: 'col-span-1 row-span-1',
      src: '/Journées d_inspiration 1/WhatsApp Image 2026-01-30 at 15.52.53 (2).jpeg',
      objectFit: 'cover'
    },
    {
      title: 'Journée d\'Inspiration 1',
      span: 'col-span-1 row-span-1',
      src: '/Journées d_inspiration 1/WhatsApp Image 2026-01-30 at 15.52.54 (1).jpeg',
      objectFit: 'cover'
    },
    {
      title: 'Journée d\'Inspiration 1',
      span: 'col-span-1 row-span-1',
      src: '/Journées d_inspiration 1/WhatsApp Image 2026-01-30 at 15.52.53 (5).jpeg',
      objectFit: 'cover'
    },
    {
      title: 'Journée d\'Inspiration 1',
      span: 'col-span-1 row-span-1',
      src: '/Journées d_inspiration 1/WhatsApp Image 2026-01-30 at 15.52.54 (3).jpeg',
      objectFit: 'cover'
    },
    {
      title: 'Journée d\'Inspiration 1',
      span: 'col-span-1 row-span-2',
      src: '/Journées d_inspiration 1/WhatsApp Image 2026-01-30 at 15.52.55 (1).jpeg',
      objectFit: 'cover'
    },
    {
      title: 'Journée d\'Inspiration 1',
      span: 'col-span-1 row-span-1',
      src: '/Journées d_inspiration 1/WhatsApp Image 2026-01-23 at 12.50.55 (4).jpeg',
      objectFit: 'cover'
    },
    {
      title: 'Journée d\'Inspiration 1',
      span: 'col-span-1 row-span-1',
      src: '/Journées d_inspiration 1/WhatsApp Image 2026-01-30 at 15.52.53 (1).jpeg',
      objectFit: 'cover'
    },
    {
      title: 'Journée d\'Inspiration 1',
      span: 'col-span-1 row-span-2',
      src: '/Journées d_inspiration 1/WhatsApp Image 2026-01-30 at 15.52.54 (2).jpeg',
      objectFit: 'cover'
    },

    // Journée d'inspiration 2
    {
      title: 'Journée d\'Inspiration 2',
      span: 'col-span-1 row-span-1',
      src: '/Journée d_inspiration 2/WhatsApp Image 2026-01-30 at 15.50.57.jpeg',
      objectFit: 'cover'
    },
    {
      title: 'Journée d\'Inspiration 2',
      span: 'col-span-1 row-span-2',
      src: '/Journée d_inspiration 2/WhatsApp Image 2026-01-30 at 15.50.57 (3).jpeg',
      objectFit: 'cover'
    },
    {
      title: 'Journée d\'Inspiration 2',
      span: 'col-span-1 row-span-3',
      src: '/Journée d_inspiration 2/WhatsApp Image 2026-01-30 at 15.50.57 (1).jpeg',
      objectFit: 'contain' // Image verticale - respecte les proportions
    },
    {
      title: 'Journée d\'Inspiration 2',
      span: 'col-span-1 row-span-1',
      src: '/Journée d_inspiration 2/WhatsApp Image 2026-01-30 at 15.50.58 (1).jpeg',
      objectFit: 'cover'
    },
    {
      title: 'Journée d\'Inspiration 2',
      span: 'col-span-1 row-span-1',
      src: '/Journée d_inspiration 2/WhatsApp Image 2026-01-30 at 15.50.58 (3).jpeg',
      objectFit: 'cover'
    },
    {
      title: 'Journée d\'Inspiration 2',
      span: 'col-span-1 row-span-1',
      src: '/Journée d_inspiration 2/WhatsApp Image 2026-01-30 at 15.50.58 (5).jpeg',
      objectFit: 'cover'
    },
    {
      title: 'Journée d\'Inspiration 2',
      span: 'col-span-1 row-span-1',
      src: '/Journée d_inspiration 2/WhatsApp Image 2026-01-30 at 15.50.59.jpeg',
      objectFit: 'cover'
    },
    {
      title: 'Journée d\'Inspiration 2',
      span: 'col-span-1 row-span-2',
      src: '/Journée d_inspiration 2/WhatsApp Image 2026-01-30 at 15.50.57 (2).jpeg',
      objectFit: 'cover'
    },
    {
      title: 'Journée d\'Inspiration 2',
      span: 'col-span-1 row-span-1',
      src: '/Journée d_inspiration 2/WhatsApp Image 2026-01-30 at 15.50.58 (2).jpeg',
      objectFit: 'cover'
    },
    {
      title: 'Journée d\'Inspiration 2',
      span: 'col-span-1 row-span-1',
      src: '/Journée d_inspiration 2/WhatsApp Image 2026-01-30 at 15.50.57 (4).jpeg',
      objectFit: 'cover'
    },
  ];

  const stats = [
    { label: 'PARTICIPANTS', value: '170+', icon: Users },
    { label: 'INTERVENANTS', value: '10+', icon: Mic },
    { label: 'PARTENAIRES', value: '7', icon: Globe },
    
  ];

  const EventCard = ({ event, index }: { event: typeof events[0]; index: number }) => {
    const { ref, isVisible } = useScrollAnimation(0.3);
    const Icon = event.icon;

    return (
      <div
        ref={ref}
        className={`relative group transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        style={{ transitionDelay: `${index * 200}ms` }}
      >
        {/* Timeline dot */}
        <div className="absolute -left-4 top-0 w-8 h-8 rounded-full bg-secondary border border-border/50 flex items-center justify-center z-10 group-hover:border-muted-foreground transition-colors duration-300">
          <Icon className="w-3 h-3 text-muted-foreground group-hover:text-foreground transition-colors duration-300" />
        </div>

        {/* Content */}
        <div className="pl-8 pb-8 border-l border-border/30 group-hover:border-border/60 transition-colors duration-300">
          <p className="text-[10px] tracking-[0.2em] text-muted-foreground mb-1">{event.date}</p>
          <h4 className="text-foreground text-sm font-medium mb-1">{event.title}</h4>
          <p className="text-muted-foreground/80 text-xs flex items-center gap-1">
            <MapPin className="w-3 h-3" />
            {event.location}
          </p>

          {event.featured && (
            <button className="mt-3 px-6 py-2.5 bg-foreground text-background text-[10px] tracking-[0.15em] font-medium hover:bg-foreground/90 transition-colors duration-300 rounded-full">
              S'INSCRIRE
            </button>
          )}
        </div>
      </div>
    );
  };

  const GalleryImage = ({ item, index }: { item: typeof galleryImages[0]; index: number }) => {
    const { ref, isVisible } = useScrollAnimation(0.1);
    const objectFitClass = item.objectFit === 'contain' ? 'object-contain' : 'object-cover';
    const bgClass = item.objectFit === 'contain' ? 'bg-secondary' : '';

    return (
      <motion.div
        ref={ref}
        className={`${item.span} relative overflow-hidden group cursor-pointer rounded-lg h-full ${bgClass} ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          }`}
        style={{ transitionDelay: `${index * 100}ms` }}
        whileHover={{ y: -8 }}
        transition={{ duration: 0.3 }}
      >
        {/* Image - respecte les proportions pour les images verticales */}
        <motion.img
          src={item.src}
          alt={item.title}
          className={`absolute inset-0 w-full h-full ${objectFitClass}`}
          whileHover={{ scale: item.objectFit === 'contain' ? 1.05 : 1.1 }}
          transition={{ duration: 0.7 }}
        />

        {/* Hover overlay */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex items-end p-4"
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <motion.p
            className="text-xs text-white font-medium"
            initial={{ y: 20 }}
            whileHover={{ y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {item.title}
          </motion.p>
        </motion.div>

        {/* Border animation */}
        <motion.div
          className="absolute inset-0 border-2 border-transparent rounded-lg"
          whileHover={{ borderColor: 'hsl(var(--lime) / 0.5)' }}
          transition={{ duration: 0.5 }}
        />
      </motion.div>
    );
  };

  const StatCard = ({ stat, index }: { stat: typeof stats[0]; index: number }) => {
    const { ref, isVisible } = useScrollAnimation(0.3);
    const Icon = stat.icon;

    return (
      <div
        ref={ref}
        className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        style={{ transitionDelay: `${index * 150}ms` }}
      >
        <p className="text-[10px] tracking-[0.2em] text-muted-foreground mb-2">{stat.label}</p>
        <div className="flex items-center gap-2">
          <Icon className="w-4 h-4 text-muted-foreground" />
          <p className="text-3xl md:text-4xl font-display text-foreground tracking-tight">
            {stat.value}
          </p>
        </div>
      </div>
    );
  };

  return (
    <Layout>
      <div className="overflow-x-hidden">
        {/* Subtle background texture */}
        <div className="fixed inset-0 pointer-events-none opacity-30">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23888888' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }}
          />
        </div>

        {/* Hero Section */}
        <section className="relative min-h-[60vh] flex flex-col items-center justify-center pt-24 pb-16 px-6 overflow-hidden">
          {/* Background Image */}
          <div className="absolute inset-0 z-0">
            <img
              src="/TRAINING_SCIENCE.jpg"
              alt="Inspiration Background"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/60" />
          </div>

          <div className="relative z-10 text-center max-w-4xl mx-auto">
            {/* Main title */}
            <h1
              className={`font-display text-5xl md:text-6xl lg:text-7xl text-white tracking-wide mb-8 transition-all duration-1000 ${heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                }`}
            >
              JOURNÉES D'INSPIRATION
            </h1>

            {/* Subtitle */}
            <p
              className={`text-gray-200 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto transition-all duration-1000 delay-300 ${heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
            >
              Un espace d'échanges réguliers pour stimuler la réflexion collective et favoriser l'émergence d'idées novatrices
            </p>
          </div>
        </section>

        {/* Context Section */}
        <section className="py-20 px-6 lg:px-12 bg-background relative overflow-hidden">
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-[#b8e600]/5 blur-[100px] pointer-events-none" />

          <div className="max-w-4xl mx-auto relative z-10">
            <div className="mb-10 text-center">
              <p className="text-[10px] tracking-[0.3em] text-muted-foreground uppercase">
                CONTEXTE & ENJEUX
              </p>
            </div>

            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>
                Dans un contexte où les enjeux liés à l'eau, à l'environnement, au climat et aux secteurs 
                connexes (agroalimentaire, gestion des déchets, génie civil, etc.) deviennent de plus en plus 
                complexes et interconnectés, la transition vers des sociétés durables nécessite une collaboration 
                étroite entre le monde académique, les entreprises, les collectivités, les ONG et les centres de recherche.
              </p>
              <p>
                Parallèlement, les étudiants et jeunes professionnels ont besoin d'être exposés à des problématiques 
                réelles du terrain, à des innovations concrètes, mais aussi à des opportunités professionnelles 
                alignées sur l'évolution rapide du marché.
              </p>
              <p>
                L'Institut National de l'Eau (INE), engagé dans une dynamique de modernisation, d'innovation et 
                de rapprochement avec le monde professionnel, initie les <span className="text-lime font-medium">Journées d'Inspiration</span>, 
                un nouveau format de rencontres régulières mobilisant les différents acteurs autour de thématiques stratégiques.
              </p>
            </div>
          </div>
        </section>

        {/* Objectives Section */}
        <section className="py-20 px-6 lg:px-12 bg-background border-t border-border/30">
          <div className="max-w-6xl mx-auto">
            <div className="mb-16 text-center">
              <p className="text-[10px] tracking-[0.3em] text-muted-foreground uppercase mb-4">
                OBJECTIFS
              </p>
              <h2 className="font-display text-3xl md:text-4xl text-foreground">
                Notre mission
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="group">
                <div className="relative p-8 glass-card hover:glass-card-lime transition-all duration-500 h-full">
                  <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-[#b8e600]/0 group-hover:border-[#b8e600]/60 transition-all duration-500" />
                  <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-[#b8e600]/0 group-hover:border-[#b8e600]/60 transition-all duration-500" />
                  
                  <h3 className="text-xl font-medium text-foreground mb-4">
                    Créer un espace d'échanges
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Favoriser les rencontres régulières entre étudiants, chercheurs, entrepreneurs, industriels, 
                    décideurs publics et acteurs de la société civile
                  </p>
                </div>
              </div>

              <div className="group">
                <div className="relative p-8 glass-card hover:glass-card-lime transition-all duration-500 h-full">
                  <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-[#b8e600]/0 group-hover:border-[#b8e600]/60 transition-all duration-500" />
                  <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-[#b8e600]/0 group-hover:border-[#b8e600]/60 transition-all duration-500" />
                  
                  <h3 className="text-xl font-medium text-foreground mb-4">
                    Stimuler l'innovation
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Encourager la réflexion collective et favoriser l'émergence d'idées novatrices 
                    pour répondre aux défis environnementaux
                  </p>
                </div>
              </div>

              <div className="group">
                <div className="relative p-8 glass-card hover:glass-card-lime transition-all duration-500 h-full">
                  <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-[#b8e600]/0 group-hover:border-[#b8e600]/60 transition-all duration-500" />
                  <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-[#b8e600]/0 group-hover:border-[#b8e600]/60 transition-all duration-500" />
                  
                  <h3 className="text-xl font-medium text-foreground mb-4">
                    Renforcer l'employabilité
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Exposer les étudiants aux problématiques réelles du terrain et aux opportunités 
                    professionnelles du marché
                  </p>
                </div>
              </div>

              <div className="group">
                <div className="relative p-8 glass-card hover:glass-card-lime transition-all duration-500 h-full">
                  <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-[#b8e600]/0 group-hover:border-[#b8e600]/60 transition-all duration-500" />
                  <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-[#b8e600]/0 group-hover:border-[#b8e600]/60 transition-all duration-500" />
                  
                  <h3 className="text-xl font-medium text-foreground mb-4">
                    Faciliter la collaboration
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Créer des ponts entre le monde académique, les entreprises, les collectivités 
                    et les centres de recherche
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Event Timeline Section */}
        <section className="py-16 px-6 lg:px-12 border-t border-border/30">
          <div className="max-w-5xl mx-auto">
            <div className="mb-10">
              <h2
                className={`text-[10px] tracking-[0.3em] text-muted-foreground uppercase transition-all duration-700 ${heroVisible ? 'opacity-100' : 'opacity-0'
                  }`}
              >
                CHRONOLOGIE DES ÉVÉNEMENTS
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {events.map((event, index) => (
                <EventCard key={index} event={event} index={index} />
              ))}
            </div>
          </div>
        </section>

        {/* Wall of Inspiration Section */}
        <section className="py-16 px-6 lg:px-12 border-t border-border/30">
          <div className="max-w-6xl mx-auto">
            <div className="mb-10">
              <h2 className="text-[10px] tracking-[0.3em] text-muted-foreground uppercase">
                MUR D'INSPIRATION
              </h2>
            </div>

            {/* Masonry grid - hauteur augmentée pour couvrir verticalement */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 auto-rows-[200px] md:auto-rows-[250px]">
              {galleryImages.map((item, index) => (
                <GalleryImage key={index} item={item} index={index} />
              ))}
            </div>
          </div>
        </section>

        {/* Impact & Participants Section */}
        <section className="py-16 px-6 lg:px-12 border-t border-border/30">
          <div className="max-w-5xl mx-auto">
            <div className="mb-12">
              <h2 className="text-[10px] tracking-[0.3em] text-muted-foreground uppercase">
                IMPACT & PARTICIPANTS
              </h2>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
              {stats.map((stat, index) => (
                <StatCard key={index} stat={stat} index={index} />
              ))}
            </div>
          </div>
        </section>

      </div>
    </Layout>
  );
};

export default JourneesInspiration;
