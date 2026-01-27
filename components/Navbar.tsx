import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, Terminal, Sparkles, Globe, Code, Cpu, Command, Hash, Laptop } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';
import { useNavigate, useLocation } from 'react-router-dom';

// --- Yae Miko Chibi Component ---
const YaeMikoChibi: React.FC<{ isFixing: boolean }> = ({ isFixing }) => {
  return (
    <div className="relative w-16 h-16 flex items-center justify-center -mt-4">
      {/* Sakura Petals Ring */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
        className={`absolute w-14 h-14 border-[3px] border-dashed rounded-full ${isFixing ? 'border-accent-gold shadow-[0_0_20px_#fcd34d] scale-110' : 'border-accent-cyan/60'} opacity-80 flex items-center justify-center`}
      >
        {/* Sakura petals on ring */}
        {[0, 72, 144, 216, 288].map((deg) => (
            <div key={deg} className="absolute w-2 h-2 bg-accent-cyan rounded-full shadow-[0_0_5px_#f472b6]" style={{ transform: `rotate(${deg}deg) translate(26px)` }} />
        ))}
      </motion.div>

      {/* Character Body (SVG) - Yae Miko */}
      <motion.svg
        viewBox="0 0 100 100"
        className="w-12 h-12 relative z-10 drop-shadow-[0_0_5px_rgba(244,114,182,0.5)]"
        animate={isFixing ? { y: [0, -8, 0], scale: 1.1 } : { y: [0, -4, 0] }}
        transition={isFixing ? { duration: 0.3, repeat: Infinity } : { duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <defs>
            <linearGradient id="hairGradYae" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" style={{stopColor:'#fce7f3', stopOpacity:1}} />
                <stop offset="100%" style={{stopColor:'#f9a8d4', stopOpacity:1}} />
            </linearGradient>
            <linearGradient id="earGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" style={{stopColor:'#fce7f3', stopOpacity:1}} />
                <stop offset="70%" style={{stopColor:'#f472b6', stopOpacity:1}} />
            </linearGradient>
        </defs>

        {/* Fox Ears */}
        <path d="M20,35 L30,10 L40,30 Z" fill="url(#earGrad)" />
        <path d="M60,30 L70,10 L80,35 Z" fill="url(#earGrad)" />
        <path d="M25,30 L30,15 L35,28 Z" fill="#fce7f3" opacity="0.6" />
        <path d="M65,28 L70,15 L75,30 Z" fill="#fce7f3" opacity="0.6" />
        
        {/* Hair Back */}
        <path d="M25,40 Q50,20 75,40 L80,95 Q50,105 20,95 Z" fill="url(#hairGradYae)" />
        
        {/* Miko Outfit Body */}
        <path d="M25,60 L75,60 L85,100 L15,100 Z" fill="#fce7f3" />
        <path d="M25,60 L50,80 L75,60" fill="none" stroke="#f472b6" strokeWidth="2" />
        
        {/* Obi (Belt) with Kitsune emblem */}
        <rect x="30" y="75" width="40" height="12" fill="#a855f7" />
        <circle cx="50" cy="81" r="5" fill="#fcd34d" stroke="#f59e0b" strokeWidth="1" />
        <path d="M47,81 L50,78 L53,81 L50,84 Z" fill="#a855f7" />

        {/* Head */}
        <circle cx="50" cy="42" r="22" fill="#fef3c7" />
        
        {/* Hair Bangs - Pink gradient */}
        <path d="M28,42 Q28,22 50,20 Q72,22 72,42 L72,50 Q50,42 28,50 Z" fill="#f9a8d4" />
        <path d="M35,35 Q40,28 45,35" fill="#fce7f3" opacity="0.5" />
        <path d="M55,35 Q60,28 65,35" fill="#fce7f3" opacity="0.5" />
        
        {/* Hair Accessories - Kitsune ornaments */}
        <circle cx="30" cy="35" r="4" fill="#fcd34d" />
        <circle cx="70" cy="35" r="4" fill="#fcd34d" />

        {/* Eyes - Purple/Pink */}
        <ellipse cx="42" cy="44" rx="3" ry="4" fill={isFixing ? "#fcd34d" : "#a855f7"} className={isFixing ? "animate-pulse" : ""} />
        <ellipse cx="58" cy="44" rx="3" ry="4" fill={isFixing ? "#fcd34d" : "#a855f7"} className={isFixing ? "animate-pulse" : ""} />
        <circle cx="43" cy="43" r="1" fill="white" />
        <circle cx="59" cy="43" r="1" fill="white" />
        
        {/* Expression - Mischievous smile */}
        {isFixing ? (
             <path d="M44,52 Q50,56 56,52" fill="none" stroke="#ec4899" strokeWidth="1.5" />
        ) : (
             <path d="M45,51 Q50,54 55,51" fill="none" stroke="#ec4899" strokeWidth="1.5" />
        )}
        
        {/* Beauty mark */}
        <circle cx="38" cy="48" r="0.8" fill="#a855f7" />

      </motion.svg>

      {/* Kitsune Magic - Appears only when fixing */}
      <AnimatePresence>
        {isFixing && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute -right-4 -top-2 z-20"
          >
            {/* Sakura Burst Effect */}
            <motion.div
              animate={{ rotate: 360, scale: [1, 1.2, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
              className="w-10 h-10 relative"
            >
              {[0, 72, 144, 216, 288].map((deg, i) => (
                <motion.div
                  key={deg}
                  animate={{ opacity: [0.5, 1, 0.5], scale: [0.8, 1.2, 0.8] }}
                  transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.1 }}
                  className="absolute w-3 h-3 bg-accent-cyan rounded-full shadow-[0_0_10px_#f472b6]"
                  style={{ 
                    transform: `rotate(${deg}deg) translate(15px)`,
                    transformOrigin: 'center'
                  }}
                />
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// --- Helper untuk Teks Rusak (Glitch) ---
const GlitchText: React.FC<{ text: string }> = ({ text }) => {
  const chars = '✿❀❁✾🌸SAKURA';
  const [display, setDisplay] = useState(text);

  useEffect(() => {
    const interval = setInterval(() => {
      setDisplay(
        text.split('').map(() => chars[Math.floor(Math.random() * chars.length)]).join('')
      );
    }, 50);
    return () => clearInterval(interval);
  }, [text]);

  return (
    <span className="text-accent-gold font-bold tracking-widest animate-pulse shadow-[0_0_10px_rgba(251,191,36,0.8)]">
      {display}
    </span>
  );
};

// --- Helper untuk Scramble Normal ---
const ScrambleText: React.FC<{ text: string; delay?: number, className?: string }> = ({ text, delay = 0, className }) => {
  const [display, setDisplay] = useState('');
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  
  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | undefined;
    
    const timeout = setTimeout(() => {
      let iteration = 0;
      interval = setInterval(() => {
        setDisplay(
          text
            .split("")
            .map((letter, index) => {
              if (index < iteration) {
                return text[index];
              }
              return chars[Math.floor(Math.random() * chars.length)];
            })
            .join("")
        );
        if (iteration >= text.length) {
          clearInterval(interval);
        }
        iteration += 1 / 3;
      }, 30);
    }, delay * 1000);

    return () => {
      clearTimeout(timeout);
      clearInterval(interval);
    };
  }, [text, delay]);

  return <span className={className}>{display}</span>;
};

const Navbar: React.FC = () => {
  const { language, setLanguage, t } = useLanguage();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const langDisplay = language === 'ja' ? '日本' : language.toUpperCase();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  
  // State Navigasi
  const [hoveredLinkIndex, setHoveredLinkIndex] = useState<number | null>(null);
  
  // State untuk Logika Perbaikan (Fixing)
  const [fixingIndex, setFixingIndex] = useState<number | null>(null); 
  const [botTargetX, setBotTargetX] = useState<number>(0); 

  // State Mouse Tracking
  const [isNavHovered, setIsNavHovered] = useState(false);
  const [mouseX, setMouseX] = useState(0);

  // State untuk Icon Logo Berganti
  const logoIcons = [Terminal, Code, Cpu, Command, Hash, Laptop];
  const [currentIconIndex, setCurrentIconIndex] = useState(0);
  
  const navRef = useRef<HTMLElement>(null);
  
  // Audio ref untuk suara Yae Miko
  const araAraAudioRef = useRef<HTMLAudioElement | null>(null);
  
  // Initialize audio on mount
  useEffect(() => {
    araAraAudioRef.current = new Audio('/public/yae-miko-ara-ara.mp3');
    araAraAudioRef.current.volume = 0.5;
  }, []);
  
  // Function untuk play suara
  const playAraAra = () => {
    if (araAraAudioRef.current) {
      araAraAudioRef.current.currentTime = 0;
      araAraAudioRef.current.play().catch(() => {
        // Ignore autoplay errors
      });
    }
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Efek ganti icon setiap 3 detik
  useEffect(() => {
    const iconInterval = setInterval(() => {
      setCurrentIconIndex((prev) => (prev + 1) % logoIcons.length);
    }, 3000);
    return () => clearInterval(iconInterval);
  }, [logoIcons.length]);

  // Efek tutup dropdown ketika klik di luar
  useEffect(() => {
    const handleClickOutside = () => {
      if (isDropdownOpen) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isDropdownOpen]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (navRef.current && fixingIndex === null) {
      const rect = navRef.current.getBoundingClientRect();
      setMouseX(e.clientX - rect.left);
    }
  };

  const navigate = useNavigate();
  const location = useLocation();

  const handleClick = (e: React.MouseEvent<HTMLElement>, href: string, index: number, isRoute: boolean = false) => {
    e.preventDefault();
    setIsOpen(false);
    
    // Play Yae Miko "Ara ara~" sound
    playAraAra();
    
    const targetRect = e.currentTarget.getBoundingClientRect();
    const navRect = navRef.current?.getBoundingClientRect();
    
    if (navRect) {
      const targetCenter = (targetRect.left - navRect.left) + (targetRect.width / 2);
      setBotTargetX(targetCenter - 32);
    }

    setFixingIndex(index);

    if (isRoute) {
      // Navigate to different page
      navigate(href);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (href === '#top') {
      if (location.pathname !== '/') {
        navigate('/');
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      // If on blog page, go home first then scroll
      if (location.pathname !== '/') {
        navigate('/');
        setTimeout(() => {
          const element = document.querySelector(href);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
          }
        }, 100);
      } else {
        const element = document.querySelector(href);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }
    }

    setTimeout(() => {
      setFixingIndex(null);
    }, 1500);
  };

  const navItems = [
    { name: t('nav.about'), href: '#about', isRoute: false },
    { name: t('nav.skills'), href: '#skills', isRoute: false },
    { name: t('nav.projects'), href: '#projects', isRoute: false },
    { name: t('nav.blog'), href: '/blog', isRoute: true },
    { name: t('nav.contact'), href: '#contact', isRoute: false },
  ];

  const CurrentLogoIcon = logoIcons[currentIconIndex];

  return (
    <motion.nav 
      ref={navRef}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 100, damping: 20 }}
      onMouseEnter={() => setIsNavHovered(true)}
      onMouseLeave={() => setIsNavHovered(false)}
      onMouseMove={handleMouseMove}
      className={`fixed top-0 w-full z-50 transition-all duration-500 border-b border-transparent ${scrolled ? 'bg-dark-900/90 backdrop-blur-xl border-accent-purple/20 shadow-[0_10px_30px_-10px_rgba(124,58,237,0.2)]' : 'bg-transparent'}`}
    >
      {/* --- Yae Miko Character --- */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-visible">
        <motion.div
            className="absolute -bottom-1 flex flex-col items-center z-30"
            // Logika Animasi Gerak
            animate={
                fixingIndex !== null
                ? { x: botTargetX } 
                : isNavHovered 
                  ? { x: mouseX - 32 } 
                  : { x: ["5vw", "90vw", "5vw"] } 
            }
            transition={
                fixingIndex !== null
                ? { type: "spring", stiffness: 400, damping: 25 }
                : isNavHovered
                  ? { type: "spring", damping: 20, stiffness: 300, mass: 0.5 }
                  : { duration: 25, repeat: Infinity, ease: "linear" }
            }
        >
            <div className="relative group">
                {/* Speech Bubble */}
                <motion.div 
                    initial={{ opacity: 0, scale: 0, y: -10 }}
                    animate={{ 
                      opacity: (isNavHovered || fixingIndex !== null) ? 1 : 0, 
                      scale: (isNavHovered || fixingIndex !== null) ? 1 : 0, 
                      y: 0 
                    }}
                    className={`absolute bottom-full mb-4 left-1/2 -translate-x-1/2 border px-3 py-1 rounded-t-xl rounded-br-xl whitespace-nowrap shadow-lg z-40 text-[10px] font-bold ${fixingIndex !== null ? 'bg-dark-800 border-accent-gold text-accent-gold' : 'bg-dark-800 border-accent-cyan/50 text-accent-cyan'}`}
                >
                    {fixingIndex !== null ? "Ara ara~ ✿" : "Ufu fu~"}
                </motion.div>

                <div className="relative">
                     {/* Sakura Effects when fixing */}
                     {fixingIndex !== null && (
                        <motion.div 
                            animate={{ opacity: [0, 1, 0, 1], scale: [1, 1.5, 0.8, 1.2], rotate: [0, 180, 360] }}
                            transition={{ repeat: Infinity, duration: 0.5 }}
                            className="absolute -top-10 -right-8 text-accent-cyan z-50 drop-shadow-[0_0_15px_rgba(244,114,182,0.8)]"
                        >
                            <Sparkles size={36} fill="currentColor"/>
                        </motion.div>
                     )}
                    
                    {/* The Yae Miko Character */}
                    <YaeMikoChibi isFixing={fixingIndex !== null} />
                </div>
            </div>
        </motion.div>
      </div>

      {/* Decorative Top Line - Sakura Gradient */}
      <motion.div 
        initial={{ width: "0%" }}
        animate={{ width: "100%" }}
        transition={{ duration: 1.5, ease: "circOut" }}
        className="absolute top-0 left-0 h-[2px] bg-gradient-to-r from-transparent via-accent-cyan to-transparent shadow-[0_0_15px_#f472b6]"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo Area */}
          <div 
            className="flex-shrink-0 flex items-center space-x-3 cursor-pointer group" 
            onClick={(e) => handleClick(e, '#top', -1)} 
          >
            <div className="relative">
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className={`absolute inset-0 rounded-lg border border-dashed ${fixingIndex === -1 ? 'border-accent-gold' : 'border-accent-cyan/30'} transition-colors`}
              />
              <div className={`w-10 h-10 bg-dark-800 rounded-lg flex items-center justify-center border ${fixingIndex === -1 ? 'border-accent-gold' : 'border-white/10'} relative overflow-hidden group-hover:border-accent-cyan/50 transition-colors`}>
                 <div className={`absolute inset-0 ${fixingIndex === -1 ? 'bg-accent-gold/20' : 'bg-accent-purple/20'} translate-y-full group-hover:translate-y-0 transition-transform duration-300`}></div>
                 
                 {/* Icon Berganti-ganti */}
                 <motion.div
                    key={currentIconIndex}
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.5 }}
                    transition={{ duration: 0.3 }}
                    className="relative z-10"
                 >
                    <CurrentLogoIcon size={20} className={`${fixingIndex === -1 ? 'text-accent-gold animate-pulse' : 'text-accent-cyan'}`} />
                 </motion.div>

              </div>
            </div>

            <div className="flex flex-col justify-center">
              <span className="text-white font-mono font-bold tracking-tighter text-xl leading-none flex items-center">
                <span className="text-accent-purple mr-1">&gt;</span>
                {fixingIndex === -1 ? (
                    <GlitchText text="Mas.Tomi" />
                ) : (
                    <ScrambleText text="Mas.Tomi" delay={0.5} className="group-hover:text-accent-cyan transition-colors" />
                )}
                <motion.span 
                  animate={{ opacity: [0, 1, 0] }}
                  transition={{ repeat: Infinity, duration: 0.8 }}
                  className={`w-2 h-4 ${fixingIndex === -1 ? 'bg-accent-gold' : 'bg-accent-cyan'} ml-1 inline-block align-middle`}
                />
              </span>
            </div>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center">
            <div className="ml-10 flex items-baseline space-x-2">
              {navItems.map((item, index) => (
                <motion.a
                  key={item.name}
                  href={item.href}
                  onMouseEnter={() => setHoveredLinkIndex(index)}
                  onMouseLeave={() => setHoveredLinkIndex(null)}
                  onClick={(e) => handleClick(e, item.href, index, item.isRoute)}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ 
                    opacity: 1, 
                    y: 0,
                  }}
                  transition={{ delay: 0.8 + (index * 0.1), duration: 0.2 }}
                  className="relative px-4 py-2 group rounded-md transition-all duration-300 overflow-hidden"
                >
                  <span className={`relative z-10 flex items-center text-sm font-mono font-medium transition-colors duration-300 ${hoveredLinkIndex === index ? 'text-white' : 'text-gray-400'}`}>
                    
                    {/* Jika sedang diperbaiki (Disambar Petir), tampilkan Glitch Text */}
                    {fixingIndex === index ? (
                        <GlitchText text={item.name} />
                    ) : (
                        <>
                            <span className={`${hoveredLinkIndex === index ? 'text-accent-cyan' : 'text-accent-purple'} mr-1 inline-block w-4 text-center transition-all duration-300`}>
                    {hoveredLinkIndex === index ? '✿' : '<'}
                            </span>
                            {item.name}
                            <span className={`${hoveredLinkIndex === index ? 'text-accent-cyan' : 'text-accent-purple'} ml-1 inline-block w-6 text-center transition-all duration-300`}>
                            {hoveredLinkIndex === index ? '✿' : '>'}
                            </span>
                        </>
                    )}
                  </span>
                  
                  {/* Default hover line */}
                  {fixingIndex !== index && (
                      <span className="absolute bottom-0 left-0 w-full h-[1px] bg-accent-cyan scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
                  )}
                </motion.a>
              ))}
            </div>

            {/* Language Switcher */}
            <div className="ml-8 flex items-center relative">
              <div className="relative">
                <button
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="flex items-center space-x-2 font-mono text-sm border border-white/10 rounded-lg hover:border-accent-cyan/50 hover:shadow-[0_0_10px_rgba(192,132,252,0.3)] transition-all px-3 py-2 bg-dark-800/80 backdrop-blur-md"
                >
                  <Globe size={14} className="text-gray-400" />
                  <span className="text-accent-cyan font-bold">{langDisplay}</span>
                </button>

                {/* Dropdown Menu */}
                <AnimatePresence>
                  {isDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -10, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-full mt-2 right-0 w-32 bg-dark-800/95 backdrop-blur-md border border-white/10 rounded-lg shadow-xl z-50 overflow-hidden"
                    >
                      <div className="py-1">
                        <button
                          onClick={() => {
                            setLanguage('id');
                            setIsDropdownOpen(false);
                          }}
                          className={`w-full text-left px-4 py-2 font-mono text-sm transition-colors ${
                            language === 'id'
                              ? 'bg-accent-cyan/20 text-accent-cyan font-bold'
                              : 'text-gray-400 hover:text-white hover:bg-white/5'
                          }`}
                        >
                          Indonesia
                        </button>
                        <button
                          onClick={() => {
                            setLanguage('en');
                            setIsDropdownOpen(false);
                          }}
                          className={`w-full text-left px-4 py-2 font-mono text-sm transition-colors ${
                            language === 'en'
                              ? 'bg-accent-cyan/20 text-accent-cyan font-bold'
                              : 'text-gray-400 hover:text-white hover:bg-white/5'
                          }`}
                        >
                          English
                        </button>
                        <button
                          onClick={() => {
                            setLanguage('ja');
                            setIsDropdownOpen(false);
                          }}
                          className={`w-full text-left px-4 py-2 font-mono text-sm transition-colors ${
                            language === 'ja'
                              ? 'bg-accent-cyan/20 text-accent-cyan font-bold'
                              : 'text-gray-400 hover:text-white hover:bg-white/5'
                          }`}
                        >
                          日本語
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
          
          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-2">
             <div className="relative">
               <button
                 onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                 className="flex items-center space-x-2 font-mono text-sm border border-white/10 rounded-lg hover:border-accent-cyan/50 px-3 py-2 bg-dark-800/80 backdrop-blur-md"
                >
                  <Globe size={14} className="text-gray-400" />
                  <span className="text-accent-cyan font-bold">{langDisplay}</span>
                </button>

               {/* Mobile Dropdown Menu */}
               <AnimatePresence>
                 {isDropdownOpen && (
                   <motion.div
                     initial={{ opacity: 0, y: -10, scale: 0.95 }}
                     animate={{ opacity: 1, y: 0, scale: 1 }}
                     exit={{ opacity: 0, y: -10, scale: 0.95 }}
                     transition={{ duration: 0.2 }}
                     className="absolute top-full mt-2 right-0 w-32 bg-dark-800/95 backdrop-blur-md border border-white/10 rounded-lg shadow-xl z-50 overflow-hidden"
                   >
                     <div className="py-1">
                       <button
                         onClick={() => {
                           setLanguage('id');
                           setIsDropdownOpen(false);
                         }}
                         className={`w-full text-left px-4 py-2 font-mono text-sm transition-colors ${
                           language === 'id'
                             ? 'bg-accent-cyan/20 text-accent-cyan font-bold'
                             : 'text-gray-400 hover:text-white hover:bg-white/5'
                         }`}
                       >
                         🇮🇩 ID
                       </button>
                       <button
                         onClick={() => {
                           setLanguage('en');
                           setIsDropdownOpen(false);
                         }}
                         className={`w-full text-left px-4 py-2 font-mono text-sm transition-colors ${
                           language === 'en'
                             ? 'bg-accent-cyan/20 text-accent-cyan font-bold'
                             : 'text-gray-400 hover:text-white hover:bg-white/5'
                         }`}
                       >
                         🇬🇧 EN
                       </button>
                       <button
                         onClick={() => {
                           setLanguage('ja');
                           setIsDropdownOpen(false);
                         }}
                         className={`w-full text-left px-4 py-2 font-mono text-sm transition-colors ${
                           language === 'ja'
                             ? 'bg-accent-cyan/20 text-accent-cyan font-bold'
                             : 'text-gray-400 hover:text-white hover:bg-white/5'
                         }`}
                       >
                         🇯🇵 JP
                       </button>
                     </div>
                   </motion.div>
                 )}
               </AnimatePresence>
             </div>
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-300 hover:text-white p-2 relative group"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </motion.button>
          </div>
        </div>
      </div>

      <motion.div 
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 0.2, duration: 0.8, ease: "easeInOut" }}
        className="absolute bottom-0 left-0 w-full h-[1px] bg-white/10 origin-center"
      />
      
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-dark-900/95 backdrop-blur-xl border-b border-white/10 overflow-hidden relative"
          >
            <div className="px-4 pt-4 pb-6 space-y-2 relative z-10">
              {navItems.map((item, i) => (
                <motion.a
                  key={item.name}
                  href={item.href}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.1 }}
                  onClick={(e) => handleClick(e, item.href, i, item.isRoute)}
                  className="block px-4 py-3 rounded-md text-base font-mono text-gray-300 hover:text-white hover:bg-white/5 border border-transparent hover:border-accent-cyan/30 transition-all flex items-center justify-between group"
                >
                  <span className="flex items-center">
                    {fixingIndex === i ? (
                         <GlitchText text={item.name} />
                    ) : (
                        <>
                             <span className="text-accent-purple mr-2 group-hover:text-accent-cyan transition-colors">&lt;</span>
                             {item.name}
                             <span className="text-accent-purple ml-2 group-hover:text-accent-cyan transition-colors">&gt;</span>
                        </>
                    )}
                   
                  </span>
                  <Sparkles size={16} className={`opacity-0 group-hover:opacity-100 animate-spin ${fixingIndex === i ? 'text-accent-gold opacity-100' : 'text-accent-cyan'}`} />
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;