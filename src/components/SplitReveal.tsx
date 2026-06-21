import React, { useEffect, useRef } from "react";
import { CoffeeCupSVG } from "./CoffeeCupSVG";
import { Coffee, Compass, Filter, Sparkles } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const SplitReveal: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const leftTextRef = useRef<HTMLDivElement>(null);
  const maskContainerRef = useRef<HTMLDivElement>(null);
  const revealImageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Text slide and reveal with vertical offset inside column
      gsap.fromTo(
        leftTextRef.current,
        { y: 80, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.5,
          ease: "power3.out",
          scrollTrigger: {
            trigger: leftTextRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // 2. CLIP-PATH REVEAL ANIMATION on scroll
      // Starts as a thin centered slit (or bottom-weighted polygon) and expands to full rectangle
      gsap.fromTo(
        maskContainerRef.current,
        {
          clipPath: "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)",
        },
        {
          clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
          duration: 1.8,
          ease: "power2.inOut",
          scrollTrigger: {
            trigger: maskContainerRef.current,
            start: "top 80%", // starts when the top of the container hits 80% viewport height
            end: "bottom 40%",
            scrub: 1, // linked smoothly to scroll progress!
          },
        }
      );

      // 3. PARALLAX EFFECT on inner image 
      // Image slightly moves in opposite direction of scroll inside the masked container
      gsap.fromTo(
        revealImageRef.current,
        { y: "-10%" },
        {
          y: "10%",
          ease: "none",
          scrollTrigger: {
            trigger: maskContainerRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="reveal"
      className="relative w-full py-28 md:py-36 bg-[#0F0A07] flex items-center justify-center overflow-hidden"
    >
      {/* Editorial Decorative Coordinates */}
      <div className="absolute top-12 left-12 hidden xl:block font-mono text-[9px] text-[#D4A373]/30 tracking-widest leading-loose">
        RECIPE PROFILE • COLD DRIP EXTRACT <br />
        NITRO REVEAL SEED No. 1918a
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          
          {/* Left Column: Premium editorial copy and technical criteria */}
          <div
            ref={leftTextRef}
            className="lg:col-span-6 flex flex-col justify-center items-start text-left relative z-10"
          >
            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-[#D4A373]/5 border border-[#D4A373]/20 font-mono text-[9px] tracking-[0.25em] text-[#D4A373] uppercase mb-6">
              <Compass className="w-3 h-3 animate-spin duration-10000" />
              <span>THE COFFEE ALCHEMY</span>
            </div>

            <h3 className="font-sans font-black text-4xl sm:text-5xl lg:text-6xl tracking-tight text-[#F5EBE0] leading-none mb-8 uppercase">
              CRAFTED FOR <br />
              <span className="font-serif italic text-transparent bg-clip-text bg-gradient-to-r from-[#D4A373] via-[#caa47c] to-[#F5EBE0] font-light lowercase">
                unbroken focus.
              </span>
            </h3>

            <p className="font-sans font-light text-sm sm:text-base text-[#F5EBE0]/75 leading-relaxed tracking-wide mb-8 max-w-xl">
              We sourced single-origin Arabica from high-elevation estates in Sidamo, Ethiopia and Mount Gayo, Sumatra. Slowly extracted drop-by-drop through premium ice-beds for over twenty hours.
            </p>

            {/* Split specifications with elegant outline markers */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full max-w-lg mt-4">
              <div className="flex items-start gap-3 border-l border-[#D4A373]/30 pl-4 py-1">
                <div className="text-[#D4A373] mt-1 shrink-0">
                  <Filter className="w-4 h-4" />
                </div>
                <div>
                  <h5 className="font-sans font-bold text-xs text-[#F5EBE0] tracking-wider uppercase">
                    TRIPLE COLD STEEPED
                  </h5>
                  <p className="font-sans text-[11px] text-[#F5EBE0]/50 leading-relaxed mt-1">
                    Eliminates all astringent chemicals, delivering a silky smooth sensory feeling.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 border-l border-[#D4A373]/30 pl-4 py-1">
                <div className="text-[#D4A373] mt-1 shrink-0">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <h5 className="font-sans font-bold text-xs text-[#F5EBE0] tracking-wider uppercase">
                    ACTIVE BOTANICAL ENERGISED
                  </h5>
                  <p className="font-sans text-[11px] text-[#F5EBE0]/50 leading-relaxed mt-1">
                    Stacked with natural L-Theanine and Lion's Mane mushroom for continuous cognitive flow.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-12 flex items-center gap-6">
              <div className="flex -space-x-3">
                <span className="w-9 h-9 rounded-full border border-[#0F0A07] bg-[#3B2314] flex items-center justify-center text-[10px] font-mono text-[#D4A373] font-bold">1</span>
                <span className="w-9 h-9 rounded-full border border-[#0F0A07] bg-[#211108] flex items-center justify-center text-[10px] font-mono text-[#D4A373] font-bold">2</span>
                <span className="w-9 h-9 rounded-full border border-[#0F0A07] bg-[#D4A373] flex items-center justify-center text-[10px] font-mono text-[#0F0A07] font-bold">3</span>
              </div>
              <p className="font-sans text-[11.5px] text-[#F5EBE0]/60 tracking-wider">
                Ranked <strong className="text-[#D4A373] font-medium">98/100 points</strong> by Specialty Brew Guild.
              </p>
            </div>
          </div>

          {/* Right Column: Parallax Image with clip-path mask reveal */}
          <div className="lg:col-span-6 relative w-full flex justify-center">
            
            {/* Pinned background light glow */}
            <div className="absolute top-[20%] right-[-10%] w-[300px] h-[300px] bg-[#D4A373]/10 rounded-full blur-[100px] pointer-events-none -z-10" />

            {/* Revealing Mask Outer Box */}
            <div
              ref={maskContainerRef}
              className="relative w-full max-w-[500px] aspect-[4/5] rounded-3xl overflow-hidden shadow-[0_30px_60px_rgba(0,0,0,0.65)] border border-[#D4A373]/25 bg-[#0F0A07]"
              style={{
                clipPath: "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)", // initial hidden state (revealed dynamically by GSAP)
              }}
            >
              {/* Dark overlay inside */}
              <div className="absolute inset-0 bg-[#0F0A07]/20 z-10 pointer-events-none mix-blend-multiply" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F0A07]/70 via-transparent to-transparent z-10 pointer-events-none" />

              {/* BARISTA LIFESTYLE IMAGE (Customizable placeholder) */}
              {/* CUSTOMIZATION REF: Change the Unsplash source URL below to your own high-end lifestyle picture */}
              <img
                ref={revealImageRef}
                src="https://images.unsplash.com/photo-1511920170033-f8396924c348?q=80&w=1000&auto=format&fit=crop"
                alt="Artisan Barista Slow Pour Process"
                className="absolute inset-0 w-full h-[120%] object-cover scale-105 pointer-events-none"
                referrerPolicy="no-referrer"
              />

              {/* Inline Badge Layer */}
              <div className="absolute bottom-8 left-8 right-8 z-20 flex justify-between items-end">
                <div className="text-left">
                  <span className="block font-mono text-[9px] tracking-widest text-[#D4A373] uppercase">
                    OUR PROCESS
                  </span>
                  <span className="block font-serif font-bold text-lg text-[#F5EBE0] tracking-wide mt-1 italic font-light">
                    Drip Chemistry
                  </span>
                </div>
                <div className="w-11 h-11 flex items-center justify-center rounded-full bg-[#D4A373] text-[#0F0A07] shadow-xl">
                  <Coffee className="w-4 h-4 text-[#0F0A07]" />
                </div>
              </div>
            </div>

            {/* Floating bottle mockup behind the image box as offset parallax decorative layer */}
            <div
              className="absolute -bottom-10 -right-4 w-40 h-[280px] hidden sm:block z-20 pointer-events-none drop-shadow-2xl"
              style={{
                transform: "translateY(15px) rotate(8deg)",
              }}
            >
              {/* Floating coffee bottle */}
              <CoffeeCupSVG variant="espresso" className="w-full h-full opacity-90 scale-90" />
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
