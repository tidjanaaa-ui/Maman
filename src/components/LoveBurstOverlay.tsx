import { useEffect, useState } from 'react';

interface BurstParticle {
  id: number;
  label: string;
  dx: number;
  dy: number;
  rot: number;
  scale: number;
  delay: number;
  isText: boolean;
  color: string;
}

interface LoveBurstOverlayProps {
  burstKey: number;
}

const COLORS = ['#F2D89B', '#D4AF63', '#FBF7EF', '#E79B8E', '#F4C1B6'];

const LABELS = [
  'Je t’aime',
  'Je t’aime maman',
  'Nous t’aimons',
  'Je t’aime',
  'Merci maman',
  'Je t’aime',
];

function createParticles(seed: number): BurstParticle[] {
  const items: BurstParticle[] = [];
  // Radial explosion of heartfelt "Je t'aime" words and delicate hearts
  const total = 34;
  for (let i = 0; i < total; i++) {
    const angle = (Math.PI * 2 * i) / total + ((i % 3) - 1) * 0.12;
    const isText = i % 3 === 0;
    const dist = isText ? 115 + (i % 4) * 52 : 95 + (i % 5) * 62;
    items.push({
      id: seed * 100 + i,
      label: isText ? LABELS[i % LABELS.length] : i % 2 === 0 ? '❤' : '✦',
      dx: Math.cos(angle) * dist,
      dy: Math.sin(angle) * dist - (isText ? 18 : 28),
      rot: isText ? ((i % 5) - 2) * 7 : ((i % 7) - 3) * 20,
      scale: isText ? 0.92 + (i % 3) * 0.18 : 0.9 + (i % 4) * 0.25,
      delay: (i % 5) * 0.04,
      isText,
      color: COLORS[i % COLORS.length],
    });
  }
  return items;
}

export function LoveBurstOverlay({ burstKey }: LoveBurstOverlayProps) {
  const [particles, setParticles] = useState<BurstParticle[]>([]);
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    if (burstKey === 0) return;
    setParticles(createParticles(burstKey));
    setShowBanner(true);

    const hideBanner = window.setTimeout(() => setShowBanner(false), 2600);
    const clearTimer = window.setTimeout(() => setParticles([]), 2800);

    return () => {
      window.clearTimeout(hideBanner);
      window.clearTimeout(clearTimer);
    };
  }, [burstKey]);

  if (particles.length === 0 && !showBanner) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[70] flex items-center justify-center overflow-hidden"
    >
      {/* Center luminous shockwave & heartfelt explosion message */}
      {showBanner && (
        <div className="love-banner-pop relative z-20 flex flex-col items-center text-center">
          <span className="font-signature text-6xl text-[#FFF5D6] drop-shadow-[0_6px_28px_rgba(212,175,99,0.9)] sm:text-7xl">
            Je t’aime, maman
          </span>
          <span className="mt-1 font-display text-lg tracking-[0.06em] text-[#F2D89B] drop-shadow-[0_3px_14px_rgba(6,17,14,0.95)] sm:text-xl">
            Nous t’aimons infiniment
          </span>
        </div>
      )}

      {/* Radial exploding "Je t'aime" phrases, hearts, and gold sparks */}
      {particles.map((p) => (
        <span
          key={p.id}
          style={
            {
              color: p.color,
              '--dx': `${Math.round(p.dx)}px`,
              '--dy': `${Math.round(p.dy)}px`,
              '--rot': `${p.rot}deg`,
              '--sc': p.scale,
              animationDelay: `${p.delay}s`,
            } as React.CSSProperties
          }
          className={`love-burst-particle absolute left-1/2 top-1/2 whitespace-nowrap ${
            p.isText
              ? 'font-display text-base font-medium tracking-[0.03em] drop-shadow-[0_4px_16px_rgba(6,17,14,0.95)] sm:text-lg'
              : 'text-xl drop-shadow-[0_0_12px_rgba(242,216,155,0.85)] sm:text-2xl'
          }`}
        >
          {p.label}
        </span>
      ))}
    </div>
  );
}
