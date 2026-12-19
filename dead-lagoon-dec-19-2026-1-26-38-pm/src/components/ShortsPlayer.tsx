import { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, Upload, Film, Volume2, VolumeX } from 'lucide-react';
import { SUPPLIED_ASSETS } from '../data/gameContent';

interface ShortsPlayerProps {
  compact?: boolean;
}

const REEL_DURATION_SEC = 16;

const REEL_SCENES = [
  {
    start: 0,
    end: 4,
    image: SUPPLIED_ASSETS.logo,
    headline: 'DEAD LAGOON',
    sub: '2–6 PLAYERS · FREE-FOR-ALL · 12 SUBMARINES',
  },
  {
    start: 4,
    end: 8,
    image: SUPPLIED_ASSETS.gameplayHex,
    headline: '30-SECOND PLACEMENT & HEX MOVEMENT',
    sub: 'TWO SUCCESSFUL ACTIONS PER TURN',
  },
  {
    start: 8,
    end: 12,
    image: SUPPLIED_ASSETS.ships.E2,
    headline: 'TIERS 1–3 SUBMARINE FLEET',
    sub: 'UNLOCKED THROUGH COMPLETED MATCHES',
  },
  {
    start: 12,
    end: 16,
    image: SUPPLIED_ASSETS.weapons.torpedo,
    headline: 'ROCKETS · TORPEDOES · NAVAL MINES',
    sub: 'BE THE LAST SURVIVING COMMANDER',
  },
];

