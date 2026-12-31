import { useCallback, useEffect, useRef, useState } from 'react';
import { Download, Mail, Menu, ScrollText, Sparkles, Volume2, VolumeX, X } from 'lucide-react';
import { ArrivalEnvelope } from './components/ArrivalEnvelope';
import { BirthdaySurpriseModal } from './components/BirthdaySurpriseModal';
import { Calendar2027 } from './components/Calendar2027';
import { CelestialCanvas, type CelestialHandle } from './components/CelestialCanvas';
import { LoveBurstOverlay } from './components/LoveBurstOverlay';
import { PrayerWall } from './components/PrayerWall';
import { PrayersBookModal } from './components/PrayersBookModal';
import { RoyalGiftBox } from './components/RoyalGiftBox';
import { SecretManuscriptModal } from './components/SecretManuscriptModal';
import { SmallLettersGallery } from './components/SmallLettersGallery';
import { TributeOverlay } from './components/TributeOverlay';
import {
  GRAND_LETTER_PARAGRAPHS,
  MEDIA_ASSETS,
  MOTHER_ROYAL_TITLE,
  MOTHER_TITLE,
  TRIPTYCH_ITEMS,
} from './data/content';
import { nocturneAudio } from './lib/audio';
import { downloadHonorCardPng } from './lib/honorCard';

type Act = 'arrival' | 'tribute' | 'editorial';

const NAV_LINKS = [
  { href: '#la-lettre', label: 'La Lettre' },
  { href: '#petites-lettres', label: 'Les Petites Lettres' },
  { href: '#tes-sacrifices', label: 'Tes Sacrifices' },
  { href: '#calendrier-2027', label: 'Calendrier 2027' },
  { href: '#prieres', label: 'Prières' },
] as const;

