import { ArrowRight, Download, Play } from 'lucide-react';
import { SUPPLIED_ASSETS, NewsItem, NEWS_UPDATES } from '../data/gameContent';

interface HeroConceptsProps {
  onWatchTrailer: () => void;
  onSelectArticle: (article: NewsItem) => void;
}

const PORTAL_METRICS = [
  { label: 'Players', value: '2–6 FFA' },
  { label: 'Fleet Size', value: '12 Ships' },
  { label: 'Active Models', value: '9 (Tiers 1–3)' },
  { label: 'Turn Timer', value: '30s · 2 Actions' },
];

const NEWS_THUMBNAILS: Record<string, { src: string; isSprite: boolean }> = {
  'catalog-and-rules-published': { src: SUPPLIED_ASSETS.ships.E2, isSprite: true },
  'fog-of-war-and-rooms': { src: SUPPLIED_ASSETS.gameplayHex, isSprite: false },
  'google-play-shop-status': { src: SUPPLIED_ASSETS.ships.D1, isSprite: true },
};

export function HeroConcepts({ onWatchTrailer, onSelectArticle }: HeroConceptsProps) {
  return (
    <section
      id="top"
      className="relative w-full bg-[#0E1217] overflow-hidden"
      aria-label="Dead Lagoon Home"
    >
      {/* Full-bleed War Thunder-style Hero Banner */}
      <div className="relative min-h-[540px] lg:min-h-[620px] flex items-center pt-20 pb-24 lg:pb-28">
        <div className="absolute inset-0 z-0 overflow-hidden bg-[#0E1217]">
          <img
            src={SUPPLIED_ASSETS.gameplayHex}
            alt="Dead Lagoon hexagonal battlefield gameplay screenshot"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center animate-ken-burns"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(14,18,23,0.96) 0%, rgba(14,18,23,0.82) 48%, rgba(14,18,23,0.42) 100%), linear-gradient(to top, #0E1217 0%, rgba(14,18,23,0.18) 38%, rgba(14,18,23,0.68) 100%)',
            }}
          />
        </div>

        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-12 py-8 lg:py-12">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase text-[#38BDF8] mb-3">
              Tactical Submarine Warfare
            </p>
            <h1 className="font-display font-bold uppercase text-[#FFFFFF] text-[clamp(3.25rem,7.2vw,5.75rem)] leading-[0.94] tracking-[0.04em] mb-4">
              Dead <span className="text-[#38BDF8]">Lagoon</span>
            </h1>
            <p className="font-display text-xl sm:text-2xl uppercase tracking-[0.04em] text-[#E6EDF5] mb-4 [text-wrap:balance]">
              Enter the battlefield. Command your fleet. Outlast every opponent.
            </p>
            <p className="text-sm sm:text-base text-[#C4D1DF] leading-relaxed max-w-xl mb-8">
              Turn-based multiplayer submarine warfare for 2–6 independent players. Deploy 12
              submarines on a shared hexagonal battlefield, strike with rockets, torpedoes, and
              mines, and become the last surviving commander.
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5">
              <a
                href="https://drive.google.com/uc?export=download&id=1VG_jcLuethjdW0Ns73JaAHLYaVf-sPIU"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto min-h-[48px] px-7 py-3.5 inline-flex items-center justify-center gap-2 text-xs sm:text-sm font-bold tracking-[0.12em] uppercase bg-[#38BDF8] hover:bg-[#7DD3FC] text-[#07111A] transition-colors whitespace-nowrap shrink-0"
              >
                <Download className="w-4 h-4" />
                <span>Download for Android</span>
              </a>
              <a
                href="#submarine-fleet"
                className="w-full sm:w-auto min-h-[48px] px-6 py-3.5 inline-flex items-center justify-center gap-2 text-xs sm:text-sm font-semibold tracking-[0.12em] uppercase text-[#EEF3F8] bg-[#151B23]/85 border border-white/25 hover:border-[#38BDF8] hover:text-[#38BDF8] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Explore Submarine Fleet</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={onWatchTrailer}
                className="w-full sm:w-auto min-h-[48px] px-6 py-3.5 inline-flex items-center justify-center gap-2 text-xs sm:text-sm font-semibold tracking-[0.12em] uppercase text-[#EEF3F8] bg-[#151B23]/85 border border-white/25 hover:border-[#38BDF8] hover:text-[#38BDF8] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>Watch Trailer</span>
              </button>
              <a
                href="#how-to-play"
                className="px-3 py-2 text-center sm:text-left text-xs sm:text-sm font-semibold tracking-[0.1em] uppercase text-[#B8C7D9] hover:text-[#38BDF8] transition-colors whitespace-nowrap"
              >
                How to Play
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* War Thunder-style Key Match Facts Bar + Overlapping 3-Card News Strip */}
      <div className="relative z-20 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 -mt-14 pb-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 bg-[#151B23] border border-white/12 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
          {PORTAL_METRICS.map((item) => (
            <div key={item.label} className="px-5 py-4 flex items-baseline justify-between gap-3">
              <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#8A9CB0]">
                {item.label}
              </span>
              <span className="font-mono-tech text-sm font-semibold text-[#EEF3F8] whitespace-nowrap">
                {item.value}
              </span>
            </div>
          ))}
        </div>

        {/* Portal News Strip directly below Hero Fold */}
        <div id="news" className="pt-10 scroll-mt-20">
          <div className="flex flex-wrap items-baseline justify-between gap-3 mb-5">
            <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-[0.04em] text-[#EEF3F8]">
              Latest Updates &amp; Status
            </h2>
            <p className="text-xs text-[#8A9CB0]">
              Transparent breakdown of implemented, partial, and unverified systems
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {NEWS_UPDATES.map((item) => {
              const thumb = NEWS_THUMBNAILS[item.id];
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectArticle(item)}
                  className="group text-left bg-[#151B23] border border-white/10 hover:border-[#38BDF8]/60 transition-colors flex flex-col cursor-pointer overflow-hidden"
                >
                  <div className="relative h-40 w-full bg-[#10151C] overflow-hidden border-b border-white/8 flex items-center justify-center">
                    {thumb && (
                      <img
                        src={thumb.src}
                        alt={item.title}
                        referrerPolicy="no-referrer"
                        className={`w-full h-full transition-transform duration-300 group-hover:scale-105 ${
                          thumb.isSprite ? 'object-contain p-4 hangar-grid' : 'object-cover'
                        }`}
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0E1217]/80 via-transparent to-transparent pointer-events-none" />
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-[#8A9CB0] mb-2">
                        <span className="text-[#38BDF8] font-medium">{item.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{item.statusTag}</span>
                      </div>
                      <h3 className="font-display text-xl font-bold uppercase text-[#EEF3F8] group-hover:text-[#38BDF8] transition-colors tracking-[0.02em] leading-snug mb-2">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#B8C7D9] leading-relaxed line-clamp-2">
                        {item.excerpt}
                      </p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-[#38BDF8]">
                      Read Details
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
