/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import Experience from "./components/Experience";
import Navbar from "./components/Navbar";
import { Phone, MessageCircle, Moon, Zap } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { WORKSHOP_DATA } from "./types";

export default function App() {
  const [loading, setLoading] = useState(true);
  const [accentMode, setAccentMode] = useState<"orange" | "red">("red");
  const [isLight, setIsLight] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("theme") === "light";
    }
    return false;
  });

  useEffect(() => {
    // Reveal site after a delay to simulate loading sequence
    const timer = setTimeout(() => setLoading(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isLight) {
      document.documentElement.classList.add("light");
      localStorage.setItem("theme", "light");
    } else {
      document.documentElement.classList.remove("light");
      localStorage.setItem("theme", "dark");
    }
  }, [isLight]);

  return (
    <main 
      className={`w-full h-screen relative transition-colors duration-1000 ${
        accentMode === "orange" ? "theme-orange" : "theme-red"
      } ${isLight ? "light" : ""}`}
    >
      <AnimatePresence>
        {loading && (
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[1000] bg-editorial-bg flex flex-col items-center justify-center"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="flex flex-col items-center"
            >
              <div className="w-px h-12 bg-accent mb-6" />
              <h1 className="font-serif italic text-4xl text-white mb-2 tracking-tighter">Hindustan</h1>
              <h2 className="font-sans font-black uppercase text-6xl tracking-tighter text-white">Motorcycle</h2>
              <div className="mt-8 flex items-center gap-4">
                <div className="w-48 h-[1px] bg-white/10 relative overflow-hidden">
                  <motion.div 
                    initial={{ x: "-100%" }}
                    animate={{ x: "100%" }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute inset-0 bg-accent"
                  />
                </div>
              </div>
              <p className="mt-4 text-[10px] uppercase tracking-[0.5em] text-gray-500 font-mono">Calibrating Precision</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="border-frame" />
      <Navbar setAccentMode={setAccentMode} accentMode={accentMode} isLight={isLight} setIsLight={setIsLight} />
      <Experience />
      
      {/* Accent Toggle (Moved to Side) */}
      <div className="fixed top-1/2 left-6 -translate-y-1/2 z-[100] flex flex-col gap-4">
        <button 
          onClick={() => setAccentMode("orange")}
          className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${accentMode === "orange" ? "bg-accent text-black scale-110" : "bg-white/5 text-gray-500 hover:bg-white/10"}`}
          title="Orange Accent"
        >
          <div className="w-4 h-4 rounded-full bg-[#F27D26]" />
        </button>
        <button 
          onClick={() => setAccentMode("red")}
          className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${accentMode === "red" ? "bg-accent text-black scale-110" : "bg-white/5 text-gray-500 hover:bg-white/10"}`}
          title="Red Accent"
        >
          <div className="w-4 h-4 rounded-full bg-[#DC2626]" />
        </button>
      </div>
    </main>
  );
}
