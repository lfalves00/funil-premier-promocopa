'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import canvasConfetti from 'canvas-confetti';
import { cn } from '@/lib/utils';

type ScratchTheme = 'default' | 'brazil';

interface ScratchCardProps {
  discountLabel?: string;
  subtitle?: string;
  onRevealed?: () => void;
  className?: string;
  theme?: ScratchTheme;
  /** Texto/emoji exibido na superfície antes de raspar */
  surfaceLabel?: string;
}

const THEMES: Record<
  ScratchTheme,
  {
    surfaceA: string;
    surfaceB: string;
    confetti: string[];
    revealBg: string;
    revealLabelColor: string;
  }
> = {
  default: {
    surfaceA: '#22C55E',
    surfaceB: '#16A34A',
    confetti: ['#22C55E', '#16A34A', '#00C766', '#F0B429'],
    revealBg: 'bg-pfc-positive-50',
    revealLabelColor: 'text-pfc-green-neon',
  },
  brazil: {
    surfaceA: '#FFCE00',
    surfaceB: '#009C3B',
    confetti: ['#009C3B', '#FFCE00', '#002776', '#FFFFFF'],
    revealBg: 'bg-[#FFFCEC]',
    revealLabelColor: 'text-[#009C3B]',
  },
};

export function ScratchCard({
  discountLabel = '20% OFF',
  subtitle = 'Aplicado automaticamente na oferta',
  onRevealed,
  className,
  theme = 'default',
  surfaceLabel = 'Raspe aqui',
}: ScratchCardProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [progress, setProgress] = useState(0);
  const drawingRef = useRef(false);
  const t = THEMES[theme];

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const dpr = window.devicePixelRatio || 1;
    const rect = container.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    canvas.style.width = `${rect.width}px`;
    canvas.style.height = `${rect.height}px`;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.scale(dpr, dpr);

    // gradient principal
    const grad = ctx.createLinearGradient(0, 0, rect.width, rect.height);
    grad.addColorStop(0, t.surfaceA);
    grad.addColorStop(1, t.surfaceB);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, rect.width, rect.height);

    // overlay decorativo
    if (theme === 'brazil') {
      ctx.globalAlpha = 0.18;
      ctx.fillStyle = '#FFFFFF';
      // bolas decorativas espalhadas
      const balls = [
        { x: rect.width * 0.18, y: rect.height * 0.22, r: 18 },
        { x: rect.width * 0.82, y: rect.height * 0.28, r: 14 },
        { x: rect.width * 0.28, y: rect.height * 0.78, r: 12 },
        { x: rect.width * 0.72, y: rect.height * 0.74, r: 16 },
      ];
      balls.forEach((b) => {
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fill();
      });
      // estrelas
      ctx.globalAlpha = 0.32;
      const stars = [
        { x: rect.width * 0.3, y: rect.height * 0.4 },
        { x: rect.width * 0.7, y: rect.height * 0.55 },
        { x: rect.width * 0.45, y: rect.height * 0.65 },
      ];
      stars.forEach((s) => drawStar(ctx, s.x, s.y, 4, 8, 4));
      ctx.globalAlpha = 1;
    }

    // label
    ctx.fillStyle = 'rgba(255,255,255,.95)';
    ctx.font = '800 19px Inter, system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(surfaceLabel, rect.width / 2, rect.height / 2);
  }, [theme, surfaceLabel, t.surfaceA, t.surfaceB]);

  const scratchAt = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 56, 0, Math.PI * 2);
    ctx.fill();
    measureProgress();
  };

  const measureProgress = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const { width, height } = canvas;
    const sample = ctx.getImageData(0, 0, width, height).data;
    let cleared = 0;
    const step = 64;
    for (let i = 3; i < sample.length; i += step) {
      if (sample[i] === 0) cleared++;
    }
    const pct = cleared / (sample.length / step);
    setProgress(pct);
    if (pct > 0.55 && !revealed) {
      setRevealed(true);
      // burst principal
      canvasConfetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.5 },
        colors: t.confetti,
      });
      // burst lateral atrasado
      setTimeout(() => {
        canvasConfetti({
          particleCount: 60,
          angle: 60,
          spread: 60,
          origin: { x: 0, y: 0.6 },
          colors: t.confetti,
        });
        canvasConfetti({
          particleCount: 60,
          angle: 120,
          spread: 60,
          origin: { x: 1, y: 0.6 },
          colors: t.confetti,
        });
      }, 220);
      onRevealed?.();
    }
  };

  return (
    <div
      className={cn(
        'pfc-shadow-card bg-pfc-surface border-pfc-border flex w-full flex-col items-center gap-3 rounded-[18px] border p-5',
        className,
      )}
    >
      <div
        ref={containerRef}
        className="relative aspect-[16/9] w-full max-w-sm overflow-hidden rounded-[16px]"
        style={{ boxShadow: 'inset 0 0 0 1px rgba(15,27,46,.05)' }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: revealed ? 1 : 0.85, scale: revealed ? 1 : 0.94 }}
          transition={{ duration: 0.4 }}
          className={cn(
            'absolute inset-0 flex flex-col items-center justify-center gap-1',
            t.revealBg,
          )}
        >
          <motion.span
            initial={false}
            animate={revealed ? { scale: [1, 1.1, 1] } : {}}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className={cn(
              'px-3 text-center text-[34px] leading-[1.05] font-extrabold tracking-tight',
              t.revealLabelColor,
            )}
          >
            {discountLabel}
          </motion.span>
          {subtitle && <span className="text-pfc-ink-body text-xs">{subtitle}</span>}
        </motion.div>
        <canvas
          ref={canvasRef}
          onPointerDown={(e) => {
            drawingRef.current = true;
            scratchAt(e.clientX, e.clientY);
          }}
          onPointerMove={(e) => drawingRef.current && scratchAt(e.clientX, e.clientY)}
          onPointerUp={() => (drawingRef.current = false)}
          onPointerLeave={() => (drawingRef.current = false)}
          className="absolute inset-0 cursor-pointer touch-none"
        />
      </div>
      {!revealed && (
        <div className="mt-1 flex w-full max-w-sm flex-col gap-1">
          <div className="bg-pfc-surface-alt h-1 w-full overflow-hidden rounded-full">
            <motion.div
              className="h-full rounded-full"
              animate={{ width: `${Math.round(progress * 100)}%` }}
              transition={{ duration: 0.15 }}
              style={{
                background:
                  theme === 'brazil'
                    ? 'linear-gradient(90deg, #009C3B, #FFCE00)'
                    : 'linear-gradient(90deg, #16A34A, #00C766)',
              }}
            />
          </div>
          <p className="text-pfc-ink-muted text-center text-[10.5px] font-medium">
            Continue raspando — {Math.round(progress * 100)}%
          </p>
        </div>
      )}
    </div>
  );
}

function drawStar(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  inner: number,
  outer: number,
  points: number,
) {
  let rot = (Math.PI / 2) * 3;
  const step = Math.PI / points;
  ctx.beginPath();
  ctx.moveTo(cx, cy - outer);
  for (let i = 0; i < points; i++) {
    let x = cx + Math.cos(rot) * outer;
    let y = cy + Math.sin(rot) * outer;
    ctx.lineTo(x, y);
    rot += step;
    x = cx + Math.cos(rot) * inner;
    y = cy + Math.sin(rot) * inner;
    ctx.lineTo(x, y);
    rot += step;
  }
  ctx.lineTo(cx, cy - outer);
  ctx.closePath();
  ctx.fill();
}
