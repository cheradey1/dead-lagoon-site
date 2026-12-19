import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/gameContent';

export function FaqSection() {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  return (
    <section
      id="faq"
      className="py-16 lg:py-24 bg-[#0E1217] border-t border-white/10 scroll-mt-16"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#38BDF8] mb-2">
              FAQ
            </p>
            <h2 className="font-display font-bold uppercase text-[#EEF3F8] text-[clamp(2rem,4vw,3rem)] leading-[1.02] tracking-[0.03em] mb-4 [text-wrap:balance]">
              Common Player Questions
            </h2>
            <p className="text-sm text-[#B8C7D9] leading-relaxed">
              Verified answers covering match size, timers, friendly fire, ship A2 availability, and
              Google Play status.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-white/10 border-t border-b border-white/10">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? '' : item.id)}
                    className="w-full py-4.5 flex items-center justify-between gap-4 text-left cursor-pointer group focus:outline-none focus-visible:text-[#38BDF8]"
                  >
                    <span className="font-display text-lg sm:text-xl font-semibold uppercase tracking-[0.02em] text-[#EEF3F8] group-hover:text-[#38BDF8] transition-colors">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#38BDF8] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="pb-4 pr-8 text-sm sm:text-base text-[#C4D1DF] leading-relaxed">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
