import React from 'react';
import "./BrandShowcase.css"

// --- IMAGE DATA ---
const ROW_1 = [
  "https://res.cloudinary.com/dhd5do52g/image/upload/v1743748184/image_7_ie753o.png",
  "https://res.cloudinary.com/dhd5do52g/image/upload/v1743748201/image_8_a5zjii.png",
  "https://res.cloudinary.com/dhd5do52g/image/upload/v1743748238/Screenshot_2025-04-04_115313_orvmow.png",
  "https://res.cloudinary.com/dhd5do52g/image/upload/v1743748213/Screenshot_2025-04-04_115146_cczoku.png",
  "https://res.cloudinary.com/dhd5do52g/image/upload/v1743748225/Screenshot_2025-04-04_115209_kkjcjy.png"
];

const ROW_2 = [
  "https://res.cloudinary.com/dhd5do52g/image/upload/v1743748310/Screenshot_2025-04-04_115504_uflepk.png",
  "https://res.cloudinary.com/dhd5do52g/image/upload/v1743748323/Screenshot_2025-04-04_115521_ilibgp.png",
  "https://res.cloudinary.com/dhd5do52g/image/upload/v1743748329/Screenshot_2025-04-04_115533_boirfn.png",
  "https://res.cloudinary.com/dhd5do52g/image/upload/v1743748343/Screenshot_2025-04-04_115549_zu86ku.png",
  "https://res.cloudinary.com/dhd5do52g/image/upload/v1743748353/Screenshot_2025-04-04_115604_r198et.png",
  "https://res.cloudinary.com/dhd5do52g/image/upload/v1743748367/Screenshot_2025-04-04_115617_akpoga.png",
  "https://res.cloudinary.com/dhd5do52g/image/upload/v1743748379/Screenshot_2025-04-04_115629_evpfem.png"
];

const ROW_3 = [
  "https://res.cloudinary.com/dhd5do52g/image/upload/v1743748259/Screenshot_2025-04-04_115740_q7upyq.png",
  "https://res.cloudinary.com/dhd5do52g/image/upload/v1743748267/Screenshot_2025-04-04_115752_n9pr94.png",
  "https://res.cloudinary.com/dhd5do52g/image/upload/v1743748276/Screenshot_2025-04-04_115805_hu9ovr.png",
  "https://res.cloudinary.com/dhd5do52g/image/upload/v1743748295/Screenshot_2025-04-04_115818_pzlztk.png"
];

// --- REUSABLE COMPONENT FOR A SINGLE ROW ---
const LogoRow = ({ items, direction, speedClass }) => {
  // We duplicate the items to create the infinite loop effect
  // For images, we need to ensure we have enough width for the scroll to be smooth, 
  // so we might duplicate them 4 times if the list is short, but 2 usually works.
  // Given the short list in Row 3, tripling ensures enough content width.
  const displayItems = [...items, ...items, ...items, ...items]; 

  return (
    <div className="track-container">
      <div className={`track-inner ${direction} ${speedClass}`}>
        {displayItems.map((src, index) => (
          <div key={index} className="logo-card">
            <img src={src} alt={`brand-logo-${index}`} className="logo-img" />
          </div>
        ))}
      </div>
    </div>
  );
};

// --- MAIN APP COMPONENT ---
export default function BrandShowcase() {
  return (
    <div className="app-container">
 

      <div className="showcase-wrapper">
        {/* Edge Blur Overlays */}
        <div className="fade-overlay fade-left"></div>
        <div className="fade-overlay fade-right"></div>

        {/* Track 1: Left -> Right */}
        <LogoRow 
          items={ROW_1} 
          direction="scroll-ltr" 
          speedClass="speed-slow" 
        />

        {/* Track 2: Right -> Left */}
        <LogoRow 
          items={ROW_2} 
          direction="scroll-rtl" 
          speedClass="speed-normal" 
        />

        {/* Track 3: Left -> Right */}
        <LogoRow 
          items={ROW_3} 
          direction="scroll-ltr" 
          speedClass="speed-fast" 
        />
      </div>
    </div>
  );
}