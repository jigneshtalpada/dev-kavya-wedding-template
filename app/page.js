"use client";

import { useState, useEffect } from "react";
import ScrollEngine from "@/components/effects/ScrollEngine";
import CustomCursor from "@/components/effects/CustomCursor";
import FloatingNav from "@/components/navigation/FloatingNav";
import RoyalToranIntro from "@/components/sections/RoyalToranIntro";
import GaneshVandana from "@/components/sections/GaneshVandana";
import MainHero from "@/components/sections/MainHero";
import FamilyInvitation from "@/components/sections/FamilyInvitation";
import LoveStory from "@/components/sections/LoveStory";
import WeddingCountdown from "@/components/sections/WeddingCountdown";
import WeddingEvents from "@/components/sections/WeddingEvents";
import CulturalShowcase from "@/components/sections/CulturalShowcase";
import GarbaSangeet from "@/components/sections/GarbaSangeet";
import PhotoGallery from "@/components/sections/PhotoGallery";
import VenueLocation from "@/components/sections/VenueLocation";
import InteractiveRsvp from "@/components/sections/InteractiveRsvp";
import ScratchReveal from "@/components/sections/ScratchReveal";
import WeddingWishes from "@/components/sections/WeddingWishes";
import DigitalGift from "@/components/sections/DigitalGift";
import ClosingSection from "@/components/sections/ClosingSection";

export default function ShubhlagnaHomePage() {
  const [showIntro, setShowIntro] = useState(true);
  const [introCompleted, setIntroCompleted] = useState(false);

  useEffect(() => {
    if (showIntro) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [showIntro]);

  const handleIntroComplete = () => {
    setShowIntro(false);
    setIntroCompleted(true);
  };

  const handleReplayIntro = () => {
    window.scrollTo({ top: 0, behavior: "instant" });
    setShowIntro(true);
    setIntroCompleted(false);
  };

  return (
    <>
      <ScrollEngine isIntroLocked={showIntro} />
      <CustomCursor />

      {showIntro && <RoyalToranIntro onComplete={handleIntroComplete} />}

      <FloatingNav visible={!showIntro} />

      <main id="main-content">
        {/* Section 02: Sacred Ganesh Vandana */}
        <GaneshVandana />

        {/* Section 03: Cinematic Main Hero */}
        <MainHero introCompleted={introCompleted} />

        {/* Section 04: Family Invitation */}
        <FamilyInvitation />

        {/* Section 05: Our Love Story */}
        <LoveStory />

        {/* Section 06: Wedding Countdown */}
        <WeddingCountdown />

        {/* Section 07: Gujarati Wedding Celebrations */}
        <WeddingEvents />

        {/* Section 08: Traditional Gujarati Culture Animations */}
        <CulturalShowcase />

        {/* Section 09: Garba & Sangeet Experience */}
        <GarbaSangeet />

        {/* Section 10: Cinematic Photo Gallery */}
        <PhotoGallery />

        {/* Section 11: Venue & Location */}
        <VenueLocation />

        {/* Section 12: Interactive RSVP */}
        <InteractiveRsvp />

        {/* Section 13: Scratch & Reveal */}
        <ScratchReveal />

        {/* Section 14: Wedding Wishes */}
        <WeddingWishes />

        {/* Section 15: Digital Gift */}
        <DigitalGift />
      </main>

      {/* Section 16: Final Emotional Closing */}
      <ClosingSection onReplayIntro={handleReplayIntro} />
    </>
  );
}
