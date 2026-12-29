import React from 'react';
import { Mail, MessageCircle } from 'lucide-react';
import { Github, Linkedin, Twitter, Instagram, Facebook } from './BrandIcons';
import { useLanguage } from '../contexts/LanguageContext';

const CURRENT_YEAR = new Date().getFullYear();

const Footer: React.FC = () => {
  const { t } = useLanguage();

  const socialLinks = [
    { icon: Github, href: "https://github.com/Tomi-012", label: "Github" },
    { icon: Linkedin, href: "https://www.linkedin.com/in/ilham-bustomi-4a76633a1", label: "LinkedIn" },
    { icon: Instagram, href: "https://www.instagram.com/_ilham_bustomi_/?hl=id", label: "Instagram" },
    { icon: Facebook, href: "https://www.facebook.com/ilham.bustomi.581", label: "Facebook" },
    { icon: MessageCircle, href: "https://wa.me/6285123607725", label: "WhatsApp" },
    { icon: Twitter, href: "https://x.com/3150Ilham22579", label: "Twitter" },
    { icon: Mail, href: "mailto:contact@example.com", label: "Email" },
  ];

  return (
    <footer className="py-6 sm:py-8 text-center text-gray-500 text-xs sm:text-sm font-mono relative z-10 bg-dark-900 border-t border-white/5">
      <div className="flex justify-center space-x-4 sm:space-x-6 mb-3 sm:mb-4">
        {socialLinks.map((social) => (
          <a
            key={social.label}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-accent-cyan transition-colors transform hover:-translate-y-1"
            aria-label={social.label}
          >
            <social.icon size={18} className="sm:w-5 sm:h-5" />
          </a>
        ))}
      </div>
      <p className="mb-1 sm:mb-2 px-4">{t('footer.made')}</p>
      <p>&copy; {CURRENT_YEAR} {t('footer.copyright')}</p>
    </footer>
  );
};

export default Footer;