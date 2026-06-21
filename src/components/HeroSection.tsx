import React, { useEffect, useRef } from "react";
import { CoffeeCupSVG } from "./CoffeeCupSVG";
import { Coffee, ArrowDown, ChevronRight } from "lucide-react";
import gsap from "gsap";

export const HeroSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleLeftRef = useRef<HTMLSpanElement>(null);
  const titleRightRef = useRef<HTMLSpanElement>(null);
  const productRef = useRef<HTMLDivElement>(null);
  const textGroupRef = useRef<HTMLDivElement>(null);
  const buttonGroupRef = useRef<HTMLDivElement>(null);
  const bgGlowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Elegant entrance animation on mount
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

      // Ambient background glow expand
      tl.fromTo(
        bgGlowRef.current,
        { scale: 0.7, opacity: 0 },
        { scale: 1, opacity: 0.85, duration: 2.2 }
      );

      // Slide and rotate title letters apart
      tl.fromTo(
        titleLeftRef.current,
        { x: -120, opacity: 0, filter: "blur(12px)" },
        { x: 0, opacity: 1, filter: "blur(0px)", duration: 1.8 },
        0.3
      );

      tl.fromTo(
        titleRightRef.current,
        { x: 120, opacity: 0, filter: "blur(12px)" },
        { x: 0, opacity: 1, filter: "blur(0px)", duration: 1.8 },
        0.3
      );

      // Centered product bottle premium pop
      tl.fromTo(
        productRef.current,
        { y: 150, scale: 0.82, rotate: -8, opacity: 0, filter: "blur(8px)" },
        { y: 0, scale: 1, rotate: 0, opacity: 1, filter: "blur(0px)", duration: 2, ease: "elastic.out(1, 0.75)" },
        0.6
      );

      // Text groups (subheadline, metadata)
      const children = textGroupRef.current?.children;
      if (children) {
        tl.fromTo(
          Array.from(children),
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.15, duration: 1.2 },
          1.0
        );
      }

      // Buttons slide up
      tl.fromTo(
        buttonGroupRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 1 },
        1.4
      );

      // Subtle dynamic breath animation for centerpiece cup
      gsap.to(productRef.current, {
        y: -12,
        duration: 3,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleScrollDown = () => {
    const showcase = document.getElementById("showcase");
    if (showcase) {
      showcase.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      ref={containerRef}
      id="hero"
      className="relative min-h-screen w-full bg-[#0F0A07] flex flex-col justify-between items-center px-6 md:px-12 py-24 overflow-hidden"
    >
      {/* DECORATIVE CORNER FRAMES FROM THEME */}
      <div className="absolute top-28 left-8 w-6 h-6 border-t-2 border-l-2 border-[#D4A373]/40 z-20 pointer-events-none hidden md:block"></div>
      <div className="absolute bottom-12 right-8 w-6 h-6 border-b-2 border-r-2 border-[#D4A373]/40 z-20 pointer-events-none hidden md:block"></div>

      {/* ATMOSPHERIC BACKGROUND EFFECTS */}
      {/* Ambient Radial Color Glows (Customizable) */}
      <div
        ref={bgGlowRef}
        className="absolute inset-0 flex justify-center items-center pointer-events-none select-none z-0 animate-pulse duration-10000"
      >
        {/* Soft centered amber caramel light source */}
        <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-[#D4A373] rounded-full blur-[120px] opacity-15" />
        <div className="absolute bottom-[-5%] left-[-5%] w-[400px] h-[400px] bg-[#3D2B1F] rounded-full blur-[100px] opacity-35" />
        {/* Dark vignette */}
        <div className="absolute inset-0 bg-radial from-transparent to-[#0F0A07]/90" />
      </div>

      {/* Hero Content Top: Premium Brand Statement */}
      <div className="w-full max-w-7xl mx-auto flex justify-between items-center z-10 opacity-70">
        <div className="flex items-center gap-2 font-mono text-[9px] tracking-[0.3em] uppercase text-[#D4A373]">
          <Coffee className="w-3.5 h-3.5" />
          <span>EST. 2026</span>
          <span className="text-[#F5EBE0]/30">•</span>
          <span>ARTISANAL ROASTERY</span>
        </div>
        <div className="hidden sm:block font-mono text-[9px] tracking-[0.25em] uppercase text-[#F5EBE0]/50 text-right">
          ALTITUDE 1,800m <br /> Volcanic Bean Selection
        </div>
      </div>

      {/* Center Layout: Big editorial layers */}
      <div className="relative w-full max-w-7xl mx-auto flex flex-col items-center justify-center flex-grow z-10 py-8">
        {/* 1. Large Bold Split Headline */}
        <h1 className="absolute inset-0 flex flex-col justify-center items-center select-none pointer-events-none text-center leading-none text-[#F5EBE0] z-0">
          <span
            ref={titleLeftRef}
            className="block font-serif italic text-white text-[11vw] sm:text-[9vw] md:text-[8rem] xl:text-[10rem] tracking-[0.02em] font-light drop-shadow-2xl"
          >
            Coffee
          </span>
          <span
            ref={titleRightRef}
            className="block font-sans font-black text-[12vw] sm:text-[10vw] md:text-[9rem] xl:text-[11.5rem] tracking-[0.1em] text-transparent bg-clip-text bg-gradient-to-b from-[#D4A373] to-[#2D1D16]/40 uppercase opacity-95"
          >
            Lounge
          </span>
        </h1>

        {/* 2. Premium 3D Bottle Centerpiece */}
        {/* CUSTOMIZATION REF: You can substitute the CoffeeCupSVG component below with your own 
            product image by replacing `<CoffeeCupSVG ... />` with `<img src="/path/to/cup.png" className="..." />` */}
        <div
          ref={productRef}
          className="relative w-[300px] h-[480px] sm:w-[320px] sm:h-[510px] md:w-[340px] md:h-[550px] z-10 filter hover:scale-[1.03] transition-all duration-700 cursor-grab active:cursor-grabbing"
          title="Drag and Scroll to experience"
        >
          <CoffeeCupSVG variant="espresso" className="w-full h-full" />
        </div>

        {/* 3. Narrative Subheadings Overlay */}
        <div
          ref={textGroupRef}
          className="relative z-10 mt-6 text-center max-w-xl mx-auto px-4 pointer-events-auto"
        >
          <h2 className="font-sans font-light text-base sm:text-lg md:text-xl text-[#F5EBE0] tracking-[0.2em] uppercase">
            Aura Premium Dark Roast
          </h2>
          <p className="mt-3 font-sans font-light text-xs sm:text-sm text-[#F5EBE0]/60 leading-relaxed tracking-wider">
            Cold extract espresso carefully steeped for twenty hours. Infused with natural vanilla bean and organic active botanicals for a velvety, low-acid dark sensory flow.
          </p>
        </div>

        {/* 4. Action buttons */}
        <div
          ref={buttonGroupRef}
          className="relative z-10 mt-8 flex flex-wrap gap-4 justify-center"
        >
          <button
            onClick={() => {
              const el = document.getElementById("flavors");
              el?.scrollIntoView({ behavior: "smooth" });
            }}
            className="px-8 py-3.5 rounded-full bg-[#D4A373] hover:bg-[#caa47c] text-[#0F0A07] font-sans font-bold text-xs tracking-[0.25em] uppercase transition-all duration-300 hover:shadow-[0_0_25px_rgba(212,163,115,0.3)] cursor-pointer"
          >
            Explore Menu
          </button>
          
          <button
            onClick={() => {
              const el = document.getElementById("final-cta");
              el?.scrollIntoView({ behavior: "smooth" });
            }}
            className="flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#0F0A07]/85 border border-[#D4A373]/30 hover:border-[#D4A373] text-[#F5EBE0] font-sans text-xs tracking-[0.25em] uppercase hover:bg-[#2D1D16]/45 transition-all duration-300 cursor-pointer group"
          >
            Order Now
            <ChevronRight className="w-4 h-4 text-[#D4A373] group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>

      {/* Hero Foot: Scroll CTA */}
      <div className="w-full max-w-7xl mx-auto flex justify-between items-end z-10">
        {/* Craft info */}
        <div className="hidden md:block text-left text-[10px] font-mono tracking-widest text-[#D4A373]/80">
          <span className="text-[#F5EBE0]/40 mr-1">ORIGIN</span> ETHIOPIAN HIGHLANDS <br />
          <span className="text-[#F5EBE0]/40 mr-1">PROCESS</span> SLOW COLD DRIP (20H STEEP)
        </div>

        {/* Scroll down animated mouse */}
        <button
          onClick={handleScrollDown}
          className="mx-auto md:mx-0 flex flex-col items-center gap-2 text-center text-[10px] font-sans tracking-[0.3em] uppercase text-[#F5EBE0]/50 hover:text-[#D4A373] transition-colors group cursor-pointer"
        >
          <span className="block animate-bounce">
            <ArrowDown className="w-4 h-4 text-[#D4A373]" />
          </span>
          <span>Scroll to Brew</span>
        </button>

        {/* Volume info */}
        <div className="hidden md:block text-right text-[10px] font-mono tracking-widest text-[#D4A373]/80">
          <span className="text-[#F5EBE0]/40 mr-1">VOLUME</span> 11.5 FL OZ (340ML) <br />
          <span className="text-[#F5EBE0]/40 mr-1">ALCOHOL</span> 0.0% VOL FILTERED
        </div>
      </div>
    </section>
  );
};
