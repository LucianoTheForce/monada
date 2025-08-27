"use client";

import { InteractiveLogoHero } from "@/components/InteractiveLogoHero";

export default function MonadaPage() {
  return (
    <div className="relative w-full h-screen bg-white overflow-hidden">
      {/* 3D Monad only - for embedding */}
      <div className="absolute inset-0 flex items-center justify-center">
        <InteractiveLogoHero className="w-full h-full" />
      </div>
    </div>
  );
}