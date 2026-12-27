import { useEffect, useState } from 'react';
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
import { Footer } from './components/Footer';
import { LightboxModal, ReaderModal, StatusModal, TrailerModal } from './components/Modals';
import { IdleFrostOverlay } from './components/IdleFrostOverlay';
import { GalleryMediaItem, NewsItem } from './data/gameContent';
import {
  AccountDeletionPage,
  LegalRoute,
  PrivacyPolicyPage,
  SupportPage,
  TermsPage,
} from './components/LegalPages';
import { LeaderboardPage } from './components/LeaderboardPage';

const LEGAL_ROUTES: LegalRoute[] = [
  'privacy-policy',
  'terms-of-service',
  'account-deletion',
  'support',
];

function getLegalRoute(): LegalRoute | null {
  const hash = window.location.hash.replace(/^#/, '');
  return LEGAL_ROUTES.includes(hash as LegalRoute) ? (hash as LegalRoute) : null;
}

export default function App() {
  const [statusOpen, setStatusOpen] = useState(false);
  const [trailerOpen, setTrailerOpen] = useState(false);
  const [lightboxFrame, setLightboxFrame] = useState<GalleryMediaItem | null>(null);
  const [activeArticle, setActiveArticle] = useState<NewsItem | null>(null);
  const [legalRoute, setLegalRoute] = useState<LegalRoute | null>(getLegalRoute);
  const [leaderboardOpen, setLeaderboardOpen] = useState(
    window.location.hash.replace(/^#/, '') === 'leaderboard',
  );

  useEffect(() => {
    const onHashChange = () => {
      setLegalRoute(getLegalRoute());
      setLeaderboardOpen(window.location.hash.replace(/^#/, '') === 'leaderboard');
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    if (legalRoute || leaderboardOpen) window.scrollTo({ top: 0, behavior: 'instant' });
  }, [legalRoute, leaderboardOpen]);

  return (
    <div className="min-h-screen bg-[#0E1217] text-[#EEF3F8]">
      <Navbar onWatchTrailer={() => setTrailerOpen(true)} />

      {legalRoute ? (
        <>
          {legalRoute === 'privacy-policy' && <PrivacyPolicyPage />}
          {legalRoute === 'terms-of-service' && <TermsPage />}
          {legalRoute === 'account-deletion' && <AccountDeletionPage />}
          {legalRoute === 'support' && <SupportPage />}
        </>
      ) : leaderboardOpen ? (
        <LeaderboardPage />
      ) : (
        <main id="top">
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
      )}

      <Footer onOpenStatusNotice={() => setStatusOpen(true)} />

      <StatusModal open={statusOpen} onClose={() => setStatusOpen(false)} />

      <TrailerModal open={trailerOpen} onClose={() => setTrailerOpen(false)} />

      <LightboxModal
        frame={lightboxFrame}
        onClose={() => setLightboxFrame(null)}
        onSelectFrame={(frame) => setLightboxFrame(frame)}
      />

      <ReaderModal
        article={activeArticle}
        onClose={() => {
          setActiveArticle(null);
        }}
      />

      <IdleFrostOverlay
        disabled={
          statusOpen ||
          trailerOpen ||
          Boolean(lightboxFrame) ||
          Boolean(activeArticle)
        }
      />
    </div>
  );
}
