import React, { useEffect, useRef } from "react";
import { CoffeeCupSVG } from "./CoffeeCupSVG";
import { Award, ShieldCheck, Flame, Sliders } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register ScrollTrigger safely 
gsap.registerPlugin(ScrollTrigger);

export const ProductShowcase: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Refs for the three cup variants in the pinned container
  const bottleEspressoRef = useRef<HTMLDivElement>(null);
  const bottleLatteRef = useRef<HTMLDivElement>(null);
  const bottleMochaRef = useRef<HTMLDivElement>(null);

  // Refs for background color slide-layer
  const bgLayerRef = useRef<HTMLDivElement>(null);

  // Text group panels refs
  const textSection1Ref = useRef<HTMLDivElement>(null);
  const textSection2Ref = useRef<HTMLDivElement>(null);
  const textSection3Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Create a master timeline linked to scrolling inside our container
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 1.2, // Smooth follow-through
          pin: true,  // Pins the viewport while scrolling
          anticipatePin: 1,
        },
      });

      // Initially, Latte and Mocha bottles are hidden and rotated out as entrance state
      gsap.set(bottleLatteRef.current, { opacity: 0, scale: 0.7, rotate: -25, y: 100 });
      gsap.set(bottleMochaRef.current, { opacity: 0, scale: 0.7, rotate: 25, y: 100 });

      // Build out the scroll timeline steps:
      
      // --- TRANSITION FROM SECTION 1 TO SECTION 2 ---
      // 1. Shift background color layer from Deep Espresso Black to rich roasted brown
      tl.to(bgLayerRef.current, {
        backgroundColor: "#1B120F", // warm roast transition
        duration: 1,
      }, 0);

      // 2. Hide Section 1 Text content, slide out
      tl.to(textSection1Ref.current, {
        opacity: 0,
        x: -120,
        filter: "blur(8px)",
        duration: 0.4,
      }, 0);

      // 3. Scale, rotate and fade out the Espresso Bottle
      tl.to(bottleEspressoRef.current, {
        opacity: 0,
        scale: 0.7,
        rotate: 35,
        y: -100,
        duration: 0.6,
      }, 0.1);

      // 4. Fade in and slide up Section 2 Latte Text
      tl.fromTo(textSection2Ref.current, {
        opacity: 0,
        x: 120,
        filter: "blur(8.5px)",
      }, {
        opacity: 1,
        x: 0,
        filter: "blur(0px)",
        duration: 0.5,
      }, 0.4);

      // 5. Scale, rotate and fade in the Latte Bottle
      tl.to(bottleLatteRef.current, {
        opacity: 1,
        scale: 1,
        rotate: 0,
        y: 0,
        duration: 0.7,
        ease: "power2.out",
      }, 0.4);


      // --- TRANSITION FROM SECTION 2 TO SECTION 3 ---
      // 1. Shift background to rich deepest cocoa mocha
      tl.to(bgLayerRef.current, {
        backgroundColor: "#0F0A07", // Deep charcoal espresso back transition
        duration: 1,
      }, 1);

      // 2. Hide Section 2 Text
      tl.to(textSection2Ref.current, {
        opacity: 0,
        x: 120,
        filter: "blur(8px)",
        duration: 0.4,
      }, 1);

      // 3. Hide Latte Bottle
      tl.to(bottleLatteRef.current, {
        opacity: 0,
        scale: 0.7,
        rotate: -35,
        y: -100,
        duration: 0.6,
      }, 1.1);

      // 4. Fade in Section 3 Mocha Text
      tl.fromTo(textSection3Ref.current, {
        opacity: 0,
        x: -120,
        filter: "blur(8.5px)",
      }, {
        opacity: 1,
        x: 0,
        filter: "blur(0px)",
        duration: 0.5,
      }, 1.4);

      // 5. Fade in and scale up the Cocoa Mocha Bottle
      tl.to(bottleMochaRef.current, {
        opacity: 1,
        scale: 1,
        rotate: 5,
        y: 0,
        duration: 0.7,
        ease: "power2.out",
      }, 1.4);

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      id="showcase"
      className="relative w-full h-[300vh] bg-[#0F0A07] select-none"
    >
      {/* Background container that is controlled by GSAP */}
      <div
        ref={bgLayerRef}
        className="absolute inset-0 w-full h-full bg-[#0F0A07] transition-colors duration-700 ease-out z-0"
      />

      {/* Decorative Floating ambient rings */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0 opacity-40">
        <div className="absolute top-[20%] left-[10%] w-[35rem] h-[35rem] rounded-full border border-[#D4A373]/5 max-w-full" />
        <div className="absolute bottom-[25%] right-[5%] w-[45rem] h-[45rem] rounded-full border border-[#F5EBE0]/5 max-w-full" />
      </div>

      {/* STICKY CANVAS WRAPPER - Locked for 3 screens height */}
      <div className="sticky top-0 w-full h-screen flex flex-col justify-center items-center z-10 overflow-hidden px-6 md:px-12">
        
        {/* Section Heading Label */}
        <div className="absolute top-12 left-1/2 -translate-x-1/2 text-center pb-8 z-20">
          <span className="font-mono text-[9px] tracking-[0.4em] text-[#D4A373] uppercase">
            Interactive Showcase
          </span>
          <h3 className="font-serif italic text-lg text-[#F5EBE0] tracking-widest mt-1">
            Signature Brews
          </h3>
        </div>

        <div className="w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 items-center gap-12 sm:gap-20 h-full py-16">
          
          {/* LEFT SIDE TEXT OR OVERLAYS */}
          <div className="lg:col-span-4 flex flex-col justify-center items-center lg:items-start text-center lg:text-left h-full z-20 order-2 lg:order-1 lg:min-h-[350px]">
            
            {/* PANEL 1: Espresso Details (Initially Visible) */}
            <div
              ref={textSection1Ref}
              className="absolute lg:relative w-full max-w-md px-4 flex flex-col gap-5"
            >
              <div className="inline-flex mx-auto lg:mx-0 w-10 h-10 items-center justify-center rounded-lg bg-[#D4A373]/10 border border-[#D4A373]/20 text-[#D4A373]">
                <Flame className="w-5 h-5" />
              </div>
              <h4 className="font-sans font-light text-[#D4A373] text-xs tracking-[0.3em] uppercase">
                Brew No. 01 • Pure Espresso
              </h4>
              <h3 className="font-serif font-bold text-[#F5EBE0] text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-tight uppercase">
                The Velvet <br /> <span className="italic font-light text-[#D4A373]">Extract</span>
              </h3>
              <p className="font-sans font-light text-xs sm:text-sm text-[#F5EBE0]/70 leading-relaxed tracking-wide">
                A masterpiece cooked natively. Twenty hours of cold pressure extraction removes bitter chemicals, rendering a sweet, full-bodied amber nectar.
              </p>
              <div className="flex items-center gap-4 text-[11px] font-mono tracking-wider text-[#D4A373]/90 mt-2">
                <span className="flex items-center gap-1">
                  <Award className="w-3.5 h-3.5" /> 100% Arabica
                </span>
                <span>•</span>
                <span>Zero Sugar Added</span>
              </div>
            </div>

            {/* PANEL 3: Mocha Details (Hidden, shows on Scroll Step 3) */}
            <div
              ref={textSection3Ref}
              className="absolute lg:relative w-full max-w-md px-4 flex flex-col gap-5 opacity-0"
              style={{ pointerEvents: "none" }}
            >
              <div className="inline-flex mx-auto lg:mx-0 w-10 h-10 items-center justify-center rounded-lg bg-[#D4A373]/10 border border-[#D4A373]/20 text-[#D4A373]">
                <Sliders className="w-5 h-5" />
              </div>
              <h4 className="font-sans font-light text-[#D4A373] text-xs tracking-[0.3em] uppercase">
                Brew No. 03 • Cacao Mocha
              </h4>
              <h3 className="font-serif font-bold text-[#F5EBE0] text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-tight uppercase">
                Forbidden <br /> <span className="italic font-light text-[#D4A373]">Mocha</span>
              </h3>
              <p className="font-sans font-light text-xs sm:text-sm text-[#F5EBE0]/70 leading-relaxed tracking-wide">
                Rich artisanal stone-ground organic Ecuadorian cocoa combined elegantly with cold brew concentrate and hazelnut cream. Pure sensory warmth.
              </p>
              <div className="flex items-center gap-4 text-[11px] font-mono tracking-wider text-[#D4A373]/90 mt-2">
                <span className="flex items-center gap-1">
                  <Flame className="w-3.5 h-3.5" /> Wild Cacao
                </span>
                <span>•</span>
                <span>Rich & Spicy</span>
              </div>
            </div>

          </div>

          {/* MIDDLE COLUMN: Pinned Rotating Bottles */}
          {/* CUSTOMIZATION REF: You can adjust the height, widths, scales of the centerpiece canvas here */}
          <div className="lg:col-span-4 flex justify-center items-center relative h-[380px] sm:h-[450px] lg:h-[550px] z-10 order-1 lg:order-2">
            
            {/* 1. ESPRESSO CUP */}
            <div
              ref={bottleEspressoRef}
              className="absolute w-[240px] h-[380px] sm:w-[280px] sm:h-[450px] lg:w-[325px] lg:h-[540px] flex items-center justify-center"
            >
              <CoffeeCupSVG variant="espresso" className="w-full h-full" />
            </div>

            {/* 2. LATTE CUP */}
            <div
              ref={bottleLatteRef}
              className="absolute w-[240px] h-[380px] sm:w-[280px] sm:h-[450px] lg:w-[325px] lg:h-[540px] flex items-center justify-center"
            >
              <CoffeeCupSVG variant="latte" className="w-full h-full" />
            </div>

            {/* 3. MOCHA CUP */}
            <div
              ref={bottleMochaRef}
              className="absolute w-[240px] h-[380px] sm:w-[280px] sm:h-[450px] lg:w-[325px] lg:h-[540px] flex items-center justify-center"
            >
              <CoffeeCupSVG variant="mocha" className="w-full h-full" />
            </div>
            
            {/* Ambient Background Spot Glow specific to centerpiece */}
            <div className="absolute w-[300px] h-[300px] bg-[#D4A373]/5 rounded-full blur-3xl pointer-events-none -z-10" />
          </div>

          {/* RIGHT SIDE TEXT: Holds Latte Details (Hidden initially, slides in from right on Scroll Step 2) */}
          <div className="lg:col-span-4 flex flex-col justify-center items-center lg:items-start text-center lg:text-left h-full z-20 order-3 lg:min-h-[350px]">
            
            {/* PANEL 2: Latte Details */}
            <div
              ref={textSection2Ref}
              className="absolute lg:relative w-full max-w-md px-4 flex flex-col gap-5 opacity-0"
              style={{ pointerEvents: "none" }}
            >
              <div className="inline-flex mx-auto lg:mx-0 w-10 h-10 items-center justify-center rounded-lg bg-[#D4A373]/10 border border-[#D4A373]/20 text-[#D4A373]">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h4 className="font-sans font-light text-[#D4A373] text-xs tracking-[0.3em] uppercase">
                Brew No. 02 • Sweet Latte
              </h4>
              <h3 className="font-serif font-bold text-[#F5EBE0] text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-tight uppercase">
                Sweet Latte <br /> <span className="italic font-light text-[#D4A373]">Harmony</span>
              </h3>
              <p className="font-sans font-light text-xs sm:text-sm text-[#F5EBE0]/70 leading-relaxed tracking-wide">
                Indulgent dates steeped directly into slow-filtered espresso. Folded with steamed organic milk and vanilla pods. Pure caramel velvet.
              </p>
              <div className="flex items-center gap-4 text-[11px] font-mono tracking-wider text-[#D4A373]/90 mt-2">
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" /> High Energy
                </span>
                <span>•</span>
                <span>Dattier Nectar</span>
              </div>
            </div>

          </div>

        </div>
        
        {/* Scroll Progress Tiny Dots on Mobile/Desktop */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-[#D4A373] duration-300 transition-all opacity-80" />
          <div className="w-1.5 h-1.5 rounded-full bg-[#D4A373]/20 duration-300 transition-all" />
          <div className="w-1.5 h-1.5 rounded-full bg-[#D4A373]/20 duration-300 transition-all" />
        </div>
      </div>
    </div>
  );
};
