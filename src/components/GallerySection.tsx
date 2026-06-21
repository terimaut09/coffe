import React, { useEffect, useRef } from "react";
import { ArrowLeftRight, Coffee, Camera, Sparkles } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const GallerySection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollTrackRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Pin the section and translate the horizontal track dynamically
      const trackWidth = scrollTrackRef.current?.scrollWidth || 0;
      const windowWidth = window.innerWidth;
      const amountToScroll = trackWidth - windowWidth + 120; // offset spacing

      if (amountToScroll > 0) {
        gsap.to(scrollTrackRef.current, {
          x: () => -amountToScroll,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: () => `+=${amountToScroll}`, // scroll-length proportional to track length
            scrub: 1,
            pin: true,
            invalidateOnRefresh: true,
          },
        });
      }

      // Staggered title intro in viewport view
      gsap.fromTo(
        headingRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          scrollTrigger: {
            trigger: headingRef.current,
            start: "top 90%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const galleryItems = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1507133750040-4a8f57021571?q=80&w=900&auto=format&fit=crop",
      title: "SLOW STEEPED LIQUID",
      category: "DRIP EXTRACTION",
      desc: "Slow gravity filter extracting botanical compounds over 20 hrs.",
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=900&auto=format&fit=crop",
      title: "AMBER SELECTION BEANS",
      category: "ROAST CHEMISTRY",
      desc: "Beans carefully roasted under smart thermal profiling for hazelnut profile.",
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=900&auto=format&fit=crop",
      title: "ORGANIC OAT NECTAR",
      category: "MILK INTEGRITY",
      desc: "Creamy date-infused gluten-free oat milk delivering velvety micro-foam.",
    },
    {
      id: 4,
      image: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?q=80&w=900&auto=format&fit=crop",
      title: "AURA SENSORY ATOMS",
      category: "BOTANICAL STACKING",
      desc: "Natively fortified with L-Theanine and cordyceps for clear attention bounds.",
    },
    {
      id: 5,
      image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=900&auto=format&fit=crop",
      title: "THE RETREAT ENVIRONMENT",
      category: "MINIMAL ARCHITECTURE",
      desc: "Inspired by Nordic zen coffee houses, focusing purely on deep concentration.",
    },
  ];

  return (
    <div
      ref={containerRef}
      id="gallery"
      className="relative w-full bg-[#0F0A07] overflow-hidden select-none"
    >
      {/* Absolute floating guide */}
      <div className="absolute top-8 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 bg-[#F5EBE0]/5 backdrop-blur-md px-4 py-2 rounded-full border border-[#F5EBE0]/10 text-[10px] text-[#F5EBE0]/40 tracking-widest font-mono uppercase">
        <ArrowLeftRight className="w-3.5 h-3.5 text-[#D4A373] animate-pulse" />
        <span>Scroll vertically to pan landscape gallery</span>
      </div>

      <div className="w-full flex flex-col justify-center min-h-screen py-24 pl-6 md:pl-12">
        {/* Intro Section - Heading does not stretch but pins/stays at left */}
        <div ref={headingRef} className="max-w-2xl mb-12 pr-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D4A373]/5 border border-[#D4A373]/20 font-mono text-[9px] tracking-[0.25em] text-[#D4A373] uppercase mb-4">
            <Camera className="w-3 h-3" />
            <span>LIFESTYLE ARCHIVE</span>
          </div>
          <h2 className="font-sans font-black text-4xl sm:text-5xl md:text-6xl tracking-tight text-[#F5EBE0] leading-none uppercase">
            SENSORY RETREATS <br />{" "}
            <span className="font-serif italic text-transparent bg-clip-text bg-gradient-to-r from-[#D4A373] to-[#caa47c]/60 lowercase font-light">
              lifestyle & craft.
            </span>
          </h2>
        </div>

        {/* HORIZONTAL STREAM TRACK */}
        <div
          ref={scrollTrackRef}
          className="flex gap-8 items-end w-max relative z-10 pr-24"
        >
          {galleryItems.map((item, index) => (
            <div
              key={item.id}
              className="group relative flex-shrink-0 w-[280px] sm:w-[350px] md:w-[420px] aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl border border-[#F5EBE0]/10 bg-[#0F0A07] transition-transform duration-500 hover:border-[#D4A373]/35 cursor-crosshair"
              id={`gallery-item-${item.id}`}
            >
              {/* Overlay shadow mask */}
              <div className="absolute inset-0 bg-[#0F0A07]/25 z-10 group-hover:bg-transparent duration-500 transition-colors" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F0A07]/85 via-black/10 to-transparent z-10" />

              {/* LIFESTYLE IMAGE (Customizable placeholder) */}
              {/* CUSTOMIZATION REF: Substitute custom assets or URL inside this image tag */}
              <img
                src={item.image}
                alt={item.title}
                className="absolute inset-0 w-full h-full object-cover scale-100 group-hover:scale-105 duration-700 transition-transform pointer-events-none"
                referrerPolicy="no-referrer"
              />

              {/* Stagger Index decoration marker */}
              <div className="absolute top-6 right-6 z-20 font-mono text-xs text-[#D4A373] font-bold border border-[#D4A373]/30 w-8 h-8 rounded-full flex items-center justify-center bg-[#0F0A07]/85">
                0{index + 1}
              </div>

              {/* Informative Layer */}
              <div className="absolute bottom-6 left-6 right-6 z-20">
                <span className="inline-block px-2.5 py-0.5 rounded bg-[#D4A373]/15 text-[#D4A373] font-mono text-[8px] tracking-[0.2em] uppercase mb-2 border border-[#D4A373]/20">
                  {item.category}
                </span>
                
                <h4 className="font-sans font-bold text-base sm:text-lg text-[#F5EBE0] tracking-wide uppercase">
                  {item.title}
                </h4>

                <p className="font-sans font-light text-[11px] sm:text-xs text-[#F5EBE0]/60 tracking-wider leading-relaxed mt-2 opacity-0 group-hover:opacity-100 duration-500 transition-opacity translate-y-2 group-hover:translate-y-0">
                  {item.desc}
                </p>
              </div>

              {/* Corner Glow decoration */}
              <div className="absolute bottom-0 left-0 w-full h-[3px] bg-gradient-to-r from-transparent via-[#D4A373]/50 to-transparent scale-x-0 group-hover:scale-x-100 duration-700 transition-transform" />
            </div>
          ))}
          
          {/* Card detailing the organic recipe specifications */}
          <div className="flex-shrink-0 w-[240px] md:w-[320px] aspect-[4/5] rounded-2xl border border-dashed border-[#D4A373]/20 flex flex-col items-center justify-center text-center p-6 bg-[#D4A373]/5 select-none relative">
            <Sparkles className="w-8 h-8 text-[#D4A373]/80 animate-spin duration-70ms mb-4" />
            <span className="font-mono text-[9px] tracking-widest text-[#D4A373] uppercase block mb-1">
              FINELY SOURCED
            </span>
            <h4 className="font-sans font-black text-xl text-[#F5EBE0] uppercase tracking-wider mb-3">
              ZERO ARTIFICIAL CORES
            </h4>
            <p className="font-sans font-light text-xs text-[#F5EBE0]/60 leading-relaxed tracking-wide">
              No artificial sweetener. No chemical binders. Zero high-fructose syrup. Handcrafted, high-integrity coffee elixir only.
            </p>
            <div className="absolute bottom-6 font-sans text-[10px] text-[#F5EBE0]/40 tracking-wider">
              EST. RECIPE • BATCH 4403
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
