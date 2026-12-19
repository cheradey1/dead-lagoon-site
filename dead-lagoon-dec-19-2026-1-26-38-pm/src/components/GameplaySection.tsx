import { WEAPONS_DATA } from '../data/gameContent';

export function GameplaySection() {
  return (
    <section
      id="weapons"
      className="py-16 lg:py-24 bg-[#0E1217] border-t border-white/10 scroll-mt-16"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#38BDF8] mb-2">
              Ordnance &amp; Weapons
            </p>
            <h2 className="font-display font-bold uppercase text-[#EEF3F8] text-[clamp(2rem,4vw,3.25rem)] leading-[1.02] tracking-[0.03em]">
              Three Ways to Attack
            </h2>
          </div>
          <p className="text-sm text-[#8A9CB0] max-w-md">
            Choose your weapon carefully — each ordnance type follows distinct hex targeting and
            friendly-fire rules.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-px bg-white/10 border border-white/12">
          {WEAPONS_DATA.map((weapon) => (
            <article key={weapon.id} className="flex flex-col bg-[#151B23]">
              <div className="h-52 hangar-grid border-b border-white/10 flex items-center justify-center p-6">
                <img
                  src={weapon.image}
                  alt={`Dead Lagoon ${weapon.name} ordnance`}
                  referrerPolicy="no-referrer"
                  className="max-h-36 w-auto object-contain drop-shadow-[0_18px_24px_rgba(0,0,0,0.65)]"
                />
              </div>

              <div className="p-6 sm:p-7 flex-1 flex flex-col">
                <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase text-[#EEF3F8] tracking-[0.03em] mb-1.5">
                  {weapon.name}
                </h3>
                <p className="text-sm font-semibold text-[#38BDF8] mb-4">{weapon.headline}</p>

                <ul className="space-y-2.5 pt-4 border-t border-white/10 text-xs sm:text-sm text-[#C4D1DF]">
                  {weapon.rules.map((rule) => (
                    <li key={rule} className="flex items-start gap-2.5 leading-relaxed">
                      <span
                        className="mt-2 w-1 h-1 bg-[#38BDF8] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{rule}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
