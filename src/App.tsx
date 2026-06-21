import React, { useEffect } from "react";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { ProductShowcase } from "./components/ProductShowcase";
import { FlavorCards } from "./components/FlavorCards";
import { SplitReveal } from "./components/SplitReveal";
import { GallerySection } from "./components/GallerySection";
import { FinalCTA } from "./components/FinalCTA";
import { GrainOverlay } from "./components/GrainOverlay";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function App() {
  useEffect(() => {
    // Globally register ScrollTrigger plugin
    gsap.registerPlugin(ScrollTrigger);

    // Refresh scroll triggers when everything loads to maintain correct viewport offsets
    window.addEventListener("load", () => {
      ScrollTrigger.refresh();
    });

    return () => {
      // Remove triggers on unmount for performance and clean hot reboots
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-[#0a0503] text-[#fbf6f0] selection:bg-[#dfb271] selection:text-[#120b06] antialiased overflow-x-hidden">
      {/* 1. Cinematic Organic Film Grain Dust Filter overlay */}
      <GrainOverlay />

      {/* 2. Glassmorphic Navigation Menu */}
      <Navbar />

      {/* 3. Hero Layer */}
      <HeroSection />

      {/* 4. Scroll-pinned Interactive Flavor Swapping Showcase */}
      <ProductShowcase />

      {/* 5. Glassmorphism Flavor Cards & Nutritional Profile specs */}
      <FlavorCards />

      {/* 6. Two-Column Split Mask / Clip-Path Reveal Section */}
      <SplitReveal />

      {/* 7. Vertically Scrolled Horizontal Lifestyle Gallery Stream */}
      <GallerySection />

      {/* 8. Modern Customizer checkout & Brand Testimony final CTA */}
      <FinalCTA />
    </div>
  );
}
