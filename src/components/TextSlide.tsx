"use client";

import { motion } from "framer-motion";
import CornerText from "./CornerText";
import { useLanguage } from "@/contexts/LanguageContext";

export default function TextSlide() {
  const { t } = useLanguage();

  return (
    <div className="slide relative min-h-screen flex items-start justify-center bg-black">
      {/* Main content container - brutalist minimalist design */}
      <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-16 py-12 md:py-20">
        {/* Title Block - Bold and stark */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="mb-24"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold text-white mb-2 md:mb-4">
            {t("text.title1")}
            <br />
            {t("text.title2")}
          </h2>
          <div className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-light text-white/60">
            {t("text.subtitle")}
          </div>
        </motion.div>

        {/* Main Content - Clean blocks */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="space-y-16"
        >
          {/* Description Block */}
          <div className="border-l-2 md:border-l-4 border-white pl-4 md:pl-8">
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl leading-relaxed text-white font-light">
              {t("text.mainDesc")}
            </p>
          </div>

          <div className="text-sm sm:text-base md:text-lg leading-relaxed text-white/60 font-light">
            {t("text.studyNote")}
          </div>

          {/* Alagoas Symbols Details */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 mt-6 md:mt-8">
            <div className="space-y-4">
              <div>
                <h5 className="text-base md:text-lg font-bold text-white mb-1">
                  {t("text.element1")}
                </h5>
                <p className="text-xs md:text-sm text-white/50">
                  {t("text.element1Desc")}
                </p>
              </div>
              <div>
                <h5 className="text-base md:text-lg font-bold text-white mb-1">
                  {t("text.element2")}
                </h5>
                <p className="text-xs md:text-sm text-white/50">
                  {t("text.element2Desc")}
                </p>
              </div>
              <div>
                <h5 className="text-base md:text-lg font-bold text-white mb-1">
                  {t("text.element3")}
                </h5>
                <p className="text-xs md:text-sm text-white/50">
                  {t("text.element3Desc")}
                </p>
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <h5 className="text-base md:text-lg font-bold text-white mb-1">
                  {t("text.element4")}
                </h5>
                <p className="text-xs md:text-sm text-white/50">
                  {t("text.element4Desc")}
                </p>
              </div>
              <div>
                <h5 className="text-base md:text-lg font-bold text-white mb-1">
                  {t("text.element5")}
                </h5>
                <p className="text-xs md:text-sm text-white/50">
                  {t("text.element5Desc")}
                </p>
              </div>
              <div>
                <h5 className="text-base md:text-lg font-bold text-white mb-1">
                  {t("text.element6")}
                </h5>
                <p className="text-xs md:text-sm text-white/50">
                  {t("text.element6Desc")}
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Journey Section - Geometric blocks */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-32"
        >
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-8 md:mb-16">
            {t("text.journeyTitle1")}
            <br />
            {t("text.journeyTitle2")}
          </h3>

          <div className="space-y-8">
            {/* Step 1 */}
            <div className="grid grid-cols-12 gap-4">
              <div className="col-span-2 md:col-span-1">
                <div className="text-2xl md:text-4xl font-bold text-white">
                  01
                </div>
              </div>
              <div className="col-span-10 md:col-span-11">
                <h4 className="text-lg md:text-xl font-bold text-white mb-2">
                  {t("text.step1")}
                </h4>
                <p className="text-sm md:text-base text-white/60">
                  {t("text.step1Desc")}
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="grid grid-cols-12 gap-4">
              <div className="col-span-2 md:col-span-1">
                <div className="text-2xl md:text-4xl font-bold text-white">
                  02
                </div>
              </div>
              <div className="col-span-10 md:col-span-11">
                <h4 className="text-lg md:text-xl font-bold text-white mb-2">
                  {t("text.step2")}
                </h4>
                <p className="text-sm md:text-base text-white/60">
                  {t("text.step2Desc")}
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="grid grid-cols-12 gap-4">
              <div className="col-span-2 md:col-span-1">
                <div className="text-2xl md:text-4xl font-bold text-white">
                  03
                </div>
              </div>
              <div className="col-span-10 md:col-span-11">
                <h4 className="text-lg md:text-xl font-bold text-white mb-2">
                  {t("text.step3")}
                </h4>
                <p className="text-sm md:text-base text-white/60 mb-4">
                  {t("text.step3Desc")}
                </p>
                <div className="space-y-2 pl-4 border-l-2 border-white/20">
                  <p className="text-sm md:text-base text-white/50">
                    {t("text.step3Detail1")}
                  </p>
                  <p className="text-sm md:text-base text-white/50">
                    {t("text.step3Detail2")}
                  </p>
                  <p className="text-sm md:text-base text-white/50">
                    {t("text.step3Detail3")}
                  </p>
                </div>
              </div>
            </div>

            {/* Step 4 */}
            <div className="grid grid-cols-12 gap-4">
              <div className="col-span-2 md:col-span-1">
                <div className="text-2xl md:text-4xl font-bold text-white">
                  04
                </div>
              </div>
              <div className="col-span-10 md:col-span-11">
                <h4 className="text-lg md:text-xl font-bold text-white mb-2">
                  {t("text.step4")}
                </h4>
                <p className="text-sm md:text-base text-white/60">
                  {t("text.step4Desc")}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
