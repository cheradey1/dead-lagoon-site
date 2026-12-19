import { useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, Maximize2 } from 'lucide-react';
import {
  GALLERY_MEDIA,
  GalleryCategory,
  GalleryMediaItem,
  SUPPLIED_ASSETS,
} from '../data/gameContent';
import { ShortsPlayer } from './ShortsPlayer';

interface MediaSectionProps {
  onOpenLightbox: (frame: GalleryMediaItem) => void;
}

const GALLERY_CATEGORIES: ('ALL' | GalleryCategory)[] = [
  'ALL',
  'Battlefield',
  'Main Menu',
  'Submarine Fleet',
  'Rocket Combat',
  'Torpedo Combat',
  'Mine Warfare',
];

export function MediaSection({ onOpenLightbox }: MediaSectionProps) {
  const [categoryFilter, setCategoryFilter] = useState<'ALL' | GalleryCategory>('ALL');
  const [activeIndex, setActiveIndex] = useState(0);

  const items =
    categoryFilter === 'ALL'
      ? GALLERY_MEDIA
      : GALLERY_MEDIA.filter((item) => item.category === categoryFilter);

  const safeIndex = activeIndex >= items.length ? 0 : activeIndex;
  const currentFrame = items[safeIndex] ?? GALLERY_MEDIA[0];

  const prevSlide = () => {
    setActiveIndex((prev) => (prev <= 0 ? items.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setActiveIndex((prev) => (prev >= items.length - 1 ? 0 : prev + 1));
  };

  return (
    <section
      id="gallery"
      className="py-16 lg:py-24 bg-[#12171E] border-t border-white/10 scroll-mt-16"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-16">
        {/* Official Videos Row: 16:9 YouTube Gameplay + 9:16 TikTok Promo Short */}
        <div id="trailer" className="scroll-mt-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#38BDF8] mb-2">
                Official Videos
              </p>
              <h2 className="font-display font-bold uppercase text-[#EEF3F8] text-[clamp(2rem,4vw,3.25rem)] leading-[1.02] tracking-[0.03em]">
                Gameplay &amp; Promotional Shorts
              </h2>
            </div>
            <p className="text-sm text-[#8A9CB0] max-w-md">
              Watch real Dead Lagoon gameplay in widescreen 16:9 alongside the vertical 9:16 TikTok
              promotional video.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Widescreen 16:9 Real Gameplay Video (YouTube) */}
            <div className="lg:col-span-8 bg-[#151B23] border border-white/12 p-5 sm:p-6 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <div>
                    <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#38BDF8]">
                      Real Gameplay · 16:9
                    </p>
                    <h3 className="font-display text-2xl font-bold uppercase text-[#EEF3F8] tracking-[0.03em]">
                      Dead Lagoon Gameplay Showcase
                    </h3>
                  </div>
                  <a
                    href={SUPPLIED_ASSETS.gameplayVideo.shareUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-[#EEF3F8] bg-[#0E1217] border border-white/15 hover:border-[#38BDF8] hover:text-[#38BDF8] transition-colors whitespace-nowrap"
                  >
                    <span>Open on YouTube</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>

                <div className="relative aspect-[16/9] w-full bg-[#0E1217] border border-white/12 overflow-hidden">
                  <iframe
                    src={SUPPLIED_ASSETS.gameplayVideo.embedUrl}
                    title="Dead Lagoon Real Gameplay Video"
                    className="w-full h-full border-0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
                    allowFullScreen
                    loading="lazy"
                  />
                </div>
              </div>

              <p className="mt-4 pt-3 border-t border-white/10 text-xs text-[#8A9CB0]">
                Direct capture of Dead Lagoon turn-based submarine combat on the hexagonal
                battlefield.
              </p>
            </div>

            {/* Vertical 9:16 TikTok Promo Short */}
            <div className="lg:col-span-4 bg-[#151B23] border border-white/12 p-5 sm:p-6 flex flex-col items-center justify-between">
              <div className="w-full flex items-start justify-between gap-2 mb-4">
                <div>
                  <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#38BDF8]">
                    Promo Shorts · 9:16
                  </p>
                  <h3 className="font-display text-2xl font-bold uppercase text-[#EEF3F8] tracking-[0.03em]">
                    Official Promo Video
                  </h3>
                </div>
                <a
                  href={SUPPLIED_ASSETS.promoVideo.shareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#8A9CB0] bg-[#0E1217] border border-white/12 hover:border-[#38BDF8] hover:text-[#38BDF8] transition-colors whitespace-nowrap"
                >
                  <span>TikTok</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              <ShortsPlayer />
            </div>
          </div>
        </div>

        {/* Screenshots & Asset Gallery */}
        <div className="pt-12 border-t border-white/10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#38BDF8] mb-2">
                Screenshots &amp; Assets
              </p>
              <h2 className="font-display font-bold uppercase text-[#EEF3F8] text-[clamp(1.85rem,3.5vw,2.75rem)] leading-[1.04] tracking-[0.03em]">
                Media Gallery
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <span className="font-mono-tech text-xs text-[#8A9CB0]">
                {String(safeIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={prevSlide}
                className="w-9 h-9 inline-flex items-center justify-center bg-[#151B23] border border-white/15 text-[#EEF3F8] hover:border-[#38BDF8] hover:text-[#38BDF8] cursor-pointer"
                aria-label="Previous gallery item"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                className="w-9 h-9 inline-flex items-center justify-center bg-[#151B23] border border-white/15 text-[#EEF3F8] hover:border-[#38BDF8] hover:text-[#38BDF8] cursor-pointer"
                aria-label="Next gallery item"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div
            className="flex flex-wrap gap-1.5 mb-5"
            role="tablist"
            aria-label="Gallery categories"
          >
            {GALLERY_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={categoryFilter === cat}
                onClick={() => {
                  setCategoryFilter(cat);
                  setActiveIndex(0);
                }}
                className={`px-3 py-1.5 text-xs font-semibold tracking-[0.06em] uppercase transition-colors cursor-pointer whitespace-nowrap ${
                  categoryFilter === cat
                    ? 'bg-[#38BDF8] text-[#07111A]'
                    : 'bg-[#151B23] text-[#B8C7D9] border border-white/12 hover:text-[#FFFFFF]'
                }`}
              >
                {cat === 'ALL' ? 'All Media' : cat}
              </button>
            ))}
          </div>

          <div className="relative aspect-[16/9] w-full bg-[#0E1217] border border-white/12 overflow-hidden">
            <img
              src={currentFrame.image}
              alt={currentFrame.title}
              referrerPolicy="no-referrer"
              className={`w-full h-full ${
                currentFrame.isScreenshot ? 'object-cover' : 'object-contain p-8 hangar-grid'
              }`}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0D11]/94 via-transparent to-transparent" />

            <div className="absolute bottom-0 inset-x-0 p-5 sm:p-7 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#38BDF8] mb-1">
                  {currentFrame.category}
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase text-[#FFFFFF] tracking-[0.03em]">
                  {currentFrame.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#C4D1DF] mt-1 max-w-xl">
                  {currentFrame.caption}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onOpenLightbox(currentFrame)}
                className="min-h-[40px] px-4 py-2 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.1em] uppercase bg-[#0E1217]/90 border border-white/25 text-[#EEF3F8] hover:border-[#38BDF8] hover:text-[#38BDF8] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span>Fullscreen</span>
              </button>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-4 sm:grid-cols-8 gap-2">
            {items.map((frame, index) => {
              const selected = index === safeIndex;
              return (
                <button
                  key={frame.id}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className={`relative aspect-[16/9] overflow-hidden border bg-[#151B23] transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] ${
                    selected
                      ? 'border-[#38BDF8] opacity-100'
                      : 'border-white/12 opacity-60 hover:opacity-100'
                  }`}
                  aria-label={`Select gallery item: ${frame.title}`}
                >
                  <img
                    src={frame.image}
                    alt={frame.title}
                    referrerPolicy="no-referrer"
                    className={`w-full h-full ${
                      frame.isScreenshot ? 'object-cover' : 'object-contain p-1'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
