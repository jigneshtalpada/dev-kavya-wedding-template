"use client";

import React from "react";

/**
 * Respectful, traditional miniature-inspired SVG line-art of Shri Ganesh
 * with golden lotus pedestal, crown (mukut), tilak, and prabhavali halo.
 * Paths carry `data-draw="true"` for progressive GSAP stroke reveal.
 */
export function RoyalGaneshIllustration({ className = "" }) {
  return (
    <svg
      viewBox="0 0 320 340"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="શ્રી ગણેશજીનું પારંપરિક મંગળ રેખાચિત્ર"
      role="img"
    >
      <defs>
        <radialGradient id="ganeshGlow" cx="50%" cy="46%" r="50%">
          <stop offset="0%" stopColor="#E8B94E" stopOpacity="0.28" />
          <stop offset="65%" stopColor="#C8A45D" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#C8A45D" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="goldStroke" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#9D7A37" />
          <stop offset="45%" stopColor="#C8A45D" />
          <stop offset="100%" stopColor="#641D2D" />
        </linearGradient>
      </defs>

      {/* Soft Aura */}
      <circle cx="160" cy="155" r="132" fill="url(#ganeshGlow)" />

      {/* Outer Temple Prabhavali Arch */}
      <path
        data-draw="true"
        d="M58 260 C45 190 62 96 160 36 C258 96 275 190 262 260"
        stroke="url(#goldStroke)"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        data-draw="true"
        d="M74 256 C64 196 78 112 160 56 C242 112 256 196 246 256"
        stroke="#C8A45D"
        strokeWidth="1"
        strokeDasharray="4 5"
        strokeLinecap="round"
      />

      {/* Sacred Kalash Finial Top */}
      <path
        data-draw="true"
        d="M160 18 L160 36 M152 28 C156 22 164 22 168 28"
        stroke="#C8A45D"
        strokeWidth="1.8"
        strokeLinecap="round"
      />

      {/* Tiered Royal Mukut (Crown) */}
      <path
        data-draw="true"
        d="M134 106 L142 82 L152 74 L160 60 L168 74 L178 82 L186 106 Z"
        stroke="#641D2D"
        strokeWidth="2.1"
        strokeLinejoin="round"
        fill="rgba(200,164,93,0.14)"
      />
      <path
        data-draw="true"
        d="M138 96 Q160 90 182 96 M144 85 Q160 80 176 85"
        stroke="#C8A45D"
        strokeWidth="1.5"
        strokeLinecap="round"
      />

      {/* Forehead & Traditional Tilak */}
      <path
        data-draw="true"
        d="M132 108 Q160 100 188 108 C196 122 194 144 182 156"
        stroke="#641D2D"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        data-draw="true"
        d="M132 108 C124 122 126 144 138 156"
        stroke="#641D2D"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      {/* Vermilion Tilak */}
      <path
        data-draw="true"
        d="M153 114 Q160 120 167 114 M155 119 Q160 124 165 119"
        stroke="#C83D32"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <circle cx="160" cy="127" r="2.6" fill="#C83D32" />

      {/* Graceful Ears */}
      <path
        data-draw="true"
        d="M128 112 C102 106 86 128 92 156 C96 176 114 182 130 168"
        stroke="#641D2D"
        strokeWidth="2"
        strokeLinecap="round"
        fill="rgba(235,196,167,0.18)"
      />
      <path
        data-draw="true"
        d="M192 112 C218 106 234 128 228 156 C224 176 206 182 190 168"
        stroke="#641D2D"
        strokeWidth="2"
        strokeLinecap="round"
        fill="rgba(235,196,167,0.18)"
      />

      {/* Serene Eyes */}
      <path
        data-draw="true"
        d="M142 132 Q149 128 154 133 M166 133 Q171 128 178 132"
        stroke="#421321"
        strokeWidth="1.8"
        strokeLinecap="round"
      />

      {/* Curved Trunk (Vighnaharta Leftward Curve) */}
      <path
        data-draw="true"
        d="M152 142 C152 166 145 186 130 194 C118 200 109 190 116 178 C120 172 128 175 126 182"
        stroke="#641D2D"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        data-draw="true"
        d="M168 142 C168 166 159 194 140 204 C122 212 106 202 108 184"
        stroke="#641D2D"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      {/* Tusks */}
      <path
        data-draw="true"
        d="M140 156 C133 162 128 160 126 154 M180 156 C186 162 190 159 191 153"
        stroke="#C8A45D"
        strokeWidth="1.8"
        strokeLinecap="round"
      />

      {/* Shoulders, Garland & Sacred Posture */}
      <path
        data-draw="true"
        d="M126 178 C102 190 96 226 112 246 C132 264 188 264 208 246 C224 226 218 190 194 178"
        stroke="#641D2D"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      {/* Garland */}
      <path
        data-draw="true"
        d="M134 174 Q160 212 186 174"
        stroke="#C83D32"
        strokeWidth="2"
        strokeDasharray="3 4"
        strokeLinecap="round"
      />
      {/* Blessing Hand (Abhaya Mudra) & Modak Hand */}
      <path
        data-draw="true"
        d="M104 206 C92 214 92 228 106 232 M216 206 C228 214 226 228 212 232"
        stroke="#641D2D"
        strokeWidth="1.9"
        strokeLinecap="round"
      />

      {/* Lotus Pedestal (Kamalasan) */}
      <path
        data-draw="true"
        d="M84 268 Q160 254 236 268 Q160 282 84 268 Z"
        stroke="#C8A45D"
        strokeWidth="2"
        fill="rgba(200,164,93,0.16)"
      />
      <path
        data-draw="true"
        d="M96 268 C108 286 124 288 134 274 C144 290 176 290 186 274 C196 288 212 286 224 268"
        stroke="#641D2D"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        data-draw="true"
        d="M72 296 L248 296 M92 304 L228 304"
        stroke="#C8A45D"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Intricate concentric Mandala for backgrounds & countdown framing
 */
export function SacredMandalaSVG({ className = "", strokeColor = "#C8A45D" }) {
  const petals12 = Array.from({ length: 12 }, (_, i) => i * 30);
  const petals24 = Array.from({ length: 24 }, (_, i) => i * 15);
  return (
    <svg
      viewBox="0 0 400 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="200" cy="200" r="186" stroke={strokeColor} strokeOpacity="0.28" strokeWidth="1.2" strokeDasharray="4 6" />
      <circle cx="200" cy="200" r="164" stroke={strokeColor} strokeOpacity="0.38" strokeWidth="1.4" />
      <circle cx="200" cy="200" r="118" stroke={strokeColor} strokeOpacity="0.32" strokeWidth="1.1" />
      <circle cx="200" cy="200" r="68" stroke={strokeColor} strokeOpacity="0.45" strokeWidth="1.3" />
      <circle cx="200" cy="200" r="24" stroke={strokeColor} strokeOpacity="0.6" strokeWidth="1.5" />

      {petals12.map((deg) => (
        <g key={`p12-${deg}`} transform={`rotate(${deg} 200 200)`}>
          <path
            d="M200 36 C214 68 214 96 200 118 C186 96 186 68 200 36 Z"
            stroke={strokeColor}
            strokeOpacity="0.36"
            strokeWidth="1.2"
          />
          <circle cx="200" cy="26" r="2.6" fill={strokeColor} fillOpacity="0.45" />
        </g>
      ))}

      {petals24.map((deg) => (
        <g key={`p24-${deg}`} transform={`rotate(${deg} 200 200)`}>
          <path
            d="M200 132 Q208 150 200 168 Q192 150 200 132 Z"
            stroke={strokeColor}
            strokeOpacity="0.34"
            strokeWidth="1"
          />
        </g>
      ))}
    </svg>
  );
}

/**
 * Traditional Gujarati Rangoli SVG with geometric kolam stars, paisley curves & lotus petals.
 * Designed for progressive GSAP stroke-dashoffset self-drawing animation.
 */
export function RangoliSVG({ className = "" }) {
  const angles8 = Array.from({ length: 8 }, (_, i) => i * 45);
  return (
    <svg
      viewBox="0 0 360 360"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="પરંપરાગત ગુજરાતી રંગોળી"
      role="img"
    >
      <circle data-draw="true" cx="180" cy="180" r="160" stroke="#C8A45D" strokeWidth="1.6" strokeDasharray="6 6" />
      <circle data-draw="true" cx="180" cy="180" r="134" stroke="#641D2D" strokeWidth="1.8" />
      <circle data-draw="true" cx="180" cy="180" r="88" stroke="#C8A45D" strokeWidth="1.5" />
      <circle data-draw="true" cx="180" cy="180" r="36" stroke="#C83D32" strokeWidth="1.8" />

      {/* Overlapping Sacred Squares (Ashtalakshmi) */}
      <rect
        data-draw="true"
        x="86"
        y="86"
        width="188"
        height="188"
        stroke="#C8A45D"
        strokeWidth="1.4"
      />
      <rect
        data-draw="true"
        x="86"
        y="86"
        width="188"
        height="188"
        transform="rotate(45 180 180)"
        stroke="#C83D32"
        strokeWidth="1.4"
      />

      {angles8.map((deg) => (
        <g key={deg} transform={`rotate(${deg} 180 180)`}>
          {/* Lotus Petal */}
          <path
            data-draw="true"
            d="M180 46 C202 80 202 114 180 144 C158 114 158 80 180 46 Z"
            stroke="#641D2D"
            strokeWidth="1.7"
            fill="rgba(200,164,93,0.08)"
          />
          {/* Inner Paisley Accent */}
          <path
            data-draw="true"
            d="M180 144 C188 156 188 168 180 176 C172 168 172 156 180 144 Z"
            stroke="#E8B94E"
            strokeWidth="1.5"
          />
          {/* Outer Dots */}
          <circle cx="180" cy="28" r="4" fill="#C83D32" />
          <circle cx="180" cy="64" r="3" fill="#E8B94E" />
        </g>
      ))}

      <circle cx="180" cy="180" r="10" fill="#C8A45D" />
    </svg>
  );
}

/**
 * Traditional Gujarati Toran with embroidered Kutch band, mango leaves (Asopalav),
 * marigold garlands (Galgota), and hanging brass temple bells.
 */
export function GujaratiToranSVG({ className = "" }) {
  const segments = [0, 1, 2, 3, 4, 5];
  return (
    <svg
      viewBox="0 0 1200 170"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      preserveAspectRatio="xMidYMin slice"
      aria-hidden="true"
    >
      {/* Top Embroidered Bandhani / Kutch Valance */}
      <rect x="0" y="0" width="1200" height="32" fill="#641D2D" />
      <rect x="0" y="28" width="1200" height="5" fill="#C8A45D" />
      {Array.from({ length: 24 }, (_, idx) => {
        const cx = idx * 50 + 25;
        return (
          <g key={`val-${idx}`}>
            <polygon points={`${cx},6 ${cx + 10},16 ${cx},26 ${cx - 10},16`} fill="none" stroke="#E8B94E" strokeWidth="1.4" />
            <circle cx={cx} cy="16" r="2.8" fill="#FFF8EC" />
          </g>
        );
      })}

      {/* Hanging Scallops, Mango Leaves, Marigolds & Brass Bells */}
      {segments.map((seg) => {
        const x0 = seg * 200;
        const mid = x0 + 100;
        return (
          <g key={`seg-${seg}`}>
            {/* Marigold Arch String */}
            <path
              d={`M ${x0} 33 Q ${mid} 102 ${x0 + 200} 33`}
              stroke="#E8B94E"
              strokeWidth="3.5"
              strokeDasharray="1 13"
              strokeLinecap="round"
            />
            {/* Mango Leaves Cluster */}
            {[-48, -22, 0, 22, 48].map((offset, lIdx) => (
              <path
                key={`leaf-${lIdx}`}
                d={`M ${mid + offset} 33 C ${mid + offset - 9} 56 ${mid + offset - 7} 82 ${mid + offset} 98 C ${mid + offset + 7} 82 ${mid + offset + 9} 56 ${mid + offset} 33 Z`}
                fill={lIdx % 2 === 0 ? "#4D6438" : "#66764C"}
                stroke="#3A4B2A"
                strokeWidth="1"
              />
            ))}
            {/* Marigold Blooms */}
            <circle cx={x0 + 16} cy="48" r="10" fill="#E8B94E" />
            <circle cx={x0 + 16} cy="48" r="5" fill="#C83D32" />
            <circle cx={mid} cy="96" r="11" fill="#F29E2E" />
            <circle cx={mid} cy="96" r="5" fill="#641D2D" />

            {/* Hanging Brass Temple Bell */}
            <line x1={x0 + 200} y1="33" x2={x0 + 200} y2="108" stroke="#C8A45D" strokeWidth="2" />
            <path
              d={`M ${x0 + 188} 136 Q ${x0 + 200} 104 ${x0 + 212} 136 Z`}
              fill="#C8A45D"
              stroke="#7A5B22"
              strokeWidth="1.2"
            />
            <circle cx={x0 + 200} cy="141" r="4" fill="#E8B94E" />
          </g>
        );
      })}
    </svg>
  );
}

/**
 * Brass Diya with warm radial glow & layered animated flame
 */
export function BrassDiyaSVG({ className = "", animatedFlame = true }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="મંગળ દીવડો"
      role="img"
    >
      <defs>
        <radialGradient id="diyaHalo" cx="50%" cy="38%" r="48%">
          <stop offset="0%" stopColor="#FFE89E" stopOpacity="0.85" />
          <stop offset="45%" stopColor="#E8B94E" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#E8B94E" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="60" cy="44" r="40" fill="url(#diyaHalo)" />

      {/* Outer & Inner Flame */}
      <g className={animatedFlame ? "diya-flame-group" : ""}>
        <path
          d="M60 16 C70 30 74 44 60 56 C46 44 50 30 60 16 Z"
          fill="#F59E0B"
        />
        <path
          d="M60 25 C66 35 68 45 60 54 C52 45 54 35 60 25 Z"
          fill="#FFF3B0"
        />
      </g>

      {/* Brass Bowl & Pedestal */}
      <path
        d="M26 60 Q60 72 94 60 C90 80 76 88 60 88 C44 88 30 80 26 60 Z"
        fill="#C8A45D"
        stroke="#7D5D23"
        strokeWidth="1.5"
      />
      <ellipse cx="60" cy="60" rx="34" ry="7" fill="#E3C27D" stroke="#7D5D23" strokeWidth="1.2" />
      <path d="M48 88 L42 102 L78 102 L72 88 Z" fill="#B0883F" stroke="#7D5D23" strokeWidth="1.3" />
    </svg>
  );
}

/**
 * Traditional Gujarati Mangal Kalash with mango leaves & coconut (Shrifal)
 */
export function MangalKalashSVG({ className = "" }) {
  return (
    <svg
      viewBox="0 0 180 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="મંગળ કળશ"
      role="img"
    >
      {/* Mango Leaves */}
      <path data-draw="true" d="M90 82 C62 56 44 50 30 60 C46 76 66 86 90 82 Z" fill="#66764C" stroke="#3E4B2B" strokeWidth="1.4" />
      <path data-draw="true" d="M90 82 C118 56 136 50 150 60 C134 76 114 86 90 82 Z" fill="#66764C" stroke="#3E4B2B" strokeWidth="1.4" />
      <path data-draw="true" d="M90 78 C72 44 64 30 56 24 C60 44 72 64 90 78 Z" fill="#7D8E5E" stroke="#3E4B2B" strokeWidth="1.4" />
      <path data-draw="true" d="M90 78 C108 44 116 30 124 24 C120 44 108 64 90 78 Z" fill="#7D8E5E" stroke="#3E4B2B" strokeWidth="1.4" />

      {/* Coconut (Shrifal) */}
      <ellipse cx="90" cy="60" rx="22" ry="26" fill="#7E4826" stroke="#4D2812" strokeWidth="1.6" />
      <path d="M72 56 Q90 66 108 56" stroke="#C83D32" strokeWidth="2.5" />
      <path d="M74 62 Q90 72 106 62" stroke="#E8B94E" strokeWidth="1.6" />

      {/* Brass Pot */}
      <path
        data-draw="true"
        d="M64 82 L116 82 L108 96 C134 108 138 148 112 168 L68 168 C42 148 46 108 72 96 Z"
        fill="#C8A45D"
        stroke="#641D2D"
        strokeWidth="2"
      />
      <rect x="60" y="76" width="60" height="9" rx="4" fill="#E3C27D" stroke="#641D2D" strokeWidth="1.4" />
      <rect x="64" y="168" width="52" height="10" rx="4" fill="#B0883F" stroke="#641D2D" strokeWidth="1.4" />

      {/* Auspicious Swastik Emblem on Kalash */}
      <path
        d="M90 116 V142 M77 129 H103 M90 116 H100 M90 142 H80 M77 129 V119 M103 129 V139"
        stroke="#641D2D"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Ornate Royal Gujarati Wedding Doli / Palkhi SVG
 */
export function RoyalDoliSVG({ className = "" }) {
  return (
    <svg
      viewBox="0 0 260 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="શાહી ગુજરાતી ડોલી"
      role="img"
    >
      {/* Carrying Pole */}
      <line x1="12" y1="62" x2="248" y2="62" stroke="#7D5D23" strokeWidth="5" strokeLinecap="round" />
      <circle cx="14" cy="62" r="5" fill="#C8A45D" />
      <circle cx="246" cy="62" r="5" fill="#C8A45D" />

      {/* Domed Canopy */}
      <path
        data-draw="true"
        d="M74 62 C82 32 108 22 130 16 C152 22 178 32 186 62 Z"
        fill="#641D2D"
        stroke="#C8A45D"
        strokeWidth="2"
      />
      <circle cx="130" cy="13" r="4" fill="#E8B94E" />

      {/* Canopy Pillars & Curtains */}
      <rect x="80" y="62" width="100" height="72" rx="6" fill="rgba(235,196,167,0.28)" stroke="#C8A45D" strokeWidth="2" />
      <path
        d="M80 62 Q105 96 80 134 M180 62 Q155 96 180 134"
        fill="rgba(200,61,50,0.75)"
        stroke="#C8A45D"
        strokeWidth="1.5"
      />
      {/* Marigold Garland */}
      <path
        d="M82 68 Q130 92 178 68"
        stroke="#E8B94E"
        strokeWidth="4"
        strokeDasharray="1 10"
        strokeLinecap="round"
      />

      {/* Base Cradle & Tassels */}
      <rect x="72" y="132" width="116" height="14" rx="5" fill="#641D2D" stroke="#C8A45D" strokeWidth="1.8" />
      {[86, 108, 130, 152, 174].map((x) => (
        <g key={x}>
          <line x1={x} y1="146" x2={x} y2="160" stroke="#C8A45D" strokeWidth="1.5" />
          <circle cx={x} cy="163" r="3.5" fill="#C83D32" />
        </g>
      ))}
    </svg>
  );
}

/**
 * Gold Ornamental Lotus & Filigree Section Divider
 */
export function GoldOrnamentalDivider({ className = "", dark = false }) {
  const stroke = dark ? "#E3C27D" : "#C8A45D";
  const accent = dark ? "#FFF8EC" : "#641D2D";
  return (
    <div className={className} style={{ display: "flex", alignItems: "center", justifyContent: "center", paddingBlock: "0.75rem" }} aria-hidden="true">
      <svg width="280" height="36" viewBox="0 0 280 36" fill="none" xmlns="http://www.w3.org/2000/svg">
        <line x1="8" y1="18" x2="108" y2="18" stroke={stroke} strokeOpacity="0.55" strokeWidth="1.2" />
        <line x1="172" y1="18" x2="272" y2="18" stroke={stroke} strokeOpacity="0.55" strokeWidth="1.2" />
        <path d="M114 18 Q126 8 140 18 Q126 28 114 18 Z" stroke={stroke} strokeWidth="1.4" />
        <path d="M166 18 Q154 8 140 18 Q154 28 166 18 Z" stroke={stroke} strokeWidth="1.4" />
        <path d="M140 5 C146 12 146 24 140 31 C134 24 134 12 140 5 Z" fill={stroke} fillOpacity="0.24" stroke={accent} strokeWidth="1.3" />
        <circle cx="140" cy="18" r="2.8" fill={accent} />
      </svg>
    </div>
  );
}
