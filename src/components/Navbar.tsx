import { Sun, Moon } from "lucide-react";
import { motion } from "motion/react";
import { WORKSHOP_DATA } from "../types";

interface NavbarProps {
  setAccentMode: (mode: "orange" | "red") => void;
  accentMode: "orange" | "red";
  isLight: boolean;
  setIsLight: (val: boolean) => void;
}

export default function Navbar({ setAccentMode, accentMode, isLight, setIsLight }: NavbarProps) {
  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 w-full z-50 p-12 flex justify-between items-start pointer-events-none"
    >
      <div className="flex flex-col gap-1 pointer-events-auto">
        <div className="flex items-center gap-2">
           <div className="w-2 h-2 bg-accent rounded-full animate-pulse" />
           <span className="text-[10px] uppercase tracking-[0.5em] font-bold opacity-60">Established 1998</span>
        </div>
        <h1 className="font-serif italic text-3xl tracking-tighter leading-none mt-2 dark:text-white light:text-black">
          {WORKSHOP_DATA.owner}'s
          <br />
          <span className="text-4xl not-italic font-sans uppercase font-black tracking-tighter text-editorial-text transition-colors">
            Motorcycle Studio
          </span>
        </h1>
      </div>

      <div className="flex gap-6 md:gap-12 items-center pointer-events-auto pt-4 translate-x-[-15px] md:translate-x-0">
        <button 
          onClick={() => setIsLight(!isLight)}
          className="w-12 h-12 rounded-full glass flex items-center justify-center hover:bg-white/10 transition-all group relative overflow-hidden"
          title={isLight ? "Dark Mode" : "Light Mode"}
        >
          <motion.div
            initial={false}
            animate={{ rotate: isLight ? 180 : 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 10 }}
          >
            {isLight ? (
              <Moon size={18} className="text-black group-hover:text-accent transition-colors" />
            ) : (
              <Sun size={18} className="text-white group-hover:text-accent transition-colors" />
            )}
          </motion.div>
          <div className="absolute inset-0 bg-accent/10 opacity-0 group-hover:opacity-100 transition-opacity" />
        </button>

        <div className="hidden md:flex gap-12 items-center">
          <a href="#" className="text-[10px] uppercase tracking-[0.3em] font-mono text-gray-500 hover:text-accent transition-colors">Archive</a>
          <a href="#" className="text-[10px] uppercase tracking-[0.3em] font-mono text-gray-500 hover:text-accent transition-colors">Curation</a>
        </div>
        
        <a href="#book" className="bg-accent text-black px-8 py-3 text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-white transition-all shadow-lg hover:shadow-accent/40 active:scale-95">
          Book Service
        </a>
      </div>
    </motion.nav>
  );
}
