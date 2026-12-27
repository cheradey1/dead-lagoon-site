import { DeadLagoonLogo } from './DeadLagoonLogo';

interface FooterProps {
  onOpenStatusNotice: () => void;
}

export function Footer({ onOpenStatusNotice }: FooterProps) {
  return (
    <footer className="bg-[#0A0D11] border-t border-white/10 pt-14 pb-10">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/10">
          <div className="md:col-span-5">
            <DeadLagoonLogo size="md" />
            <p className="mt-4 text-sm font-semibold text-[#EEF3F8] tracking-[0.06em] uppercase">
              Tactical Submarine Warfare
            </p>
            <p className="mt-2 text-sm text-[#8A9CB0] max-w-sm leading-relaxed">
              Command your fleet of 12 submarines, plan your attacks on the hex board, and outlast
              every opponent.
            </p>
            <button
              type="button"
              onClick={onOpenStatusNotice}
              className="mt-5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.1em] text-[#EEF3F8] bg-[#151B23] border border-white/15 hover:border-[#38BDF8] hover:text-[#38BDF8] transition-colors cursor-pointer"
            >
              View Build &amp; Release Status
            </button>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-xs font-semibold tracking-[0.14em] uppercase text-[#EEF3F8] mb-4">
              Game
            </h4>
            <ul className="space-y-2.5 text-sm text-[#8A9CB0]">
              <li>
                <a href="#the-game" className="hover:text-[#38BDF8] transition-colors">
                  The Game
                </a>
              </li>
              <li>
                <a href="#how-to-play" className="hover:text-[#38BDF8] transition-colors">
                  How to Play
                </a>
              </li>
              <li>
                <a href="#submarine-fleet" className="hover:text-[#38BDF8] transition-colors">
                  Submarine Hangar
                </a>
              </li>
              <li>
                <a href="#game-rules" className="hover:text-[#38BDF8] transition-colors">
                  Game Rules
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-xs font-semibold tracking-[0.14em] uppercase text-[#EEF3F8] mb-4">
              Combat &amp; Media
            </h4>
            <ul className="space-y-2.5 text-sm text-[#8A9CB0]">
              <li>
                <a href="#weapons" className="hover:text-[#38BDF8] transition-colors">
                  Weapons
                </a>
              </li>
              <li>
                <a href="#multiplayer" className="hover:text-[#38BDF8] transition-colors">
                  Multiplayer
                </a>
              </li>
              <li>
                <a href="#shop" className="hover:text-[#38BDF8] transition-colors">
                  Shop
                </a>
              </li>
              <li>
                <a href="#leaderboard" className="hover:text-[#38BDF8] transition-colors">
                  Global Leaderboard
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-[#38BDF8] transition-colors">
                  Media &amp; Trailer
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-xs font-semibold tracking-[0.14em] uppercase text-[#EEF3F8] mb-4">
              Legal &amp; Account
            </h4>
            <ul className="space-y-2.5 text-sm text-[#8A9CB0]">
              <li>
                <a
                  href="#privacy-policy"
                  className="hover:text-[#38BDF8] transition-colors cursor-pointer text-left"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="#terms-of-service"
                  className="hover:text-[#38BDF8] transition-colors cursor-pointer text-left"
                >
                  Terms of Service
                </a>
              </li>
              <li>
                <a
                  href="#account-deletion"
                  className="hover:text-[#38BDF8] transition-colors cursor-pointer text-left"
                >
                  Delete Account
                </a>
              </li>
              <li>
                <a
                  href="#support"
                  className="hover:text-[#38BDF8] transition-colors cursor-pointer text-left"
                >
                  Support
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#6E8196]">
          <p>Copyright © Dead Lagoon. All rights reserved.</p>
          <p>Informational game showcase aligned with verified Dead Lagoon documentation.</p>
        </div>
      </div>
    </footer>
  );
}
