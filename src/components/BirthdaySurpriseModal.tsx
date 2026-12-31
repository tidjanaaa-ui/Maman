import { useEffect, useState } from 'react';
import { Cake, Crown, Gift, Sparkles, X } from 'lucide-react';
import { MOTHER_TITLE } from '../data/content';

interface BirthdaySurpriseModalProps {
  open: boolean;
  onClose: () => void;
  onCelebrate?: () => void;
  onLoveBurst?: () => void;
}

interface CountdownState {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  arrived: boolean;
}

function computeBirthdayCountdown(): CountdownState {
  const target = new Date('2027-01-06T00:00:00').getTime();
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

export function BirthdaySurpriseModal({
  open,
  onClose,
  onCelebrate,
  onLoveBurst,
}: BirthdaySurpriseModalProps) {
  const [secondRevealed, setSecondRevealed] = useState(false);
  const [countdown, setCountdown] = useState<CountdownState>(computeBirthdayCountdown);

  useEffect(() => {
    if (!open) return;
    setCountdown(computeBirthdayCountdown());
    const id = window.setInterval(() => {
      if (!document.hidden) {
        setCountdown(computeBirthdayCountdown());
      }
    }, 1000);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearInterval(id);
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  const handleRevealSecond = () => {
    setSecondRevealed(true);
    onCelebrate?.();
  };

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Double surprise d’anniversaire du 6 janvier"
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#030A08]/88 p-4 backdrop-blur-md sm:p-6"
      onClick={onClose}
    >
      <div
        className="paper-parchment relative my-auto w-full max-w-2xl rounded-[6px] border border-[#D4AF63]/80 p-7 text-center text-[#1D1712] shadow-[0_38px_110px_rgba(0,0,0,0.8)] sm:p-12"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 rounded-[4px] border border-[#B48B3C]/28"
        />

        <button
          type="button"
          onClick={onClose}
          aria-label="Fermer la surprise"
          className="absolute top-4 right-4 z-20 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[#5A4938] transition-colors hover:bg-[#1D1712]/10 hover:text-[#1D1712]"
        >
          <X className="h-4 w-4" />
        </button>

        {/* First Surprise: January 6 Birthday Celebration */}
        <div className="relative z-10">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full wax-seal-gold text-[#4A3208]">
            <Crown className="h-5 w-5" />
          </div>

          <p className="mt-4 font-label text-[11px] tracking-[0.26em] text-[#8E6D2F] uppercase">
            Première surprise · 6 janvier 2027
          </p>

          <h2 className="mt-2 font-display text-3xl font-medium text-[#1D1712] sm:text-4xl">
            Joyeux anniversaire, {MOTHER_TITLE}
          </h2>

          {/* Live countdown to January 6 */}
          <div className="mx-auto mt-5 flex items-center justify-center gap-4 border-y border-[#C8A151]/35 py-3 font-label text-[11px] text-[#6E542B] sm:gap-6">
            {countdown.arrived ? (
              <span className="font-display text-base text-[#8E6D2F]">
                C’est ton grand jour aujourd’hui, alhamdulillah
              </span>
            ) : (
              <>
                <span className="tabular-nums">
                  <strong className="font-display text-lg text-[#1D1712]">
                    {pad2(countdown.days)}
                  </strong>{' '}
                  j
                </span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">
                  <strong className="font-display text-lg text-[#1D1712]">
                    {pad2(countdown.hours)}
                  </strong>{' '}
                  h
                </span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">
                  <strong className="font-display text-lg text-[#1D1712]">
                    {pad2(countdown.minutes)}
                  </strong>{' '}
                  min
                </span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">
                  <strong className="font-display text-lg text-[#1D1712]">
                    {pad2(countdown.seconds)}
                  </strong>{' '}
                  s
                </span>
              </>
            )}
          </div>

          <p className="mx-auto mt-6 max-w-xl font-letter text-lg leading-[1.82] text-[#2B2219] sm:text-[19px]">
            Le 6 janvier, nous célébrons le plus beau jour : celui où Allah a offert au monde la
            femme qui nous a donné la vie. Qu’Allah prolonge tes années dans une santé de fer, la
            sakina du cœur, la baraka et le bonheur ici-bas comme au Paradis Al-Firdaws.
          </p>
        </div>

        {/* Second Surprise: Locked golden seal unveiling the hidden second birthday gift */}
        <div className="relative z-10 mt-9 border-t border-[#C8A151]/35 pt-8">
          {!secondRevealed ? (
            <div className="flex flex-col items-center">
              <p className="font-label text-[11px] tracking-[0.22em] text-[#8E6D2F] uppercase">
                Deuxième surprise cachée
              </p>
              <button
                type="button"
                onClick={handleRevealSecond}
                className="group mt-4 flex cursor-pointer items-center gap-3 rounded-full border border-[#8E6D2F]/65 bg-[#0F231D] px-8 py-3.5 font-label text-xs font-medium tracking-[0.16em] text-[#F2D89B] uppercase shadow-[0_14px_34px_rgba(15,35,29,0.35)] transition-all hover:bg-[#16382E] whitespace-nowrap"
              >
                <Gift className="h-4 w-4 transition-transform group-hover:scale-110" />
                Ouvrir la deuxième surprise
              </button>
            </div>
          ) : (
            <div className="rounded-[6px] border border-[#D4AF63]/75 bg-[#0D231C] px-6 py-8 text-[#FBF7EF] shadow-[0_20px_50px_rgba(0,0,0,0.4)] sm:px-8">
              <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-[#D4AF63]/20 text-[#F2D89B]">
                <Cake className="h-5 w-5" />
              </div>
              <p className="mt-3 flex items-center justify-center gap-1.5 font-label text-[11px] tracking-[0.22em] text-[#D4AF63] uppercase">
                <Sparkles className="h-3.5 w-3.5" />
                Deuxième surprise dévoilée
              </p>
              <h3 className="mt-2 font-display text-2xl font-medium text-[#FBF7EF]">
                Notre serment de fils pour ton 6 janvier
              </h3>
              <p className="mx-auto mt-4 max-w-lg font-letter text-lg leading-relaxed text-[#F3ECDD]/90">
                Nous sommes tes fils, unis d’un même cœur. Chaque année qui s’ajoute à ta vie nous
                rapproche du jour où nous t’offrirons, inchaAllah, le repos royal, la fierté et la
                douceur que tu as semés pour nous toute ta vie. Qu’Allah te garde toujours heureuse
                et entourée de notre amour. Amine.
              </p>
              <p className="mt-5 font-signature text-3xl text-[#F2D89B]">
                Tes fils qui t’aiment infiniment
              </p>

              {/* Interactive gift that explodes into "Je t'aime" when tapped */}
              <div className="mt-7 flex flex-col items-center border-t border-[#D4AF63]/28 pt-6">
                <button
                  type="button"
                  onClick={() => onLoveBurst?.()}
                  className="group relative flex cursor-pointer items-center gap-3 rounded-full border border-[#F2D89B]/75 bg-[#D4AF63] px-7 py-3 font-label text-xs font-medium tracking-[0.14em] text-[#1D1712] uppercase shadow-[0_10px_28px_rgba(212,175,99,0.38)] transition-all hover:scale-105 hover:bg-[#F2D89B] active:scale-95 whitespace-nowrap"
                >
                  <Gift className="h-4 w-4 transition-transform group-hover:rotate-12" />
                  Touche ce cadeau
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Always-accessible tiny gift right inside the January 6 surprise */}
        {!secondRevealed && onLoveBurst && (
          <div className="relative z-10 mt-6 flex justify-center">
            <button
              type="button"
              onClick={() => onLoveBurst()}
              className="group flex cursor-pointer items-center gap-2 rounded-full border border-[#C8A151]/55 bg-[#FBF7EF]/75 px-5 py-2 font-label text-[11px] font-medium tracking-[0.12em] text-[#6E501D] uppercase transition-all hover:border-[#8E6D2F] hover:bg-[#F2D89B]/40 active:scale-95 whitespace-nowrap"
            >
              <Gift className="h-3.5 w-3.5 text-[#8E6D2F] transition-transform group-hover:rotate-12" />
              Un petit cadeau à toucher
            </button>
          </div>
        )}

        <div className="relative z-10 mt-8 flex justify-center">
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-full border border-[#8E6D2F]/55 px-7 py-2.5 font-label text-xs font-medium tracking-[0.14em] text-[#1D1712] uppercase transition-colors hover:bg-[#1D1712]/10 whitespace-nowrap"
          >
            Refermer
          </button>
        </div>
      </div>
    </div>
  );
}
