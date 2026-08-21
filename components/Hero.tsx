import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Download, Github, Linkedin, Mail, Instagram, Facebook, HandHeart, X, QrCode } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

// --- Komponen Typewriter Internal ---
const Typewriter: React.FC<{ 
  text: string; 
  delay?: number; 
  speed?: number; 
  className?: string;
  showCursor?: boolean;
  keepCursor?: boolean; 
}> = ({ text, delay = 0, speed = 50, className = "", showCursor = true, keepCursor = false }) => {
  const [displayedText, setDisplayedText] = useState('');
  const [started, setStarted] = useState(false);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    setDisplayedText('');
    setStarted(false);
    setIsDone(false);
  }, [text]);

  useEffect(() => {
    const startTimeout = setTimeout(() => {
      setStarted(true);
    }, delay);
    return () => clearTimeout(startTimeout);
  }, [delay, text]);

  useEffect(() => {
    if (!started) return;

    let currentIndex = 0;
    const interval = setInterval(() => {
      if (currentIndex < text.length) {
        setDisplayedText(text.substring(0, currentIndex + 1));
        currentIndex++;
      } else {
        setIsDone(true);
        clearInterval(interval);
      }
    }, speed);

    return () => clearInterval(interval);
  }, [started, text, speed]);

  return (
    <span className={className}>
      {displayedText}
      {showCursor && (!isDone || keepCursor) && (
        <span className="animate-pulse ml-1 inline-block bg-accent-cyan w-[2px] h-[1em] align-middle shadow-[0_0_8px_rgba(244,114,182,0.8)]"></span>
      )}
    </span>
  );
};

