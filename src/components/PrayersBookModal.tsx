import { useEffect, useMemo, useState } from 'react';
import { BookOpen, Search, X } from 'lucide-react';
import { BLESSINGS } from '../data/blessings';

interface PrayersBookModalProps {
  open: boolean;
  onClose: () => void;
}

const PAGE_SIZE = 50;

export function PrayersBookModal({ open, onClose }: PrayersBookModalProps) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return BLESSINGS.map((text, idx) => ({ num: idx + 1, text }));
    return BLESSINGS.map((text, idx) => ({ num: idx + 1, text })).filter((item) =>
      item.text.toLowerCase().includes(q)
    );
  }, [query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages - 1);
  const visible = filtered.slice(safePage * PAGE_SIZE, (safePage + 1) * PAGE_SIZE);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Livre des 1 000 prières pour maman"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#030A08]/88 p-4 backdrop-blur-md sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-[6px] border border-[#D4AF63]/55 bg-[#091A15] text-[#FBF7EF] shadow-[0_36px_110px_rgba(0,0,0,0.8)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#D4AF63]/22 px-6 py-5 sm:px-8">
          <div>
            <p className="flex items-center gap-2 font-label text-[11px] tracking-[0.22em] text-[#D4AF63] uppercase">
              <BookOpen className="h-3.5 w-3.5" />
              Recueil pour 2027
            </p>
            <h2 className="mt-1 font-display text-2xl font-medium text-[#FBF7EF] sm:text-3xl">
              Les 1 000 douas pour maman
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer le recueil de prières"
            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#F3ECDD]/70 transition-colors hover:bg-[#132E26] hover:text-[#FBF7EF]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Search */}
        <div className="border-b border-[#D4AF63]/16 px-6 py-4 sm:px-8">
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#D4AF63]/70" />
            <input
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(0);
              }}
              placeholder="Rechercher un mot (sakina, baraka, rahma, santé, Paradis...)"
              className="w-full rounded-full border border-[#D4AF63]/30 bg-[#050F0C] py-2.5 pr-4 pl-10 font-label text-sm text-[#FBF7EF] placeholder-[#F3ECDD]/45 focus:border-[#D4AF63] focus:outline-none"
            />
          </div>
          <p className="mt-2 font-label text-xs text-[#F3ECDD]/60 tabular-nums">
            {filtered.length} prière{filtered.length > 1 ? 's' : ''} trouvée{filtered.length > 1 ? 's' : ''}
            <span className="mx-2 text-[#D4AF63]/40" aria-hidden="true">·</span>
            Page {safePage + 1} sur {totalPages}
          </p>
        </div>

        {/* Scrollable prayers list */}
        <div className="flex-1 overflow-y-auto px-6 py-4 sm:px-8">
          {visible.length === 0 ? (
            <p className="py-12 text-center font-letter text-lg text-[#F3ECDD]/65 italic">
              Aucune prière ne correspond à cette recherche.
            </p>
          ) : (
            <ol className="divide-y divide-[#D4AF63]/14">
              {visible.map((item) => (
                <li key={item.num} className="flex items-baseline gap-4 py-3.5">
                  <span className="w-10 shrink-0 font-label text-xs text-[#D4AF63]/80 tabular-nums">
                    {String(item.num).padStart(4, '0')}
                  </span>
                  <span className="font-letter text-lg leading-relaxed text-[#FBF7EF]/92">
                    {item.text}
                  </span>
                </li>
              ))}
            </ol>
          )}
        </div>

        {/* Pagination footer */}
        <div className="flex items-center justify-between border-t border-[#D4AF63]/22 px-6 py-4 sm:px-8">
          <button
            type="button"
            disabled={safePage === 0}
            onClick={() => setPage((p) => Math.max(0, p - 1))}
            className="cursor-pointer rounded-full border border-[#D4AF63]/40 px-4 py-2 font-label text-xs font-medium text-[#FBF7EF] transition-colors hover:border-[#F2D89B] disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap"
          >
            Précédent
          </button>
          <span className="font-label text-xs text-[#D4AF63]/85 tabular-nums">
            {safePage * PAGE_SIZE + 1} à {Math.min(filtered.length, (safePage + 1) * PAGE_SIZE)}
          </span>
          <button
            type="button"
            disabled={safePage >= totalPages - 1}
            onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
            className="cursor-pointer rounded-full border border-[#D4AF63]/40 px-4 py-2 font-label text-xs font-medium text-[#FBF7EF] transition-colors hover:border-[#F2D89B] disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap"
          >
            Suivant
          </button>
        </div>
      </div>
    </div>
  );
}
