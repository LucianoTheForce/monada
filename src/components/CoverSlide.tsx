"use client";

import { motion } from "framer-motion";
import { InteractiveLogoHero } from "./InteractiveLogoHero";
import { useLanguage } from "@/contexts/LanguageContext";

export default function CoverSlide() {
  const { t } = useLanguage();

  return (
    <div className="relative w-full h-screen bg-white text-black overflow-hidden">
      {/* 3D Logo interativo como fundo */}
      <div className="absolute inset-0 flex items-center justify-center">
        <InteractiveLogoHero className="w-full h-full" />
      </div>

      {/* Conteúdo da primeira página sobre o logo */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h1 className="text-4xl md:text-7xl font-bold mb-4">
            {t("cover.title")}
          </h1>
          <p className="text-sm md:text-base opacity-60">
            {t("cover.subtitle")}
          </p>
        </motion.div>
      </div>
    </div>
  );
}
