import React, { useEffect, useRef } from "react";
import { CoffeeCupSVG } from "./CoffeeCupSVG";
import { Coffee, Flame, CupSoda, Percent } from "lucide-react";
import gsap from "gsap";

export const FlavorCards: React.FC = () => {
  const headingRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Beautiful stagger scroll entrance using simple ScrollTrigger
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headingRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          scrollTrigger: {
            trigger: headingRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );

      const cards = gridRef.current?.querySelectorAll(".flavor-card");
      if (cards) {
        gsap.fromTo(
          Array.from(cards),
          { opacity: 0, y: 60, scale: 0.95 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            stagger: 0.15,
            duration: 1.4,
            ease: "power3.out",
            scrollTrigger: {
              trigger: gridRef.current,
              start: "top 80%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }
    }, gridRef);

    return () => ctx.revert();
  }, []);

  const flavors = [
    {
      id: "espresso",
      variant: "espresso" as const,
      name: "Amber Espresso",
      tagline: "Bold & Uncompromised",
      caffeine: "160mg",
      intensity: "5/5",
      notes: "Dark chocolate, burnt plum, toasted walnut",
      icon: <Flame className="w-5 h-5 text-[#D4A373]" />,
      accent: "from-[#2A1D16] to-[#0F0A07]/90",
      borderColor: "hover:border-[#D4A373]/40",
      accentGlow: "rgba(212,163,115,0.15)",
    },
    {
      id: "latte",
      variant: "latte" as const,
      name: "Caramel Latte",
      tagline: "Creamy & Indulgent",
      caffeine: "110mg",
      intensity: "3/5",
      notes: "Whipped caramel, salted dates, vanilla bean",
      icon: <Coffee className="w-5 h-5 text-[#D4A373]" />,
      accent: "from-[#241712] to-[#0F0A07]/90",
      borderColor: "hover:border-[#D4A373]/40",
      accentGlow: "rgba(212,163,115,0.15)",
    },
    {
      id: "mocha",
      variant: "mocha" as const,
      name: "Velvet Mocha",
      tagline: "Rich & Bitter-Sweet",
      caffeine: "125mg",
      intensity: "4/5",
      notes: "Spiced cacao, hazelnut butter, dark espresso",
      icon: <Percent className="w-5 h-5 text-[#D4A373]" />,
      accent: "from-[#1D120D] to-[#0F0A07]/90",
      borderColor: "hover:border-[#D4A373]/40",
      accentGlow: "rgba(212,163,115,0.15)",
    },
    {
      id: "coldbrew",
      variant: "coldbrew" as const,
      name: "Nitro Cold Brew",
      tagline: "Crisp & Chilled",
      caffeine: "210mg",
      intensity: "4.5/5",
      notes: "Stonefruit, black tea, velvet foam cascade",
      icon: <CupSoda className="w-5 h-5 text-[#D4A373]" />,
      accent: "from-[#121A20] to-[#0F0A07]/90",
      borderColor: "hover:border-[#D4A373]/40",
      accentGlow: "rgba(212,163,115,0.15)",
    },
  ];

  return (
    <section
      id="flavors"
      className="relative w-full py-28 md:py-36 bg-[#0F0A07] overflow-hidden"
    >
      {/* Dynamic Background Circle light spots */}
      <div className="absolute top-[20%] left-[-10%] w-[35vw] h-[35vw] rounded-full bg-[#D4A373]/5 blur-[120px]" />
      <div className="absolute bottom-[20%] right-[-10%] w-[35vw] h-[35vw] rounded-full bg-[#D4A373]/5 blur-[120px]" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header Block with editorial vertical styling */}
        <div ref={headingRef} className="flex flex-col md:flex-row md:items-end justify-between mb-16 md:mb-24 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D4A373]/5 border border-[#D4A373]/20 font-mono text-[9px] tracking-[0.25em] text-[#D4A373] uppercase mb-4">
              <Coffee className="w-3 h-3" />
              <span>THE COLLECTION</span>
            </div>
            <h2 className="font-sans font-black text-4xl sm:text-5xl md:text-6xl tracking-tight text-[#F5EBE0] uppercase leading-[1.05]">
              FLAVORS & <br />{" "}
              <span className="font-serif italic text-transparent bg-clip-text bg-gradient-to-r from-[#D4A373] via-[#D4A373]/80 to-[#F5EBE0]/70 font-light lowercase">
                nutritional art.
              </span>
            </h2>
          </div>
          <p className="max-w-sm font-sans font-light text-xs sm:text-sm text-[#F5EBE0]/60 leading-relaxed tracking-wide mb-1">
            Carefully calibrated natural ingredients, zero artificial preservatives, and premium botanicals crafted for daily mental clarity and rich physical rejuvenation.
          </p>
        </div>

        {/* Dynamic Cards Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8"
        >
          {flavors.map((flavor) => (
            <div
              key={flavor.id}
              className={`flavor-card group relative overflow-hidden rounded-2xl bg-gradient-to-b ${flavor.accent} border border-[#F5EBE0]/10 ${flavor.borderColor} p-6 pb-8 transition-all duration-500 ease-out hover:-translate-y-3 cursor-pointer`}
              style={{
                boxShadow: "0 20px 40px -15px rgba(0,0,0,0.5)",
              }}
              onMouseEnter={(e) => {
                const glowElement = e.currentTarget.querySelector(".hover-glow");
                if (glowElement) {
                   gsap.to(glowElement, { opacity: 0.85, scale: 1.1, duration: 0.6 });
                }
              }}
              onMouseLeave={(e) => {
                const glowElement = e.currentTarget.querySelector(".hover-glow");
                if (glowElement) {
                   gsap.to(glowElement, { opacity: 0, scale: 0.8, duration: 0.6 });
                }
              }}
              id={`flavor-card-${flavor.id}`}
            >
              {/* Dynamic light bubble active on mouseenter */}
              <div
                className="hover-glow absolute -inset-24 rounded-full blur-[65px] opacity-0 transition-all pointer-events-none -z-10"
                style={{
                  background: `radial-gradient(circle, ${flavor.accentGlow} 0%, transparent 70%)`,
                }}
              />

              {/* Card Header Info */}
              <div className="flex justify-between items-start mb-6">
                <div className="w-10 h-10 flex items-center justify-center rounded-xl bg-[#F5EBE0]/5 border border-[#F5EBE0]/10">
                  {flavor.icon}
                </div>
                <div className="text-right font-mono text-[9px] tracking-widest text-[#F5EBE0]/40">
                  EST • 61B <br /> CORE RECIPE
                </div>
              </div>

              {/* Middle Layer - 3D Floating Can SVG container */}
              <div className="relative h-[250px] w-full flex justify-center items-center my-6 overflow-visible">
                {/* Visual shadow block below container */}
                <div className="absolute bottom-2 w-28 h-4 bg-black/45 rounded-full blur-md opacity-70 group-hover:scale-95 duration-500 transition-all" />
                
                <div className="relative w-[130px] h-[220px] transition-all duration-700 ease-out group-hover:scale-110 group-hover:-translate-y-4 group-hover:rotate-6">
                  {/* Floating Steam particle */}
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-8 h-8 opacity-0 group-hover:opacity-60 transition-opacity duration-1000 -z-10">
                    <svg viewBox="0 0 100 100" className="w-full h-full text-white fill-none stroke-current" strokeWidth="2">
                      <path d="M50,100 C40,75 60,50 50,25 C40,0 60,-25 50,-50" strokeDasharray="3 3"/>
                    </svg>
                  </div>
                  <CoffeeCupSVG variant={flavor.variant} className="w-full h-full drop-shadow-[0_15px_15px_rgba(0,0,0,0.65)]" />
                </div>
              </div>

              {/* Title and stats */}
              <div className="mt-8 flex flex-col gap-1.5 border-t border-[#F5EBE0]/5 pt-5">
                <span className="font-mono text-[9px] tracking-[0.2em] text-[#D4A373] uppercase">
                  {flavor.tagline}
                </span>
                <h4 className="font-sans font-bold text-[#F5EBE0] text-xl tracking-wide group-hover:text-[#D4A373] transition-colors duration-300">
                  {flavor.name}
                </h4>
                
                {/* Interactive expandable stats */}
                <div className="mt-3 grid grid-cols-2 gap-3 text-[10px] font-mono tracking-widest text-[#F5EBE0]/50 border-t border-[#F5EBE0]/5 pt-3">
                  <div>
                    <span className="block text-[#F5EBE0]/30 text-[9px]">CAFFEINE</span>
                    <span className="text-[#F5EBE0] font-medium">{flavor.caffeine}</span>
                  </div>
                  <div>
                    <span className="block text-[#F5EBE0]/30 text-[9px]">INTENSITY</span>
                    <span className="text-[#F5EBE0] font-medium">{flavor.intensity}</span>
                  </div>
                </div>

                <div className="mt-3 text-[10px] font-sans font-light leading-relaxed text-[#F5EBE0]/60 tracking-wide line-clamp-2">
                  <span className="font-mono text-[#D4A373]/70 text-[9px] block uppercase tracking-[0.15em] mb-0.5">NOTES:</span>
                  {flavor.notes}
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
