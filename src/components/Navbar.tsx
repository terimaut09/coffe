import React, { useState, useEffect } from "react";
import { Coffee, Menu, X, ArrowUpRight, ShoppingBag } from "lucide-react";

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      // Close mobile menu
      setIsOpen(false);
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        scrolled
          ? "bg-[#0F0A07]/90 backdrop-blur-md border-b border-[#D4A373]/15 py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Brand Logo */}
        <button
          onClick={() => scrollToSection("hero")}
          className="flex items-center gap-3 group cursor-pointer animate-fade-in"
          id="nav-logo"
        >
          <div className="relative w-9 h-9 flex items-center justify-center bg-gradient-to-tr from-[#1B120F] to-[#D4A373]/80 rounded-full border border-[#D4A373]/30 shadow-inner group-hover:scale-105 transition-transform duration-300">
            <Coffee className="w-4 h-4 text-[#D4A373] group-hover:rotate-12 transition-transform duration-300" />
            <div className="absolute inset-0 rounded-full bg-[#D4A373]/10 opacity-0 group-hover:opacity-100 blur-xs transition-opacity duration-300" />
          </div>
          <div className="text-left font-sans">
            <span className="block text-sm font-black tracking-[0.25em] text-[#F5EBE0] group-hover:text-[#D4A373] transition-colors duration-300">
              AURA
            </span>
            <span className="block text-[8px] font-mono tracking-[0.15em] text-[#D4A373]/90">
              COFFEE LOUNGE
            </span>
          </div>
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-10" id="desktop-nav">
          {[
            { label: "Home", id: "hero" },
            { label: "Showcase", id: "showcase" },
            { label: "Flavors", id: "flavors" },
            { label: "Our Craft", id: "reveal" },
            { label: "Lifestyle", id: "gallery" },
          ].map((item) => (
            <button
              key={item.label}
              onClick={() => scrollToSection(item.id)}
              className="font-sans text-xs tracking-[0.2em] uppercase text-[#F5EBE0]/70 hover:text-[#D4A373] transition-all duration-300 cursor-pointer relative py-1 group"
            >
              {item.label}
              <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-[#D4A373] transition-all duration-400 group-hover:w-full" />
            </button>
          ))}
        </nav>

        {/* Action Button */}
        <div className="hidden md:flex items-center gap-4">
          <button
            onClick={() => scrollToSection("final-cta")}
            className="flex items-center gap-2 px-6 py-2.5 border border-[#D4A373] text-[#D4A373] rounded-full text-xs font-bold uppercase tracking-widest hover:bg-[#D4A373] hover:text-[#0F0A07] hover:shadow-[0_0_20px_rgba(212,163,115,0.25)] transition-all duration-500 group cursor-pointer"
            id="nav-btn-order"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            Order Now
            <ArrowUpRight className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>

        {/* Mobile Menu Icon */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 text-[#F5EBE0] hover:text-[#D4A373] transition-colors focus:outline-none"
          aria-label="Toggle menu"
          id="mobile-menu-trigger"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer (Glassmorphism Modal) */}
      <div
        className={`fixed inset-0 top-[64px] z-30 w-full bg-[#0F0A07]/95 backdrop-blur-xl border-t border-[#D4A373]/15 flex flex-col items-center justify-center gap-8 md:hidden transition-all duration-500 ease-in-out ${
          isOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-6 pointer-events-none"
        }`}
      >
        <div className="flex flex-col items-center gap-6">
          {[
            { label: "Home", id: "hero" },
            { label: "Showcase", id: "showcase" },
            { label: "Flavors", id: "flavors" },
            { label: "Our Craft", id: "reveal" },
            { label: "Lifestyle", id: "gallery" },
          ].map((item) => (
            <button
              key={item.label}
              onClick={() => scrollToSection(item.id)}
              className="font-sans text-base tracking-[0.25em] uppercase text-[#F5EBE0] hover:text-[#D4A373] transition-all"
            >
              {item.label}
            </button>
          ))}
          <button
            onClick={() => scrollToSection("final-cta")}
            className="flex items-center gap-2 mt-4 px-6 py-3 rounded-full bg-[#D4A373] text-[#0F0A07] font-sans font-bold text-xs tracking-wider uppercase hover:shadow-[0_0_15px_rgba(212,163,115,0.3)] transition-all duration-300"
          >
            <ShoppingBag className="w-4 h-4" />
            Order Now
          </button>
        </div>
      </div>
    </header>
  );
};
