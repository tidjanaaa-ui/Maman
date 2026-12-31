import { useEffect, useState } from 'react';
import { Check, Flame, Trash2 } from 'lucide-react';
import { INITIAL_PRAYERS, type PrayerItem } from '../data/content';

const STORAGE_KEY = 'hommage-maman-2027-prayers';

type FilterMode = 'toutes' | 'actives' | 'accomplies';
type Category = PrayerItem['category'];

const CATEGORIES: readonly Category[] = ['Santé', 'Paix', 'Promesse', 'Gratitude'];

interface PrayerWallProps {
  onLaunchLantern: () => void;
  onOpenPrayersBook?: () => void;
}

function loadPrayers(): PrayerItem[] {
  if (typeof window === 'undefined') return [...INITIAL_PRAYERS];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [...INITIAL_PRAYERS];
    const parsed = JSON.parse(raw) as unknown;
    if (Array.isArray(parsed)) {
      return parsed.filter(
        (item): item is PrayerItem =>
          typeof item === 'object' &&
          item !== null &&
          typeof (item as PrayerItem).id === 'string' &&
          typeof (item as PrayerItem).text === 'string'
      );
    }
    return [...INITIAL_PRAYERS];
  } catch {
    return [...INITIAL_PRAYERS];
  }
}

export function PrayerWall({ onLaunchLantern, onOpenPrayersBook }: PrayerWallProps) {
  const [prayers, setPrayers] = useState<PrayerItem[]>(loadPrayers);
  const [draft, setDraft] = useState('');
  const [category, setCategory] = useState<Category>('Paix');
  const [filter, setFilter] = useState<FilterMode>('toutes');

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(prayers));
    } catch {
      // Ignore quota errors gracefully
    }
  }, [prayers]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = draft.trim();
    if (!cleaned) return;
    const item: PrayerItem = {
      id: `p-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      text: cleaned,
      category,
      done: false,
      createdAt: new Date().toISOString().slice(0, 10),
    };
    setPrayers((prev) => [item, ...prev]);
    setDraft('');
    onLaunchLantern();
  };

  const toggleDone = (id: string) => {
    setPrayers((prev) =>
      prev.map((p) => (p.id === id ? { ...p, done: !p.done } : p))
    );
  };

  const removePrayer = (id: string) => {
    setPrayers((prev) => prev.filter((p) => p.id !== id));
  };

  const filtered = prayers.filter((p) => {
    if (filter === 'actives') return !p.done;
    if (filter === 'accomplies') return p.done;
    return true;
  });

  const activeCount = prayers.filter((p) => !p.done).length;
  const doneCount = prayers.filter((p) => p.done).length;

  return (
    <section
      id="prieres"
      className="relative z-10 mx-auto w-full max-w-4xl px-5 py-20 sm:px-8 sm:py-24"
    >
      <div className="mx-auto max-w-2xl text-center">
        <p className="font-label text-[11px] tracking-[0.26em] text-[#D4AF63] uppercase">
          Sanctuaire calme
        </p>
        <h2 className="mt-3 font-display text-3xl font-medium text-[#FBF7EF] sm:text-4xl">
          Le Mur de Prières et Lanternes
        </h2>
        <p className="mt-4 font-letter text-lg leading-relaxed text-[#F3ECDD]/82">
          Chaque doua ou promesse déposé ici reste conservé sur cet appareil et fait s’élever une
          lanterne dorée dans le ciel.
        </p>
        {onOpenPrayersBook && (
          <button
            type="button"
            onClick={onOpenPrayersBook}
            className="mt-5 cursor-pointer rounded-full border border-[#D4AF63]/45 px-5 py-2 font-label text-xs font-medium tracking-[0.12em] text-[#F2D89B] uppercase transition-colors hover:border-[#F2D89B] hover:bg-[#132E26]/70 whitespace-nowrap"
          >
            Parcourir les 1 000 prières
          </button>
        )}
      </div>

      {/* Form panel */}
      <form
        onSubmit={handleSubmit}
        className="mt-12 rounded-[6px] border border-[#D4AF63]/35 bg-[#0C201A]/85 p-6 shadow-[0_24px_60px_rgba(0,0,0,0.42)] backdrop-blur-sm sm:p-8"
      >
        <label htmlFor="prayer-input" className="sr-only">
          Écrire une prière, un souhait ou une promesse pour maman
        </label>
        <textarea
          id="prayer-input"
          rows={3}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Écris une prière, un souhait ou une promesse pour maman en 2027..."
          className="w-full resize-none rounded-[4px] border border-[#D4AF63]/28 bg-[#06120F]/75 px-4 py-3 font-letter text-lg text-[#FBF7EF] placeholder-[#F3ECDD]/42 focus:border-[#D4AF63] focus:outline-none"
        />

        <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Catégorie">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`cursor-pointer rounded-md px-3 py-1.5 font-label text-xs font-medium transition-colors whitespace-nowrap ${
                  category === cat
                    ? 'bg-[#D4AF63] text-[#1D1712]'
                    : 'bg-[#132E26] text-[#F3ECDD]/80 hover:bg-[#1A3E33] hover:text-[#FBF7EF]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <button
            type="submit"
            disabled={!draft.trim()}
            className="flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[#D4AF63] px-6 py-2.5 font-label text-xs font-medium tracking-[0.14em] text-[#1D1712] uppercase transition-colors hover:bg-[#F2D89B] disabled:cursor-not-allowed disabled:opacity-45 whitespace-nowrap"
          >
            <Flame className="h-3.5 w-3.5" />
            Envoyer une lanterne
          </button>
        </div>
      </form>

      {/* Filter tabs and clean unboxed counts */}
      <div className="mt-8 flex flex-col gap-4 border-b border-[#D4AF63]/22 pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-1 rounded-lg bg-[#0B1E18] p-1" role="tablist">
          {(
            [
              { id: 'toutes', label: 'Toutes' },
              { id: 'actives', label: 'À exaucer' },
              { id: 'accomplies', label: 'Accomplies' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={filter === tab.id}
              onClick={() => setFilter(tab.id)}
              className={`cursor-pointer rounded-md px-3.5 py-1.5 font-label text-xs font-medium transition-colors whitespace-nowrap ${
                filter === tab.id
                  ? 'bg-[#16382E] text-[#F2D89B]'
                  : 'text-[#F3ECDD]/65 hover:text-[#FBF7EF]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <p className="font-label text-xs text-[#F3ECDD]/65 tabular-nums">
          {prayers.length} déposée{prayers.length > 1 ? 's' : ''}
          <span className="mx-2 text-[#D4AF63]/40" aria-hidden="true">·</span>
          {activeCount} en prière
          <span className="mx-2 text-[#D4AF63]/40" aria-hidden="true">·</span>
          {doneCount} accomplie{doneCount > 1 ? 's' : ''}
        </p>
      </div>

      {/* List */}
      <div className="mt-4 divide-y divide-[#D4AF63]/18">
        {filtered.length === 0 ? (
          <div className="py-12 text-center font-letter text-lg text-[#F3ECDD]/65 italic">
            Aucune prière dans cet onglet pour le moment.
          </div>
        ) : (
          filtered.map((item) => (
            <div
              key={item.id}
              className="group flex items-start gap-4 py-5 transition-opacity"
            >
              <button
                type="button"
                onClick={() => toggleDone(item.id)}
                aria-label={item.done ? 'Marquer à exaucer' : 'Marquer accomplie'}
                className={`mt-1 flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-full border transition-colors ${
                  item.done
                    ? 'border-[#D4AF63] bg-[#D4AF63] text-[#1D1712]'
                    : 'border-[#D4AF63]/50 bg-transparent text-transparent hover:border-[#F2D89B]'
                }`}
              >
                <Check className="h-3.5 w-3.5" />
              </button>

              <div className="min-w-0 flex-1">
                <p
                  className={`font-letter text-lg leading-relaxed transition-colors ${
                    item.done ? 'text-[#F3ECDD]/50 line-through' : 'text-[#FBF7EF]/92'
                  }`}
                >
                  {item.text}
                </p>
                <p className="mt-1.5 font-label text-xs text-[#D4AF63]/75">
                  {item.category}
                  <span className="mx-2 text-[#D4AF63]/35" aria-hidden="true">·</span>
                  {item.done ? 'Accomplie' : 'Portée vers le ciel'}
                </p>
              </div>

              <button
                type="button"
                onClick={() => removePrayer(item.id)}
                aria-label="Supprimer cette prière"
                className="mt-1 flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#F3ECDD]/40 transition-colors hover:bg-[#A45247]/25 hover:text-[#FBF7EF]"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
