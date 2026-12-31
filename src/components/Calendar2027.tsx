import { useMemo } from 'react';
import { Crown, Gift } from 'lucide-react';

interface Calendar2027Props {
  onOpenBirthdaySurprise: () => void;
}

const MONTH_NAMES = [
  'Janvier',
  'Février',
  'Mars',
  'Avril',
  'Mai',
  'Juin',
  'Juillet',
  'Août',
  'Septembre',
  'Octobre',
  'Novembre',
  'Décembre',
] as const;

const WEEKDAYS = ['L', 'M', 'M', 'J', 'V', 'S', 'D'] as const;

interface MonthData {
  monthIndex: number;
  name: string;
  leadingBlanks: number;
  days: number[];
}

function buildYear2027(): MonthData[] {
  return MONTH_NAMES.map((name, monthIndex) => {
    const firstDay = new Date(2027, monthIndex, 1).getDay(); // 0=Sun..6=Sat
    // Convert to Monday-first offset: Mon=0 .. Sun=6
    const leadingBlanks = (firstDay + 6) % 7;
    const totalDays = new Date(2027, monthIndex + 1, 0).getDate();
    const days = Array.from({ length: totalDays }, (_, i) => i + 1);
    return { monthIndex, name, leadingBlanks, days };
  });
}

export function Calendar2027({ onOpenBirthdaySurprise }: Calendar2027Props) {
  const months = useMemo(buildYear2027, []);

  return (
    <section
      id="calendrier-2027"
      className="relative z-10 mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24"
    >
      <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
        <div>
          <h2 className="font-display text-3xl font-medium text-[#FBF7EF] sm:text-4xl">
            Calendrier de l’année 2027
          </h2>
          <p className="mt-3 max-w-xl font-letter text-lg text-[#F3ECDD]/80">
            Douze mois bénis, inchaAllah. Une date brille d’un éclat particulier en janvier : touche
            le <strong className="font-medium text-[#F2D89B]">6 janvier</strong> pour ouvrir notre
            double surprise.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenBirthdaySurprise}
          className="flex cursor-pointer items-center gap-2 rounded-full border border-[#D4AF63]/80 bg-[#D4AF63] px-6 py-2.5 font-label text-xs font-medium tracking-[0.12em] text-[#1D1712] uppercase transition-colors hover:bg-[#F2D89B] whitespace-nowrap shrink-0"
        >
          <Gift className="h-3.5 w-3.5" />
          Double surprise · 6 janvier
        </button>
      </div>

      {/* Full 12-month real 2027 calendar grid */}
      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {months.map((m) => (
          <div
            key={m.name}
            className={`rounded-[6px] border p-5 backdrop-blur-sm transition-colors ${
              m.monthIndex === 0
                ? 'border-[#D4AF63]/70 bg-[#102A22]/90 shadow-[0_18px_48px_rgba(212,175,99,0.16)]'
                : 'border-[#D4AF63]/22 bg-[#0A1D17]/82'
            }`}
          >
            <div className="flex items-baseline justify-between border-b border-[#D4AF63]/22 pb-3">
              <h3 className="font-display text-xl font-medium text-[#FBF7EF]">
                {m.name}
              </h3>
              <span className="font-label text-xs text-[#D4AF63]/75 tabular-nums">
                2027
              </span>
            </div>

            <div className="mt-3 grid grid-cols-7 gap-1 text-center">
              {WEEKDAYS.map((wd, i) => (
                <div
                  key={`${m.name}-wd-${i}`}
                  className="py-1 font-label text-[10px] font-medium tracking-wider text-[#D4AF63]/65"
                >
                  {wd}
                </div>
              ))}

              {Array.from({ length: m.leadingBlanks }).map((_, i) => (
                <div key={`${m.name}-b-${i}`} aria-hidden="true" />
              ))}

              {m.days.map((day) => {
                const isNewYear = m.monthIndex === 0 && day === 1;
                const isBirthday = m.monthIndex === 0 && day === 6;

                if (isBirthday) {
                  return (
                    <button
                      key={`${m.name}-${day}`}
                      type="button"
                      onClick={onOpenBirthdaySurprise}
                      title="Anniversaire de maman · Ouvrir la double surprise"
                      aria-label="6 janvier 2027, anniversaire de maman, ouvrir la double surprise"
                      className="relative flex h-9 cursor-pointer items-center justify-center rounded-full border border-[#FFF2CA]/80 bg-[#D4AF63] font-label text-xs font-semibold text-[#1D1712] shadow-[0_0_20px_rgba(242,216,155,0.65)] transition-transform hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2D89B] tabular-nums"
                    >
                      {day}
                      <Crown
                        aria-hidden="true"
                        className="absolute -top-2 -right-1 h-3 w-3 text-[#F2D89B] drop-shadow-[0_1px_2px_rgba(6,17,14,0.9)]"
                      />
                    </button>
                  );
                }

                return (
                  <div
                    key={`${m.name}-${day}`}
                    title={isNewYear ? '1er janvier 2027' : undefined}
                    className={`flex h-9 items-center justify-center rounded-full font-label text-xs tabular-nums ${
                      isNewYear
                        ? 'border border-[#D4AF63]/55 text-[#F2D89B]'
                        : 'text-[#F3ECDD]/82'
                    }`}
                  >
                    {day}
                  </div>
                );
              })}
            </div>

            {m.monthIndex === 0 && (
              <div className="mt-4 flex items-center justify-between border-t border-[#D4AF63]/22 pt-3 text-left">
                <span className="font-letter text-sm text-[#F2D89B] italic">
                  6 janvier : anniversaire de maman
                </span>
                <button
                  type="button"
                  onClick={onOpenBirthdaySurprise}
                  className="cursor-pointer font-label text-[11px] font-medium text-[#D4AF63] underline-offset-4 hover:text-[#FBF7EF] hover:underline whitespace-nowrap"
                >
                  Ouvrir
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
