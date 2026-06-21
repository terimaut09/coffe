import React, { useState, useEffect, useRef } from "react";
import { CoffeeCupSVG } from "./CoffeeCupSVG";
import { ShoppingCart, ShoppingBag, Sparkles, Check, RefreshCw } from "lucide-react";
import gsap from "gsap";

export const FinalCTA: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const orderBoxRef = useRef<HTMLDivElement>(null);

  // Client interactive state
  const [selectedFlavor, setSelectedFlavor] = useState<"espresso" | "latte" | "mocha" | "coldbrew">("espresso");
  const [quantity, setQuantity] = useState(4); // standard 4-pack, 12-pack
  const [isOrdering, setIsOrdering] = useState(false);
  const [orderCompleted, setOrderCompleted] = useState(false);

  useEffect(() => {
    // Elegant entrance scale trigger on scroll
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headlineRef.current,
        { scale: 0.9, opacity: 0, y: 40 },
        {
          scale: 1,
          opacity: 1,
          y: 0,
          duration: 1.4,
          ease: "power3.out",
          scrollTrigger: {
            trigger: headLineScrollTrigger,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );

      gsap.fromTo(
        orderBoxRef.current,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.2,
          scrollTrigger: {
            trigger: orderBoxRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setIsOrdering(true);
    
    // Simulate checkout transition
    setTimeout(() => {
      setIsOrdering(false);
      setOrderCompleted(true);
    }, 1500);
  };

  const resetOrder = () => {
    setOrderCompleted(false);
    setSelectedFlavor("espresso");
    setQuantity(4);
  };

  // Helper trigger binding
  const headLineScrollTrigger = ".cta-headline-anchor";

  const flavorPrices = {
    espresso: 18.0,
    latte: 19.5,
    mocha: 19.5,
    coldbrew: 21.0,
  };

  const getPrice = () => {
    const unitPrice = flavorPrices[selectedFlavor];
    const multiplier = quantity === 4 ? 1 : quantity === 12 ? 2.6 : 4.8; // bulk discounts
    return (unitPrice * multiplier).toFixed(2);
  };

  return (
    <section
      ref={containerRef}
      id="final-cta"
      className="relative w-full py-28 md:py-40 bg-[#0F0A07] flex items-center justify-center overflow-hidden"
    >
      {/* ANIMATED BACKGROUND GRADIENT MESH */}
      <div className="absolute inset-0 z-0 pointer-events-none select-none opacity-45">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120vw] h-[120vh] bg-radial from-[#3D2B1F]/30 via-transparent to-transparent blur-[140px] animate-[pulse_10s_ease-in-out_infinite]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] bg-[#D4A373]/10 rounded-full blur-[100px] animate-[pulse_15s_ease-in-out_infinite]" />
        <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-[#2D1D16]/10 rounded-full blur-[100px] animate-[pulse_12s_ease-in-out_infinite]" />
      </div>

      <div className="max-w-6xl mx-auto px-6 md:px-12 w-full relative z-10 font-sans">
        
        {/* Core Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Block: Bold Editorial text & Trust builders */}
          <div className="lg:col-span-6 text-center lg:text-left flex flex-col items-center lg:items-start cta-headline-anchor">
            <div
              ref={headlineRef}
              className="flex flex-col items-center lg:items-start gap-4"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D4A373]/5 border border-[#D4A373]/20 font-mono text-[9px] tracking-[0.25em] text-[#D4A373] uppercase">
                <Sparkles className="w-3 h-3 animate-pulse" />
                <span>EXPERIENCE TRUE ENERGY</span>
              </div>

              <h2 className="font-sans font-black text-4xl sm:text-5xl md:text-6xl tracking-tight leading-[1] text-[#F5EBE0] uppercase">
                TASTE THE <br />
                <span className="font-serif italic text-transparent bg-clip-text bg-gradient-to-r from-[#D4A373] via-[#caa47c] to-[#F5EBE0] font-light lowercase">
                  premium brew.
                </span>
              </h2>

              <p className="font-sans font-light text-xs sm:text-sm text-[#F5EBE0]/60 leading-relaxed tracking-wider max-w-md mt-2">
                Join thousands of creators, engineers, and deep thinkers who fuel their flow state natively. Select your customized box below. High-integrity cold-packed express shipping worldwide.
              </p>

              {/* Triple Benefit Row */}
              <div className="grid grid-cols-3 gap-4 w-full mt-6 border-t border-[#F5EBE0]/10 pt-6 text-left">
                <div>
                  <span className="block text-xl font-bold font-sans text-[#D4A373]">100%</span>
                  <span className="block text-[9px] font-mono tracking-widest text-[#F5EBE0]/40 uppercase mt-0.5">Organic Cane</span>
                </div>
                <div>
                  <span className="block text-xl font-bold font-sans text-[#D4A373]">24 Hr</span>
                  <span className="block text-[9px] font-mono tracking-widest text-[#F5EBE0]/40 uppercase mt-0.5">Fresh Packed</span>
                </div>
                <div>
                  <span className="block text-xl font-bold font-sans text-[#D4A373]">Free</span>
                  <span className="block text-[9px] font-mono tracking-widest text-[#F5EBE0]/40 uppercase mt-0.5">Ships Cold</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Block: Interactive Live Customizer Checkout Box */}
          <div ref={orderBoxRef} className="lg:col-span-6 w-full flex justify-center">
            
            <div
              className="relative w-full max-w-[460px] rounded-3xl p-6 sm:p-8 bg-[#0F0A07]/95 border border-[#D4A373]/25 shadow-[0_30px_70px_rgba(0,0,0,0.7)]"
              style={{
                boxShadow: "0 25px 60px -15px rgba(0,0,0,0.85)",
              }}
            >
              {/* Form card decoration */}
              <div className="absolute top-0 right-10 -translate-y-1/2 w-16 h-1 bg-gradient-to-r from-[#D4A373] to-[#caa47c]" />

              {!orderCompleted ? (
                // 1. ACTIVE ORDER FORM
                <form onSubmit={handleOrder} className="flex flex-col gap-6">
                  
                  {/* Title */}
                  <div className="flex justify-between items-center pb-4 border-b border-[#F5EBE0]/5">
                    <div className="text-left">
                      <h4 className="font-sans font-bold text-sm text-[#F5EBE0] tracking-widest uppercase">
                        CHOOSE YOUR ELIXIR
                      </h4>
                      <p className="font-sans text-[10px] text-[#F5EBE0]/45 mt-0.5">
                        Build your custom starter pack case
                      </p>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-[#D4A373]/5 border border-[#D4A373]/20 flex items-center justify-center">
                      <ShoppingBag className="w-4 h-4 text-[#D4A373]" />
                    </div>
                  </div>

                  {/* Flavor Horizontal Bullet Picker */}
                  <div className="flex flex-wrap gap-2.5">
                    {[
                      { id: "espresso", label: "Pure Espresso" },
                      { id: "latte", label: "Sweet Latte" },
                      { id: "mocha", label: "Cocoa Mocha" },
                      { id: "coldbrew", label: "Nitro Brew" },
                    ].map((fl) => (
                      <button
                        key={fl.id}
                        type="button"
                        onClick={() => setSelectedFlavor(fl.id as any)}
                        className={`text-[11px] font-sans font-semibold tracking-wider px-4 py-2 rounded-full border transition-all duration-300 pointer-events-auto cursor-pointer ${
                          selectedFlavor === fl.id
                            ? "bg-[#D4A373] border-[#D4A373] text-[#0F0A07] font-bold shadow-[0_0_12px_rgba(212,163,115,0.25)]"
                            : "bg-[#F5EBE0]/5 border-[#F5EBE0]/10 text-[#F5EBE0]/70 hover:bg-[#F5EBE0]/10 hover:border-[#D4A373]/30"
                        }`}
                      >
                        {fl.label}
                      </button>
                    ))}
                  </div>

                  {/* Visual Preview Row */}
                  <div className="grid grid-cols-12 items-center gap-4 bg-black/40 rounded-2xl p-4 border border-[#F5EBE0]/5">
                    {/* Bottle display on Left */}
                    <div className="col-span-4 h-[120px] relative flex justify-center items-center">
                      <div className="absolute bottom-0 w-16 h-2 bg-black/55 rounded-full blur-xs" />
                      <div className="w-[70px] h-[110px]">
                        <CoffeeCupSVG variant={selectedFlavor} className="w-full h-full" />
                      </div>
                    </div>
                    {/* Dynamic flavor explanation on Right */}
                    <div className="col-span-8 text-left">
                      <span className="font-mono text-[9px] tracking-widest text-[#D4A373] uppercase">
                        ACTIVE PROFILE
                      </span>
                      <h5 className="font-sans font-bold text-xs text-[#F5EBE0] uppercase mt-0.5">
                        {selectedFlavor.toUpperCase()} SHIELD
                      </h5>
                      <p className="font-sans text-[10px] text-[#F5EBE0]/55 mt-1 leading-normal">
                        {selectedFlavor === "espresso" && "Unadulterated cold black extraction. Crisp, heavy-hitting caffeine burst with walnut undertones."}
                        {selectedFlavor === "latte" && "Mellow caramel base paired elegantly with organic date syrup and sweet creamy oat. Decadent morning fuel."}
                        {selectedFlavor === "mocha" && "Infused with pure stoneground organic dark cocoa and roasted hazelnuts. Velvet bittersweet texture."}
                        {selectedFlavor === "coldbrew" && "Pure cold pressurized nitrogen foam cascade. Extremely chilled, crisp body, high attention trigger."}
                      </p>
                    </div>
                  </div>

                  {/* Case Pack Size Select */}
                  <div className="flex flex-col gap-2 text-left">
                    <span className="font-sans font-bold text-[10px] text-[#F5EBE0]/50 tracking-wider uppercase">
                      SELECT PACK SIZE
                    </span>
                    <div className="grid grid-cols-3 gap-3">
                      {[
                        { size: 4, desc: "Trial Pack" },
                        { size: 12, desc: "Focus Set (-15%)" },
                        { size: 24, desc: "Creator Pack (-25%)" },
                      ].map((pack) => (
                        <button
                          key={pack.size}
                          type="button"
                          onClick={() => setQuantity(pack.size)}
                          className={`flex flex-col items-center justify-center py-2.5 rounded-xl border transition-all pointer-events-auto cursor-pointer ${
                            quantity === pack.size
                              ? "bg-[#D4A373]/15 border-[#D4A373] text-[#D4A373]"
                              : "bg-[#F5EBE0]/5 border-[#F5EBE0]/10 text-[#F5EBE0]/50 hover:border-[#D4A373]/20 hover:text-[#F5EBE0]/80"
                          }`}
                        >
                          <span className="text-sm font-sans font-black">{pack.size} CANS</span>
                          <span className="text-[7.5px] font-mono tracking-wider text-[#D4A373]/70 uppercase mt-0.5">
                            {pack.desc}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Checkout Cost Summary & Order Button */}
                  <div className="flex flex-col gap-4 border-t border-[#F5EBE0]/5 pt-5 mt-2 text-left">
                    <div className="flex justify-between items-center text-xs font-mono tracking-wider">
                      <span className="text-[#F5EBE0]/50">ESTIMATED TOTAL (SHIPS FREE)</span>
                      <span className="text-[#D4A373] font-bold text-lg font-sans">
                        ${getPrice()}
                      </span>
                    </div>

                    <button
                      type="submit"
                      disabled={isOrdering}
                      className="w-full flex items-center justify-center gap-2.5 py-4 rounded-xl border-2 border-[#D4A373] text-[#D4A373] hover:bg-[#D4A373] hover:text-[#0F0A07] font-semibold text-xs tracking-[0.2em] uppercase transition-all duration-300 hover:shadow-[0_0_20px_rgba(212,163,115,0.25)] pointer-events-auto cursor-pointer"
                    >
                      {isOrdering ? (
                        <>
                          <RefreshCw className="w-4 h-4 animate-spin" />
                          Securing Order...
                        </>
                      ) : (
                        <>
                          <ShoppingCart className="w-4 h-4" />
                          ORDER {quantity} PACK CASE
                        </>
                      )}
                    </button>
                  </div>

                </form>
              ) : (
                // 2. ORDER SUCCESS TRANSIENT DIALOGUE
                <div className="flex flex-col items-center justify-center text-center py-8 gap-5">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center shadow-lg shadow-emerald-500/5">
                    <Check className="w-8 h-8" />
                  </div>
                  
                  <div className="flex flex-col gap-2">
                    <span className="font-mono text-[9px] tracking-[0.3em] text-[#D4A373] uppercase">
                      TRANSACTION COMPLETED
                    </span>
                    <h4 className="font-sans font-black text-2xl text-[#F5EBE0] uppercase tracking-wide">
                      YOUR BREW IS SECURED!
                    </h4>
                    <p className="font-sans font-light text-xs text-[#F5EBE0]/60 leading-relaxed tracking-wider max-w-sm">
                      Our roasting unit is preparing your physical pack of <strong className="text-[#D4A373] font-medium">{quantity} Cans of {selectedFlavor.toUpperCase()}</strong>. A dry-ice insulated priority crate leaves our warehouse shortly. Track-ID sent to your verified inbox!
                    </p>
                  </div>

                  {/* Summary Recipe Detail */}
                  <div className="w-full bg-[#F5EBE0]/5 rounded-xl p-4 border border-[#F5EBE0]/5 mt-2 text-left font-mono text-[10px] tracking-wide text-[#F5EBE0]/50 flex flex-col gap-1">
                    <div><span className="text-[#D4A373]/70">DISPATCH TYPE:</span> COLD-STREAM EXPRESS</div>
                    <div><span className="text-[#D4A373]/70">DESTINATION:</span> VERIFIED CLOUD ADDRESS</div>
                    <div><span className="text-[#D4A373]/70">ESTIMATED ARRIVAL:</span> 2 BUSINESS DAYS</div>
                  </div>

                  <button
                    onClick={resetOrder}
                    className="mt-6 flex items-center gap-1.5 font-sans font-bold text-[10px] tracking-widest uppercase text-[#D4A373] hover:text-[#F5EBE0] transition-colors cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    Place another trial order
                  </button>
                </div>
              )}

            </div>

          </div>

        </div>

        {/* Minimalist Editorial Foot block */}
        <div className="mt-28 md:mt-32 pt-12 border-t border-[#F5EBE0]/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[#F5EBE0]/30 font-sans text-xs tracking-wider">
          <div className="flex items-center gap-2">
            <span className="font-mono text-[#D4A373] text-[10px] font-bold">AURA © 2026</span>
            <span>•</span>
            <span>All rights reserved.</span>
          </div>
          
          <div className="flex flex-wrap gap-6 justify-center text-[10px] uppercase font-mono tracking-widest">
            <a href="#hero" className="hover:text-[#D4A373] transition-colors">Term Criteria</a>
            <a href="#showcase" className="hover:text-[#D4A373] transition-colors">Sourcing Guidelines</a>
            <a href="#flavors" className="hover:text-[#D4A373] transition-colors">Lab Verified Profile</a>
          </div>
        </div>

      </div>
    </section>
  );
};