const Hero: React.FC = () => {
  const { t, language } = useLanguage();
  const [isDonateOpen, setIsDonateOpen] = useState(false);

  // URL gambar QRIS DANA
  const qrisImageUrl = "https://masrori.my.id/fto_tmi/qris-dana.png";

  const handleScrollToProjects = (e: React.MouseEvent) => {
    e.preventDefault();
    const element = document.getElementById('projects');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleDownloadCV = (e: React.MouseEvent) => {
    e.preventDefault();
    alert("Downloading CV... (Simulation)");
  };

  const socialLinks = {
    github: "https://github.com/Tomi-012",
    linkedin: "https://www.linkedin.com/in/ilham-bustomi-4a76633a1/",
    email: "mailto:contact@example.com",
    instagram: "https://www.instagram.com/_ilham_bustomi_/?hl=id",
    facebook: "https://www.facebook.com/ilham.bustomi.581"
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-12 items-center">
          
          {/* Mobile: Title + Code Block side by side */}
          <motion.div
            key={language}
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Mobile: Role + Title with code block on the side */}
            <div className="relative lg:block">
              {/* Mobile Code Block - Absolute positioned beside role and title */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="absolute right-1 -top-8 block lg:hidden z-10"
              >
                <div className="w-32 h-32 sm:w-36 sm:h-36 bg-gradient-to-tr from-accent-purple/10 to-dark-800 backdrop-blur-xl rounded-xl border border-accent-cyan/20 flex flex-col justify-center p-2 sm:p-2.5 shadow-[0_0_30px_rgba(244,114,182,0.3)] relative overflow-hidden">
                  {/* Kitsune Sigil Background */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none">
                    <svg viewBox="0 0 100 100" className="w-16 h-16 fill-accent-cyan">
                      <path d="M50 15 C30 15 20 35 20 50 C20 70 35 85 50 85 C65 85 80 70 80 50 C80 35 70 15 50 15 M35 40 L50 25 L65 40 M40 55 Q50 65 60 55" />
                    </svg>
                  </div>
                  
                  <div className="font-mono text-[5px] sm:text-[6px] text-accent-cyan mb-0.5 opacity-70">class Kitsune extends Shrine {`{`}</div>
                   <div className="font-mono text-[5px] sm:text-[6px] text-gray-300 ml-1 z-10 leading-relaxed">
                    <span className="text-accent-purple">constructor</span>() {`{`}<br/>
                    &nbsp;&nbsp;<span className="text-gray-500">{/* Initialize Miko */}</span><br/>
                    &nbsp;&nbsp;this.title = <span className="text-accent-gold">"Guuji"</span>;<br/>
                    &nbsp;&nbsp;this.element = <span className="text-accent-cyan">"Electro"</span>;<br/>
                    &nbsp;&nbsp;this.nature = <span className="text-green-400">"Kitsune"</span>;<br/>
                    {`}`}
                  </div>
                  <div className="font-mono text-[5px] sm:text-[6px] text-accent-cyan mt-0.5 opacity-70">{`}`}</div>
                </div>
              </motion.div>

              <div className="flex items-center space-x-2 mb-4 sm:mb-6">
                <span className="h-[1px] w-6 sm:w-8 bg-accent-cyan"></span>
                <span className="text-accent-cyan font-mono text-xs sm:text-sm tracking-widest uppercase">{t('hero.role')}</span>
              </div>

              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-7xl font-bold text-white mb-0 lg:mb-6 leading-tight pr-36 sm:pr-40 lg:pr-0">
                <Typewriter 
                  text={t('hero.title.1')} 
                  delay={500} 
                  speed={50} 
                  showCursor={false} 
                /> 
                <br/>
                
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-cyan via-white to-accent-purple drop-shadow-[0_0_10px_rgba(244,114,182,0.5)]">
                  <Typewriter 
                    text={t('hero.title.2')} 
                    delay={1200} 
                    speed={50} 
                  />
                </span>
              </h1>
            </div>
            <div className="text-gray-400 text-sm sm:text-base lg:text-lg mb-5 sm:mb-6 lg:mb-8 max-w-lg leading-relaxed mt-4 lg:mt-0">
              <Typewriter 
                text={t('hero.desc')} 
                delay={2500} 
                speed={30} 
                className="block"
                showCursor={true}
                keepCursor={true}
              />
            </div>
            
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 4.5, duration: 1 }} 
              className="flex flex-col sm:flex-row gap-3 sm:gap-4"
            >
              <button 
                onClick={handleScrollToProjects}
                className="group relative px-4 sm:px-6 py-2.5 sm:py-3 bg-white text-black text-sm sm:text-base font-bold rounded-none overflow-hidden hover:bg-accent-cyan transition-colors duration-300 flex items-center justify-center cursor-pointer shadow-[0_0_15px_rgba(255,255,255,0.3)] hover:shadow-[0_0_20px_rgba(244,114,182,0.6)]"
              >
                 <span className="relative z-10 flex items-center">
                   {t('hero.cta.projects')} <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform sm:w-[18px] sm:h-[18px]" />
                 </span>
              </button>
              
              <button 
                onClick={handleDownloadCV}
                className="px-4 sm:px-6 py-2.5 sm:py-3 border border-white/20 text-white text-sm sm:text-base hover:bg-white/10 transition-all flex items-center justify-center backdrop-blur-sm cursor-pointer hover:border-accent-cyan/50"
              >
                <Download size={16} className="mr-2 sm:w-[18px] sm:h-[18px]" /> {t('hero.cta.cv')}
              </button>
            </motion.div>

            <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               transition={{ delay: 4.7, duration: 1 }}
               className="mt-8 sm:mt-12 flex flex-wrap items-center gap-4 sm:gap-6"
            >
               <a href={socialLinks.github} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white hover:scale-110 transition-all transform hover:-translate-y-1">
                 <Github size={20} className="sm:w-6 sm:h-6" />
               </a>
               <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white hover:scale-110 transition-all transform hover:-translate-y-1">
                 <Linkedin size={20} className="sm:w-6 sm:h-6" />
               </a>
               <a href={socialLinks.instagram} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-pink-500 hover:scale-110 transition-all transform hover:-translate-y-1">
                 <Instagram size={20} className="sm:w-6 sm:h-6" />
               </a>
               <a href={socialLinks.facebook} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-blue-500 hover:scale-110 transition-all transform hover:-translate-y-1">
                 <Facebook size={20} className="sm:w-6 sm:h-6" />
               </a>
               <a href={socialLinks.email} className="text-gray-400 hover:text-white hover:scale-110 transition-all transform hover:-translate-y-1">
                 <Mail size={20} className="sm:w-6 sm:h-6" />
               </a>

               {/* Donate Button */}
               <button
                 onClick={() => setIsDonateOpen(true)}
                 className="flex items-center space-x-2 px-3.5 py-1.5 rounded-xl border border-accent-cyan/40 bg-accent-cyan/15 text-accent-cyan hover:bg-accent-cyan/30 hover:border-accent-cyan transition-all duration-300 hover:scale-105 shadow-[0_0_15px_rgba(244,114,182,0.25)] hover:shadow-[0_0_20px_rgba(244,114,182,0.5)] cursor-pointer group"
               >
                 <HandHeart size={18} className="text-accent-cyan group-hover:scale-110 transition-transform" />
                 <span className="text-sm font-semibold tracking-wide">{t('hero.donate')}</span>
               </button>
            </motion.div>
          </motion.div>

          {/* Desktop Code Block - Only visible on desktop */}
          <motion.div
             initial={{ opacity: 0, scale: 0.8 }}
             animate={{ opacity: 1, scale: 1 }}
             transition={{ duration: 0.8, delay: 0.2 }}
             className="relative hidden lg:block"
          >
            {/* Abstract Decorative Element - Yae Miko Theme (Sakura/Kitsune) */}
            <div className="relative w-full aspect-square max-w-[500px] mx-auto">
                {/* Outer Ring */}
                <div className="absolute inset-0 border-[2px] border-accent-cyan/30 rounded-full animate-[spin_20s_linear_infinite] shadow-[0_0_30px_rgba(244,114,182,0.2)]"></div>
                
                {/* Inner Ring with offset */}
                <div className="absolute inset-8 border border-accent-purple/50 rounded-full animate-[spin_15s_linear_infinite_reverse]"></div>

                {/* Rotating Sakura-like shapes */}
                <motion.div 
                    animate={{ rotate: 360 }} 
                    transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0"
                >
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-4 w-8 h-8 bg-accent-cyan rounded-full blur-xl opacity-50"></div>
                    <div className="absolute bottom-0 right-10 w-8 h-8 bg-accent-purple rounded-full blur-xl opacity-50"></div>
                    <div className="absolute bottom-0 left-10 w-8 h-8 bg-accent-cyan rounded-full blur-xl opacity-50"></div>
                </motion.div>

                {/* Center Code Block */}
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-72 h-72 bg-gradient-to-tr from-accent-purple/10 to-dark-800 backdrop-blur-xl rounded-2xl border border-accent-cyan/20 flex flex-col items-center justify-center p-8 shadow-[0_0_50px_rgba(244,114,182,0.3)] hover:scale-105 transition-transform duration-500 group">
                         {/* Kitsune Sigil Background */}
                        <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none">
                             <svg viewBox="0 0 100 100" className="w-48 h-48 fill-accent-cyan">
                                <path d="M50 15 C30 15 20 35 20 50 C20 70 35 85 50 85 C65 85 80 70 80 50 C80 35 70 15 50 15 M35 40 L50 25 L65 40 M40 55 Q50 65 60 55" />
                             </svg>
                        </div>

                        <div className="font-mono text-xs text-accent-cyan mb-2 self-start opacity-70">class Kitsune extends Shrine {`{`}</div>
                        <div className="font-mono text-sm text-gray-300 self-start ml-4 z-10">
                           <span className="text-accent-purple">constructor</span>() {`{`}<br/>
                           &nbsp;&nbsp;<span className="text-gray-500">{/* Initialize Miko */}</span><br/>
                           &nbsp;&nbsp;this.title = <span className="text-accent-gold">"Guuji Yae"</span>;<br/>
                           &nbsp;&nbsp;this.element = <span className="text-accent-cyan">"Electro"</span>;<br/>
                           &nbsp;&nbsp;this.nature = <span className="text-green-400">"Kitsune Saiguu"</span>;<br/>
                           {`}`}
                        </div>
                        <div className="font-mono text-xs text-accent-cyan mt-2 self-start opacity-70">{`}`}</div>
                    </div>
                </div>
            </div>
          </motion.div>

        </div>
      </div>

      {/* Donate QRIS DANA Modal */}
      <AnimatePresence>
        {isDonateOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsDonateOpen(false)}
              className="absolute inset-0 bg-dark-900/80 backdrop-blur-md"
            />

            {/* Modal Dialog */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", duration: 0.5, bounce: 0.3 }}
              className="relative w-full max-w-lg bg-dark-800/95 border border-accent-cyan/30 rounded-2xl p-6 sm:p-8 shadow-[0_0_50px_rgba(244,114,182,0.35)] overflow-hidden z-10"
            >
              {/* Glow Accent Effects */}
              <div className="absolute -top-20 -right-20 w-40 h-40 bg-accent-cyan/20 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-accent-purple/20 rounded-full blur-3xl pointer-events-none" />

              {/* Header */}
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <div className="flex items-center space-x-3">
                  <div className="p-2 rounded-xl bg-accent-cyan/20 border border-accent-cyan/30 text-accent-cyan">
                    <HandHeart size={22} />
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-white tracking-wide">
                      {t('donate.title')}
                    </h3>
                    <p className="text-xs text-accent-cyan font-mono">
                      QRIS / DANA Payment
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setIsDonateOpen(false)}
                  className="p-1.5 text-gray-400 hover:text-white rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Description */}
              <p className="text-xs sm:text-sm text-gray-300 my-4 leading-relaxed">
                {t('donate.desc')}
              </p>

              {/* QRIS Card */}
              <div className="bg-dark-900/80 border border-accent-purple/30 rounded-xl p-5 flex flex-col items-center text-center relative shadow-inner">
                {/* QR Header Badge */}
                <div className="flex items-center justify-between w-full mb-3 pb-2 border-b border-white/5">
                  <div className="flex items-center space-x-2 text-left">
                    <QrCode size={18} className="text-accent-cyan" />
                    <div>
                      <h4 className="text-sm font-bold text-white">{t('donate.qrisTitle')}</h4>
                      <p className="text-[10px] text-gray-400">Scan QR Code</p>
                    </div>
                  </div>
                  <span className="px-2 py-0.5 text-[10px] font-mono font-bold bg-[#118EEA]/20 text-[#118EEA] border border-[#118EEA]/40 rounded">
                    DANA
                  </span>
                </div>

                {/* QR Code Container with Protection */}
                <div 
                  className="relative p-3 bg-white rounded-xl shadow-lg my-2 flex items-center justify-center select-none"
                  onContextMenu={(e) => e.preventDefault()}
                >
                  <img
                    src={qrisImageUrl}
                    alt="QRIS DANA Mas Tomi"
                    draggable={false}
                    onContextMenu={(e) => e.preventDefault()}
                    className="w-52 h-52 sm:w-60 sm:h-60 object-contain rounded pointer-events-none select-none"
                  />
                  {/* Invisible Overlay to block inspect/drag/right-click */}
                  <div 
                    className="absolute inset-0 z-20" 
                    onContextMenu={(e) => e.preventDefault()} 
                  />
                </div>

                <p className="text-[11px] sm:text-xs text-gray-400 mt-2 max-w-xs leading-relaxed">
                  {t('donate.qrisDesc')}
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Hero;