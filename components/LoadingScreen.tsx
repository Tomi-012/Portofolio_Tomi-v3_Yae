import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Terminal, Shield, Cpu } from 'lucide-react';

interface LoadingScreenProps {
  onComplete: () => void;
}

const loadingTexts = [
  "INITIALIZING KERNEL...",
  "LOADING ASSETS...",
  "DECRYPTING DATA...",
  "ESTABLISHING SECURE CONNECTION...",
  "SYSTEM READY."
];

const terminalMessages = [
  "handshake completed with 256-bit key",
  "fetching registry signatures",
  "verifying integrity of modules",
  "spawning worker thread",
  "syncing time with ntp.pool.org",
  "route added via gateway",
  "entropy pool warmed",
  "writing session token",
  "updating threat signatures",
  "allocating secure buffer",
  "GPU pipeline primed",
  "audit trail appended",
  "running health checks",
  "mirror sync finished",
  "compressing asset bundle",
  "checksum verified",
];

const logHosts = ["node-01", "edge-gw", "db-core", "auth-svc", "cache-02"];
const logLevels = ["INFO", "DEBUG", "TRACE", "NOTICE"];

const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [textIndex, setTextIndex] = useState(0);
  const [terminalLines, setTerminalLines] = useState<string[]>([]);
  const [isExiting, setIsExiting] = useState(false);

  const randomHex = (length = 6) => Math.random().toString(16).slice(2, 2 + length).toUpperCase();

  useEffect(() => {
    // Progress Bar Logic
    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + Math.random() * 5;
        if (next >= 100) {
          clearInterval(timer);
          return 100;
        }
        return next;
      });
    }, 100);

    // Text changing logic
    const textTimer = setInterval(() => {
      setTextIndex((prev) => (prev < loadingTexts.length - 1 ? prev + 1 : prev));
    }, 800);

    return () => {
      clearInterval(timer);
      clearInterval(textTimer);
    };
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      const timestamp = new Date().toISOString().split("T")[1].split(".")[0];
      const msg = terminalMessages[Math.floor(Math.random() * terminalMessages.length)];
      const host = logHosts[Math.floor(Math.random() * logHosts.length)];
      const level = logLevels[Math.floor(Math.random() * logLevels.length)];
      const line = `[${timestamp}] ${host} ${level} :: ${msg} :: ${randomHex(6)}:${randomHex(6)}`;

      setTerminalLines((prev) => {
        const next = [...prev, line];
        if (next.length > 70) next.shift();
        return next;
      });
    }, 140);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (progress === 100) {
      setIsExiting(true);
      const exitTimer = setTimeout(() => {
        onComplete();
      }, 600);
      return () => clearTimeout(exitTimer);
    }
  }, [progress, onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[9999] bg-[#050505] flex flex-col items-center justify-center overflow-hidden font-mono"
      exit={{ y: "-100%", transition: { duration: 0.8, ease: "easeInOut" } }}
    >
      {/* Background Grid faint effect */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,240,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,240,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px]"></div>
      {/* Animated terminal text backdrop */}
      <div className={`absolute inset-0 pointer-events-none overflow-hidden transition-opacity duration-500 ${isExiting ? 'opacity-0' : 'opacity-100'}`}>
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/60 to-black"></div>
        <div className="absolute inset-0 bg-[linear-gradient(rgba(16,185,129,0.05)_1px,transparent_1px)] bg-[size:100%_24px] mix-blend-screen opacity-15"></div>
        <div className="absolute inset-0 flex justify-start">
          <div className="relative w-full max-w-3xl h-full px-4 sm:px-10 py-10">
            <div className="absolute inset-0 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-b from-black via-black/30 to-black pointer-events-none" />
              <div className="absolute inset-0 bg-gradient-to-r from-black via-black/10 to-transparent pointer-events-none" />
              <div className="absolute inset-0 flex flex-col justify-end gap-[6px] text-[11px] sm:text-xs leading-5 text-green-400/55 drop-shadow-[0_0_4px_rgba(34,197,94,0.2)]">
                {terminalLines.slice(-60).map((line, idx) => (
                  <div key={idx} className="whitespace-nowrap opacity-80">
                    {line}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 w-full max-w-md px-6">
        {/* Main Icon Animation */}
        <div className="flex justify-center mb-12 relative">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            className="w-24 h-24 border-t-2 border-l-2 border-accent-cyan rounded-full absolute"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            className="w-20 h-20 border-b-2 border-r-2 border-accent-purple rounded-full absolute top-2"
          />
          <div className="w-24 h-24 flex items-center justify-center">
            <Terminal size={40} className="text-white animate-pulse" />
          </div>
        </div>

        {/* Terminal Text Area */}
        <div className="h-8 mb-4 flex items-center justify-start space-x-2 text-sm md:text-base">
            <span className="text-accent-purple">root@dev:~$</span>
            <span className="text-accent-cyan">
                {loadingTexts[textIndex]}
                <span className="animate-blink">_</span>
            </span>
        </div>

        {/* Progress Bar Container */}
        <div className="w-full h-2 bg-gray-900 rounded-full overflow-hidden border border-white/10 relative">
          <motion.div 
            className="h-full bg-accent-cyan shadow-[0_0_15px_rgba(0,240,255,0.5)]"
            initial={{ width: "0%" }}
            animate={{ width: `${progress}%` }}
          />
        </div>

        {/* Stats Row */}
        <div className="flex justify-between mt-2 text-xs text-gray-500 uppercase tracking-widest">
            <div className="flex items-center gap-2">
                <Cpu size={12} />
                <span>Mem: OK</span>
            </div>
            <div className="font-bold text-white">
                {Math.round(progress)}%
            </div>
            <div className="flex items-center gap-2">
                <Shield size={12} />
                <span>Secure</span>
            </div>
        </div>

        {/* Decorative Binary/Hex Stream at bottom */}
        <div className="absolute bottom-[-100px] left-0 w-full text-[10px] text-green-900/40 text-center select-none pointer-events-none break-all p-4">
             0F 2A 4C 99 1B ... SYSTEM BOOT SEQUENCE ... 00 11 01
        </div>
      </div>
    </motion.div>
  );
};

export default LoadingScreen;
