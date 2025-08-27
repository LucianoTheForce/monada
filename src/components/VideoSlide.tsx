"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import CornerText from "./CornerText";
import { getVideoUrl } from "@/config/videoUrls";
import { useLanguage } from "@/contexts/LanguageContext";

interface VideoSlideProps {
  videos: string[];
  subtitle: string;
  description: string;
  slideIndex: number;
}

export default function VideoSlide({
  videos,
  subtitle,
  description,
  slideIndex,
}: VideoSlideProps) {
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const [videosLoaded, setVideosLoaded] = useState<boolean[]>([
    false,
    false,
    false,
    false,
  ]);
  const [loadingProgress, setLoadingProgress] = useState<number[]>([0, 0, 0, 0]);
  const [forceShow, setForceShow] = useState(false);
  const { ref, inView } = useInView({
    threshold: 0.5,
    triggerOnce: false,
  });
  const { t } = useLanguage();

  // Force show videos after 3 seconds if they haven't loaded
  useEffect(() => {
    const timer = setTimeout(() => {
      setForceShow(true);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    videoRefs.current.forEach((video, index) => {
      if (video) {
        if (inView) {
          // Ensure video is loaded before playing
          video.load();
          video.play().catch((err) => {
            console.log(`Video ${index} autoplay failed:`, err);
            // Try playing again after a small delay
            setTimeout(() => {
              video
                .play()
                .catch((e) =>
                  console.log(`Retry failed for video ${index}:`, e),
                );
            }, 500);
          });
        } else {
          video.pause();
        }
      }
    });
  }, [inView]);

  const handleVideoLoaded = (index: number) => {
    setVideosLoaded((prev) => {
      const newState = [...prev];
      newState[index] = true;
      return newState;
    });
    setLoadingProgress((prev) => {
      const newState = [...prev];
      newState[index] = 100;
      return newState;
    });
  };

  const handleVideoProgress = (index: number, e: any) => {
    const video = e.target as HTMLVideoElement;
    if (video.buffered.length > 0) {
      const bufferedEnd = video.buffered.end(video.buffered.length - 1);
      const duration = video.duration;
      if (duration > 0) {
        const progress = (bufferedEnd / duration) * 100;
        setLoadingProgress((prev) => {
          const newState = [...prev];
          newState[index] = Math.min(progress, 100);
          return newState;
        });
      }
    }
  };

  return (
    <div ref={ref} className="relative w-full h-screen overflow-hidden">
      {/* Corner texts */}
      <CornerText />

      {/* Video grid - Mobile optimized */}
      <div className="video-grid relative">
        {videos.map((videoSrc, index) => (
          <div key={index} className="video-container relative">
            {!videosLoaded[index] && !forceShow && (
              <div className="absolute inset-0 bg-black flex items-center justify-center">
                {/* Horizontal progress bar that fills the video area */}
                <div className="absolute inset-0 bg-black">
                  <div
                    className="h-full bg-white/10 transition-all duration-300 ease-out"
                    style={{ width: `${loadingProgress[index]}%` }}
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-white/50 text-xs font-mono">
                      {Math.round(loadingProgress[index])}%
                    </span>
                  </div>
                </div>
              </div>
            )}
            <video
              ref={(el) => {
                videoRefs.current[index] = el;
              }}
              src={getVideoUrl(videoSrc)}
              muted
              loop
              playsInline
              preload="auto"
              onLoadedData={() => handleVideoLoaded(index)}
              onProgress={(e) => handleVideoProgress(index, e)}
              onError={(e) => console.error(`Error loading video ${index}:`, e)}
              onCanPlay={() => {
                console.log(`Video ${index} can play`);
                handleVideoLoaded(index);
              }}
              className={`transition-opacity duration-500 ${
                videosLoaded[index] || forceShow ? "opacity-100" : "opacity-0"
              }`}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            >
              Your browser does not support the video tag.
            </video>
          </div>
        ))}
      </div>

      {/* Subtitle and description - Mobile optimized */}
      <motion.div
        className="subtitle-container md:bottom-3rem"
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <h2 className="text-sm md:text-base lg:text-xl">{subtitle}</h2>
        <p className="text-xs md:text-sm lg:text-base">{description}</p>
      </motion.div>
    </div>
  );
}
