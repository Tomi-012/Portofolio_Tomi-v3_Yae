import React from 'react';
import { motion } from 'framer-motion';
import { Layout, Server, Settings } from 'lucide-react';
import { Skill } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

const skills: Skill[] = [
  { name: 'React', category: 'Frontend', level: 95 },
  { name: 'TypeScript', category: 'Frontend', level: 90 },
  { name: 'Tailwind CSS', category: 'Frontend', level: 95 },
  { name: 'Angular', category: 'Frontend', level: 80 },
  { name: 'Node.js', category: 'Backend', level: 85 },
  { name: 'Python', category: 'Backend', level: 80 },
  { name: 'Golang', category: 'Backend', level: 75 },
  { name: 'PostgreSQL', category: 'Backend', level: 75 },
  { name: 'SawitDB', category: 'Backend', level: 70 },
  { name: 'Docker', category: 'DevOps', level: 70 },
  { name: 'Git', category: 'Tools', level: 90 },
  { name: 'Figma', category: 'Tools', level: 80 },
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

const SkillCard: React.FC<{ skill: Skill }> = ({ skill }) => {
  return (
    <motion.div
      variants={itemVariants}
      className="bg-white/5 border border-white/5 p-3 sm:p-4 rounded-lg hover:border-accent-cyan/50 hover:bg-white/10 transition-all group relative"
    >
      {/* Tooltip */}
      <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-dark-900 border border-accent-cyan/30 text-accent-cyan text-xs font-mono px-3 py-1.5 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap shadow-[0_0_10px_rgba(0,240,255,0.2)] z-20">
        Level: {skill.level}%
        <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-dark-900 border-r border-b border-accent-cyan/30 rotate-45"></div>
      </div>

      <div className="flex justify-between items-center mb-2">
        <span className="font-mono text-sm sm:text-lg font-bold text-gray-200 group-hover:text-accent-cyan transition-colors">{skill.name}</span>
        <span className="text-[10px] sm:text-xs px-1.5 sm:px-2 py-0.5 sm:py-1 rounded bg-black/50 text-gray-400 border border-white/10">{skill.category}</span>
      </div>
      <div className="w-full bg-gray-800 h-1 sm:h-1.5 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${skill.level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
          className="h-full bg-gradient-to-r from-accent-cyan to-accent-purple"
        />
      </div>
    </motion.div>
  );
};

const Skills: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section id="skills" className="py-12 sm:py-16 md:py-20 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-10 sm:mb-12 md:mb-16"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4 flex items-center">
            <span className="text-accent-cyan mr-2">02.</span> {t('skills.title')}
          </h2>
          <div className="h-1 w-16 sm:w-20 bg-accent-purple"></div>
        </motion.div>

        <motion.div 
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true, margin: "-50px" }}
           transition={{ duration: 0.6 }}
           className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-8 sm:mb-12"
        >
            
            <div className="lg:col-span-1 bg-gradient-to-br from-gray-900 to-black p-5 sm:p-6 md:p-8 rounded-xl border border-white/10 hover:-translate-y-2 transition-transform duration-300">
                <Layout className="text-accent-cyan mb-3 sm:mb-4" size={32} />
                <h3 className="text-lg sm:text-xl font-bold mb-2">{t('skills.frontend.title')}</h3>
                <p className="text-gray-400 text-xs sm:text-sm mb-3 sm:mb-4">
                  {t('skills.frontend.desc')}
                </p>
                <div className="flex flex-wrap gap-1.5 sm:gap-2">
                   {['React', 'Vue', 'Angular', 'Next.js'].map(t => <span key={t} className="text-[10px] sm:text-xs border border-white/20 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded text-gray-300">{t}</span>)}
                </div>
            </div>

            <div className="lg:col-span-1 bg-gradient-to-br from-gray-900 to-black p-5 sm:p-6 md:p-8 rounded-xl border border-white/10 hover:-translate-y-2 transition-transform duration-300">
                <Server className="text-accent-purple mb-3 sm:mb-4" size={32} />
                <h3 className="text-lg sm:text-xl font-bold mb-2">{t('skills.backend.title')}</h3>
                <p className="text-gray-400 text-xs sm:text-sm mb-3 sm:mb-4">
                   {t('skills.backend.desc')}
                </p>
                <div className="flex flex-wrap gap-1.5 sm:gap-2">
                   {['Node.js', 'Golang', 'Python', 'SawitDB'].map(t => <span key={t} className="text-[10px] sm:text-xs border border-white/20 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded text-gray-300">{t}</span>)}
                </div>
            </div>

             <div className="lg:col-span-1 bg-gradient-to-br from-gray-900 to-black p-5 sm:p-6 md:p-8 rounded-xl border border-white/10 hover:-translate-y-2 transition-transform duration-300 sm:col-span-2 lg:col-span-1">
                <Settings className="text-green-400 mb-3 sm:mb-4" size={32} />
                <h3 className="text-lg sm:text-xl font-bold mb-2">{t('skills.devops.title')}</h3>
                <p className="text-gray-400 text-xs sm:text-sm mb-3 sm:mb-4">
                   {t('skills.devops.desc')}
                </p>
                <div className="flex flex-wrap gap-1.5 sm:gap-2">
                   {['Docker', 'Git', 'CI/CD'].map(t => <span key={t} className="text-[10px] sm:text-xs border border-white/20 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded text-gray-300">{t}</span>)}
                </div>
            </div>

        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="mt-8 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4"
        >
          {skills.map((skill) => (
            <SkillCard key={skill.name} skill={skill} />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;