export function ShortsPlayer({ compact = false }: ShortsPlayerProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [elapsed, setElapsed] = useState(0);
  const [customVideoUrl, setCustomVideoUrl] = useState<string | null>(
    SUPPLIED_ASSETS.promoVideo.localMp4
  );
  const [embedUrl, setEmbedUrl] = useState<string | null>(null);
  const [showSourceInput, setShowSourceInput] = useState(false);
  const [urlInput, setUrlInput] = useState('');
  const [sourceError, setSourceError] = useState('');

  const loadedImagesRef = useRef<Record<string, HTMLImageElement>>({});

  useEffect(() => {
    REEL_SCENES.forEach((scene) => {
      if (!loadedImagesRef.current[scene.image]) {
        const img = new Image();
        img.src = scene.image;
        loadedImagesRef.current[scene.image] = img;
      }
    });
  }, []);

  useEffect(() => {
    if (customVideoUrl || embedUrl) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;
    let lastTime = performance.now();

    const drawCanvas = (timeSec: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const w = canvas.width;
      const h = canvas.height;

      const sceneIndex = REEL_SCENES.findIndex(
        (s) => timeSec >= s.start && timeSec < s.end
      );
      const activeIdx = sceneIndex === -1 ? REEL_SCENES.length - 1 : sceneIndex;
      const scene = REEL_SCENES[activeIdx];
      const sceneProgress = Math.min(
        1,
        Math.max(0, (timeSec - scene.start) / (scene.end - scene.start))
      );

      const bgGrad = ctx.createLinearGradient(0, 0, 0, h);
      bgGrad.addColorStop(0, '#092642');
      bgGrad.addColorStop(1, '#04101C');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, w, h);

      const img = loadedImagesRef.current[scene.image];
      if (img && img.complete && img.naturalWidth > 0) {
        const isTransparentSprite = activeIdx >= 2;
        if (isTransparentSprite) {
          const maxW = w * 0.84;
          const maxH = h * 0.48;
          const scale =
            Math.min(maxW / img.naturalWidth, maxH / img.naturalHeight) *
            (1 + sceneProgress * 0.06);
          const drawW = img.naturalWidth * scale;
          const drawH = img.naturalHeight * scale;
          ctx.drawImage(img, (w - drawW) / 2, h * 0.22 + (maxH - drawH) / 2, drawW, drawH);
        } else {
          const zoom = 1.04 + sceneProgress * 0.08;
          const imgAspect = img.naturalWidth / img.naturalHeight;
          const canvasAspect = w / h;
          let drawW = w * zoom;
          let drawH = h * zoom;
          if (imgAspect > canvasAspect) {
            drawH = h * zoom;
            drawW = drawH * imgAspect;
          } else {
            drawW = w * zoom;
            drawH = drawW / imgAspect;
          }
          const panX = (w - drawW) * (0.5 + (activeIdx % 2 === 0 ? 0.06 : -0.06) * sceneProgress);
          const panY = (h - drawH) * 0.5;
          ctx.drawImage(img, panX, panY, drawW, drawH);
        }
      }

      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, 'rgba(5, 19, 32, 0.55)');
      grad.addColorStop(0.32, 'rgba(5, 19, 32, 0.12)');
      grad.addColorStop(0.68, 'rgba(5, 19, 32, 0.42)');
      grad.addColorStop(1, 'rgba(5, 19, 32, 0.96)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      ctx.strokeStyle = 'rgba(56, 189, 248, 0.26)';
      ctx.lineWidth = 1;
      ctx.strokeRect(18, 18, w - 36, h - 36);

      const fadeAlpha =
        sceneProgress < 0.12
          ? sceneProgress / 0.12
          : sceneProgress > 0.88
            ? (1 - sceneProgress) / 0.12
            : 1;

      ctx.save();
      ctx.globalAlpha = fadeAlpha;

      ctx.fillStyle = '#38BDF8';
      ctx.fillRect(34, h - 184, 44, 3);

      ctx.fillStyle = '#38BDF8';
      ctx.font = '600 12px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(scene.sub, 34, h - 158);

      ctx.fillStyle = '#F0F7FC';
      ctx.font = '700 28px "Oswald", sans-serif';
      const words = scene.headline.split(' ');
      let line = '';
      let lineY = h - 122;
      for (let i = 0; i < words.length; i++) {
        const testLine = line ? `${line} ${words[i]}` : words[i];
        if (ctx.measureText(testLine).width > w - 68 && line) {
          ctx.fillText(line, 34, lineY);
          line = words[i];
          lineY += 32;
        } else {
          line = testLine;
        }
      }
      if (line) ctx.fillText(line, 34, lineY);

      ctx.restore();
    };

    const renderFrame = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      setElapsed((prev) => {
        const next = isPlaying && !prefersReduced ? (prev + dt) % REEL_DURATION_SEC : prev;
        drawCanvas(next);
        return next;
      });

      if (isPlaying && !prefersReduced) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    drawCanvas(elapsed);
    if (isPlaying && !prefersReduced) {
      rafId = requestAnimationFrame(renderFrame);
    }

    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, customVideoUrl, embedUrl]);

  const togglePlay = () => {
    if (customVideoUrl && videoRef.current) {
      if (videoRef.current.paused) {
        void videoRef.current.play();
        setIsPlaying(true);
      } else {
        videoRef.current.pause();
        setIsPlaying(false);
      }
      return;
    }
    setIsPlaying((prev) => !prev);
  };

  const handleRestart = () => {
    if (customVideoUrl && videoRef.current) {
      videoRef.current.currentTime = 0;
      void videoRef.current.play();
      setIsPlaying(true);
      return;
    }
    setElapsed(0);
    setIsPlaying(true);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (customVideoUrl) URL.revokeObjectURL(customVideoUrl);
    const objectUrl = URL.createObjectURL(file);
    setEmbedUrl(null);
    setCustomVideoUrl(objectUrl);
    setShowSourceInput(false);
    setSourceError('');
    setIsPlaying(true);
  };

  const handleApplyUrl = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = urlInput.trim();
    const ttMatch = trimmed.match(/tiktok\.com\/(?:@[^/]+\/video|player\/v1|embed(?:\/v2)?)\/(\d+)/i);
    if (ttMatch) {
      const videoId = ttMatch[1];
      setCustomVideoUrl(null);
      setEmbedUrl(
        `https://www.tiktok.com/player/v1/${videoId}?embed_from=oembed&autoplay=1&muted=1&loop=1&controls=1&description=0&music_info=0&rel=0`
      );
      setShowSourceInput(false);
      setSourceError('');
      return;
    }
    const ytMatch = trimmed.match(
      /(?:youtube\.com\/(?:shorts\/|watch\?v=|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/
    );
    if (ytMatch) {
      const videoId = ytMatch[1];
      setCustomVideoUrl(null);
      setEmbedUrl(
        `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&loop=1&playlist=${videoId}&rel=0&playsinline=1`
      );
      setShowSourceInput(false);
      setSourceError('');
      return;
    }
    if (/\.(mp4|webm|mov)(\?.*)?$/i.test(trimmed)) {
      setEmbedUrl(null);
      setCustomVideoUrl(trimmed);
      setShowSourceInput(false);
      setSourceError('');
      return;
    }
    setSourceError('Provide a TikTok, YouTube Shorts, or direct .mp4 / .webm URL.');
  };

  const resetToOfficialVideo = () => {
    if (customVideoUrl && customVideoUrl.startsWith('blob:')) {
      URL.revokeObjectURL(customVideoUrl);
    }
    setEmbedUrl(null);
    setCustomVideoUrl(SUPPLIED_ASSETS.promoVideo.localMp4);
    setElapsed(0);
    setIsPlaying(true);
    setIsMuted(true);
  };

  const toggleMute = () => {
    if (videoRef.current) {
      const next = !videoRef.current.muted;
      videoRef.current.muted = next;
      setIsMuted(next);
      return;
    }
    setIsMuted((prev) => !prev);
  };

  const progressPct = Math.min(100, (elapsed / REEL_DURATION_SEC) * 100);

  return (
    <div className="flex flex-col items-center">
      <div
        className={`relative w-full ${
          compact ? 'max-w-[270px]' : 'max-w-[330px]'
        } aspect-[9/16] bg-[#0E1217] border border-white/15 shadow-2xl overflow-hidden`}
      >
        {embedUrl ? (
          <iframe
            src={embedUrl}
            title="Dead Lagoon Promotional Video"
            className="w-full h-full border-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
            allowFullScreen
          />
        ) : customVideoUrl ? (
          <>
            <video
              ref={videoRef}
              src={customVideoUrl}
              poster={
                customVideoUrl === SUPPLIED_ASSETS.promoVideo.localMp4
                  ? SUPPLIED_ASSETS.promoVideo.poster
                  : undefined
              }
              autoPlay
              loop
              muted={isMuted}
              playsInline
              controls
              preload="metadata"
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              onVolumeChange={(e) => setIsMuted(e.currentTarget.muted)}
              className="w-full h-full object-cover bg-[#0E1217]"
            />
            <button
              type="button"
              onClick={toggleMute}
              className="absolute top-2.5 right-2.5 w-9 h-9 inline-flex items-center justify-center bg-[#0E1217]/80 border border-white/20 text-[#EEF3F8] hover:border-[#38BDF8] hover:text-[#38BDF8] transition-colors cursor-pointer"
              aria-label={isMuted ? 'Unmute video' : 'Mute video'}
              title={isMuted ? 'Увімкнути звук' : 'Вимкнути звук'}
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
          </>
        ) : (
          <canvas
            ref={canvasRef}
            width={450}
            height={800}
            onClick={togglePlay}
            className="w-full h-full object-cover cursor-pointer block"
            aria-label="Dead Lagoon 9:16 Promotional Video Frame"
          />
        )}

        {!embedUrl && !customVideoUrl && (
          <div className="absolute inset-x-0 bottom-0 p-3.5 bg-gradient-to-t from-[#051320]/95 via-[#051320]/65 to-transparent">
            <div
              className="w-full h-1 bg-[#7DC4EB]/25 mb-3 cursor-pointer overflow-hidden"
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
                setElapsed(ratio * REEL_DURATION_SEC);
              }}
              role="slider"
              aria-label="Promotional reel progress"
              aria-valuemin={0}
              aria-valuemax={REEL_DURATION_SEC}
              aria-valuenow={Math.round(elapsed)}
              tabIndex={0}
            >
              <div
                className="h-full bg-[#38BDF8] transition-none"
                style={{ width: `${progressPct}%` }}
              />
            </div>

            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={togglePlay}
                  className="w-9 h-9 inline-flex items-center justify-center bg-[#091D2E]/90 border border-[#7DC4EB]/30 text-[#F0F7FC] hover:border-[#38BDF8] hover:text-[#38BDF8] transition-colors cursor-pointer"
                  aria-label={isPlaying ? 'Pause video' : 'Play video'}
                >
                  {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                </button>
                <button
                  type="button"
                  onClick={handleRestart}
                  className="w-9 h-9 inline-flex items-center justify-center bg-[#091D2E]/90 border border-[#7DC4EB]/30 text-[#F0F7FC] hover:border-[#38BDF8] hover:text-[#38BDF8] transition-colors cursor-pointer"
                  aria-label="Restart video"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>

              <span className="font-mono-tech text-[11px] text-[#9FC0D9]">
                00:{String(Math.floor(elapsed)).padStart(2, '0')} / 00:{REEL_DURATION_SEC}
              </span>
            </div>
          </div>
        )}
      </div>

      {!compact && (
        <div className="mt-3 w-full max-w-[330px]">
          <div className="flex items-center justify-between gap-2 text-xs text-[#9FC0D9]">
            <span className="truncate">Vertical 9:16 · Plays On Site</span>
            <div className="flex items-center gap-2">
              {(embedUrl || customVideoUrl !== SUPPLIED_ASSETS.promoVideo.localMp4) && (
                <button
                  type="button"
                  onClick={resetToOfficialVideo}
                  className="text-[#38BDF8] hover:underline cursor-pointer whitespace-nowrap"
                >
                  Official Promo
                </button>
              )}
              <button
                type="button"
                onClick={() => setShowSourceInput((prev) => !prev)}
                className="inline-flex items-center gap-1.5 text-[#F0F7FC] hover:text-[#38BDF8] transition-colors cursor-pointer whitespace-nowrap"
              >
                <Film className="w-3.5 h-3.5" />
                <span>Replace Video</span>
              </button>
            </div>
          </div>

          {showSourceInput && (
            <div className="mt-3 p-3.5 bg-[#0E1217] border border-white/12 space-y-3">
              <input
                ref={fileInputRef}
                type="file"
                accept="video/mp4,video/webm,video/quicktime"
                onChange={handleFileUpload}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="w-full min-h-[40px] px-3 py-2 flex items-center justify-center gap-2 text-xs font-semibold tracking-[0.08em] uppercase bg-[#151B23] border border-white/15 text-[#EEF3F8] hover:border-[#38BDF8] transition-colors cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5 text-[#38BDF8]" />
                <span>Load Local MP4 / WebM</span>
              </button>

              <form onSubmit={handleApplyUrl} className="space-y-2">
                <input
                  type="url"
                  value={urlInput}
                  onChange={(e) => setUrlInput(e.target.value)}
                  placeholder="Paste TikTok, YouTube Shorts or .mp4 URL"
                  className="w-full px-3 py-2 text-xs bg-[#151B23] border border-white/15 text-[#EEF3F8] placeholder-[#74879B] focus:outline-none focus:border-[#38BDF8]"
                />
                {sourceError && <p className="text-[11px] text-[#F87171]">{sourceError}</p>}
                <button
                  type="submit"
                  className="w-full py-2 text-xs font-bold tracking-[0.1em] uppercase bg-[#38BDF8] text-[#07111A] hover:bg-[#7DD3FC] transition-colors cursor-pointer"
                >
                  Preview Link
                </button>
              </form>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
