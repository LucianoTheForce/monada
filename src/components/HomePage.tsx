"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDown, Play, Pause } from "lucide-react";
import { Grid } from "./Grid";
import { AdvancedTextAnimation } from "./AdvancedTextAnimation";
import { ParallaxSection } from "./ParallaxSection";
import { MagneticElement } from "./MagneticElement";
import { CursorEffect } from "./CursorEffect";
import { HoverScramble } from "./HoverScramble";
import { DynamicText } from "./DynamicText";
import { InteractiveLogoHero } from "./InteractiveLogoHero";

interface HomePageProps {
  onContinue?: () => void;
}

export function HomePage({ onContinue }: HomePageProps) {
  const [cursorVariant, setCursorVariant] = useState("default");

  const dynamicPhrases = [
    "CREATIVE FORCE",
    "DIGITAL TEMPLE",
    "LIGHT INSTALLATION",
    "INTERACTIVE ART",
    "CULTURAL FUSION",
  ];

  return (
    <div className="relative w-full h-screen bg-white text-black overflow-hidden">
      <CursorEffect />
      
      {/* 3D Logo as fullscreen background */}
      <div className="absolute inset-0 flex items-center justify-center">
        <InteractiveLogoHero className="w-full h-full" />
      </div>

      {/* Content overlaid on top of the logo */}
      <div className="relative z-10 h-full flex flex-col">

        {/* Hero Content centered over logo */}
        <div className="flex-1 flex items-center justify-center px-8">
          <div className="text-center">
            {/* Main Title */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 1 }}
            >
              <h1 className="text-5xl md:text-8xl lg:text-9xl font-bold mb-4">
                <AdvancedTextAnimation type="letter" delay={0.5}>
                  DAY ZERO
                </AdvancedTextAnimation>
              </h1>
              <h2 className="text-3xl md:text-5xl lg:text-6xl mb-8 font-bebas">
                <AdvancedTextAnimation type="letter" delay={1}>
                  <span className="inline-block">
                    <span className="inline-block mr-2">T</span>
                    <span className="inline-block mr-2">E</span>
                    <span className="inline-block mr-2">M</span>
                    <span className="inline-block mr-2">P</span>
                    <span className="inline-block mr-2">L</span>
                    <span className="inline-block mr-2">O</span>
                    <span className="inline-block mr-8"></span>
                    <span className="inline-block mr-2">D</span>
                    <span className="inline-block mr-2">O</span>
                    <span className="inline-block mr-2">S</span>
                    <span className="inline-block mr-8"></span>
                    <span className="inline-block mr-2">M</span>
                    <span className="inline-block mr-2">I</span>
                    <span className="inline-block mr-2">L</span>
                    <span className="inline-block mr-2">A</span>
                    <span className="inline-block mr-2">G</span>
                    <span className="inline-block mr-2">R</span>
                    <span className="inline-block mr-2">E</span>
                    <span className="inline-block">S</span>
                  </span>
                </AdvancedTextAnimation>
              </h2>
            </motion.div>

            {/* Tagline */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2, duration: 1 }}
              className="mb-12"
            >
              <p className="text-sm md:text-base text-gray-600 font-mono uppercase tracking-widest">
                work in progress first studies by the force
              </p>
            </motion.div>

          </div>
        </div>

        {/* Scroll Indicator - At Bottom */}
        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3, duration: 0.8 }}
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="flex flex-col items-center space-y-2"
          >
            <span className="text-xs font-mono uppercase text-gray-600">Enter Experience</span>
            <ArrowDown className="w-4 h-4 text-gray-600" />
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}