import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { DeadLagoonLogo } from './DeadLagoonLogo';

interface NavbarProps {
  onWatchTrailer: () => void;
}

const PRIMARY_NAV = [
  { label: 'Game', href: '#the-game' },
  { label: 'Fleet', href: '#submarine-fleet' },
  { label: 'Rules', href: '#game-rules' },
  { label: 'Leaderboard', href: '#leaderboard' },
  { label: 'Media', href: '#gallery' },
  { label: 'News', href: '#news' },
];

const ALL_SECTIONS = [
  { label: 'Home', href: '#top' },
  { label: 'News & Status', href: '#news' },
  { label: 'The Game', href: '#the-game' },
  { label: 'How to Play', href: '#how-to-play' },
  { label: 'Submarine Fleet', href: '#submarine-fleet' },
  { label: 'Game Rules', href: '#game-rules' },
  { label: 'Weapons', href: '#weapons' },
  { label: 'Multiplayer', href: '#multiplayer' },
  { label: 'Progression', href: '#progression' },
  { label: 'Leaderboard', href: '#leaderboard' },
  { label: 'Shop', href: '#shop' },
  { label: 'Gallery & Trailer', href: '#gallery' },
  { label: 'FAQ', href: '#faq' },
];

export function Navbar({ onWatchTrailer }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 32);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#0E1217]/95 backdrop-blur-md border-b border-white/10'
          : 'bg-gradient-to-b from-[#0A0D11]/95 via-[#0A0D11]/65 to-transparent border-b border-white/5'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#top"
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] shrink-0"
          aria-label="Dead Lagoon Home"
        >
          <DeadLagoonLogo size="sm" />
        </a>

        {/* Zone 2: 5 concise single-line text links */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-8">
          {PRIMARY_NAV.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 text-[13px] font-semibold tracking-[0.12em] uppercase text-[#D8E2EC] hover:text-[#38BDF8] transition-colors whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-[#38BDF8] hover:after:w-full after:transition-all after:duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="hidden lg:flex items-center shrink-0">
          <button
            type="button"
            onClick={onWatchTrailer}
            className="px-5 py-2.5 text-xs font-bold tracking-[0.12em] uppercase text-[#07111A] bg-[#38BDF8] hover:bg-[#7DD3FC] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            Watch Trailer
          </button>
        </div>

        {/* Mobile Drawer Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#EEF3F8] hover:text-[#38BDF8] transition-colors cursor-pointer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#0E1217] border-b border-white/12 px-5 py-5 max-h-[80vh] overflow-y-auto">
          <nav className="grid grid-cols-2 gap-x-4 gap-y-1 mb-5" aria-label="All Sections">
            {ALL_SECTIONS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-2.5 text-xs font-semibold tracking-[0.08em] uppercase text-[#E2EBF4] hover:text-[#38BDF8] border-b border-white/8 whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onWatchTrailer();
            }}
            className="w-full min-h-[44px] px-4 py-2.5 text-xs font-bold tracking-[0.12em] uppercase text-[#07111A] bg-[#38BDF8] hover:bg-[#7DD3FC] cursor-pointer whitespace-nowrap"
          >
            Watch Trailer
          </button>
        </div>
      )}
    </header>
  );
}
