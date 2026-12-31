import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { SMALL_LETTERS, type SmallLetter } from '../data/content';

interface SmallLettersGalleryProps {
  onOpenLetter?: () => void;
}

export function SmallLettersGallery({ onOpenLetter }: SmallLettersGalleryProps) {
  const [selected, setSelected] = useState<SmallLetter | null>(null);
  const [photoPulled, setPhotoPulled] = useState(false);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selected]);

  const handleOpen = (letter: SmallLetter) => {
    setSelected(letter);
    setPhotoPulled(true);
    onOpenLetter?.();
  };

  return (
    <section
      id="petites-lettres"
      className="relative z-10 mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-24"
    >
      <div className="mx-auto max-w-2xl text-center">
        <p className="font-label text-[11px] tracking-[0.26em] text-[#D4AF63] uppercase">
          Quatre aveux scellés
        </p>
        <h2 className="mt-3 font-display text-3xl font-medium text-[#FBF7EF] sm:text-4xl">
          Les Quatre Petites Lettres
        </h2>
        <p className="mt-4 font-letter text-lg leading-relaxed text-[#F3ECDD]/80">
          Ouvre chacune de ces enveloppes à ton rythme, comme on déplie des secrets que nous gardons
          longtemps près de nos cœurs.
        </p>
      </div>

      <div className="mt-14 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
        {SMALL_LETTERS.map((letter) => (
          <button
            key={letter.id}
            type="button"
            onClick={() => handleOpen(letter)}
            className="paper-linen group relative flex min-h-[268px] cursor-pointer flex-col justify-between overflow-hidden rounded-[6px] border border-[#D4AF63]/45 p-7 text-left text-[#1D1712] shadow-[0_18px_45px_rgba(0,0,0,0.42)] transition-transform duration-300 hover:-translate-y-1.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF63]"
          >
            {/* Subtle triangular envelope flap silhouette */}
            <svg
              className="pointer-events-none absolute inset-x-0 top-0 h-20 w-full"
              viewBox="0 0 260 80"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <polygon points="0,0 260,0 130,68" fill="rgba(235, 224, 200, 0.72)" />
              <polyline
                points="0,0 130,68 260,0"
                fill="none"
                stroke="rgba(180, 139, 60, 0.42)"
                strokeWidth="1"
              />
            </svg>

            {/* Centered gold wax seal */}
            <div className="relative z-10 mx-auto mt-6 flex h-11 w-11 items-center justify-center rounded-full wax-seal-gold transition-transform duration-300 group-hover:scale-110">
              <span className="font-display text-xs font-semibold tracking-wider text-[#4C3409]">
                {letter.numeral}
              </span>
            </div>

            <div className="relative z-10 mt-6 text-center">
              <h3 className="font-display text-xl font-medium leading-snug text-[#1D1712]">
                {letter.title}
              </h3>
              <p className="mt-2 font-letter text-sm leading-relaxed text-[#5A4938]">
                {letter.subtitle}
              </p>
            </div>

            <div className="relative z-10 mt-6 border-t border-[#D4AF63]/30 pt-3 text-center">
              <span className="font-label text-[11px] font-medium tracking-[0.16em] text-[#8E6D2F] uppercase transition-colors group-hover:text-[#1D1712]">
                Ouvrir le pli
              </span>
            </div>
          </button>
        ))}
      </div>

      {/* Warm Parchment Modal for opened small letter with its tucked 3D photograph envelope */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="small-letter-title"
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#040B09]/84 p-4 backdrop-blur-sm sm:p-6"
          onClick={() => setSelected(null)}
        >
          <div
            className="paper-parchment relative my-auto w-full max-w-2xl rounded-[6px] border border-[#C8A151]/65 p-7 text-[#1D1712] shadow-[0_32px_90px_rgba(0,0,0,0.72)] sm:p-11"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-3 rounded-[4px] border border-[#B48B3C]/25"
            />

            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Fermer cette lettre"
              className="absolute top-5 right-5 z-20 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[#5A4938] transition-colors hover:bg-[#1D1712]/8 hover:text-[#1D1712] focus-visible:outline-2 focus-visible:outline-[#B48B3C]"
            >
              <X className="h-4 w-4" />
            </button>

            <p className="font-label text-[11px] tracking-[0.24em] text-[#8E6D2F] uppercase">
              Lettre {selected.numeral}
            </p>
            <h3
              id="small-letter-title"
              className="mt-2 font-display text-2xl font-medium text-[#1D1712] sm:text-3xl"
            >
              {selected.title}
            </h3>

            <div className="my-5 h-px w-24 bg-[#C8A151]/55" aria-hidden="true" />

            <div className="grid grid-cols-1 items-start gap-8 sm:grid-cols-12">
              {/* Slipped photograph inside a soft cream frame pulled out of the envelope */}
              <div className="flex flex-col items-center sm:col-span-5">
                <button
                  type="button"
                  onClick={() => setPhotoPulled((v) => !v)}
                  className="group relative w-full max-w-[230px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B48B3C]"
                >
                  <div
                    className={`overflow-hidden rounded-[4px] border-4 border-[#FBF7EF] bg-[#FBF7EF] shadow-[0_18px_38px_rgba(29,23,18,0.28)] transition-transform duration-500 ease-out ${
                      photoPulled ? '-rotate-1 scale-100' : 'rotate-1 scale-95'
                    }`}
                  >
                    <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#132E26]">
                      <img
                        src={selected.photo}
                        alt={selected.photoAlt}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                  </div>
                </button>
              </div>

              {/* Letter prose */}
              <div className="space-y-4 font-letter text-lg leading-[1.82] text-[#2A2118] sm:col-span-7">
                {selected.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
                <p className="pt-3 font-signature text-3xl text-[#8E6D2F]">
                  {selected.closing}
                </p>
              </div>
            </div>

            <div className="mt-8 flex justify-end border-t border-[#C8A151]/30 pt-5">
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="cursor-pointer rounded-full border border-[#8E6D2F]/55 bg-[#1D1712] px-6 py-2.5 font-label text-xs font-medium tracking-[0.14em] text-[#FBF7EF] uppercase transition-colors hover:bg-[#0F231D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8E6D2F] whitespace-nowrap"
              >
                Refermer cette lettre
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
