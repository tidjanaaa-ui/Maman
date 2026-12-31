import { MOTHER_ROYAL_TITLE } from '../data/content';

interface TributeOverlayProps {
  onContinue: () => void;
}

export function TributeOverlay({ onContinue }: TributeOverlayProps) {
  return (
    <section
      aria-label="Hommage d’ouverture"
      className="relative z-20 flex min-h-screen w-full items-center justify-center px-5 py-16"
    >
      <div className="relative w-full max-w-2xl overflow-hidden rounded-[6px] border border-[#D4AF63]/55 bg-[#091B15]/88 px-8 py-12 text-center shadow-[0_32px_90px_rgba(0,0,0,0.65)] backdrop-blur-md sm:px-14 sm:py-16">
        {/* Delicate inner frame */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 rounded-[4px] border border-[#D4AF63]/25"
        />

        <p className="font-label text-[11px] tracking-[0.28em] text-[#D4AF63] uppercase">
          À {MOTHER_ROYAL_TITLE}
        </p>

        <h1 className="mt-5 font-display text-3xl font-medium leading-tight text-[#FBF7EF] sm:text-5xl">
          Merci d’avoir tout porté pour nous
        </h1>

        <div className="gold-rule mx-auto my-7 h-px w-32" aria-hidden="true" />

        <p className="mx-auto max-w-lg font-letter text-lg leading-relaxed text-[#F3ECDD]/92 sm:text-xl">
          Même quand les mots nous manquent et que le silence s’installe, nous voyons chacune de tes
          peines cachées, chacun de tes douas et toute la noblesse de ton cœur. Cette année 2027 est
          la promesse vivante que nous t’élèverons à la hauteur de ton amour, inchaAllah.
        </p>

        <p className="mt-6 font-signature text-3xl text-[#F2D89B] sm:text-4xl">
          À notre mère, pour toujours
        </p>

        <div className="mt-10 flex items-center justify-center">
          <button
            type="button"
            onClick={onContinue}
            className="w-full cursor-pointer rounded-full bg-[#D4AF63] px-8 py-3.5 font-label text-xs font-medium tracking-[0.14em] text-[#1D1712] uppercase transition-colors hover:bg-[#F2D89B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2D89B] whitespace-nowrap sm:w-auto"
          >
            Lire ce que nous avons sur le cœur
          </button>
        </div>
      </div>
    </section>
  );
}
