"use client";

import { useLanguage } from "@/contexts/LanguageContext";

export default function CornerText() {
  const { t } = useLanguage();

  return (
    <>
      <div className="corner-text top-left">THE FORCE CONFIDENCIAL 2025</div>
      <div className="corner-text top-right">{t("corner.text")}</div>
      <div className="corner-text bottom-left">{t("corner.text")}</div>
      <div className="corner-text bottom-right">
        THE FORCE CONFIDENCIAL 2025
      </div>
    </>
  );
}
