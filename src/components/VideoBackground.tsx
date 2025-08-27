"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface VideoBackgroundProps {
  videoId: string;
  delay?: number;
}

export function VideoBackground({ videoId, delay = 0 }: VideoBackgroundProps) {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, delay * 1000);

    return () => clearTimeout(timer);
  }, [delay]);

  if (!isLoaded) return null;

  return (
    <motion.div
      className="fixed inset-0 z-0"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 2 }}
    >
      <iframe
        src={`https://player.vimeo.com/video/${videoId}?background=1&autoplay=1&loop=1&muted=1&quality=720p`}
        className="absolute inset-0 w-full h-full object-cover"
        style={{ border: "none" }}
        allow="autoplay; fullscreen"
        allowFullScreen
      />
      <div className="absolute inset-0 bg-black/50" />
    </motion.div>
  );
}