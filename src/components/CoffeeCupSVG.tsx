import React from "react";

interface CoffeeCupSVGProps {
  variant?: "espresso" | "latte" | "mocha" | "coldbrew";
  className?: string;
  id?: string;
}

export const CoffeeCupSVG: React.FC<CoffeeCupSVGProps> = ({
  variant = "espresso",
  className = "",
  id,
}) => {
  // Color setups based on variant
  const themes = {
    espresso: {
      colorStart: "#2A1810", // Deep espresso
      colorEnd: "#150A05",   // Dark roast
      accentColor: "#DFB271", // Luxurious Gold
      labelBg: "url(#espressoGrad)",
      labelTextColor: "#DFB271",
      badgeText: "ESPRESSO",
      subText: "SIGNATURE BLEND",
      liquidGrad: "url(#espressoLiquid)",
    },
    latte: {
      colorStart: "#D4A373", // Warm cream caramel
      colorEnd: "#8C5E3C",   // Latte brown
      accentColor: "#F5EBE0", // Ivory cream
      labelBg: "url(#latteGrad)",
      labelTextColor: "#1E110A",
      badgeText: "LATTE",
      subText: "CREAMY CARAMEL",
      liquidGrad: "url(#latteLiquid)",
    },
    mocha: {
      colorStart: "#4A2C11", // Chocolate mocha
      colorEnd: "#231105",   // Dark chocolate
      accentColor: "#C68B59", // Warm copper
      labelBg: "url(#mochaGrad)",
      labelTextColor: "#FFF",
      badgeText: "MOCHA",
      subText: "VELVETY CHOCOLATE",
      liquidGrad: "url(#mochaLiquid)",
    },
    coldbrew: {
      colorStart: "#141416", // Intense black cold brew
      colorEnd: "#080809",
      accentColor: "#7CA5B8", // Cool slate blue
      labelBg: "url(#coldbrewGrad)",
      labelTextColor: "#7CA5B8",
      badgeText: "COLD BREW",
      subText: "AMBER NITRO",
      liquidGrad: "url(#coldbrewLiquid)",
    },
  };

  const active = themes[variant];

  return (
    <svg
      id={id}
      viewBox="0 0 300 650"
      className={`w-full h-full drop-shadow-[0_25px_35px_rgba(0,0,0,0.65)] select-none pointer-events-none transition-all duration-500 ${className}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        {/* Gradients for Bottle Liquid */}
        <linearGradient id="espressoLiquid" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3d2a1c" />
          <stop offset="50%" stopColor="#1e120a" />
          <stop offset="100%" stopColor="#0a0503" />
        </linearGradient>
        <linearGradient id="latteLiquid" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#e9d8c6" />
          <stop offset="40%" stopColor="#caa47c" />
          <stop offset="100%" stopColor="#5c381c" />
        </linearGradient>
        <linearGradient id="mochaLiquid" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#6b4c35" />
          <stop offset="50%" stopColor="#3b2312" />
          <stop offset="100%" stopColor="#1c0f07" />
        </linearGradient>
        <linearGradient id="coldbrewLiquid" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#252528" />
          <stop offset="50%" stopColor="#121213" />
          <stop offset="100%" stopColor="#030303" />
        </linearGradient>

        {/* Labels Gradients */}
        <linearGradient id="espressoGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#1C100B" />
          <stop offset="100%" stopColor="#2D1A12" />
        </linearGradient>
        <linearGradient id="latteGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#F5EBE0" />
          <stop offset="100%" stopColor="#E3D5CA" />
        </linearGradient>
        <linearGradient id="mochaGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#2C1A10" />
          <stop offset="100%" stopColor="#3E2718" />
        </linearGradient>
        <linearGradient id="coldbrewGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#0B0F19" />
          <stop offset="100%" stopColor="#161F33" />
        </linearGradient>

        {/* Gloss Overlay */}
        <linearGradient id="glossGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.25" />
          <stop offset="15%" stopColor="#ffffff" stopOpacity="0.05" />
          <stop offset="85%" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="95%" stopColor="#ffffff" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.3" />
        </linearGradient>

        {/* Cap Metal Gradients */}
        <linearGradient id="capGold" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#8C6E3D" />
          <stop offset="25%" stopColor="#DFB271" />
          <stop offset="50%" stopColor="#FFF1C5" />
          <stop offset="75%" stopColor="#DFB271" />
          <stop offset="100%" stopColor="#8C6E3D" />
        </linearGradient>
        
        {/* Soft Shadow Filter */}
        <filter id="softShadow" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="8" stdDeviation="10" floodColor="#000" floodOpacity="0.3" />
        </filter>
      </defs>

      {/* Floating Coffee Beans / Particle Elements in background of the cup (optional backdrop) */}
      <g opacity="0.15" className="animate-pulse">
        <path d="M40,120 C35,115 25,120 30,130 C35,140 45,135 40,120 Z" fill={active.accentColor} />
        <path d="M260,210 C255,205 245,210 250,220 C255,230 265,225 260,210 Z" fill={active.accentColor} />
      </g>

      {/* STEAM EFFECT - Animated floating paths above the cup */}
      <g className="steam-group" opacity="0.65">
        <path
          d="M130,90 Q120,60 140,40 T130,10"
          fill="none"
          stroke={variant === "coldbrew" ? "#A5C4D4" : "#F5EBE0"}
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="4 4"
          className="animate-[dash_8s_linear_infinite]"
        />
        <path
          d="M150,90 Q160,65 145,45 T160,15"
          fill="none"
          stroke={variant === "coldbrew" ? "#A5C4D4" : "#F5EBE0"}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeOpacity="0.6"
        />
        <path
          d="M170,95 Q160,70 175,50 T165,20"
          fill="none"
          stroke={variant === "coldbrew" ? "#A5C4D4" : "#F5EBE0"}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </g>

      {/* MAIN BOTTLE SHAPE group */}
      <g filter="url(#softShadow)">
        {/* Glass Outer Rim / Base Liquid */}
        <path
          d="M 90,140 
             C 90,130 210,130 210,140 
             L 210,160 
             C 210,180 230,200 230,230 
             L 230,550 
             C 230,590 200,600 150,600 
             C 100,600 70,590 70,550
             L 70,230 
             C 70,200 90,180 90,160 
             Z"
          fill={active.liquidGrad}
        />

        {/* Liquid Swirl Elements Inside (Latte swirls or Espresso depths) */}
        {variant === "latte" && (
          <g opacity="0.75">
            {/* Latte art swirls dynamically rendered with paths */}
            <path d="M72,260 Q110,240 150,280 T228,260 L228,400 Q150,420 72,360 Z" fill="#EADBC8" opacity="0.4" />
            <path d="M72,420 Q130,460 200,410 T228,490 L228,550 C228,580 200,595 150,595 C100,595 72,580 72,550 Z" fill="#A0724C" opacity="0.6" />
          </g>
        )}
        {variant === "mocha" && (
          <g opacity="0.4">
            <path d="M72,300 Q130,340 180,280 T228,320 L228,520 Q150,480 72,530 Z" fill="#3D2211" />
          </g>
        )}
        {variant === "espresso" && (
          <g opacity="0.3">
            {/* Rich golden crema swirl on top */}
            <path d="M90,160 C110,155 190,155 210,160 C220,175 220,200 210,210 C190,215 110,215 90,210 Z" fill="#C68B59" />
            <path d="M72,215 C100,230 200,210 228,230 L228,310 C150,340 100,290 72,310 Z" fill="#8A5A36" opacity="0.5" />
          </g>
        )}

        {/* GLASS BOTTLE SURFACE LABELS */}
        {/* Minimalist, super high-end brand label */}
        <g id="glassbarLabel">
          {/* Label Card */}
          <path
            d="M 85,280 
               C 85,275 215,275 215,280 
               L 215,480 
               C 215,485 85,485 85,480 
               Z"
            fill={active.labelBg}
            stroke={active.accentColor}
            strokeWidth="1.5"
            strokeOpacity="0.6"
          />

          {/* Golden Borders / Editorial Lines */}
          <line x1="95" y1="295" x2="205" y2="295" stroke={active.accentColor} strokeWidth="1" strokeOpacity="0.4" />
          <line x1="95" y1="465" x2="205" y2="465" stroke={active.accentColor} strokeWidth="1" strokeOpacity="0.4" />

          {/* Abstract coffee bean minimalist logo */}
          <g transform="translate(150, 335) scale(0.9)">
            <ellipse cx="0" cy="0" rx="16" ry="24" fill="none" stroke={active.accentColor} strokeWidth="1.8" />
            <path d="M-13,-12 Q0,0 13,12" fill="none" stroke={active.accentColor} strokeWidth="1.8" />
          </g>

          {/* Typography */}
          <text
            x="150"
            y="385"
            fontFamily="'Space Grotesk', system-ui, sans-serif"
            fontWeight="bold"
            fontSize="10"
            fill={active.accentColor}
            letterSpacing="6"
            textAnchor="middle"
          >
            A U R A
          </text>
          
          <text
            x="150"
            y="415"
            fontFamily="'Space Grotesk', system-ui, sans-serif"
            fontWeight="900"
            fontSize="18"
            fill={active.labelTextColor}
            letterSpacing="2"
            textAnchor="middle"
          >
            {active.badgeText}
          </text>

          <text
            x="150"
            y="435"
            fontFamily="'JetBrains Mono', monospace"
            fontWeight="500"
            fontSize="7.5"
            fill={active.accentColor}
            letterSpacing="2.5"
            textAnchor="middle"
            opacity="0.8"
          >
            {active.subText}
          </text>

          <text
            x="150"
            y="452"
            fontFamily="'JetBrains Mono', monospace"
            fontSize="6"
            fill={active.labelTextColor}
            letterSpacing="1"
            textAnchor="middle"
            opacity="0.6"
          >
            PREMIUM CRAFT BEVERAGE • 11.5 FL OZ
          </text>
        </g>

        {/* Screw Neck Thread lines */}
        <rect x="110" y="115" width="80" height="6" rx="3" fill="#DFB271" opacity="0.3" />
        <rect x="106" y="123" width="88" height="6" rx="3" fill="#DFB271" opacity="0.4" />

        {/* Cap Metal Piece */}
        {/* Gold Aluminum Screw Lid */}
        <path
          d="M 103,115
             C 103,105 197,105 197,115
             L 194,80
             C 194,77 106,77 106,80
             Z"
          fill="url(#capGold)"
        />
        
        {/* Grooves on the metallic cap for premium bottle texture */}
        <line x1="115" y1="80" x2="115" y2="108" stroke="#5E4723" strokeWidth="1.5" opacity="0.5" />
        <line x1="125" y1="79" x2="125" y2="110" stroke="#5E4723" strokeWidth="1.5" opacity="0.5" />
        <line x1="135" y1="78" x2="135" y2="112" stroke="#5E4723" strokeWidth="1.5" opacity="0.5" />
        <line x1="145" y1="78" x2="145" y2="113" stroke="#5E4723" strokeWidth="1.5" opacity="0.5" />
        <line x1="155" y1="78" x2="155" y2="113" stroke="#5E4723" strokeWidth="1.5" opacity="0.5" />
        <line x1="165" y1="78" x2="165" y2="112" stroke="#5E4723" strokeWidth="1.5" opacity="0.5" />
        <line x1="175" y1="79" x2="175" y2="110" stroke="#5E4723" strokeWidth="1.5" opacity="0.5" />
        <line x1="185" y1="80" x2="185" y2="108" stroke="#5E4723" strokeWidth="1.5" opacity="0.5" />

        {/* Shiny Gloss highlights on glass to make it pop and look ultra premium */}
        <path
          d="M 75,230 
             C 75,210 93,190 93,170 
             L 93,160
             C 93,180 82,195 82,215
             L 82,550
             C 82,570 95,585 110,590
             C 100,585 90,575 88,560
             Z"
          fill="#ffffff"
          opacity="0.15"
        />

        {/* Gloss Gradient across the whole bottle width */}
        <path
          d="M 70,230 
             C 70,200 90,180 90,160 
             C 90,150 210,150 210,160 
             C 210,180 230,200 230,230 
             L 230,550 
             C 230,590 200,600 150,600 
             C 100,600 70,590 70,550
             Z"
          fill="url(#glossGrad)"
          style={{ mixBlendMode: "overlay" }}
        />

        {/* Bottom shine curve */}
        <path
          d="M 85,565 C 110,585 190,585 215,565"
          fill="none"
          stroke="#ffffff"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.25"
        />
      </g>
    </svg>
  );
};
