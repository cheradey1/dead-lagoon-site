import { SUPPLIED_ASSETS, THE_GAME_FEATURES } from '../data/gameContent';

const HOW_TO_PLAY_CARDS = [
  {
    step: '01',
    title: 'Prepare Your Fleet',
    lines: [
      'Each player enters the match with 12 submarines of their selected submarine type.',
      'During the placement phase, you have 30 seconds to position your fleet on the battlefield.',
      'Multiple submarines can occupy the same hex.',
    ],
  },
  {
    step: '02',
    title: 'Take Your Turn',
    lines: [
      'Players act in sequence. Each turn allows up to two successful actions:',
      'MOVE — move one of your submarines to an adjacent hex.',
      'ROCKET — attack a selected hex with a rocket.',
      'TORPEDO — launch a torpedo in one of six directions.',
      'MINE — deploy a naval mine within the submarine’s permitted mine range.',
    ],
  },
  {
    step: '03',
    title: 'Eliminate Opponents',
    lines: [
      'Destroy all surviving submarines belonging to an opponent to eliminate that player.',
      'An eliminated player no longer takes turns.',
    ],
  },
  {
    step: '04',
    title: 'Become the Last Survivor',
    lines: [
      'The match ends when only one player has surviving submarines.',
      'That player wins.',
    ],
  },
];

export function GameOverviewSection() {
  return (
    <section
      id="the-game"
      className="py-16 lg:py-24 bg-[#12171E] border-t border-white/10 scroll-mt-16"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-16">
        {/* Top Split: Concept + Battlefield Screenshot */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#38BDF8] mb-2">
                The Game
              </p>
              <h2 className="font-display font-bold uppercase text-[#EEF3F8] text-[clamp(2rem,4vw,3.25rem)] leading-[1.02] tracking-[0.03em] mb-5 [text-wrap:balance]">
                A Tactical Battle Beneath the Surface
              </h2>

              <div className="space-y-3.5 text-sm sm:text-base text-[#C4D1DF] leading-relaxed">
                <p>
                  Dead Lagoon is a turn-based tactical submarine combat game built around
                  positioning, planning, and strategic decisions.
                </p>
                <p>
                  Every player commands a fleet of 12 submarines of one selected type across a
                  shared hexagonal battlefield. There are no teams in the main Free-for-All mode —
                  every opponent is a potential threat.
                </p>
                <p className="text-[#EEF3F8] font-semibold">
                  Eliminate every opponent and be the last player with surviving submarines.
                </p>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#8A9CB0] mb-3">
                Core Features
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 text-xs sm:text-sm text-[#D8E2EC]">
                {THE_GAME_FEATURES.map((feat) => (
                  <li key={feat} className="leading-snug flex items-start gap-2">
                    <span className="mt-1.5 w-1 h-1 bg-[#38BDF8] shrink-0" aria-hidden="true" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#0E1217] border border-white/12 overflow-hidden flex flex-col">
            <div className="flex-1 min-h-[280px] relative overflow-hidden">
              <img
                src={SUPPLIED_ASSETS.gameplayHex}
                alt="Actual Dead Lagoon gameplay screenshot showing hexagonal battlefield and 12 deployed submarines"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="px-5 py-3 bg-[#151B23] border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs text-[#8A9CB0]">
              <span>Actual Gameplay Screenshot · Shared Hexagonal Battlefield</span>
              <a
                href="#trailer"
                className="font-semibold uppercase tracking-[0.08em] text-[#38BDF8] hover:underline"
              >
                Watch Gameplay Video →
              </a>
            </div>
          </div>
        </div>

        {/* How to Play — Clean Horizontal 4-Step Guide */}
        <div id="how-to-play" className="pt-12 border-t border-white/10 scroll-mt-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#38BDF8] mb-2">
                How to Play
              </p>
              <h2 className="font-display font-bold uppercase text-[#EEF3F8] text-[clamp(1.85rem,3.5vw,2.75rem)] leading-[1.04] tracking-[0.03em]">
                Command Your Fleet in 4 Steps
              </h2>
            </div>
            <p className="text-sm text-[#8A9CB0]">
              From 30-second fleet placement to final survivor victory
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 border border-white/12">
            {HOW_TO_PLAY_CARDS.map((card) => (
              <div key={card.step} className="p-6 bg-[#151B23] flex flex-col">
                <span className="font-mono-tech text-xs font-semibold text-[#38BDF8] tracking-[0.14em]">
                  Step {card.step}
                </span>
                <h3 className="font-display text-xl sm:text-2xl font-bold uppercase text-[#EEF3F8] tracking-[0.03em] mt-2 mb-3">
                  {card.title}
                </h3>
                <ul className="space-y-2 text-xs sm:text-sm text-[#C4D1DF] leading-relaxed">
                  {card.lines.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
