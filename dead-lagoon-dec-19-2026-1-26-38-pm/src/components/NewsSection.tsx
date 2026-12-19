import { ArrowRight } from 'lucide-react';
import { NEWS_UPDATES, NewsItem } from '../data/gameContent';

interface NewsSectionProps {
  onSelectArticle: (article: NewsItem) => void;
}

export function NewsSection({ onSelectArticle }: NewsSectionProps) {
  return (
    <section
      id="news"
      className="py-20 lg:py-28 bg-[#051320] border-t border-[#7DC4EB]/15"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#38BDF8] mb-2">
              11 · Announcements &amp; Updates
            </p>
            <h2 className="font-display font-bold uppercase text-[#F0F7FC] text-[clamp(2.25rem,4.5vw,3.5rem)] leading-[1.02] tracking-[0.03em]">
              NEWS &amp; DEVELOPMENT STATUS
            </h2>
          </div>
          <p className="text-sm text-[#9FC0D9] max-w-md">
            Transparent status updates distinguishing implemented gameplay features from partially
            implemented and unverified systems.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {NEWS_UPDATES.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between p-7 bg-[#091D2E] border border-[#7DC4EB]/20 hover:border-[#38BDF8]/65 transition-colors"
            >
              <div>
                <div className="flex items-center gap-2 text-xs text-[#9FC0D9] mb-4">
                  <span className="text-[#38BDF8] font-medium">{item.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.statusTag}</span>
                </div>

                <h3 className="font-display text-2xl font-bold uppercase text-[#F0F7FC] tracking-[0.03em] leading-snug mb-3">
                  {item.title}
                </h3>
                <p className="text-sm text-[#C2D8EB] leading-relaxed mb-6">{item.excerpt}</p>
              </div>

              <div className="pt-4 border-t border-[#7DC4EB]/15">
                <button
                  type="button"
                  onClick={() => onSelectArticle(item)}
                  className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase text-[#F0F7FC] hover:text-[#38BDF8] transition-colors cursor-pointer"
                >
                  <span>Read Update</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