export default function App() {
  const [act, setAct] = useState<Act>('arrival');
  const [audioEnabled, setAudioEnabled] = useState(false);
  const [secretOpen, setSecretOpen] = useState(false);
  const [prayersBookOpen, setPrayersBookOpen] = useState(false);
  const [birthdayOpen, setBirthdayOpen] = useState(false);
  const [loveBurstKey, setLoveBurstKey] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const celestialRef = useRef<CelestialHandle | null>(null);

  const handleCelestialReady = useCallback((handle: CelestialHandle) => {
    celestialRef.current = handle;
  }, []);

  useEffect(() => {
    return () => {
      nocturneAudio.dispose();
    };
  }, []);

  const handleToggleAudio = () => {
    const enabled = nocturneAudio.toggle();
    setAudioEnabled(enabled);
  };

  const handleOpenEnvelope = () => {
    nocturneAudio.unlock();
    setAudioEnabled(nocturneAudio.isEnabled());
    nocturneAudio.playArpeggio();
    celestialRef.current?.burstPetals(42, window.innerWidth * 0.5, window.innerHeight * 0.48);
    celestialRef.current?.launchFireworks(5);
    setAct('tribute');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReplayLights = () => {
    nocturneAudio.playArpeggio();
    celestialRef.current?.burstPetals(32);
    celestialRef.current?.launchFireworks(4);
  };

  const handleContinueEditorial = () => {
    setAct('editorial');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReviewEnvelope = () => {
    setSecretOpen(false);
    setAct('arrival');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLaunchPrayerLantern = () => {
    nocturneAudio.playLanternChime();
    celestialRef.current?.launchLantern();
    celestialRef.current?.launchLantern();
  };

  const handleOpenGiftCelebration = () => {
    nocturneAudio.playArpeggio();
    celestialRef.current?.burstPetals(44, window.innerWidth * 0.5, window.innerHeight * 0.65);
    celestialRef.current?.launchFireworks(5);
  };

  const handleOpenBirthdaySurprise = () => {
    nocturneAudio.playArpeggio();
    celestialRef.current?.burstPetals(36);
    celestialRef.current?.launchFireworks(4);
    setBirthdayOpen(true);
  };

  const handleLoveBurst = () => {
    nocturneAudio.playArpeggio();
    celestialRef.current?.burstPetals(42, window.innerWidth * 0.5, window.innerHeight * 0.5);
    celestialRef.current?.launchFireworks(5);
    setLoveBurstKey((k) => k + 1);
  };

  const scrollToPrayers = () => {
    setMobileMenuOpen(false);
    const el = document.getElementById('prieres');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen w-full text-[#FBF7EF]">
      {/* Living Celestial Canvas Backdrop */}
      <CelestialCanvas
        onReady={handleCelestialReady}
        moonScale={act === 'editorial' ? 0.92 : 1.08}
      />

      {/* Act I: Solemn Arrival Envelope & 1,000 Rising Blessings */}
      {act === 'arrival' && (
        <ArrivalEnvelope
          onOpen={handleOpenEnvelope}
          audioEnabled={audioEnabled}
          onToggleAudio={handleToggleAudio}
          onOpenPrayersBook={() => setPrayersBookOpen(true)}
        />
      )}

      {/* Act II: Opening Tribute Card */}
      {act === 'tribute' && <TributeOverlay onContinue={handleContinueEditorial} />}

      {/* Act III: Full Editorial Tribute Journey */}
      {act === 'editorial' && (
        <div className="relative z-10">
          {/* Fluid top navigation bar — ZERO brand word or logo on left */}
          <header className="sticky top-0 z-40 border-b border-[#D4AF63]/18 bg-[#06110E]/82 backdrop-blur-md">
            <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
              {/* Mobile menu trigger */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen((v) => !v)}
                aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#D4AF63]/30 text-[#F2D89B] md:hidden"
              >
                {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>

              {/* Desktop single-line text nav links */}
              <nav
                aria-label="Navigation principale"
                className="hidden items-center gap-7 md:flex"
              >
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="font-label text-xs font-medium tracking-[0.06em] text-[#F3ECDD]/82 transition-colors hover:text-[#F2D89B] whitespace-nowrap shrink-0"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>

              {/* Right utility controls: sound button + primary action */}
              <div className="flex items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={handleToggleAudio}
                  aria-label={audioEnabled ? 'Couper le son' : 'Activer le son'}
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#D4AF63]/35 bg-[#0F231D]/70 text-[#F2D89B] transition-colors hover:border-[#F2D89B]"
                >
                  {audioEnabled ? (
                    <Volume2 className="h-4 w-4" />
                  ) : (
                    <VolumeX className="h-4 w-4" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={scrollToPrayers}
                  className="cursor-pointer rounded-full border border-[#D4AF63]/70 bg-[#D4AF63] px-4 py-2 font-label text-xs font-medium text-[#1D1712] transition-colors hover:bg-[#F2D89B] whitespace-nowrap shrink-0"
                >
                  Envoyer une prière
                </button>
              </div>
            </div>

            {/* Mobile dropdown menu */}
            {mobileMenuOpen && (
              <nav
                aria-label="Navigation mobile"
                className="border-t border-[#D4AF63]/18 bg-[#071410]/96 px-5 py-4 md:hidden"
              >
                <div className="flex flex-col gap-3">
                  {NAV_LINKS.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="py-1 font-label text-sm text-[#F3ECDD] hover:text-[#F2D89B]"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              </nav>
            )}
          </header>

          {/* Editorial 2-Column Hero */}
          <section className="mx-auto max-w-6xl px-5 pt-20 pb-20 sm:px-8 sm:pt-28 sm:pb-24">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-6">
                <p className="font-label text-[11px] tracking-[0.26em] text-[#D4AF63] uppercase">
                  Hommage pour 2027
                </p>
                <h1 className="mt-5 font-display text-4xl font-medium leading-[1.12] text-[#FBF7EF] sm:text-5xl lg:text-[3.5rem]">
                  À toi, {MOTHER_TITLE}, la reine de nos vies
                </h1>
                <div className="gold-rule my-7 h-px w-28" aria-hidden="true" />
                <p className="max-w-xl font-letter text-xl leading-relaxed text-[#F3ECDD]/88">
                  Parce que tu nous as donné la vie, parce que nous voyons chacun de tes sacrifices
                  silencieux, et parce qu’un jour viendra, inchaAllah, où nous ferons de toi la plus
                  fière et la plus heureuse des mères.
                </p>
              </div>

              {/* Right Column: Clickable sealed manuscript photo on emerald silk and gold */}
              <div className="lg:col-span-6">
                <button
                  type="button"
                  onClick={() => {
                    nocturneAudio.playLanternChime();
                    setSecretOpen(true);
                  }}
                  aria-label="Ouvrir le manuscrit secret"
                  className="group relative block w-full cursor-pointer overflow-hidden rounded-[6px] border border-[#D4AF63]/55 bg-[#0C201A] text-left shadow-[0_32px_80px_rgba(0,0,0,0.62)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF63]"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <img
                      src={MEDIA_ASSETS.heroManuscript}
                      alt="Manuscrit en papier coton ivoire noué d’un ruban émeraude et scellé de cire dorée"
                      referrerPolicy="no-referrer"
                      decoding="async"
                      fetchPriority="high"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#06110E]/88 via-[#06110E]/28 to-[#06110E]/18"
                    />
                    {/* Clear visible golden seal icon medallion */}
                    <div className="absolute top-1/2 left-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full wax-seal-gold ring-2 ring-[#FBF7EF]/35 transition-transform duration-300 group-hover:scale-110 sm:h-20 sm:w-20">
                      <ScrollText className="h-7 w-7 text-[#4A3107] sm:h-8 sm:w-8" strokeWidth={1.8} />
                    </div>
                    <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                      <p className="font-label text-[11px] tracking-[0.2em] text-[#F2D89B] uppercase">
                        Touche pour ouvrir
                      </p>
                      <p className="mt-1 font-display text-xl text-[#FBF7EF] sm:text-2xl">
                        Le manuscrit secret scellé
                      </p>
                    </div>
                  </div>
                </button>
              </div>
            </div>
          </section>

          {/* La Grande Lettre on Warm Linen Paper (clean single centered column, no Murmure marginalia) */}
          <section id="la-lettre" className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-24">
            <div className="paper-linen relative rounded-[6px] border border-[#D4AF63]/55 px-6 py-12 text-[#1D1712] shadow-[0_34px_95px_rgba(0,0,0,0.55)] sm:px-16 sm:py-20">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-4 rounded-[4px] border border-[#B48B3C]/22"
              />

              {/* Begins directly with a large golden drop cap */}
              <div className="relative z-10 mx-auto max-w-3xl space-y-6 font-letter text-[19px] leading-[1.9] text-[#221A13] sm:text-[21px]">
                {GRAND_LETTER_PARAGRAPHS.map((para, idx) => (
                  <p key={idx} className={idx === 0 ? 'letter-dropcap' : undefined}>
                    {para}
                  </p>
                ))}

                <div className="pt-8">
                  <p className="font-signature text-4xl text-[#8E6D2F] sm:text-5xl">
                    Pour toi, {MOTHER_ROYAL_TITLE.toLowerCase()}
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Les Quatre Petites Lettres */}
          <SmallLettersGallery onOpenLetter={() => nocturneAudio.playLanternChime()} />

          {/* Triptyque Photographique: Celle qui porte tout */}
          <section
            id="tes-sacrifices"
            className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24"
          >
            <div className="mx-auto max-w-2xl text-center">
              <p className="font-label text-[11px] tracking-[0.26em] text-[#D4AF63] uppercase">
                Triptyque d’hommage
              </p>
              <h2 className="mt-3 font-display text-3xl font-medium text-[#FBF7EF] sm:text-4xl">
                Celle qui porte tout
              </h2>
            </div>

            <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
              {TRIPTYCH_ITEMS.map((item) => (
                <article key={item.numeral} className="flex flex-col">
                  <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[6px] border border-[#D4AF63]/35 bg-[#0C201A] shadow-[0_24px_60px_rgba(0,0,0,0.48)]">
                    <img
                      src={item.image}
                      alt={item.alt}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
                    />
                  </div>
                  <div className="mt-5">
                    <p className="font-label text-[11px] tracking-[0.2em] text-[#D4AF63] uppercase">
                      {item.numeral}
                    </p>
                    <h3 className="mt-1.5 font-display text-2xl font-medium text-[#FBF7EF]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 font-letter text-lg leading-relaxed text-[#F3ECDD]/82">
                      {item.caption}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Calendrier complet de l’année 2027 avec surprise d’anniversaire le 6 janvier */}
          <Calendar2027 onOpenBirthdaySurprise={handleOpenBirthdaySurprise} />

          {/* Le Mur de Prières et Lanternes (localStorage) */}
          <PrayerWall
            onLaunchLantern={handleLaunchPrayerLantern}
            onOpenPrayersBook={() => setPrayersBookOpen(true)}
          />

          {/* Surprise Finale: Le Coffret Royal 3D Émeraude & Or */}
          <RoyalGiftBox
            onOpenGift={handleOpenGiftCelebration}
            onOpenBirthday={handleOpenBirthdaySurprise}
          />

          {/* Footer sobre émeraude nocturne */}
          <footer className="relative z-10 border-t border-[#D4AF63]/22 bg-[#050E0B]/92">
            <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 px-5 py-16 text-center sm:px-8">
              <div>
                <p className="font-signature text-4xl text-[#F2D89B] sm:text-5xl">
                  {MOTHER_TITLE}
                </p>
                <p className="mt-2 font-label text-[11px] tracking-[0.22em] text-[#F3ECDD]/60 uppercase">
                  {MOTHER_ROYAL_TITLE} · 2027
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={downloadHonorCardPng}
                  className="flex cursor-pointer items-center gap-2 rounded-full bg-[#D4AF63] px-6 py-3 font-label text-xs font-medium tracking-[0.12em] text-[#1D1712] uppercase transition-colors hover:bg-[#F2D89B] whitespace-nowrap"
                >
                  <Download className="h-3.5 w-3.5" />
                  Télécharger la carte d’honneur 2027
                </button>
                <button
                  type="button"
                  onClick={handleReplayLights}
                  className="flex cursor-pointer items-center gap-2 rounded-full border border-[#D4AF63]/55 px-6 py-3 font-label text-xs font-medium tracking-[0.12em] text-[#FBF7EF] uppercase transition-colors hover:border-[#F2D89B] hover:bg-[#132E26]/80 whitespace-nowrap"
                >
                  <Sparkles className="h-3.5 w-3.5 text-[#F2D89B]" />
                  Lancer des feux d’artifice
                </button>
                <button
                  type="button"
                  onClick={handleReviewEnvelope}
                  className="flex cursor-pointer items-center gap-2 rounded-full border border-[#D4AF63]/35 px-6 py-3 font-label text-xs font-medium tracking-[0.12em] text-[#F3ECDD] uppercase transition-colors hover:border-[#D4AF63] hover:text-[#FBF7EF] whitespace-nowrap"
                >
                  <Mail className="h-3.5 w-3.5 text-[#D4AF63]" />
                  Revoir l’enveloppe
                </button>
              </div>
            </div>
          </footer>
        </div>
      )}

      {/* Secret Manuscript Modal with 3D photo envelope & interactive golden scratch card */}
      <SecretManuscriptModal
        open={secretOpen}
        onClose={() => setSecretOpen(false)}
        onRevealScratch={() => {
          nocturneAudio.playArpeggio();
          celestialRef.current?.burstPetals(30);
          celestialRef.current?.launchFireworks(3);
        }}
      />

      <PrayersBookModal
        open={prayersBookOpen}
        onClose={() => setPrayersBookOpen(false)}
      />

      <BirthdaySurpriseModal
        open={birthdayOpen}
        onClose={() => setBirthdayOpen(false)}
        onCelebrate={() => {
          nocturneAudio.playArpeggio();
          celestialRef.current?.burstPetals(48);
          celestialRef.current?.launchFireworks(6);
        }}
        onLoveBurst={handleLoveBurst}
      />

      <LoveBurstOverlay burstKey={loveBurstKey} />
    </div>
  );
}
