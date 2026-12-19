import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroConcepts } from './components/HeroConcepts';
import { GameOverviewSection } from './components/GameOverviewSection';
import { GameRulesSection } from './components/GameRulesSection';
import { GameplaySection } from './components/GameplaySection';
import { SubmarineFleetSection } from './components/SubmarineFleetSection';
import { MultiplayerSection } from './components/MultiplayerSection';
import { ShopSection } from './components/ShopSection';
import { MediaSection } from './components/MediaSection';
import { DownloadSection } from './components/DownloadSection';
import { FaqSection } from './components/FaqSection';
import { Footer, LegalDocKey } from './components/Footer';
import { LightboxModal, ReaderModal, StatusModal, TrailerModal } from './components/Modals';
import { IdleFrostOverlay } from './components/IdleFrostOverlay';
import { GalleryMediaItem, NewsItem } from './data/gameContent';

export default function App() {
  const [statusOpen, setStatusOpen] = useState(false);
  const [trailerOpen, setTrailerOpen] = useState(false);
  const [lightboxFrame, setLightboxFrame] = useState<GalleryMediaItem | null>(null);
  const [activeArticle, setActiveArticle] = useState<NewsItem | null>(null);
  const [activeLegalDoc, setActiveLegalDoc] = useState<LegalDocKey | null>(null);

  return (
    <div className="min-h-screen bg-[#0E1217] text-[#EEF3F8]">
      <Navbar onWatchTrailer={() => setTrailerOpen(true)} />

      <main>
        {/* Hero Banner + Key Facts + 3-Card News & Status Strip */}
        <HeroConcepts
          onWatchTrailer={() => setTrailerOpen(true)}
          onSelectArticle={(article) => setActiveArticle(article)}
        />

        {/* The Game & 4-Step How to Play */}
        <GameOverviewSection />

        {/* Interactive Submarine Hangar (9 Available + 3D .GLB Viewer + Compare + Table) */}
        <SubmarineFleetSection />

        {/* Game Rules & Interactive Center-to-Center Hex Diagram */}
        <GameRulesSection />

        {/* Weapons & Ordnance */}
        <GameplaySection />

        {/* Multiplayer Tiers, Status Matrix & Progression Table */}
        <MultiplayerSection />

        {/* Shop Configuration & Unverified Google Play Notice */}
        <ShopSection />

        {/* Unified Media Hub (16:9 Gallery + 9:16 TikTok Official Video) */}
        <MediaSection onOpenLightbox={(frame) => setLightboxFrame(frame)} />

        {/* Download for Android (External Google Drive APK URL) */}
        <DownloadSection />

        {/* Frequently Asked Questions */}
        <FaqSection />
      </main>

      <Footer
        onOpenLegal={(doc) => setActiveLegalDoc(doc)}
        onOpenStatusNotice={() => setStatusOpen(true)}
      />

      <StatusModal open={statusOpen} onClose={() => setStatusOpen(false)} />

      <TrailerModal open={trailerOpen} onClose={() => setTrailerOpen(false)} />

      <LightboxModal
        frame={lightboxFrame}
        onClose={() => setLightboxFrame(null)}
        onSelectFrame={(frame) => setLightboxFrame(frame)}
      />

      <ReaderModal
        article={activeArticle}
        legalDoc={activeLegalDoc}
        onClose={() => {
          setActiveArticle(null);
          setActiveLegalDoc(null);
        }}
      />

      <IdleFrostOverlay
        disabled={
          statusOpen ||
          trailerOpen ||
          Boolean(lightboxFrame) ||
          Boolean(activeArticle) ||
          Boolean(activeLegalDoc)
        }
      />
    </div>
  );
}
