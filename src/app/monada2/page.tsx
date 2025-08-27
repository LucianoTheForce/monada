"use client";

import { ConfigurableMonad } from "@/components/ConfigurableMonad";

export default function Monada2Page() {
  return (
    <div className="relative w-full h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black overflow-hidden">
      {/* Advanced Monad Configurator */}
      <ConfigurableMonad />
    </div>
  );
}