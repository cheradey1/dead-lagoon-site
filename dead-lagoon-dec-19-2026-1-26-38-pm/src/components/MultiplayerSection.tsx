import {
  FEATURE_MATRIX,
  MATCHMAKING_TIERS,
  SUBMARINE_CATALOG,
} from '../data/gameContent';

export function MultiplayerSection() {
  return (
    <section
      id="multiplayer"
      className="py-16 lg:py-24 bg-[#12171E] border-t border-white/10 scroll-mt-16"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-16">
        {/* Top Row: FFA Matchmaking Tiers & Release Accuracy Matrix */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6 space-y-6">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#38BDF8] mb-2">
                Multiplayer
              </p>
              <h2 className="font-display font-bold uppercase text-[#EEF3F8] text-[clamp(2rem,4vw,3.25rem)] leading-[1.02] tracking-[0.03em] mb-4 [text-wrap:balance]">
                Free-for-All Matchmaking Tiers
              </h2>
              <p className="text-sm sm:text-base text-[#C4D1DF] leading-relaxed">
                Matches support 2–6 human players competing independently — no teams and no AI
                opponents. Every commander fields 12 submarines of the same matchmaking tier.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-white/10 border border-white/12">
              {MATCHMAKING_TIERS.map((tier) => (
                <div key={tier.tier} className="p-5 bg-[#151B23]">
                  <p className="font-mono-tech text-xs font-semibold text-[#38BDF8] mb-1">
                    {tier.tier}
                  </p>
                  <p className="font-display text-2xl font-bold text-[#EEF3F8] tracking-[0.04em] mb-2">
                    {tier.ships.join(' · ')}
                  </p>
                  <p className="text-xs text-[#8A9CB0] leading-relaxed">{tier.note}</p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 bg-[#151B23] border border-amber-400/35">
                <p className="font-mono-tech text-[11px] font-semibold uppercase text-amber-300 mb-1.5">
                  Partially Implemented · Private Rooms
                </p>
                <p className="text-xs text-[#C4D1DF] leading-relaxed">
                  Designed for room code invites; full room creation, joining, and match start flow
                  requires release verification.
                </p>
              </div>
              <div className="p-5 bg-[#151B23] border border-amber-400/35">
                <p className="font-mono-tech text-[11px] font-semibold uppercase text-amber-300 mb-1.5">
                  Not Fully Verified · Fog of War
                </p>
                <p className="text-xs text-[#C4D1DF] leading-relaxed">
                  Server uses player-specific match views, but complete Fog of War behavior hiding
                  every enemy position and mine is pending release verification.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 bg-[#151B23] border border-white/12 p-6 sm:p-8">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#38BDF8] mb-1.5">
              Release Accuracy Matrix
            </p>
            <h3 className="font-display text-2xl font-bold uppercase text-[#EEF3F8] tracking-[0.03em] mb-5">
              Feature Implementation Status
            </h3>

            <div className="divide-y divide-white/10">
              {FEATURE_MATRIX.map((row) => (
                <div key={row.area} className="py-4 first:pt-0 last:pb-0">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                    <h4 className="text-sm font-semibold text-[#EEF3F8]">{row.area}</h4>
                    <span
                      className={`font-mono-tech text-[11px] font-semibold uppercase ${
                        row.status === 'Implemented'
                          ? 'text-[#38BDF8]'
                          : row.status === 'Partially Implemented'
                            ? 'text-amber-300'
                            : 'text-rose-300'
                      }`}
                    >
                      {row.status}
                    </span>
                  </div>
                  <p className="text-xs text-[#8A9CB0] leading-relaxed">{row.notes}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Row: Progression Table */}
        <div
          id="progression"
          className="pt-12 border-t border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start scroll-mt-20"
        >
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#38BDF8] mb-2">
              Progression
            </p>
            <h2 className="font-display font-bold uppercase text-[#EEF3F8] text-[clamp(1.85rem,3.5vw,2.75rem)] leading-[1.04] tracking-[0.03em] mb-4 [text-wrap:balance]">
              Unlock Submarines Through Experience
            </h2>
            <div className="space-y-3 text-sm sm:text-base text-[#C4D1DF] leading-relaxed">
              <p>
                Unlock progression is based on <strong className="text-[#EEF3F8]">completed matches</strong>,
                not victories.
              </p>
              <p>
                All participants in a completed Free-for-All match receive progression credit
                regardless of final placement. Cancelled matches do not grant progression.
              </p>
              <p className="text-[#8A9CB0] text-sm">
                Model A2 remains excluded from matchmaking despite its legacy progression entry.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 overflow-x-auto bg-[#151B23] border border-white/12">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/12 bg-[#0E1217] text-[11px] uppercase tracking-[0.1em] text-[#8A9CB0]">
                  <th className="py-3.5 px-5">Submarine</th>
                  <th className="py-3.5 px-5 text-right">Completed Matches</th>
                  <th className="py-3.5 px-5">Catalog Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/8 text-xs sm:text-sm">
                {SUBMARINE_CATALOG.map((ship) => (
                  <tr
                    key={ship.id}
                    className={
                      ship.matchmakingAvailable
                        ? 'hover:bg-[#1C242F]'
                        : 'bg-amber-950/20 text-amber-200'
                    }
                  >
                    <td className="py-3 px-5 font-display text-lg font-bold text-[#EEF3F8]">
                      {ship.name}
                    </td>
                    <td className="py-3 px-5 font-mono-tech text-right text-[#38BDF8]">
                      {ship.unlockMatches.toLocaleString('en-US')}
                    </td>
                    <td className="py-3 px-5 text-xs">
                      {ship.matchmakingAvailable ? (
                        <span className="text-[#C4D1DF]">
                          Tier {ship.tier} · Active Matchmaking
                        </span>
                      ) : (
                        <span className="text-amber-300 font-semibold">
                          Excluded from matchmaking (Legacy entry)
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
