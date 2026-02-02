import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Linkedin, Twitter, Facebook, Instagram } from 'lucide-react';

const Footer = () => {
  const quickLinks = [
    { label: "À propos", href: '/#about' },
    { label: 'Programmes', href: '/#programs' },
    { label: 'Vision LYFE', href: '/#lyfe' },
    { label: 'LYFE Innovation', href: '/lyfe-innovation' },
  ];

  const programs = [
    { label: 'PRIMI 2024', href: '/primi' },
    { label: "Journées d'Inspiration", href: '/journees-inspiration' },
    { label: "Journées d'Incubation", href: '/journees-incubation' },
  ];

  const socialLinks = [
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Instagram, href: '#', label: 'Instagram' },
  ];

  return (
    <footer className="relative w-full bg-background border-t border-border/30">
      {/* Background pattern */}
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

      <div className="relative z-10 w-full px-6 lg:px-12 py-12 lg:py-16">
        {/* Main footer content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-12">
          {/* Company info */}
          <div className="space-y-4">
            <Link to="/" className="inline-block">
              <h3 className="text-2xl font-bold text-foreground tracking-wider">AIE</h3>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Agence d'Innovation et d'Entrepreneuriat - Catalyseur de l'innovation et de l'entrepreneuriat en Afrique.
            </p>
            <div className="flex items-center gap-3 pt-2">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="w-9 h-9 rounded-full border border-border/50 flex items-center justify-center text-muted-foreground hover:text-lime hover:border-lime transition-all duration-300"
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-4 tracking-wide">Liens Rapides</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  {link.href.startsWith('/#') ? (
                    <a
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-lime transition-colors duration-300"
                    >
                      {link.label}
                    </a>
                  ) : (
                    <Link
                      to={link.href}
                      className="text-sm text-muted-foreground hover:text-lime transition-colors duration-300"
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-4 tracking-wide">Nos Programmes</h4>
            <ul className="space-y-3">
              {programs.map((program, index) => (
                <li key={index}>
                  <Link
                    to={program.href}
                    className="text-sm text-muted-foreground hover:text-lime transition-colors duration-300"
                  >
                    {program.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-4 tracking-wide">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-lime mt-0.5 flex-shrink-0" />
                <span className="text-sm text-muted-foreground">
                  Cotonou, Bénin
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-lime mt-0.5 flex-shrink-0" />
                <a
                  href="mailto:contact@lacceralylfe.com"
                  className="text-sm text-muted-foreground hover:text-lime transition-colors duration-300"
                >
                  contact@lacceralylfe.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-lime mt-0.5 flex-shrink-0" />
                <a
                  href="tel:+22900000000"
                  className="text-sm text-muted-foreground hover:text-lime transition-colors duration-300"
                >
                  +229 00 00 00 00
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-border to-transparent mb-8" />

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-lime" />
            <p className="text-xs text-muted-foreground">
              © {new Date().getFullYear()} AIE - Agence d'Innovation et d'Entrepreneuriat. Tous droits réservés.
            </p>
          </div>

          <div className="flex items-center gap-6">
            <a
              href="#"
              className="text-xs text-muted-foreground hover:text-lime transition-colors duration-300"
            >
              Politique de confidentialité
            </a>
            <a
              href="#"
              className="text-xs text-muted-foreground hover:text-lime transition-colors duration-300"
            >
              Conditions d'utilisation
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
