"use client";
import React, { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { getVideoUrl } from "@/config/videoUrls";
import { useLanguage } from "@/contexts/LanguageContext";

export function SoftwareSlide() {
  const { t } = useLanguage();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [ref, inView] = useInView({
    threshold: 0.5,
    triggerOnce: false,
  });

  useEffect(() => {
    if (videoRef.current) {
      if (inView) {
        videoRef.current.play().catch(console.error);
      } else {
        videoRef.current.pause();
      }
    }
  }, [inView]);

  return (
    <section
      ref={ref}
      className="relative flex h-screen w-full snap-start items-center justify-center overflow-hidden bg-black"
    >
      {/* Fullscreen background video - Hide on small mobile for performance */}
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover opacity-60 hidden sm:block"
        src={getVideoUrl("videofinal.mp4")}
        autoPlay={false}
        muted
        loop
        playsInline
        preload="auto"
      />

      {/* Mobile fallback background */}
      <div className="absolute inset-0 bg-black sm:hidden" />

      {/* Content overlay */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 md:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          {/* Main title */}
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black uppercase tracking-tight text-white">
            {t("software.title")}
          </h2>

          {/* Subtitle */}
          <div className="mx-auto max-w-4xl space-y-4">
            <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold uppercase text-white">
              {t("software.subtitle")}
            </p>

            <div className="h-px w-full bg-white opacity-20" />

            <p className="text-base sm:text-lg md:text-xl font-medium leading-relaxed text-white">
              {t("software.text1")}
            </p>

            <p className="text-base sm:text-lg md:text-xl font-medium leading-relaxed text-white">
              {t("software.text2")}
            </p>
          </div>

          {/* Features grid */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mx-auto mt-8 md:mt-12 grid max-w-5xl grid-cols-1 gap-4 md:gap-6 sm:grid-cols-2 md:grid-cols-3"
          >
            <div className="border border-white border-opacity-30 bg-black bg-opacity-50 p-4 md:p-6 backdrop-blur-sm">
              <h3 className="mb-2 text-base md:text-lg font-bold uppercase text-white">
                LIGHT PATTERNS
              </h3>
              <p className="text-xs md:text-sm text-white opacity-80">
                {t("software.text3")}
              </p>
            </div>

            <div className="border border-white border-opacity-30 bg-black bg-opacity-50 p-4 md:p-6 backdrop-blur-sm">
              <h3 className="mb-2 text-base md:text-lg font-bold uppercase text-white">
                SOUND SYNC
              </h3>
              <p className="text-xs md:text-sm text-white opacity-80">
                {t("software.text4")}
              </p>
            </div>

            <div className="border border-white border-opacity-30 bg-black bg-opacity-50 p-4 md:p-6 backdrop-blur-sm sm:col-span-2 md:col-span-1">
              <h3 className="mb-2 text-base md:text-lg font-bold uppercase text-white">
                EQUIPMENT CONTROL
              </h3>
              <p className="text-xs md:text-sm text-white opacity-80">
                {t("software.text5")}
              </p>
            </div>
          </motion.div>

          {/* Status indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-8 md:mt-12 inline-flex items-center space-x-3"
          >
            <span className="relative flex h-3 w-3">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-75"></span>
              <span className="relative inline-flex h-3 w-3 rounded-full bg-white"></span>
            </span>
            <span className="text-xs sm:text-sm font-medium uppercase tracking-wider text-white">
              {t("software.text6")}
            </span>
          </motion.div>
        </motion.div>
      </div>

      {/* Corner text - Hide on mobile */}
      <div className="absolute bottom-8 right-8 text-right hidden md:block">
        <p className="text-xs font-medium uppercase tracking-wider text-white opacity-50">
          {t("software.creator")}
        </p>
        <p className="text-xs font-medium text-white opacity-50">2024</p>
      </div>
    </section>
  );
}
