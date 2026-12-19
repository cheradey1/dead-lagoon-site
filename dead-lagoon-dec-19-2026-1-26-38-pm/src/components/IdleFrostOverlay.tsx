import { useEffect, useRef, useState } from 'react';
import { SUPPLIED_ASSETS } from '../data/gameContent';

interface IdleFrostOverlayProps {
  disabled?: boolean;
}

const IDLE_DELAY_MS = 2000;

type ShipKey = 'A1' | 'B1' | 'B2' | 'C1' | 'C2' | 'D1' | 'D2' | 'E1' | 'E2';
type WeaponKey = 'torpedo' | 'rocket' | 'mine';

interface Snowflake {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  alpha: number;
  twinkle: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  maxLife: number;
  color: string;
  kind: 'fire' | 'smoke' | 'bubble' | 'shard' | 'spark';
  angle?: number;
  spin?: number;
}

interface Shockwave {
  x: number;
  y: number;
  r: number;
  maxR: number;
  life: number;
  maxLife: number;
  color: string;
}

interface SceneMeta {
  id: number;
  duration: number;
  label: string;
}

const SCENES: SceneMeta[] = [
  { id: 0, duration: 10.2, label: 'A1 vs B1' },
  { id: 1, duration: 9.2, label: 'C1 vs D1' },
  { id: 2, duration: 9.6, label: 'E2 vs B2 & C2' },
  { id: 3, duration: 9.2, label: 'E1 vs D2' },
];

function clamp01(v: number) {
  return Math.max(0, Math.min(1, v));
}

function easeOutCubic(t: number) {
  const c = clamp01(t);
  return 1 - Math.pow(1 - c, 3);
}

function easeInOutQuad(t: number) {
  const c = clamp01(t);
  return c < 0.5 ? 2 * c * c : 1 - Math.pow(-2 * c + 2, 2) / 2;
}

/**
 * Generates an offscreen frosted-window texture once per resize
 * so the animated loop can simply blit it at 60 FPS with minimal CPU cost.
 */
