import React from 'react';
import { motion } from 'framer-motion';
import { Terminal } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const About: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section id="about" className="py-20 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
        >
          <div>
            <div className="flex items-center mb-6">
              <span className="text-accent-cyan text-xl md:text-2xl font-bold mr-2">01.</span>
              <h2 className="text-3xl md:text-4xl font-bold text-white">{t('about.title')}</h2>
            </div>
            <div className="h-1 w-20 bg-accent-purple mb-8"></div>

            <div className="space-y-4 text-gray-400 leading-relaxed text-lg">
              <p>
                {t('about.p1')}
              </p>
              <p>
                {t('about.p2')}
              </p>
              <p>
                {t('about.tech')}
              </p>

              <ul className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-2 font-mono text-sm mt-4">
                {['JavaScript (ES6+)', 'TypeScript', 'React', 'Node.js', 'Next.js', 'Tailwind CSS'].map((item) => (
                  <li key={item} className="flex items-center text-gray-300">
                    <span className="text-accent-cyan mr-2">▹</span> {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="relative group mx-auto w-full max-w-[300px] md:max-w-[350px]">
            {/* Frame Decor */}
            <div className="absolute top-4 left-4 w-full h-full border-2 border-accent-cyan rounded-lg group-hover:top-2 group-hover:left-2 transition-all duration-300"></div>

            {/* Image Container */}
            <div className="relative bg-dark-800 rounded-lg overflow-hidden grayscale hover:grayscale-0 transition-all duration-500 aspect-square">
              <img src="/profil.JPG" alt="Profile" className="object-cover w-full h-full" />
              <div className="absolute inset-0 bg-accent-purple/20 mix-blend-multiply group-hover:bg-transparent transition-all"></div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
