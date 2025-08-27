"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";

export default function LanguageToggle() {
  const { language, toggleLanguage } = useLanguage();

  return (
    <motion.button
      onClick={toggleLanguage}
      className="fixed top-3 left-3 md:top-6 md:left-6 z-50 px-3 py-1.5 md:px-5 md:py-2.5 rounded-full
                 bg-white/15 backdrop-blur-xl border border-white/25
                 text-black font-medium
                 hover:bg-white/25 hover:border-white/35
                 transition-all duration-300 ease-out
                 shadow-[0_8px_32px_0_rgba(31,38,135,0.2)]
                 hover:shadow-[0_8px_32px_0_rgba(31,38,135,0.3)]
                 flex items-center gap-2 md:gap-3
                 before:absolute before:inset-0 before:rounded-full
                 before:bg-gradient-to-r before:from-white/10 before:to-transparent
                 before:opacity-50 before:pointer-events-none
                 overflow-hidden"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      <span
        className={`text-xs md:text-base font-bold ${language === "pt" ? "text-black" : "text-black/40"}`}
      >
        PT
      </span>
      <span className="text-white/50 font-light text-xs md:text-base">/</span>
      <span
        className={`text-xs md:text-base font-bold ${language === "en" ? "text-black" : "text-black/40"}`}
      >
        EN
      </span>
    </motion.button>
  );
}
