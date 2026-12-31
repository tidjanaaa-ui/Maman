import { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { BLESSINGS } from '../data/blessings';
import { MOTHER_TITLE } from '../data/content';

interface ArrivalEnvelopeProps {
  onOpen: () => void;
  audioEnabled: boolean;
  onToggleAudio: () => void;
  onOpenPrayersBook?: () => void;
}

interface CountdownState {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  arrived: boolean;
}

function computeCountdown(): CountdownState {
  const target = new Date('2027-01-01T00:00:00').getTime();
  const now = Date.now();
  const diff = target - now;
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, arrived: true };
  }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    arrived: false,
  };
}

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

const SLOTS_PER_SIDE = 5;

const COTTON_GRAIN =
  "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='c'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23c)' opacity='0.18'/%3E%3C/svg%3E\")";

export function ArrivalEnvelope({
  onOpen,
  audioEnabled,
  onToggleAudio,
  onOpenPrayersBook,
}: ArrivalEnvelopeProps) {
  const [countdown, setCountdown] = useState<CountdownState>(computeCountdown);
  const [opening, setOpening] = useState(false);

  const nextIndexRef = useRef<number>(SLOTS_PER_SIDE * 2);
  const [leftIndices, setLeftIndices] = useState<number[]>(() =>
    Array.from({ length: SLOTS_PER_SIDE }, (_, i) => i * 2)
  );
  const [rightIndices, setRightIndices] = useState<number[]>(() =>
    Array.from({ length: SLOTS_PER_SIDE }, (_, i) => i * 2 + 1)
  );

  useEffect(() => {
    const id = window.setInterval(() => {
      if (!document.hidden) {
        setCountdown(computeCountdown());
      }
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const advanceLeftSlot = (slotIdx: number) => {
    const next = nextIndexRef.current % BLESSINGS.length;
    nextIndexRef.current += 1;
    setLeftIndices((prev) => {
      const copy = [...prev];
      copy[slotIdx] = next;
      return copy;
    });
  };

  const advanceRightSlot = (slotIdx: number) => {
    const next = nextIndexRef.current % BLESSINGS.length;
    nextIndexRef.current += 1;
    setRightIndices((prev) => {
      const copy = [...prev];
      copy[slotIdx] = next;
      return copy;
    });
  };

  const handleOpenClick = () => {
    if (opening) return;
    setOpening(true);
    window.setTimeout(() => {
      onOpen();
    }, 980);
  };

  return (
    <section
      aria-label="Enveloppe d’hommage 2027"
      className="relative z-10 flex min-h-screen w-full flex-col items-center justify-between overflow-hidden px-3 py-6 sm:px-6"
    >
      {/* Discreet top bar with countdown and audio toggle, zero brand/logo on left */}
      <div className="relative z-30 flex w-full max-w-6xl items-center justify-between">
        <div className="w-10" aria-hidden="true" />
        <div className="flex flex-col items-center text-center">
          {countdown.arrived ? (
            <p className="font-label text-xs tracking-[0.26em] text-[#F2D89B]/90 uppercase">
              Bienvenue en 2027
            </p>
          ) : (
            <div className="flex items-center gap-4 font-label text-[11px] tracking-[0.18em] text-[#F2D89B]/85 sm:gap-6 sm:text-xs">
              <div className="flex flex-col items-center">
                <span className="font-display text-lg font-medium text-[#FBF7EF] tabular-nums sm:text-xl">
                  {pad2(countdown.days)}
                </span>
                <span className="text-[10px] text-[#D4AF63]/80 uppercase">Jours</span>
              </div>
              <span className="text-[#D4AF63]/40" aria-hidden="true">·</span>
              <div className="flex flex-col items-center">
                <span className="font-display text-lg font-medium text-[#FBF7EF] tabular-nums sm:text-xl">
                  {pad2(countdown.hours)}
                </span>
                <span className="text-[10px] text-[#D4AF63]/80 uppercase">Heures</span>
              </div>
              <span className="text-[#D4AF63]/40" aria-hidden="true">·</span>
              <div className="flex flex-col items-center">
                <span className="font-display text-lg font-medium text-[#FBF7EF] tabular-nums sm:text-xl">
                  {pad2(countdown.minutes)}
                </span>
                <span className="text-[10px] text-[#D4AF63]/80 uppercase">Minutes</span>
              </div>
              <span className="text-[#D4AF63]/40" aria-hidden="true">·</span>
              <div className="flex flex-col items-center">
                <span className="font-display text-lg font-medium text-[#FBF7EF] tabular-nums sm:text-xl">
                  {pad2(countdown.seconds)}
                </span>
                <span className="text-[10px] text-[#D4AF63]/80 uppercase">Secondes</span>
              </div>
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={onToggleAudio}
          aria-label={audioEnabled ? 'Couper la musique douce' : 'Activer la musique douce'}
          className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#D4AF63]/35 bg-[#0A1E18]/60 text-[#F2D89B] backdrop-blur-sm transition-colors hover:border-[#F2D89B]/70 hover:bg-[#132E26]/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF63]"
        >
          {audioEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
        </button>
      </div>

      {/* Left rising single-file dua stream (silky GPU linear glide, 5s interval) */}
      <div
        aria-hidden="true"
        className="blessings-mask pointer-events-none fixed inset-y-0 left-2 z-10 w-[26vw] max-w-[300px] overflow-hidden sm:left-6 md:left-10"
      >
        {leftIndices.map((blessingIdx, slot) => (
          <div
            key={`l-slot-${slot}`}
            onAnimationIteration={() => advanceLeftSlot(slot)}
            style={{
              animationDuration: '25s',
              animationDelay: `${-slot * 5}s`,
            }}
            className="blessing-item absolute left-0 right-0 text-left font-letter text-[11px] leading-snug text-[#FBF7EF]/86 italic drop-shadow-[0_2px_10px_rgba(4,12,9,0.95)] sm:text-[13.5px] md:text-[15px]"
          >
            <span className="mr-1.5 text-[#D4AF63]/80">✦</span>
            {BLESSINGS[blessingIdx]}
          </div>
        ))}
      </div>

      {/* Right rising single-file dua stream (offset by strictly 2.5s) */}
      <div
        aria-hidden="true"
        className="blessings-mask pointer-events-none fixed inset-y-0 right-2 z-10 w-[26vw] max-w-[300px] overflow-hidden sm:right-6 md:right-10"
      >
        {rightIndices.map((blessingIdx, slot) => (
          <div
            key={`r-slot-${slot}`}
            onAnimationIteration={() => advanceRightSlot(slot)}
            style={{
              animationDuration: '25s',
              animationDelay: `${-(slot * 5 + 2.5)}s`,
            }}
            className="blessing-item absolute left-0 right-0 text-right font-letter text-[11px] leading-snug text-[#FBF7EF]/86 italic drop-shadow-[0_2px_10px_rgba(4,12,9,0.95)] sm:text-[13.5px] md:text-[15px]"
          >
            {BLESSINGS[blessingIdx]}
            <span className="ml-1.5 text-[#D4AF63]/80">✦</span>
          </div>
        ))}
      </div>

      {/* Center Museum-Grade Realistic 3D Ivory Cotton Envelope */}
      <div className="relative z-20 flex flex-1 flex-col items-center justify-center py-8">
        <div
          className={`perspective-1200 relative transition-all duration-700 ease-out ${
            opening ? 'scale-105 opacity-0' : 'scale-100 opacity-100'
          }`}
        >
          {/* Layered realistic contact + ambient candlelight shadow underneath */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-10 -bottom-10 h-24 rounded-[50%] bg-black/82 blur-2xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-5 -bottom-4 h-10 rounded-[50%] bg-black/65 blur-md"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-8 -top-6 -bottom-2 rounded-full bg-[#D4AF63]/14 blur-3xl"
          />

          <button
            type="button"
            onClick={handleOpenClick}
            aria-label="Ouvrir cette lettre"
            className="preserve-3d group relative block h-[228px] w-[316px] cursor-pointer rounded-[3px] text-left transition-transform duration-500 ease-out hover:[transform:rotateX(5deg)_rotateY(-3deg)_translateY(-4px)] focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-[#D4AF63] sm:h-[286px] sm:w-[440px]"
          >
            {/* Physical bottom paper stack edge (gives real cardstock thickness) */}
            <div
              aria-hidden="true"
              className="absolute inset-x-[2px] -bottom-[4px] h-[6px] rounded-b-[3px] bg-gradient-to-b from-[#D9CBB2] via-[#C3B193] to-[#98866A] shadow-[0_6px_12px_rgba(0,0,0,0.55)]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-[1px] -bottom-[2px] h-[4px] rounded-b-[3px] bg-gradient-to-b from-[#EAE0CC] to-[#CEBEA3]"
            />

            {/* Interior emerald silk & gold geometric liner */}
            <div
              className="absolute inset-0 overflow-hidden rounded-[3px] border border-[#D4AF63]/60 shadow-[0_42px_95px_rgba(0,0,0,0.78),0_14px_28px_rgba(0,0,0,0.5)]"
              style={{
                background:
                  'radial-gradient(ellipse at 50% 15%, #1E5745 0%, #0D2A21 58%, #05120E 100%)',
              }}
            >
              <svg
                className="absolute inset-0 h-full w-full opacity-25"
                viewBox="0 0 440 286"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <defs>
                  <pattern id="silkLattice" width="24" height="24" patternUnits="userSpaceOnUse">
                    <path
                      d="M12 0 L24 12 L12 24 L0 12 Z"
                      fill="none"
                      stroke="#E9CA7E"
                      strokeWidth="0.65"
                    />
                    <circle cx="12" cy="12" r="1.2" fill="#E9CA7E" opacity="0.55" />
                  </pattern>
                </defs>
                <rect width="440" height="286" fill="url(#silkLattice)" />
              </svg>
              <div
                aria-hidden="true"
                className="absolute inset-2.5 rounded-[2px] border border-[#D4AF63]/42"
              />
            </div>

            {/* Inner folded ivory letter card peeking & rising on open */}
            <div
              className={`absolute inset-x-4 top-3 bottom-3 flex flex-col items-center justify-center rounded-[2px] border border-[#C8A151]/55 bg-gradient-to-b from-[#FDF9F1] via-[#F7EFE0] to-[#EDE2CC] shadow-[0_10px_28px_rgba(0,0,0,0.34)] transition-transform duration-700 ease-out ${
                opening ? '-translate-y-28' : 'translate-y-0'
              }`}
            >
              <span className="font-label text-[10px] tracking-[0.28em] text-[#8E6D2F] uppercase">
                2027
              </span>
              <span className="mt-2 font-signature text-3xl text-[#1D1712] sm:text-4xl">
                {MOTHER_TITLE}
              </span>
            </div>

            {/* Realistic overlapping handmade cotton folds with authentic directional shadows */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[3px]">
              {/* Left triangular wing */}
              <div
                className="absolute inset-0"
                style={{
                  clipPath: 'polygon(0 0, 52% 52%, 0 100%)',
                  backgroundImage:
                    'linear-gradient(124deg, #FEFBF4 0%, #F3EBDC 44%, #DFD2B8 88%, #CFC0A3 100%)',
                  filter: 'drop-shadow(3px 0 6px rgba(24,18,10,0.22))',
                }}
              />
              {/* Right triangular wing */}
              <div
                className="absolute inset-0"
                style={{
                  clipPath: 'polygon(100% 0, 48% 52%, 100% 100%)',
                  backgroundImage:
                    'linear-gradient(236deg, #FCF8EF 0%, #EFE5D3 44%, #DACCB0 88%, #C9B99B 100%)',
                  filter: 'drop-shadow(-3px 0 6px rgba(24,18,10,0.24))',
                }}
              />
              {/* Bottom triangular pocket fold */}
              <div
                className="absolute inset-0"
                style={{
                  clipPath: 'polygon(0 100%, 50% 42%, 100% 100%)',
                  backgroundImage:
                    'linear-gradient(178deg, #FEFBF5 0%, #F5EDE0 34%, #E8DBC3 78%, #D9C9AC 100%)',
                  filter: 'drop-shadow(0 -4px 8px rgba(24,18,10,0.26))',
                }}
              />

              {/* Warm candlelight micro-sheen & fine cotton grain overlay */}
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-70 mix-blend-multiply"
                style={{
                  backgroundImage: COTTON_GRAIN,
                  backgroundSize: '190px 190px',
                }}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  backgroundImage:
                    'radial-gradient(ellipse at 26% 18%, rgba(255,250,235,0.42) 0%, transparent 56%), linear-gradient(135deg, rgba(255,252,242,0.18) 0%, transparent 48%, rgba(42,30,14,0.14) 100%)',
                }}
              />

              {/* Crisp bevel highlight & fine gold edge thread along folds */}
              <svg
                className="absolute inset-0 h-full w-full"
                viewBox="0 0 440 286"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                {/* Left & right fold crease shadows */}
                <line x1="0" y1="286" x2="220" y2="120" stroke="rgba(96,74,38,0.24)" strokeWidth="1.4" />
                <line x1="440" y1="286" x2="220" y2="120" stroke="rgba(96,74,38,0.24)" strokeWidth="1.4" />
                {/* Upper specular lip highlight */}
                <polyline
                  points="1,286 220,122 439,286"
                  fill="none"
                  stroke="rgba(255,253,246,0.78)"
                  strokeWidth="1"
                />
                {/* Delicate inner antique gold thread */}
                <polyline
                  points="0,286 220,120 440,286"
                  fill="none"
                  stroke="rgba(188,144,62,0.46)"
                  strokeWidth="0.9"
                />
                {/* Fine gold perimeter rim */}
                <rect
                  x="0.75"
                  y="0.75"
                  width="438.5"
                  height="284.5"
                  rx="2.5"
                  fill="none"
                  stroke="rgba(212,175,99,0.4)"
                  strokeWidth="1"
                />
              </svg>

              {/* Soft cast shadow underneath the closed top flap onto lower pocket */}
              <div
                aria-hidden="true"
                className={`absolute inset-x-0 top-0 h-[62%] transition-opacity duration-500 ${
                  opening ? 'opacity-0' : 'opacity-100'
                }`}
                style={{
                  clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                  backgroundImage:
                    'linear-gradient(180deg, rgba(24,18,10,0.02) 0%, rgba(24,18,10,0.24) 100%)',
                  transform: 'translateY(8px)',
                  filter: 'blur(5px)',
                }}
              />

              {/* ONLY the mother's appellation letterpress-debossed on the front face */}
              <div className="absolute inset-x-0 bottom-7 flex items-center justify-center sm:bottom-9">
                <span className="font-display text-2xl font-medium tracking-[0.08em] text-[#241B12] [text-shadow:0_1px_0_rgba(255,252,244,0.9),0_-0.5px_0_rgba(88,68,36,0.25)] sm:text-[2rem]">
                  {MOTHER_TITLE}
                </span>
              </div>
            </div>

            {/* Hinged 3D Top Triangular Flap */}
            <div
              className="backface-hidden absolute inset-x-0 top-0 h-[59%] origin-top transition-transform duration-[850ms] ease-out"
              style={{
                transform: opening ? 'rotateX(174deg)' : 'rotateX(0deg)',
                transformStyle: 'preserve-3d',
              }}
            >
              <div
                className="absolute inset-0 rounded-t-[3px]"
                style={{
                  clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                  backgroundImage:
                    'linear-gradient(176deg, #FEFDF8 0%, #F6EFE1 52%, #E9DCC4 88%, #DAC9AA 100%)',
                  filter: 'drop-shadow(0 14px 18px rgba(20,14,8,0.34))',
                }}
              />
              {/* Cotton fiber grain strictly clipped to flap */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-68 mix-blend-multiply"
                style={{
                  clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                  backgroundImage: COTTON_GRAIN,
                  backgroundSize: '190px 190px',
                }}
              />
              {/* Subtle candlelight top bevel highlight and gold edge */}
              <svg
                className="absolute inset-0 h-full w-full"
                viewBox="0 0 440 169"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <line x1="0" y1="0.8" x2="440" y2="0.8" stroke="rgba(255,254,248,0.95)" strokeWidth="1.6" />
                <polyline
                  points="1,1 220,166 439,1"
                  fill="none"
                  stroke="rgba(182,138,56,0.58)"
                  strokeWidth="1.2"
                />
                <polyline
                  points="4,1 220,162 436,1"
                  fill="none"
                  stroke="rgba(255,252,244,0.8)"
                  strokeWidth="0.9"
                />
              </svg>
            </div>

            {/* Museum-grade organic molten royal gold wax seal (SVG contour + deep shadow + 2027 stamp) */}
            <div
              className={`absolute left-1/2 top-[54%] z-30 flex h-[80px] w-[84px] -translate-x-1/2 -translate-y-1/2 items-center justify-center transition-all duration-500 sm:h-[90px] sm:w-[94px] ${
                opening ? 'scale-110 opacity-0' : 'group-hover:scale-105'
              }`}
            >
              {/* Authentic soft wax drop shadow cast down-right onto cotton paper */}
              <svg
                viewBox="0 0 120 120"
                className="absolute inset-0 h-full w-full overflow-visible drop-shadow-[3px_8px_10px_rgba(24,16,6,0.58)]"
                aria-hidden="true"
              >
                <defs>
                  <radialGradient id="waxGoldPool" cx="34%" cy="28%" r="72%">
                    <stop offset="0%" stopColor="#FFF5D4" />
                    <stop offset="22%" stopColor="#ECCB78" />
                    <stop offset="56%" stopColor="#C19136" />
                    <stop offset="84%" stopColor="#825C18" />
                    <stop offset="100%" stopColor="#563B0C" />
                  </radialGradient>
                  <radialGradient id="waxRecess" cx="62%" cy="68%" r="65%">
                    <stop offset="0%" stopColor="#F5DA92" />
                    <stop offset="68%" stopColor="#B8872F" />
                    <stop offset="100%" stopColor="#6D4B11" />
                  </radialGradient>
                </defs>

                {/* Irregular molten organic outer blob */}
                <path
                  d="M59,7 C74,5 86,13 96,21 C106,29 115,43 113,59 C112,73 107,89 96,99 C85,109 70,115 55,113 C41,111 26,105 17,94 C8,82 5,65 8,50 C11,34 21,21 33,14 C42,9 50,8 59,7 Z"
                  fill="url(#waxGoldPool)"
                />
                {/* Soft molten outer rim specular arc */}
                <path
                  d="M20,42 C24,25 38,14 58,12 C73,11 86,16 95,24"
                  fill="none"
                  stroke="rgba(255,250,232,0.55)"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                {/* Recessed inner circular stamp cavity */}
                <circle
                  cx="60"
                  cy="60"
                  r="35"
                  fill="url(#waxRecess)"
                  stroke="#6D4A10"
                  strokeWidth="2.6"
                />
                <circle
                  cx="60"
                  cy="60"
                  r="30.5"
                  fill="none"
                  stroke="rgba(255,246,212,0.55)"
                  strokeWidth="1.1"
                />
              </svg>

              {/* Crisp embossed 2027 stamp */}
              <span className="relative z-10 font-display text-[14.5px] font-semibold tracking-[0.14em] text-[#4A3107] [text-shadow:0_1px_0_rgba(255,245,212,0.85),0_-0.8px_1px_rgba(68,44,6,0.45)] sm:text-[16px]">
                2027
              </span>
            </div>
          </button>
        </div>

        {/* Clean CTA button below envelope */}
        <button
          type="button"
          onClick={handleOpenClick}
          className="mt-12 cursor-pointer rounded-full border border-[#D4AF63]/75 bg-[#0E241D]/85 px-8 py-3 font-label text-xs font-medium tracking-[0.18em] text-[#FBF7EF] uppercase shadow-[0_10px_30px_rgba(0,0,0,0.35)] backdrop-blur-sm transition-all duration-200 hover:border-[#F2D89B] hover:bg-[#D4AF63] hover:text-[#1D1712] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF63] whitespace-nowrap"
        >
          Ouvrir cette lettre
        </button>
      </div>

      {/* Subtle footer action to open the 1,000 Islamic duas book */}
      <div className="relative z-20 flex flex-col items-center gap-1 text-center">
        {onOpenPrayersBook ? (
          <button
            type="button"
            onClick={onOpenPrayersBook}
            className="cursor-pointer font-label text-[10.5px] tracking-[0.2em] text-[#F2D89B]/75 uppercase underline-offset-4 transition-colors hover:text-[#FBF7EF] hover:underline whitespace-nowrap"
          >
            Lire les 1 000 douas
          </button>
        ) : (
          <p className="font-label text-[10px] tracking-[0.2em] text-[#F2D89B]/55 uppercase">
            Mille douas s’élèvent vers Allah
          </p>
        )}
      </div>
    </section>
  );
}
