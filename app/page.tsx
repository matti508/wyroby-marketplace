"use client";

import { useState } from "react";
import SplashScreen from "./components/SplashScreen";
import HeroSection from "./components/HeroSection";
import { SiteHeader } from "./components/layout/SiteHeader";
import { CategoryGrid } from "./components/home/CategoryGrid";
import { FeaturedProducts } from "./components/home/FeaturedProducts";
import { FeaturedArtisans } from "./components/home/FeaturedArtisans";
import { TrustStats } from "./components/home/TrustStats";
import { TrustStory } from "./components/home/TrustStory";
import { GoldSeparator } from "./components/GoldSeparator";
import { SiteFooter } from "./components/layout/SiteFooter";

export default function Home() {
  const [splashDone, setSplashDone] = useState(false);

  return (
    <>
      {!splashDone && <SplashScreen onExit={() => setSplashDone(true)} />}

      <HeroSection animate />

      <div
        className="relative"
        style={{
          zIndex: 10,
          borderRadius: "24px 24px 0 0",
          boxShadow: "0 -12px 60px rgba(0,0,0,0.35)",
          overflow: "hidden",
          backgroundColor: "#1C1C1E",
          marginTop: "-1px",
        }}
      >
        <SiteHeader />

        <main>
          <CategoryGrid />
          <GoldSeparator bg="dark" />
          <FeaturedProducts />
          <GoldSeparator bg="dark" />
          <FeaturedArtisans />
          <GoldSeparator bg="dark" />
          <TrustStats />
          <TrustStory />
        </main>

        <SiteFooter />
      </div>
    </>
  );
}
