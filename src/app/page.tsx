"use client";

import { useEffect, useRef } from "react";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { HomePage } from "@/components/HomePage";
import VideoSlide from "@/components/VideoSlide";
import { slideData } from "@/data/slides";
import TextSlide from "@/components/TextSlide";
import { SoftwareSlide } from "@/components/SoftwareSlide";
import LanguageToggle from "@/components/LanguageToggle";

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Reset scroll position to top on page load
    window.scrollTo(0, 0);
    
    // Enable smooth scrolling after a brief delay to avoid interfering with initial position
    setTimeout(() => {
      document.documentElement.style.scrollBehavior = 'smooth';
    }, 100);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <LanguageProvider>
      <div ref={containerRef} className="relative">
        {/* Language Toggle */}
        <div className="fixed top-4 right-4 z-50">
          <LanguageToggle />
        </div>

        {/* Navigation Dots */}
        <div className="fixed right-6 top-1/2 transform -translate-y-1/2 z-40 flex flex-col gap-2">
          <button
            onClick={() => scrollToSection('home')}
            className="w-2 h-2 rounded-full bg-gray-300 hover:bg-gray-500 transition-all duration-300 hover:scale-125"
            aria-label="Home"
          />
          <button
            onClick={() => scrollToSection('text')}
            className="w-2 h-2 rounded-full bg-gray-300 hover:bg-gray-500 transition-all duration-300 hover:scale-125"
            aria-label="Text"
          />
          {slideData.map((_, index) => (
            <button
              key={index}
              onClick={() => scrollToSection(`slide-${index}`)}
              className="w-2 h-2 rounded-full bg-gray-300 hover:bg-gray-500 transition-all duration-300 hover:scale-125"
              aria-label={`Slide ${index + 1}`}
            />
          ))}
          <button
            onClick={() => scrollToSection('software')}
            className="w-2 h-2 rounded-full bg-gray-300 hover:bg-gray-500 transition-all duration-300 hover:scale-125"
            aria-label="Software"
          />
        </div>

        {/* Home Section */}
        <section id="home" className="relative min-h-screen">
          <HomePage onContinue={() => scrollToSection('text')} />
        </section>

        {/* Text Section */}
        <section id="text" className="relative min-h-screen">
          <TextSlide />
        </section>

        {/* Video Slides */}
        {slideData.map((slide, index) => (
          <section 
            key={`slide-${index}`} 
            id={`slide-${index}`} 
            className="relative min-h-screen"
          >
            <VideoSlide
              videos={slide.videos}
              subtitle={slide.subtitleKey}
              description={slide.descriptionKey}
              slideIndex={index}
            />
          </section>
        ))}

        {/* Software Section */}
        <section id="software" className="relative min-h-screen">
          <SoftwareSlide />
        </section>
      </div>
    </LanguageProvider>
  );
}