function buildFrostTexture(w: number, h: number): HTMLCanvasElement {
  const off = document.createElement('canvas');
  off.width = w;
  off.height = h;
  const ctx = off.getContext('2d');
  if (!ctx) return off;

  const edgeGrad = ctx.createRadialGradient(
    w * 0.5,
    h * 0.5,
    Math.min(w, h) * 0.24,
    w * 0.5,
    h * 0.5,
    Math.hypot(w, h) * 0.56
  );
  edgeGrad.addColorStop(0, 'rgba(186, 230, 253, 0.02)');
  edgeGrad.addColorStop(0.55, 'rgba(186, 230, 253, 0.14)');
  edgeGrad.addColorStop(0.82, 'rgba(218, 241, 255, 0.34)');
  edgeGrad.addColorStop(1, 'rgba(236, 248, 255, 0.58)');
  ctx.fillStyle = edgeGrad;
  ctx.fillRect(0, 0, w, h);

  let seed = 9187;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  const bloomCount = w < 640 ? 34 : 58;
  for (let i = 0; i < bloomCount; i++) {
    const side = i % 4;
    let bx = 0;
    let by = 0;
    if (side === 0) {
      bx = rand() * w;
      by = rand() * h * 0.14;
    } else if (side === 1) {
      bx = rand() * w;
      by = h - rand() * h * 0.14;
    } else if (side === 2) {
      bx = rand() * w * 0.14;
      by = rand() * h;
    } else {
      bx = w - rand() * w * 0.14;
      by = rand() * h;
    }
    const radius = Math.min(w, h) * (0.09 + rand() * 0.14);
    const g = ctx.createRadialGradient(bx, by, 0, bx, by, radius);
    g.addColorStop(0, `rgba(240, 249, 255, ${0.14 + rand() * 0.14})`);
    g.addColorStop(0.55, `rgba(186, 230, 253, ${0.06 + rand() * 0.08})`);
    g.addColorStop(1, 'rgba(186, 230, 253, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(bx, by, radius, 0, Math.PI * 2);
    ctx.fill();
  }

  const speckCount = w < 640 ? 500 : 1100;
  for (let i = 0; i < speckCount; i++) {
    const x = rand() * w;
    const y = rand() * h;
    const nx = (x / w - 0.5) * 2;
    const ny = (y / h - 0.5) * 2;
    const dist = Math.hypot(nx, ny);
    if (dist < 0.62 + rand() * 0.32) continue;
    const a = Math.min(0.65, (dist - 0.58) * 0.55 * (0.4 + rand() * 0.6));
    const s = 0.8 + rand() * 2.1;
    ctx.fillStyle = `rgba(240, 249, 255, ${a})`;
    ctx.fillRect(x, y, s, s);
  }

  const corners = [
    [0, 0],
    [w, 0],
    [0, h],
    [w, h],
  ];
  corners.forEach(([cx, cy]) => {
    for (let i = 0; i < 6; i++) {
      const a = Math.atan2(h * 0.5 - cy, w * 0.5 - cx) + (rand() - 0.5) * 1.15;
      const len = Math.min(w, h) * (0.11 + rand() * 0.16);
      const ex = cx + Math.cos(a) * len;
      const ey = cy + Math.sin(a) * len;
      const lg = ctx.createLinearGradient(cx, cy, ex, ey);
      lg.addColorStop(0, 'rgba(240, 249, 255, 0.38)');
      lg.addColorStop(1, 'rgba(240, 249, 255, 0)');
      ctx.strokeStyle = lg;
      ctx.lineWidth = 1 + rand() * 1.2;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(
        cx + Math.cos(a) * len * 0.48 + (rand() - 0.5) * 18,
        cy + Math.sin(a) * len * 0.48 + (rand() - 0.5) * 18
      );
      ctx.lineTo(ex, ey);
      ctx.stroke();
    }
  });

  return off;
}

export function IdleFrostOverlay({ disabled = false }: IdleFrostOverlayProps) {
  const [isIdle, setIsIdle] = useState(false);
  const [shouldRender, setShouldRender] = useState(false);
  const [sceneLabel, setSceneLabel] = useState(SCENES[0].label);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imagesRef = useRef<Record<string, HTMLImageElement>>({});
  const fadeTimerRef = useRef<number | null>(null);
  const idleTimerRef = useRef<number | null>(null);

  // Preload all 9 real Dead Lagoon ships + 3 real weapons once on mount
  useEffect(() => {
    const entries: [string, string][] = [
      ['A1', SUPPLIED_ASSETS.ships.A1],
      ['B1', SUPPLIED_ASSETS.ships.B1],
      ['B2', SUPPLIED_ASSETS.ships.B2],
      ['C1', SUPPLIED_ASSETS.ships.C1],
      ['C2', SUPPLIED_ASSETS.ships.C2],
      ['D1', SUPPLIED_ASSETS.ships.D1],
      ['D2', SUPPLIED_ASSETS.ships.D2],
      ['E1', SUPPLIED_ASSETS.ships.E1],
      ['E2', SUPPLIED_ASSETS.ships.E2],
      ['torpedo', SUPPLIED_ASSETS.weapons.torpedo],
      ['rocket', SUPPLIED_ASSETS.weapons.rocket],
      ['mine', SUPPLIED_ASSETS.weapons.mine],
    ];
    entries.forEach(([key, src]) => {
      const img = new Image();
      img.src = src;
      imagesRef.current[key] = img;
    });
  }, []);

  // Inactivity detector (5 seconds without mouse, touch, scroll, or key input)
  useEffect(() => {
    if (disabled) {
      setIsIdle(false);
      if (idleTimerRef.current !== null) window.clearTimeout(idleTimerRef.current);
      return;
    }

    const clearIdle = () => {
      if (idleTimerRef.current !== null) {
        window.clearTimeout(idleTimerRef.current);
        idleTimerRef.current = null;
      }
    };

    const scheduleIdle = () => {
      clearIdle();
      if (document.hidden) return;
      idleTimerRef.current = window.setTimeout(() => {
        const tag = document.activeElement?.tagName;
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') {
          scheduleIdle();
          return;
        }
        setShouldRender(true);
        setIsIdle(true);
      }, IDLE_DELAY_MS);
    };

    const handleActivity = () => {
      setIsIdle(false);
      scheduleIdle();
    };

    const handleVisibility = () => {
      if (document.hidden) {
        clearIdle();
        setIsIdle(false);
      } else {
        scheduleIdle();
      }
    };

    const events: (keyof WindowEventMap)[] = [
      'mousemove',
      'mousedown',
      'pointerdown',
      'keydown',
      'wheel',
      'touchstart',
      'touchmove',
      'scroll',
    ];

    events.forEach((ev) => window.addEventListener(ev, handleActivity, { passive: true }));
    document.addEventListener('visibilitychange', handleVisibility);
    scheduleIdle();

    return () => {
      clearIdle();
      events.forEach((ev) => window.removeEventListener(ev, handleActivity));
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [disabled]);

  // Remove canvas from DOM after smooth thaw fade-out (0% CPU while active)
  useEffect(() => {
    if (fadeTimerRef.current !== null) {
      window.clearTimeout(fadeTimerRef.current);
      fadeTimerRef.current = null;
    }
    if (!isIdle && shouldRender) {
      fadeTimerRef.current = window.setTimeout(() => setShouldRender(false), 360);
    }
    return () => {
      if (fadeTimerRef.current !== null) window.clearTimeout(fadeTimerRef.current);
    };
  }, [isIdle, shouldRender]);

  // Frosted-glass overlay + 4 rotating tactical submarine combat scenes
  useEffect(() => {
    if (!isIdle || !shouldRender) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let frostTex = buildFrostTexture(width, height);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      frostTex = buildFrostTexture(width, height);
    };

    resize();
    window.addEventListener('resize', resize);

    const flakeCount = width < 640 ? 32 : 60;
    const flakes: Snowflake[] = Array.from({ length: flakeCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 1.0 + Math.random() * 2.4,
      vx: (Math.random() - 0.5) * 18,
      vy: 14 + Math.random() * 28,
      alpha: 0.25 + Math.random() * 0.55,
      twinkle: Math.random() * Math.PI * 2,
    }));

    const particles: Particle[] = [];
    const shockwaves: Shockwave[] = [];
    const fired = new Set<string>();

    const triggerOnce = (key: string, fn: () => void) => {
      if (!fired.has(key)) {
        fired.add(key);
        fn();
      }
    };

    const spawnExplosion = (x: number, y: number, scale: number) => {
      shockwaves.push({
        x,
        y,
        r: 10,
        maxR: 115 * scale,
        life: 0,
        maxLife: 0.65,
        color: 'rgba(255, 224, 150, 0.9)',
      });
      shockwaves.push({
        x,
        y,
        r: 6,
        maxR: 160 * scale,
        life: 0,
        maxLife: 0.85,
        color: 'rgba(186, 230, 253, 0.72)',
      });

      const fireCount = Math.round(22 * scale);
      for (let i = 0; i < fireCount; i++) {
        const a = Math.random() * Math.PI * 2;
        const sp = (40 + Math.random() * 195) * scale;
        particles.push({
          x,
          y,
          vx: Math.cos(a) * sp,
          vy: Math.sin(a) * sp - 20,
          size: (8 + Math.random() * 16) * scale,
          life: 0,
          maxLife: 0.45 + Math.random() * 0.35,
          color: i % 3 === 0 ? '#FEF08A' : i % 3 === 1 ? '#FB923C' : '#EF4444',
          kind: 'fire',
        });
      }

      const smokeCount = Math.round(14 * scale);
      for (let i = 0; i < smokeCount; i++) {
        const a = Math.random() * Math.PI * 2;
        const sp = (18 + Math.random() * 88) * scale;
        particles.push({
          x,
          y,
          vx: Math.cos(a) * sp,
          vy: Math.sin(a) * sp - 35,
          size: (14 + Math.random() * 20) * scale,
          life: 0,
          maxLife: 1.05 + Math.random() * 0.7,
          color: i % 2 === 0 ? 'rgba(51, 65, 85, 0.78)' : 'rgba(15, 23, 42, 0.72)',
          kind: 'smoke',
        });
      }

      const shardCount = Math.round(14 * scale);
      for (let i = 0; i < shardCount; i++) {
        const a = Math.random() * Math.PI * 2;
        const sp = (80 + Math.random() * 225) * scale;
        particles.push({
          x,
          y,
          vx: Math.cos(a) * sp,
          vy: Math.sin(a) * sp - 50,
          size: (4 + Math.random() * 7) * scale,
          life: 0,
          maxLife: 0.7 + Math.random() * 0.5,
          color: i % 2 === 0 ? '#E0F2FE' : '#FCD34D',
          kind: 'shard',
          angle: Math.random() * Math.PI * 2,
          spin: (Math.random() - 0.5) * 11,
        });
      }
    };

    const spawnBubble = (x: number, y: number, vx: number, size = 3.5) => {
      particles.push({
        x,
        y: y + (Math.random() - 0.5) * 8,
        vx,
        vy: -12 - Math.random() * 18,
        size: size * (0.6 + Math.random() * 0.8),
        life: 0,
        maxLife: 0.55 + Math.random() * 0.45,
        color: 'rgba(224, 242, 254, 0.72)',
        kind: 'bubble',
      });
    };

    const spawnTrail = (x: number, y: number, isRocket: boolean) => {
      particles.push({
        x,
        y,
        vx: (Math.random() - 0.5) * 14,
        vy: (Math.random() - 0.5) * 14,
        size: isRocket ? 5.5 + Math.random() * 4 : 3 + Math.random() * 2.5,
        life: 0,
        maxLife: isRocket ? 0.38 : 0.45,
        color: isRocket
          ? Math.random() > 0.4
            ? 'rgba(251, 146, 60, 0.82)'
            : 'rgba(254, 240, 138, 0.88)'
          : 'rgba(186, 230, 253, 0.65)',
        kind: isRocket ? 'spark' : 'bubble',
      });
    };

    const evalArc = (
      p0x: number,
      p0y: number,
      cx: number,
      cy: number,
      p1x: number,
      p1y: number,
      u: number
    ) => {
      const m = 1 - u;
      const x = m * m * p0x + 2 * m * u * cx + u * u * p1x;
      const y = m * m * p0y + 2 * m * u * cy + u * u * p1y;
      const dx = 2 * m * (cx - p0x) + 2 * u * (p1x - cx);
      const dy = 2 * m * (cy - p0y) + 2 * u * (p1y - cy);
      return { x, y, angle: Math.atan2(dy, dx) };
    };

    const drawSub = (
      key: ShipKey,
      x: number,
      y: number,
      size: number,
      tilt = 0,
      alpha = 1,
      faceLeft = false
    ) => {
      const img = imagesRef.current[key];
      if (!img || !img.complete || img.naturalWidth <= 0) return;
      ctx.save();
      ctx.translate(x, y);
      if (faceLeft) ctx.scale(-1, 1);
      ctx.rotate(tilt);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = 'rgba(2, 10, 20, 0.34)';
      ctx.beginPath();
      ctx.ellipse(0, size * 0.24, size * 0.38, size * 0.08, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.drawImage(img, -size / 2, -size / 2, size, size);
      ctx.restore();
    };

    const drawSprite = (
      key: WeaponKey,
      x: number,
      y: number,
      size: number,
      angle = 0,
      alpha = 1
    ) => {
      const img = imagesRef.current[key];
      if (!img || !img.complete || img.naturalWidth <= 0) return;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.globalAlpha = alpha;
      ctx.drawImage(img, -size / 2, -size / 2, size, size);
      ctx.restore();
    };

    // 3x larger mine sprite (Mine PNG has wide transparent padding, so 0.93 * subSize matches the hull scale prominently)
    const drawBigMine = (x: number, y: number, subSize: number, t: number, alpha = 1) => {
      const mineSpriteSize = Math.max(118, subSize * 0.93);
      const pulse = 0.5 + 0.5 * Math.sin(t * 8.5);
      // Warning pulse ring tightly hugging the visible spiked sphere
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = `rgba(248, 113, 113, ${0.32 + 0.42 * pulse})`;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(x, y, mineSpriteSize * (0.24 + 0.06 * pulse), 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
      drawSprite('mine', x, y, mineSpriteSize, Math.sin(t * 2.2) * 0.14, alpha);
    };

    const drawTorpedoWake = (x0: number, x1: number, y: number) => {
      ctx.save();
      ctx.strokeStyle = 'rgba(125, 211, 252, 0.3)';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(x0, y);
      ctx.lineTo(x1, y);
      ctx.stroke();
      ctx.restore();
    };

    const drawHorizon = (laneY: number, alpha: number) => {
      ctx.save();
      ctx.globalAlpha = 0.22 * alpha;
      const seaLineGrad = ctx.createLinearGradient(0, laneY - 2, 0, laneY + 18);
      seaLineGrad.addColorStop(0, 'rgba(186, 230, 253, 0.5)');
      seaLineGrad.addColorStop(1, 'rgba(56, 189, 248, 0)');
      ctx.fillStyle = seaLineGrad;
      ctx.fillRect(0, laneY - 1, width, 16);
      ctx.restore();
    };

    let sceneIndex = 0;
    let globalTime = 0;
    let cycleTime = 0;
    let lastTime = performance.now();
    let bubbleTimer = 0;
    let trailTimer = 0;
    let rafId = 0;

    setSceneLabel(SCENES[0].label);

    const renderScene0 = (t: number, freezeEase: number, emitBubbles: boolean, emitTrail: boolean) => {
      // Scene 0: A1 vs B1 — Ambush, straight torpedo dodge, lobbed rocket KO & 3x mine trap
      const laneY = height * 0.57;
      const subSize = Math.max(106, Math.min(188, width * 0.145));
      const dodgeDrop = Math.min(115, height * 0.16);
      const a1CenterX = width * 0.55;
      const b1StopX = width * 0.2;
      const mineX = width * 0.43;
      const a1DodgeX = width * 0.64;
      const b1MineHitX = mineX - subSize * 0.14;

      drawHorizon(laneY, freezeEase);

      let a1X = -subSize;
      let a1Y = laneY;
      let a1Tilt = 0;
      const a1Alive = t < 6.42;

      if (t < 2.6) {
        const u = easeOutCubic(t / 2.6);
        a1X = -subSize * 0.75 + (a1CenterX + subSize * 0.75) * u;
        a1Y = laneY + Math.sin(t * 3.1) * 4;
      } else if (t < 3.65) {
        a1X = a1CenterX;
        a1Y = laneY + Math.sin(t * 3.1) * 4;
      } else if (t < 4.65) {
        const u = easeInOutQuad((t - 3.65) / 1.0);
        a1X = a1CenterX + (a1DodgeX - a1CenterX) * u;
        a1Y = laneY + dodgeDrop * u;
        a1Tilt = Math.sin(u * Math.PI) * 0.14;
      } else if (a1Alive) {
        a1X = a1DodgeX;
        a1Y = laneY + dodgeDrop + Math.sin(t * 3.2) * 3;
      }

      let b1X = -subSize * 1.6;
      let b1Y = laneY;
      let b1Tilt = 0;
      const b1Alive = t < 8.15;

      if (t >= 0.7 && t < 3.0) {
        const u = easeOutCubic((t - 0.7) / 2.3);
        b1X = -subSize * 0.8 + (b1StopX + subSize * 0.8) * u;
        b1Y = laneY + Math.sin(t * 2.9 + 1) * 4;
      } else if (t >= 3.0 && t < 6.45) {
        b1X = b1StopX;
        b1Y = laneY + Math.sin(t * 2.9 + 1) * 4;
        if (t >= 3.05 && t < 3.35) b1X -= (1 - (t - 3.05) / 0.3) * 12;
        if (t >= 3.35 && t < 3.65) {
          b1X -= (1 - (t - 3.35) / 0.3) * 10;
          b1Tilt = -0.06 * (1 - (t - 3.35) / 0.3);
        }
      } else if (t >= 6.45 && b1Alive) {
        const u = easeInOutQuad((t - 6.45) / 1.7);
        b1X = b1StopX + (b1MineHitX - b1StopX) * u;
        b1Y = laneY + Math.sin(t * 3.1) * 3;
      }

      if (emitBubbles) {
        if (t > 0.05 && t < 2.65) spawnBubble(a1X - subSize * 0.42, a1Y + 4, -38);
        if (t > 0.75 && (t < 3.05 || (t >= 6.45 && b1Alive)))
          spawnBubble(b1X - subSize * 0.42, b1Y + 4, -38);
      }

      // 3x larger naval mine dropped behind A1
      if (t >= 4.25 && t < 8.15) {
        const dropU = easeOutCubic((t - 4.25) / 0.45);
        const my =
          (laneY + dodgeDrop * 0.45) * (1 - dropU) + (laneY + Math.sin(t * 4) * 5) * dropU;
        drawBigMine(mineX, my, subSize, t, 1);
      }

      // B1 straight torpedo
      if (t >= 3.05 && t < 5.75) {
        const u = (t - 3.05) / 2.7;
        const tx = b1StopX + subSize * 0.42 + (width + 120 - (b1StopX + subSize * 0.42)) * u;
        if (emitTrail) spawnTrail(tx - 34, laneY, false);
        drawTorpedoWake(Math.max(b1StopX + subSize * 0.35, tx - 140), tx - 24, laneY);
        drawSprite('torpedo', tx, laneY, Math.max(66, subSize * 0.46), 0, 1);
      }

      // A1 lobbed rocket (misses past B1)
      if (t >= 3.9 && t < 5.65) {
        const u = (t - 3.9) / 1.75;
        const sx = a1CenterX + subSize * 0.08;
        const sy = laneY + dodgeDrop * 0.15;
        const mx = Math.max(36, b1StopX - subSize * 0.72);
        const my = laneY + 26;
        const pt = evalArc(
          sx,
          sy,
          (sx + mx) * 0.5,
          Math.max(48, laneY - Math.min(280, height * 0.38)),
          mx,
          my,
          u
        );
        if (emitTrail) spawnTrail(pt.x - Math.cos(pt.angle) * 20, pt.y - Math.sin(pt.angle) * 20, true);
        drawSprite('rocket', pt.x, pt.y, Math.max(52, subSize * 0.38), pt.angle, 1);
      }
      if (t >= 5.65) {
        triggerOnce('s0-miss', () => spawnExplosion(Math.max(36, b1StopX - subSize * 0.72), laneY + 26, 0.65));
      }

      // B1 lobbed rocket (hits A1 from above)
      if (t >= 3.35 && t < 6.35) {
        const u = (t - 3.35) / 3.0;
        const sx = b1StopX + subSize * 0.15;
        const sy = laneY - subSize * 0.12;
        const tx = a1DodgeX;
        const ty = laneY + dodgeDrop - subSize * 0.06;
        const pt = evalArc(
          sx,
          sy,
          width * 0.48,
          Math.max(24, laneY - Math.min(360, height * 0.5)),
          tx,
          ty,
          u
        );
        if (emitTrail) spawnTrail(pt.x - Math.cos(pt.angle) * 22, pt.y - Math.sin(pt.angle) * 22, true);
        drawSprite('rocket', pt.x, pt.y, Math.max(58, subSize * 0.42), pt.angle, 1);
      }
      if (t >= 6.35) {
        triggerOnce('s0-a1-hit', () => spawnExplosion(a1DodgeX, laneY + dodgeDrop - subSize * 0.05, 1.15));
      }

      // B1 hits the giant mine -> both explode
      if (t >= 8.1) {
        triggerOnce('s0-mine', () => {
          spawnExplosion(mineX - 10, laneY, 1.55);
          spawnExplosion(mineX + 26, laneY - 8, 1.1);
        });
      }

      if (b1Alive && t >= 0.7) drawSub('B1', b1X, b1Y, subSize, b1Tilt, freezeEase);
      if (a1Alive) drawSub('A1', a1X, a1Y, subSize, a1Tilt, freezeEase);
    };

    const renderScene1 = (t: number, freezeEase: number, emitBubbles: boolean, emitTrail: boolean) => {
      // Scene 1: C1 vs D1 — Head-on torpedo collision mid-air + mutual rocket finish!
      const laneY = height * 0.57;
      const subSize = Math.max(106, Math.min(188, width * 0.145));
      const c1X = t < 2.2 ? -subSize * 0.7 + (width * 0.22 + subSize * 0.7) * easeOutCubic(t / 2.2) : width * 0.22;
      const d1X = t < 2.2 ? width + subSize * 0.7 - (width * 0.22 + subSize * 0.7) * easeOutCubic(t / 2.2) : width * 0.78;
      const bob1 = Math.sin(t * 2.8) * 4;
      const bob2 = Math.sin(t * 2.8 + 1.8) * 4;

      drawHorizon(laneY, freezeEase);

      if (emitBubbles && t < 2.25) {
        spawnBubble(c1X - subSize * 0.42, laneY + bob1, -38);
        spawnBubble(d1X + subSize * 0.42, laneY + bob2, 38);
      }

      // Twin torpedoes fired head-on -> collide dead center at t=4.2
      if (t >= 2.5 && t < 4.2) {
        const u = (t - 2.5) / 1.7;
        const leftTx = c1X + subSize * 0.4 + (width * 0.5 - (c1X + subSize * 0.4)) * u;
        const rightTx = d1X - subSize * 0.4 - (d1X - subSize * 0.4 - width * 0.5) * u;
        if (emitTrail) {
          spawnTrail(leftTx - 28, laneY, false);
          spawnTrail(rightTx + 28, laneY, false);
        }
        drawTorpedoWake(c1X + subSize * 0.35, leftTx - 22, laneY);
        drawTorpedoWake(rightTx + 22, d1X - subSize * 0.35, laneY);
        drawSprite('torpedo', leftTx, laneY, Math.max(66, subSize * 0.46), 0, 1);
        drawSprite('torpedo', rightTx, laneY, Math.max(66, subSize * 0.46), Math.PI, 1);
      }
      if (t >= 4.2) {
        triggerOnce('s1-clash', () => spawnExplosion(width * 0.5, laneY, 1.3));
      }

      // Both lob rockets simultaneously at t=4.5 -> mutual KO at t=6.85
      if (t >= 4.5 && t < 6.85) {
        const u = (t - 4.5) / 2.35;
        const p1 = evalArc(
          c1X + subSize * 0.12,
          laneY - subSize * 0.12,
          width * 0.46,
          Math.max(24, laneY - Math.min(340, height * 0.48)),
          d1X,
          laneY,
          u
        );
        const p2 = evalArc(
          d1X - subSize * 0.12,
          laneY - subSize * 0.12,
          width * 0.54,
          Math.max(24, laneY - Math.min(280, height * 0.4)),
          c1X,
          laneY,
          u
        );
        if (emitTrail) {
          spawnTrail(p1.x - Math.cos(p1.angle) * 20, p1.y - Math.sin(p1.angle) * 20, true);
          spawnTrail(p2.x - Math.cos(p2.angle) * 20, p2.y - Math.sin(p2.angle) * 20, true);
        }
        drawSprite('rocket', p1.x, p1.y, Math.max(54, subSize * 0.4), p1.angle, 1);
        drawSprite('rocket', p2.x, p2.y, Math.max(54, subSize * 0.4), p2.angle, 1);
      }
      if (t >= 6.85) {
        triggerOnce('s1-ko', () => {
          spawnExplosion(c1X, laneY, 1.25);
          spawnExplosion(d1X, laneY, 1.25);
        });
      }

      if (t < 6.9) {
        drawSub('C1', c1X, laneY + bob1, subSize, 0, freezeEase, false);
        drawSub('D1', d1X, laneY + bob2, subSize, 0, freezeEase, true);
      }
    };

    const renderScene2 = (t: number, freezeEase: number, emitBubbles: boolean, emitTrail: boolean) => {
      // Scene 2: E2 (Tier 3 Boss) vs B2 & C2 — Dodge + Double Counter-Strike!
      const subSize = Math.max(100, Math.min(182, width * 0.14));
      const bossSize = subSize * 1.18;
      const topY = height * 0.43;
      const lowY = height * 0.69;

      const b2StopX = width * 0.2;
      const c2StopX = width * 0.24;
      const e2StopX = width * 0.78;

      const b2X = t < 2.2 ? -subSize * 0.7 + (b2StopX + subSize * 0.7) * easeOutCubic(t / 2.2) : b2StopX;
      const c2X = t < 2.5 ? -subSize * 0.8 + (c2StopX + subSize * 0.8) * easeOutCubic(t / 2.5) : c2StopX;
      const e2X = t < 2.4 ? width + bossSize * 0.7 - (width - e2StopX + bossSize * 0.7) * easeOutCubic(t / 2.4) : e2StopX;

      // E2 rises away cleanly from C2's rocket between t=3.6 and 4.8
      let e2Y = lowY - 26;
      if (t >= 3.6 && t < 4.9) {
        e2Y = (lowY - 26) + (topY - (lowY - 26)) * easeInOutQuad((t - 3.6) / 1.3);
      } else if (t >= 4.9) {
        e2Y = topY + Math.sin(t * 2.4) * 5;
      }

      drawHorizon(lowY + 26, freezeEase);

      if (emitBubbles && t < 2.5) {
        spawnBubble(b2X - subSize * 0.4, topY, -36);
        spawnBubble(c2X - subSize * 0.4, lowY, -36);
        spawnBubble(e2X + bossSize * 0.4, e2Y, 42);
      }

      // B2 fires a high torpedo straight right at topY (E2 starts lower so it misses? Wait: let E2 counter-fire straight back!)
      if (t >= 2.7 && t < 4.55) {
        const u = (t - 2.7) / 1.85;
        const tx = b2StopX + subSize * 0.4 + (width + 120 - (b2StopX + subSize * 0.4)) * u;
        if (emitTrail) spawnTrail(tx - 32, topY - 40, false);
        drawTorpedoWake(Math.max(b2StopX + subSize * 0.3, tx - 140), tx - 22, topY - 40);
        drawSprite('torpedo', tx, topY - 40, Math.max(62, subSize * 0.42), 0, 1);
      }

      // C2 fires lobbed rocket at E2's lower spot (misses after E2 rises!)
      if (t >= 2.9 && t < 5.0) {
        const u = (t - 2.9) / 2.1;
        const pt = evalArc(
          c2StopX + subSize * 0.14,
          lowY - 12,
          width * 0.52,
          Math.max(30, height * 0.2),
          e2StopX + 12,
          lowY - 16,
          u
        );
        if (emitTrail) spawnTrail(pt.x - Math.cos(pt.angle) * 20, pt.y - Math.sin(pt.angle) * 20, true);
        drawSprite('rocket', pt.x, pt.y, Math.max(52, subSize * 0.38), pt.angle, 1);
      }
      if (t >= 5.0) {
        triggerOnce('s2-miss', () => spawnExplosion(e2StopX + 12, lowY - 16, 0.72));
      }

      // E2 double counter-strike: straight torpedo kills B2 at t=6.2 + lobbed rocket kills C2 at t=6.95
      if (t >= 4.95 && t < 6.25) {
        const u = (t - 4.95) / 1.3;
        const tx = e2StopX - bossSize * 0.42 - (e2StopX - bossSize * 0.42 - b2StopX) * u;
        if (emitTrail) spawnTrail(tx + 32, topY, false);
        drawTorpedoWake(tx + 24, e2StopX - bossSize * 0.38, topY);
        drawSprite('torpedo', tx, topY, Math.max(66, subSize * 0.46), Math.PI, 1);
      }
      if (t >= 6.25) {
        triggerOnce('s2-b2-ko', () => spawnExplosion(b2StopX, topY, 1.25));
      }

      if (t >= 5.15 && t < 7.0) {
        const u = (t - 5.15) / 1.85;
        const pt = evalArc(
          e2StopX - bossSize * 0.14,
          topY - 16,
          width * 0.52,
          Math.max(24, height * 0.12),
          c2StopX,
          lowY,
          u
        );
        if (emitTrail) spawnTrail(pt.x - Math.cos(pt.angle) * 22, pt.y - Math.sin(pt.angle) * 22, true);
        drawSprite('rocket', pt.x, pt.y, Math.max(56, subSize * 0.42), pt.angle, 1);
      }
      if (t >= 7.0) {
        triggerOnce('s2-c2-ko', () => spawnExplosion(c2StopX, lowY, 1.35));
      }

      if (t < 6.28) drawSub('B2', b2X, topY + Math.sin(t * 2.8) * 3, subSize, 0, freezeEase, false);
      if (t < 7.04) drawSub('C2', c2X, lowY + Math.sin(t * 2.6 + 1) * 3, subSize, 0, freezeEase, false);
      drawSub('E2', e2X, e2Y, bossSize, 0, freezeEase, true);
    };

    const renderScene3 = (t: number, freezeEase: number, emitBubbles: boolean, emitTrail: boolean) => {
      // Scene 3: E1 vs D2 — Mine bait & rocket detonation chain reaction!
      const laneY = height * 0.57;
      const subSize = Math.max(106, Math.min(188, width * 0.145));
      const dodgeDrop = Math.min(115, height * 0.16);
      const e1StopX = width * 0.24;
      const mineX = width * 0.51;
      const d2StartStopX = width * 0.8;

      let e1X = -subSize;
      let e1Y = laneY;
      let e1Tilt = 0;

      if (t < 2.2) {
        e1X = -subSize * 0.75 + (e1StopX + subSize * 0.75) * easeOutCubic(t / 2.2);
      } else if (t < 3.4) {
        e1X = e1StopX;
      } else if (t < 4.5) {
        const u = easeInOutQuad((t - 3.4) / 1.1);
        e1X = e1StopX;
        e1Y = laneY + dodgeDrop * u;
        e1Tilt = Math.sin(u * Math.PI) * 0.13;
      } else if (t < 7.0) {
        e1X = e1StopX;
        e1Y = laneY + dodgeDrop;
      } else {
        e1X = e1StopX + (width + subSize - e1StopX) * easeInOutQuad((t - 7.0) / 2.1);
        e1Y = laneY + dodgeDrop * (1 - easeInOutQuad((t - 7.0) / 1.2));
      }

      let d2X = width + subSize;
      const d2Alive = t < 6.45;
      if (t < 2.6) {
        d2X = width + subSize * 0.75 - (width - d2StartStopX + subSize * 0.75) * easeOutCubic(t / 2.6);
      } else if (t < 4.6) {
        d2X = d2StartStopX;
      } else if (d2Alive) {
        d2X = d2StartStopX - (d2StartStopX - (mineX + subSize * 0.18)) * easeInOutQuad((t - 4.6) / 1.85);
      }

      drawHorizon(laneY, freezeEase);

      if (emitBubbles) {
        if (t < 2.2 || t > 7.0) spawnBubble(e1X - subSize * 0.42, e1Y + 4, -38);
        if (d2Alive && (t < 2.6 || t > 4.6)) spawnBubble(d2X + subSize * 0.42, laneY + 4, 38);
      }

      // E1 shoots giant mine into the middle of the lane at t=2.3 -> stays armed until t=6.45
      if (t >= 2.3 && t < 6.45) {
        const dropU = easeOutCubic((t - 2.3) / 0.7);
        const mx = e1StopX + subSize * 0.25 + (mineX - (e1StopX + subSize * 0.25)) * dropU;
        const my = laneY - Math.sin(dropU * Math.PI) * 70 + Math.sin(t * 3.8) * 5;
        drawBigMine(mx, my, subSize, t, 1);
      }

      // D2 fires straight torpedo toward E1 (E1 dodges down safely!)
      if (t >= 3.25 && t < 5.7) {
        const u = (t - 3.25) / 2.45;
        const tx = d2StartStopX - subSize * 0.42 - (d2StartStopX - subSize * 0.42 + 120) * u;
        if (emitTrail) spawnTrail(tx + 32, laneY, false);
        drawTorpedoWake(tx + 24, Math.min(d2StartStopX - subSize * 0.35, tx + 150), laneY);
        drawSprite('torpedo', tx, laneY, Math.max(66, subSize * 0.46), Math.PI, 1);
      }

      // E1 fires lobbed rocket straight onto the giant mine right as D2 arrives -> chain detonation!
      if (t >= 4.75 && t < 6.45) {
        const u = (t - 4.75) / 1.7;
        const pt = evalArc(
          e1StopX + subSize * 0.14,
          laneY + dodgeDrop - 12,
          width * 0.38,
          Math.max(30, height * 0.18),
          mineX,
          laneY,
          u
        );
        if (emitTrail) spawnTrail(pt.x - Math.cos(pt.angle) * 22, pt.y - Math.sin(pt.angle) * 22, true);
        drawSprite('rocket', pt.x, pt.y, Math.max(56, subSize * 0.42), pt.angle, 1);
      }
      if (t >= 6.45) {
        triggerOnce('s3-chain', () => {
          spawnExplosion(mineX, laneY, 1.65);
          spawnExplosion(mineX + subSize * 0.25, laneY - 10, 1.15);
        });
      }

      drawSub('E1', e1X, e1Y + Math.sin(t * 2.9) * 3, subSize, e1Tilt, freezeEase, false);
      if (d2Alive) drawSub('D2', d2X, laneY + Math.sin(t * 2.7 + 1) * 3, subSize, 0, freezeEase, true);
    };

    const renderFrame = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      globalTime += dt;
      bubbleTimer += dt;
      trailTimer += dt;

      const freezeEase = easeOutCubic(globalTime / 1.4);

      if (!prefersReduced) {
        cycleTime += dt;
        const currentMeta = SCENES[sceneIndex];
        if (cycleTime >= currentMeta.duration) {
          cycleTime = 0;
          sceneIndex = (sceneIndex + 1) % SCENES.length;
          fired.clear();
          setSceneLabel(SCENES[sceneIndex].label);
        }
      }

      const emitBubbles = bubbleTimer > 0.09;
      if (emitBubbles) bubbleTimer = 0;
      const emitTrail = trailTimer > 0.03;
      if (emitTrail) trailTimer = 0;

      ctx.clearRect(0, 0, width, height);

      // Frosted-window glass atmosphere
      ctx.fillStyle = `rgba(9, 24, 38, ${0.44 * freezeEase})`;
      ctx.fillRect(0, 0, width, height);
      ctx.save();
      ctx.globalAlpha = freezeEase;
      ctx.drawImage(frostTex, 0, 0, width, height);
      ctx.restore();

      if (!prefersReduced) {
        if (sceneIndex === 0) renderScene0(cycleTime, freezeEase, emitBubbles, emitTrail);
        else if (sceneIndex === 1) renderScene1(cycleTime, freezeEase, emitBubbles, emitTrail);
        else if (sceneIndex === 2) renderScene2(cycleTime, freezeEase, emitBubbles, emitTrail);
        else renderScene3(cycleTime, freezeEase, emitBubbles, emitTrail);

        // Shockwaves
        for (let i = shockwaves.length - 1; i >= 0; i--) {
          const sw = shockwaves[i];
          sw.life += dt;
          const ratio = sw.life / sw.maxLife;
          if (ratio >= 1) {
            shockwaves.splice(i, 1);
            continue;
          }
          sw.r = 10 + easeOutCubic(ratio) * sw.maxR;
          ctx.save();
          ctx.strokeStyle = sw.color;
          ctx.globalAlpha = (1 - ratio) * 0.9;
          ctx.lineWidth = Math.max(1, 4 * (1 - ratio));
          ctx.beginPath();
          ctx.arc(sw.x, sw.y, sw.r, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }

        // Particles
        for (let i = particles.length - 1; i >= 0; i--) {
          const p = particles[i];
          p.life += dt;
          if (p.life >= p.maxLife) {
            particles.splice(i, 1);
            continue;
          }
          const ratio = p.life / p.maxLife;
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          if (p.kind === 'shard') {
            p.vy += 220 * dt;
            p.angle = (p.angle || 0) + (p.spin || 0) * dt;
          } else if (p.kind === 'fire') {
            p.vx *= 0.94;
            p.vy *= 0.94;
          } else if (p.kind === 'smoke') {
            p.vx *= 0.96;
            p.size += dt * 16;
          }

          ctx.save();
          ctx.globalAlpha = (1 - ratio) * (p.kind === 'smoke' ? 0.65 : 0.95);
          if (p.kind === 'shard') {
            ctx.translate(p.x, p.y);
            ctx.rotate(p.angle || 0);
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.moveTo(0, -p.size);
            ctx.lineTo(p.size * 0.7, p.size * 0.65);
            ctx.lineTo(-p.size * 0.55, p.size * 0.4);
            ctx.closePath();
            ctx.fill();
          } else {
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size * (p.kind === 'fire' ? 1 - ratio * 0.5 : 1), 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        }
      }

      // Soft shimmering snowfall over the scene
      ctx.fillStyle = 'rgba(240, 249, 255, 0.9)';
      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        if (!prefersReduced) {
          f.x += f.vx * dt + Math.sin(globalTime * 0.9 + f.twinkle) * 8 * dt;
          f.y += f.vy * dt;
          if (f.y > height + 6) {
            f.y = -6;
            f.x = Math.random() * width;
          }
          if (f.x < -6) f.x = width + 6;
          if (f.x > width + 6) f.x = -6;
        }
        const twinkleAlpha = 0.65 + 0.35 * Math.sin(globalTime * 2.2 + f.twinkle);
        ctx.globalAlpha = f.alpha * twinkleAlpha * freezeEase;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      if (!prefersReduced || freezeEase < 1) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    rafId = requestAnimationFrame(renderFrame);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [isIdle, shouldRender]);

  if (!shouldRender) return null;

  return (
    <div
      className={`fixed inset-0 z-40 pointer-events-none transition-opacity duration-300 backdrop-blur-[2px] ${
        isIdle ? 'opacity-100' : 'opacity-0'
      }`}
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="block w-full h-full" />
      <div className="fixed bottom-5 left-1/2 -translate-x-1/2 font-mono-tech text-[11px] tracking-[0.22em] uppercase text-[#E0F2FE]/90 bg-[#0A1A2A]/70 border border-[#BAE6FD]/35 px-3.5 py-1.5 whitespace-nowrap">
        {sceneLabel} · Move to thaw
      </div>
    </div>
  );
}
