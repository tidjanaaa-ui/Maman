import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, RotateCcw, X } from 'lucide-react';
import { MEDIA_ASSETS, SECRET_MANUSCRIPT_PARAGRAPHS } from '../data/content';

interface SecretManuscriptModalProps {
  open: boolean;
  onClose: () => void;
  onRevealScratch?: () => void;
}

const SCRATCH_MESSAGE = 'Maman, un jour nous t’élèverons comme la reine que tu es.';

export function SecretManuscriptModal({
  open,
  onClose,
  onRevealScratch,
}: SecretManuscriptModalProps) {
  const [photoOpen, setPhotoOpen] = useState(false);
  const [scratchProgress, setScratchProgress] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawingRef = useRef(false);
  const revealedRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const paintGoldFoil = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    canvas.width = Math.floor(rect.width * dpr);
    canvas.height = Math.floor(rect.height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const w = rect.width;
    const h = rect.height;

    ctx.globalCompositeOperation = 'source-over';
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#B98E3E');
    grad.addColorStop(0.28, '#F2D89B');
    grad.addColorStop(0.55, '#C99E49');
    grad.addColorStop(0.82, '#EED08C');
    grad.addColorStop(1, '#9E762D');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Subtle brushed gold texture lines
    ctx.strokeStyle = 'rgba(255, 250, 232, 0.18)';
    ctx.lineWidth = 1;
    for (let y = 2; y < h; y += 5) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y + ((y % 10) - 5) * 0.25);
      ctx.stroke();
    }

    // Subtle fine inner border
    ctx.strokeStyle = 'rgba(92, 65, 16, 0.42)';
    ctx.lineWidth = 1;
    ctx.strokeRect(8, 8, w - 16, h - 16);

    // Guiding text engraved on the gold foil
    ctx.fillStyle = 'rgba(66, 44, 9, 0.85)';
    ctx.font = '500 13px "DM Sans", system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('GRATTE DOUCEMENT POUR DÉCOUVRIR NOTRE SECRET', w / 2, h / 2);

    revealedRef.current = false;
    setRevealed(false);
    setScratchProgress(0);
  };

  useEffect(() => {
    if (!open) return;
    const id = window.setTimeout(paintGoldFoil, 80);
    return () => window.clearTimeout(id);
  }, [open]);

  const computeClearedRatio = () => {
    const canvas = canvasRef.current;
    if (!canvas) return 0;
    const ctx = canvas.getContext('2d');
    if (!ctx) return 0;
    const { width, height } = canvas;
    if (width === 0 || height === 0) return 0;
    const data = ctx.getImageData(0, 0, width, height).data;
    let cleared = 0;
    let total = 0;
    for (let i = 3; i < data.length; i += 32) {
      total += 1;
      if (data[i] < 120) cleared += 1;
    }
    return total > 0 ? cleared / total : 0;
  };

  const scratchAt = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.lineWidth = 34;

    if (lastPointRef.current) {
      ctx.beginPath();
      ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
      ctx.lineTo(x, y);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(x, y, 18, 0, Math.PI * 2);
      ctx.fill();
    }

    lastPointRef.current = { x, y };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    drawingRef.current = true;
    lastPointRef.current = null;
    scratchAt(e.clientX, e.clientY);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current) return;
    scratchAt(e.clientX, e.clientY);
  };

  const handlePointerUp = () => {
    if (!drawingRef.current) return;
    drawingRef.current = false;
    lastPointRef.current = null;
    const ratio = computeClearedRatio();
    setScratchProgress(ratio);
    if (ratio >= 0.36 && !revealedRef.current) {
      revealedRef.current = true;
      setRevealed(true);
      onRevealScratch?.();
    }
  };

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Manuscrit secret"
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#030A08]/88 p-4 backdrop-blur-md sm:p-6"
      onClick={onClose}
    >
      <div
        className="paper-parchment relative my-auto w-full max-w-2xl rounded-[6px] border border-[#C8A151]/75 p-7 text-[#1D1712] shadow-[0_38px_110px_rgba(0,0,0,0.78)] sm:p-12"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Subtle inner antique border */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 rounded-[4px] border border-[#B48B3C]/28"
        />

        {/* Discreet close cross top right */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Fermer le manuscrit"
          className="absolute top-4 right-4 z-20 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[#5A4938] transition-colors hover:bg-[#1D1712]/10 hover:text-[#1D1712] focus-visible:outline-2 focus-visible:outline-[#B48B3C]"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Direct heartfelt opening — no "Ma chère" header */}
        <div className="relative z-10 space-y-5 font-letter text-lg leading-[1.82] text-[#241C14] sm:text-[19px]">
          {SECRET_MANUSCRIPT_PARAGRAPHS.map((para, idx) => (
            <p key={idx} className={idx === 0 ? 'letter-dropcap' : undefined}>
              {para}
            </p>
          ))}
        </div>

        {/* Harmonious small 3D cotton photo envelope lined in emerald and gold (no "Un souvenir" label) */}
        <div
          className={`relative z-10 mt-10 flex flex-col items-center transition-all duration-700 ease-out ${
            photoOpen ? 'pt-32 sm:pt-36' : 'pt-0'
          }`}
        >
          <button
            type="button"
            onClick={() => setPhotoOpen((v) => !v)}
            aria-expanded={photoOpen}
            aria-label={photoOpen ? 'Glisser la photographie dans son enveloppe' : 'Ouvrir l’enveloppe photographique'}
            className="perspective-1200 group relative block h-[176px] w-[250px] cursor-pointer rounded-[5px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B48B3C] sm:h-[192px] sm:w-[280px]"
          >
            {/* Emerald & gold liner back */}
            <div
              className="absolute inset-0 overflow-hidden rounded-[5px] border border-[#B48B3C]/55 shadow-[0_18px_40px_rgba(29,23,18,0.28)]"
              style={{
                background: 'linear-gradient(155deg, #174436 0%, #0B2019 100%)',
              }}
            >
              <div
                aria-hidden="true"
                className="absolute inset-1.5 rounded-[3px] border border-[#D4AF63]/35"
              />
            </div>

            {/* Reduced photograph neatly seated inside the envelope (2nd attached photo: Maman & son fils) */}
            <div
              className={`absolute bottom-2.5 left-1/2 w-[118px] -translate-x-1/2 overflow-hidden rounded-[3px] border-[3px] border-[#FBF7EF] bg-[#FBF7EF] shadow-[0_12px_28px_rgba(0,0,0,0.38)] transition-all duration-700 ease-out sm:w-[132px] ${
                photoOpen
                  ? 'z-50 -translate-y-[128px] scale-110 sm:-translate-y-[142px]'
                  : 'z-10 translate-y-0 scale-100'
              }`}
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#132E26]">
                <img
                  src={MEDIA_ASSETS.souvenirPhoto}
                  alt="Maman et son fils souriants ensemble"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-[50%_18%]"
                />
              </div>
            </div>

            {/* Front ivory cotton pocket folds */}
            <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden rounded-[5px]">
              <div
                className="paper-cotton absolute inset-0"
                style={{
                  clipPath: 'polygon(0 0, 50% 58%, 0 100%)',
                  backgroundImage: 'linear-gradient(115deg, #FBF7EF 0%, #ECE2CD 100%)',
                }}
              />
              <div
                className="paper-cotton absolute inset-0"
                style={{
                  clipPath: 'polygon(100% 0, 50% 58%, 100% 100%)',
                  backgroundImage: 'linear-gradient(245deg, #FBF7EF 0%, #E7DCC4 100%)',
                }}
              />
              <div
                className="paper-cotton absolute inset-0"
                style={{
                  clipPath: 'polygon(0 100%, 50% 48%, 100% 100%)',
                  backgroundImage: 'linear-gradient(180deg, #F8F2E5 0%, #E9DEC7 100%)',
                }}
              />
              <svg
                className="absolute inset-0 h-full w-full"
                viewBox="0 0 320 212"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <polyline
                  points="0,212 160,102 320,212"
                  fill="none"
                  stroke="rgba(180,139,60,0.45)"
                  strokeWidth="1"
                />
              </svg>
            </div>

            {/* Hinged flap */}
            <div
              className="backface-hidden absolute inset-x-0 top-0 z-30 h-[56%] origin-top transition-transform duration-700 ease-out"
              style={{
                transform: photoOpen ? 'rotateX(170deg)' : 'rotateX(0deg)',
              }}
            >
              <div
                className="absolute inset-0 rounded-t-[5px]"
                style={{
                  clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                  background: 'linear-gradient(180deg, #FDF9F1 0%, #EDE3CE 100%)',
                  filter: 'drop-shadow(0 5px 10px rgba(29,23,18,0.18))',
                }}
              />
            </div>

            {/* Small gold wax seal */}
            <div
              className={`wax-seal-gold absolute left-1/2 top-[52%] z-40 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full transition-opacity duration-300 ${
                photoOpen ? 'opacity-0' : 'opacity-100 group-hover:scale-105'
              }`}
            >
              <span className="font-display text-[10px] font-semibold text-[#4C3409]">✦</span>
            </div>
          </button>

          <p className="mt-3 font-label text-[11px] tracking-[0.14em] text-[#7A613E]">
            {photoOpen ? 'Touche de nouveau pour refermer' : 'Touche l’enveloppe pour la découvrir'}
          </p>
        </div>

        {/* Interactive golden Scratch Card */}
        <div className="relative z-10 mt-10">
          <div className="relative mx-auto max-w-md overflow-hidden rounded-[6px] border border-[#C8A151]/75 bg-[#0C211B] shadow-[0_14px_32px_rgba(0,0,0,0.28)]">
            <div className="flex min-h-[112px] items-center justify-center px-6 py-5 text-center">
              <p className="font-display text-lg leading-snug text-[#F2D89B] sm:text-xl">
                Maman, un jour nous t’élèverons comme la reine que tu es.
              </p>
            </div>
            <canvas
              ref={canvasRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              aria-label={SCRATCH_MESSAGE}
              className={`absolute inset-0 h-full w-full touch-none select-none transition-opacity duration-700 ${
                revealed ? 'pointer-events-none opacity-0' : 'cursor-crosshair opacity-100'
              }`}
            />
          </div>

          <div className="mt-2.5 flex items-center justify-center gap-4">
            <span className="font-label text-[11px] text-[#6E5634] tabular-nums">
              {revealed ? 'Message révélé' : `Révélé à ${Math.round(Math.min(100, scratchProgress * 260))}%`}
            </span>
            {scratchProgress > 0.05 && (
              <button
                type="button"
                onClick={paintGoldFoil}
                className="flex cursor-pointer items-center gap-1 font-label text-[11px] text-[#8E6D2F] underline-offset-4 hover:underline"
              >
                <RotateCcw className="h-3 w-3" />
                Recommencer
              </button>
            )}
          </div>
        </div>

        {/* Bottom Quit button with arrow */}
        <div className="relative z-10 mt-10 flex justify-center border-t border-[#C8A151]/35 pt-6">
          <button
            type="button"
            onClick={onClose}
            className="flex cursor-pointer items-center gap-2 rounded-full border border-[#8E6D2F]/60 bg-[#1D1712] px-7 py-2.5 font-label text-xs font-medium tracking-[0.16em] text-[#FBF7EF] uppercase transition-colors hover:bg-[#0F231D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8E6D2F] whitespace-nowrap"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Quitter
          </button>
        </div>
      </div>
    </div>
  );
}
