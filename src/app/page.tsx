import { Suspense } from "react";
import HeroSection from "@/components/HeroSection";
import LoveStoryTimeline from "@/components/LoveStoryTimeline";
import BrideGroomMessage from "@/components/BrideGroomMessage";
import CountdownSection from "@/components/CountdownSection";
import WeddingInfo from "@/components/WeddingInfo";
import LamourAd from "@/components/LamourAd";
import Footer from "@/components/Footer";
import ClientSections from "./ClientSections";
import PageContent from "./PageContent";
import ClientDynamicSections from "./ClientDynamicSections";

function LoadingPlaceholder({ text }: { text: string }) {
  return (
    <div
      style={{
        padding: "80px 20px",
        textAlign: "center",
        fontFamily: "'Press Start 2P', monospace",
        color: "#FFD700",
        fontSize: "10px",
        background: "#0D0D1A",
      }}
    >
      ⏳ {text}
    </div>
  );
}

export default function Page() {
  return (
    <>
      {/* Client-only fixed overlays (music player, floating elements) */}
      <ClientSections />

      {/* Main scroll content */}
      <main style={{ position: "relative", zIndex: 2 }}>
        <HeroSection />

        {/* Quest banner with guest name from URL param - useSearchParams requires Suspense */}
        <Suspense fallback={<LoadingPlaceholder text="Loading Quest..." />}>
          <PageContent />
        </Suspense>

        <LoveStoryTimeline />
        <BrideGroomMessage />
        <CountdownSection />

        {/* Client-only dynamic sections: PhotoAlbum, GuestBook, MiniGame */}
        <Suspense fallback={<LoadingPlaceholder text="Loading Sections..." />}>
          <ClientDynamicSections />
        </Suspense>

        <WeddingInfo />
        <LamourAd />
        <Footer />
      </main>
    </>
  );
}
