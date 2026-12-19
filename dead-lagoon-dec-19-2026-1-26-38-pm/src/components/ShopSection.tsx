import { AlertCircle } from 'lucide-react';
import { SHOP_PRODUCTS } from '../data/gameContent';

export function ShopSection() {
  return (
    <section
      id="shop"
      className="py-16 lg:py-24 bg-[#0E1217] border-t border-white/10 scroll-mt-16"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#38BDF8] mb-2">
              Shop Configuration
            </p>
            <h2 className="font-display font-bold uppercase text-[#EEF3F8] text-[clamp(2rem,4vw,3.25rem)] leading-[1.02] tracking-[0.03em] mb-3 [text-wrap:balance]">
              Permanent Submarine Unlocks
            </h2>
            <p className="text-sm sm:text-base text-[#C4D1DF] leading-relaxed">
              Four optional permanent unlock products serve as an alternative to match progression.
              They do not alter combat rules, ammunition, weapon ranges, fleet size, or matchmaking
              tier.
            </p>
          </div>

          <div className="lg:max-w-md p-4 bg-[#151B23] border border-amber-400/40 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-amber-300 shrink-0 mt-0.5" />
            <p className="text-xs text-[#C4D1DF] leading-relaxed">
              <strong className="text-amber-300">Unverified Google Play Billing:</strong> Active
              purchase buttons and live localized prices are omitted until runtime purchase flow
              testing is completed.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 border border-white/12">
          {SHOP_PRODUCTS.map((offer) => (
            <article key={offer.shipId} className="flex flex-col justify-between bg-[#151B23]">
              <div>
                <div className="h-48 hangar-grid border-b border-white/10 flex items-center justify-center p-4">
                  <img
                    src={offer.image}
                    alt={`Dead Lagoon submarine ${offer.shipId}`}
                    referrerPolicy="no-referrer"
                    className="max-h-40 w-auto object-contain drop-shadow-[0_16px_22px_rgba(0,0,0,0.6)]"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-baseline justify-between gap-2 mb-1">
                    <h3 className="font-display text-3xl font-bold uppercase text-[#EEF3F8]">
                      {offer.shipId}
                    </h3>
                    <span className="font-mono-tech text-xs font-semibold text-[#38BDF8]">
                      Tier {offer.tier}
                    </span>
                  </div>
                  <p className="font-mono-tech text-xs text-[#8A9CB0] mb-3">{offer.productId}</p>
                  <p className="text-xs sm:text-sm text-[#C4D1DF] leading-relaxed">
                    {offer.description}
                  </p>
                </div>
              </div>

              <div className="px-6 py-3 bg-[#10151C] border-t border-white/8 text-[11px] font-medium uppercase tracking-[0.08em] text-[#8A9CB0]">
                Google Play Verification Pending
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
