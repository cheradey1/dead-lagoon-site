import { useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import {
  FEATURE_MATRIX,
  GALLERY_MEDIA,
  GalleryMediaItem,
  NewsItem,
  SUPPLIED_ASSETS,
} from '../data/gameContent';
import { LegalDocKey } from './Footer';
import { ShortsPlayer } from './ShortsPlayer';

interface StatusModalProps {
  open: boolean;
  onClose: () => void;
}

export function StatusModal({ open, onClose }: StatusModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#070A0E]/88 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="status-modal-title"
    >
      <div className="relative w-full max-w-2xl bg-[#151B23] border border-white/15 p-7 sm:p-9 shadow-2xl max-h-[85vh] overflow-y-auto">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 w-10 h-10 inline-flex items-center justify-center text-[#9FC0D9] hover:text-[#F0F7FC] cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#38BDF8] mb-2">
          Verification Summary
        </p>
        <h3
          id="status-modal-title"
          className="font-display text-3xl font-bold uppercase text-[#F0F7FC] tracking-[0.04em] mb-4 pr-8"
        >
          DEAD LAGOON BUILD &amp; RELEASE STATUS
        </h3>
        <p className="text-sm text-[#C2D8EB] leading-relaxed mb-6">
          This website is a standalone showcase documenting Dead Lagoon’s verified gameplay rules,
          submarine catalog, and release verification state. Direct web downloads and online ship
          purchases are not offered here.
        </p>

        <div className="divide-y divide-[#7DC4EB]/18 border-t border-b border-[#7DC4EB]/18">
          {FEATURE_MATRIX.map((row) => (
            <div key={row.area} className="py-3.5">
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                <span className="text-sm font-semibold text-[#F0F7FC]">{row.area}</span>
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
              <p className="text-xs text-[#9FC0D9] leading-relaxed">{row.notes}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2.5 text-xs font-bold tracking-[0.14em] uppercase bg-[#38BDF8] hover:bg-[#67D4FC] text-[#041320] cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

interface TrailerModalProps {
  open: boolean;
  onClose: () => void;
}

export function TrailerModal({ open, onClose }: TrailerModalProps) {
  const [activeVideo, setActiveVideo] = useState<'gameplay' | 'tiktok'>('gameplay');

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#070A0E]/92 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label="Dead Lagoon Official Videos"
    >
      <div
        className={`relative w-full ${
          activeVideo === 'gameplay' ? 'max-w-4xl' : 'max-w-md'
        } bg-[#151B23] border border-white/15 shadow-2xl p-5 sm:p-6 transition-all`}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center bg-[#0E1217] p-1 border border-white/12">
            <button
              type="button"
              onClick={() => setActiveVideo('gameplay')}
              className={`px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.08em] cursor-pointer ${
                activeVideo === 'gameplay'
                  ? 'bg-[#38BDF8] text-[#07111A]'
                  : 'text-[#B8C7D9] hover:text-[#FFFFFF]'
              }`}
            >
              Gameplay (16:9)
            </button>
            <button
              type="button"
              onClick={() => setActiveVideo('tiktok')}
              className={`px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.08em] cursor-pointer ${
                activeVideo === 'tiktok'
                  ? 'bg-[#38BDF8] text-[#07111A]'
                  : 'text-[#B8C7D9] hover:text-[#FFFFFF]'
              }`}
            >
              Promo Short (9:16)
            </button>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 inline-flex items-center justify-center text-[#9FC0D9] hover:text-[#F0F7FC] cursor-pointer"
            aria-label="Close trailer modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {activeVideo === 'gameplay' ? (
          <div className="aspect-[16/9] w-full bg-[#0E1217] border border-white/12 overflow-hidden">
            <iframe
              src={SUPPLIED_ASSETS.gameplayVideo.embedUrl}
              title="Dead Lagoon Real Gameplay Video"
              className="w-full h-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
              allowFullScreen
            />
          </div>
        ) : (
          <ShortsPlayer />
        )}
      </div>
    </div>
  );
}

interface LightboxModalProps {
  frame: GalleryMediaItem | null;
  onClose: () => void;
  onSelectFrame: (frame: GalleryMediaItem) => void;
}

export function LightboxModal({ frame, onClose, onSelectFrame }: LightboxModalProps) {
  if (!frame) return null;

  const idx = GALLERY_MEDIA.findIndex((f) => f.id === frame.id);
  const goPrev = () => {
    const prevIdx = idx <= 0 ? GALLERY_MEDIA.length - 1 : idx - 1;
    onSelectFrame(GALLERY_MEDIA[prevIdx]);
  };
  const goNext = () => {
    const nextIdx = idx >= GALLERY_MEDIA.length - 1 ? 0 : idx + 1;
    onSelectFrame(GALLERY_MEDIA[nextIdx]);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-[#070A0E]/94 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label={frame.title}
    >
      <div className="relative w-full max-w-6xl">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h3 className="font-display text-2xl font-bold uppercase text-[#EEF3F8] tracking-[0.04em]">
              {frame.title}
            </h3>
            <p className="text-xs text-[#8A9CB0]">{frame.caption}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-10 h-10 inline-flex items-center justify-center bg-[#151B23] border border-white/20 text-[#EEF3F8] hover:border-[#38BDF8] cursor-pointer"
            aria-label="Close fullscreen image"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="relative aspect-[16/9] bg-[#0E1217] border border-white/15 overflow-hidden">
          <img
            src={frame.image}
            alt={frame.title}
            referrerPolicy="no-referrer"
            className={`w-full h-full ${
              frame.isScreenshot ? 'object-cover' : 'object-contain p-8 hangar-grid'
            }`}
          />
          <button
            type="button"
            onClick={goPrev}
            className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 inline-flex items-center justify-center bg-[#051320]/85 border border-[#7DC4EB]/35 text-[#F0F7FC] hover:border-[#38BDF8] cursor-pointer"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={goNext}
            className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 inline-flex items-center justify-center bg-[#051320]/85 border border-[#7DC4EB]/35 text-[#F0F7FC] hover:border-[#38BDF8] cursor-pointer"
            aria-label="Next image"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}

const LEGAL_COPY: Record<LegalDocKey, { title: string; paragraphs: string[] }> = {
  privacy: {
    title: 'Privacy Policy (External Game Document)',
    paragraphs: [
      'This marketing website is a separate presentation project and does not alter or replace the official Dead Lagoon legal documents.',
      'No personal account credentials, Google Play billing tokens, or backend game records are collected or stored on this website.',
    ],
  },
  terms: {
    title: 'Terms of Service (External Game Document)',
    paragraphs: [
      'This marketing website is a separate presentation project and does not modify Dead Lagoon’s official Terms of Service or Google Play configuration.',
      'Refer to the official game release documentation for binding service terms.',
    ],
  },
  'delete-account': {
    title: 'Delete Account (External Game Document)',
    paragraphs: [
      'Account management and deletion requests are handled through the official Dead Lagoon game backend and support documentation.',
      'This informational website does not host player accounts or store user gameplay data.',
    ],
  },
};

interface ReaderModalProps {
  article: NewsItem | null;
  legalDoc: LegalDocKey | null;
  onClose: () => void;
}

export function ReaderModal({ article, legalDoc, onClose }: ReaderModalProps) {
  if (!article && !legalDoc) return null;

  const title = article ? article.title : legalDoc ? LEGAL_COPY[legalDoc].title : '';
  const paragraphs = article
    ? article.body
    : legalDoc
      ? LEGAL_COPY[legalDoc].paragraphs
      : [];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#070A0E]/88 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reader-modal-title"
    >
      <div className="relative w-full max-w-2xl bg-[#151B23] border border-white/15 p-7 sm:p-9 shadow-2xl max-h-[85vh] overflow-y-auto">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 w-10 h-10 inline-flex items-center justify-center text-[#9FC0D9] hover:text-[#F0F7FC] cursor-pointer"
          aria-label="Close reader"
        >
          <X className="w-5 h-5" />
        </button>

        {article && (
          <div className="flex items-center gap-2 text-xs text-[#9FC0D9] mb-3">
            <span className="text-[#38BDF8] font-medium">{article.category}</span>
            <span aria-hidden="true">·</span>
            <span>{article.statusTag}</span>
          </div>
        )}

        <h3
          id="reader-modal-title"
          className="font-display text-2xl sm:text-3xl font-bold uppercase text-[#F0F7FC] tracking-[0.03em] mb-5 pr-8"
        >
          {title}
        </h3>

        <div className="space-y-4 text-sm sm:text-base text-[#C2D8EB] leading-relaxed">
          {paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </div>
    </div>
  );
}
