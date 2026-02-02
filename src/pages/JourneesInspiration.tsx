import { useEffect, useRef, useState } from 'react';
import { Calendar, MapPin, Users, Mic, Globe } from 'lucide-react';
import { motion } from 'framer-motion';
import Layout from '../components/custom/Layout';

// Custom hook for scroll animations
const useScrollAnimation = (threshold = 0.2) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [threshold]);

  return { ref, isVisible };
};

const JourneesInspiration = () => {
  const [heroVisible, setHeroVisible] = useState(false);

  useEffect(() => {
    setHeroVisible(true);
  }, []);

  const events = [
    {
      date: 'OCT 2023',
      title: 'Digital Ethics & AI',
      location: 'Paris',
      icon: Calendar,
    },
    {
      date: 'MAR 2024',
      title: 'Sustainable Futures',
      location: 'Lyon',
      icon: Calendar,
    },
    {
      date: 'NOV 2024',
      title: 'Global Innovation Summit',
      location: 'Bordeaux',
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
    { label: 'PARTICIPANTS', value: '5,400+', icon: Users },
    { label: 'SPEAKERS', value: '320+', icon: Mic },
    { label: 'PARTNERS', value: '85+', icon: Globe },
    { label: 'GLOBAL REACH', value: '45+ COUNTRIES', icon: MapPin },
  ];

  const EventCard = ({ event, index }: { event: typeof events[0]; index: number }) => {
    const { ref, isVisible } = useScrollAnimation(0.3);
    const Icon = event.icon;
    
    return (
      <div
        ref={ref}
        className={`relative group transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
        style={{ transitionDelay: `${index * 200}ms` }}
      >
        {/* Timeline dot */}
        <div className="absolute -left-4 top-0 w-8 h-8 rounded-full bg-[#1a1a1a] border border-gray-700 flex items-center justify-center z-10 group-hover:border-gray-500 transition-colors duration-300">
          <Icon className="w-3 h-3 text-gray-500 group-hover:text-white transition-colors duration-300" />
        </div>
        
        {/* Content */}
        <div className="pl-8 pb-8 border-l border-gray-800 group-hover:border-gray-600 transition-colors duration-300">
          <p className="text-[10px] tracking-[0.2em] text-gray-500 mb-1">{event.date}</p>
          <h4 className="text-white text-sm font-medium mb-1">{event.title}</h4>
          <p className="text-gray-600 text-xs flex items-center gap-1">
            <MapPin className="w-3 h-3" />
            {event.location}
          </p>
          
          {event.featured && (
            <button className="mt-3 px-6 py-2.5 bg-white text-black text-[10px] tracking-[0.15em] font-medium hover:bg-gray-200 transition-colors duration-300 rounded-full">
              REGISTER NOW
            </button>
          )}
        </div>
      </div>
    );
  };

  const GalleryImage = ({ item, index }: { item: typeof galleryImages[0]; index: number }) => {
    const { ref, isVisible } = useScrollAnimation(0.1);
    const objectFitClass = item.objectFit === 'contain' ? 'object-contain' : 'object-cover';
    const bgClass = item.objectFit === 'contain' ? 'bg-black' : '';
    
    return (
      <motion.div
        ref={ref}
        className={`${item.span} relative overflow-hidden group cursor-pointer rounded-lg h-full ${bgClass} ${
          isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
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
          whileHover={{ borderColor: 'rgba(184, 230, 0, 0.5)' }}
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
        className={`transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
        style={{ transitionDelay: `${index * 150}ms` }}
      >
        <p className="text-[10px] tracking-[0.2em] text-gray-500 mb-2">{stat.label}</p>
        <div className="flex items-center gap-2">
          <Icon className="w-4 h-4 text-gray-600" />
          <p className="text-3xl md:text-4xl font-display text-white tracking-tight">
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
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.02'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex flex-col items-center justify-center pt-24 pb-16 px-6">
        <div className="text-center max-w-4xl mx-auto">
          {/* Main title */}
          <h1 
            className={`font-display text-5xl md:text-6xl lg:text-7xl text-white tracking-wide mb-8 transition-all duration-1000 ${
              heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
            }`}
          >
            JOURNÉES D'INSPIRATION
          </h1>
          
          {/* Subtitle */}
          <p 
            className={`text-gray-400 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto transition-all duration-1000 delay-300 ${
              heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            The essential bridge between academia and the professional world, forging futures through dialogue and discovery.
          </p>
        </div>
      </section>

      {/* Event Timeline Section */}
      <section className="py-16 px-6 lg:px-12 border-t border-white/5">
        <div className="max-w-5xl mx-auto">
          <div className="mb-10">
            <h2 
              className={`text-[10px] tracking-[0.3em] text-gray-500 uppercase transition-all duration-700 ${
                heroVisible ? 'opacity-100' : 'opacity-0'
              }`}
            >
              EVENT TIMELINE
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
      <section className="py-16 px-6 lg:px-12 border-t border-white/5">
        <div className="max-w-6xl mx-auto">
          <div className="mb-10">
            <h2 className="text-[10px] tracking-[0.3em] text-gray-500 uppercase">
              WALL OF INSPIRATION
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
      <section className="py-16 px-6 lg:px-12 border-t border-white/5">
        <div className="max-w-5xl mx-auto">
          <div className="mb-12">
            <h2 className="text-[10px] tracking-[0.3em] text-gray-500 uppercase">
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
