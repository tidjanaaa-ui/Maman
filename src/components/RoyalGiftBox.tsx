import { useState } from 'react';
import { Smile } from 'lucide-react';

interface RoyalGiftBoxProps {
  onOpenGift?: () => void;
  onOpenBirthday?: () => void;
}

// Mathematically exact 3D box dimensions (in px):
// Base box: W=210, D=210, H=142 -> halfW=105, halfD=105, halfH=71
// Fitted lid: LW=222, LD=222, LH=42 -> halfLW=111, halfLD=111, halfLH=21
const W = 210;
const D = 210;
const H = 142;
const HW = W / 2;
const HD = D / 2;
const HH = H / 2;

const LW = 222;
const LD = 222;
const LH = 42;
const HLW = LW / 2;
const HLD = LD / 2;

const SPARKS = [
  { left: '22%', dx: '-34px', delay: '0s', dur: '2.6s' },
  { left: '34%', dx: '-18px', delay: '0.4s', dur: '3.1s' },
  { left: '46%', dx: '6px', delay: '0.2s', dur: '2.8s' },
  { left: '54%', dx: '22px', delay: '0.7s', dur: '2.5s' },
  { left: '66%', dx: '32px', delay: '0.1s', dur: '3.2s' },
  { left: '76%', dx: '12px', delay: '0.9s', dur: '2.9s' },
  { left: '40%', dx: '-12px', delay: '1.1s', dur: '2.7s' },
  { left: '58%', dx: '16px', delay: '1.3s', dur: '3.0s' },
];

export function RoyalGiftBox({ onOpenGift, onOpenBirthday }: RoyalGiftBoxProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleToggle = () => {
    const next = !isOpen;
    setIsOpen(next);
    if (next) {
      onOpenGift?.();
    }
  };

  return (
    <section
      id="coffret-royal"
      className="relative z-10 mx-auto w-full max-w-5xl overflow-x-clip px-5 py-24 text-center sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-2xl">
        <p className="font-label text-[11px] tracking-[0.26em] text-[#D4AF63] uppercase">
          Dernière surprise
        </p>
        <h2 className="mt-3 font-display text-3xl font-medium text-[#FBF7EF] sm:text-4xl">
          Le Coffret Royal
        </h2>
        <p className="mt-3 font-letter text-lg text-[#F3ECDD]/80">
          Une dernière attention scellée de velours émeraude et de satin or champagne.
        </p>
      </div>

      {/* Luminous reveal card rising gracefully above the opened box */}
      <div
        className={`relative z-30 mx-auto mt-10 max-w-lg transition-all duration-700 ease-out ${
          isOpen
            ? 'pointer-events-auto translate-y-0 scale-100 opacity-100'
            : 'pointer-events-none h-0 -translate-y-6 scale-95 overflow-hidden opacity-0'
        }`}
      >
        <div className="paper-linen relative rounded-[6px] border border-[#D4AF63]/80 px-7 py-9 text-[#1D1712] shadow-[0_30px_90px_rgba(212,175,99,0.28)] sm:px-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-2.5 rounded-[4px] border border-[#D4AF63]/35"
          />
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#D4AF63]/20 text-[#8E6D2F]">
            <Smile className="h-6 w-6" />
          </div>
          <h3 className="mt-4 font-display text-2xl font-medium text-[#1D1712] sm:text-3xl">
            Joyeuse année 2027, maman
          </h3>
          <div className="mx-auto my-4 h-px w-20 bg-[#D4AF63]/65" aria-hidden="true" />
          <p className="font-letter text-lg leading-relaxed text-[#2C2319]">
            Nous te renouvelons ici notre parole la plus profonde : un jour viendra, inchaAllah, où
            nous t’élèverons et ferons de toi la plus fière et la plus heureuse des mères, entourée
            de paix, de baraka et d’honneur.
          </p>
          <p className="mt-4 font-display text-base font-medium text-[#7C5C21] italic">
            Prends vraiment soin de toi, la reine de nos vies.
          </p>
          {onOpenBirthday && (
            <button
              type="button"
              onClick={onOpenBirthday}
              className="mt-6 cursor-pointer rounded-full border border-[#8E6D2F]/60 bg-[#0F231D] px-6 py-2.5 font-label text-xs font-medium tracking-[0.12em] text-[#F2D89B] uppercase transition-colors hover:bg-[#16382E] whitespace-nowrap"
            >
              Ouvrir la surprise du 6 janvier
            </button>
          )}
        </div>
      </div>

      {/* Exact 3D Velvet Emerald & Champagne Satin Gift Box Stage */}
      <div className="relative mx-auto mt-14 flex h-[310px] w-full max-w-xl items-center justify-center sm:h-[340px]">
        {/* Ambient ground shadow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-12 h-16 w-[250px] rounded-full bg-black/55 blur-2xl"
        />

        {/* Radiant golden light beams and sparks when opened */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 bottom-28 z-10 flex justify-center transition-opacity duration-700 ${
            isOpen ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div
            className="h-56 w-52"
            style={{
              background:
                'radial-gradient(ellipse at bottom, rgba(242,216,155,0.58) 0%, rgba(212,175,99,0.22) 42%, transparent 72%)',
              filter: 'blur(8px)',
            }}
          />
          {isOpen &&
            SPARKS.map((s, idx) => (
              <span
                key={idx}
                style={
                  {
                    left: s.left,
                    '--dx': s.dx,
                    '--delay': s.delay,
                    '--dur': s.dur,
                  } as React.CSSProperties
                }
                className="gift-spark absolute bottom-0 h-2 w-2 rounded-full bg-[#FBF7EF] shadow-[0_0_12px_#F2D89B]"
              />
            ))}
        </div>

        {/* 3D Isometric Camera Scene */}
        <div
          className="perspective-1200 relative z-20 flex items-center justify-center"
          style={{ width: `${W}px`, height: `${H + 60}px` }}
        >
          <div
            className="preserve-3d relative transition-transform duration-700 ease-out"
            style={{
              width: `${W}px`,
              height: `${H}px`,
              transform: isOpen
                ? 'rotateX(-24deg) rotateY(-28deg) translateY(36px)'
                : 'rotateX(-20deg) rotateY(-32deg) translateY(24px)',
            }}
          >
            {/* BASE BOX: Back Face */}
            <div
              className="velvet-emerald-side absolute inset-0"
              style={{
                width: `${W}px`,
                height: `${H}px`,
                transform: `rotateY(180deg) translateZ(${HD}px)`,
                borderTop: '4px solid #D4AF63',
              }}
            >
              <div className="ribbon-champagne absolute inset-y-0 left-1/2 w-[34px] -translate-x-1/2" />
            </div>

            {/* BASE BOX: Left Face */}
            <div
              className="velvet-emerald-side absolute top-0 left-0"
              style={{
                width: `${D}px`,
                height: `${H}px`,
                transform: `rotateY(-90deg) translateZ(${HW}px)`,
                borderTop: '4px solid #DFBA6C',
              }}
            >
              <div className="ribbon-champagne absolute inset-y-0 left-1/2 w-[34px] -translate-x-1/2" />
            </div>

            {/* BASE BOX: Right Face */}
            <div
              className="velvet-emerald absolute top-0 left-0"
              style={{
                width: `${D}px`,
                height: `${H}px`,
                transform: `rotateY(90deg) translateZ(${HW}px)`,
                borderTop: '4px solid #E8CA82',
              }}
            >
              <div className="ribbon-champagne absolute inset-y-0 left-1/2 w-[34px] -translate-x-1/2" />
            </div>

            {/* BASE BOX: Front Face */}
            <div
              className="velvet-emerald absolute inset-0"
              style={{
                width: `${W}px`,
                height: `${H}px`,
                transform: `translateZ(${HD}px)`,
                borderTop: '4px solid #F2D89B',
              }}
            >
              <div className="ribbon-champagne absolute inset-y-0 left-1/2 w-[34px] -translate-x-1/2" />
            </div>

            {/* BASE BOX: Bottom Face */}
            <div
              className="absolute left-0 bg-[#040D0A]"
              style={{
                width: `${W}px`,
                height: `${D}px`,
                top: `${(H - D) / 2}px`,
                transform: `rotateX(-90deg) translateZ(${HH}px)`,
              }}
            />

            {/* BASE BOX: Interior Radiant Gold Silk Cavity Floor/Rim */}
            <div
              className="absolute left-0 flex items-center justify-center"
              style={{
                width: `${W}px`,
                height: `${D}px`,
                top: `${(H - D) / 2}px`,
                transform: `rotateX(90deg) translateZ(${HH}px)`,
                background:
                  'radial-gradient(circle at center, #FFF8DE 0%, #F2D89B 45%, #B88B38 88%, #7E5B1E 100%)',
                boxShadow: 'inset 0 0 0 6px #D4AF63, inset 0 0 28px rgba(76, 52, 9, 0.5)',
              }}
            >
              <div className="h-[178px] w-[178px] border border-[#FFF5D2]/70 opacity-80" />
            </div>

            {/* FITTED OVERLAPPING LID (lifts up and slides gracefully aside) */}
            <div
              className="preserve-3d absolute top-0 left-0 transition-transform duration-[950ms] ease-out"
              style={{
                width: `${LW}px`,
                height: `${LH}px`,
                marginLeft: `${-(LW - W) / 2}px`,
                marginTop: `${-LH + 16}px`,
                transform: isOpen
                  ? 'translate3d(138px, -118px, -34px) rotateZ(18deg) rotateX(10deg)'
                  : 'translate3d(0px, 0px, 0px)',
              }}
            >
              {/* Lid Front */}
              <div
                className="velvet-emerald absolute top-0 left-0"
                style={{
                  width: `${LW}px`,
                  height: `${LH}px`,
                  transform: `translateZ(${HLD}px)`,
                  borderBottom: '2px solid #D4AF63',
                }}
              >
                <div className="ribbon-champagne absolute inset-y-0 left-1/2 w-[36px] -translate-x-1/2" />
              </div>

              {/* Lid Back */}
              <div
                className="velvet-emerald-side absolute top-0 left-0"
                style={{
                  width: `${LW}px`,
                  height: `${LH}px`,
                  transform: `rotateY(180deg) translateZ(${HLD}px)`,
                  borderBottom: '2px solid #B88B38',
                }}
              >
                <div className="ribbon-champagne absolute inset-y-0 left-1/2 w-[36px] -translate-x-1/2" />
              </div>

              {/* Lid Left */}
              <div
                className="velvet-emerald-side absolute top-0 left-0"
                style={{
                  width: `${LD}px`,
                  height: `${LH}px`,
                  transform: `rotateY(-90deg) translateZ(${HLW}px)`,
                  borderBottom: '2px solid #DFBA6C',
                }}
              >
                <div className="ribbon-champagne absolute inset-y-0 left-1/2 w-[36px] -translate-x-1/2" />
              </div>

              {/* Lid Right */}
              <div
                className="velvet-emerald absolute top-0 left-0"
                style={{
                  width: `${LD}px`,
                  height: `${LH}px`,
                  transform: `rotateY(90deg) translateZ(${HLW}px)`,
                  borderBottom: '2px solid #E8CA82',
                }}
              >
                <div className="ribbon-champagne absolute inset-y-0 left-1/2 w-[36px] -translate-x-1/2" />
              </div>

              {/* Lid Top Surface with crossed satin champagne ribbons */}
              <div
                className="velvet-emerald preserve-3d absolute left-0"
                style={{
                  width: `${LW}px`,
                  height: `${LD}px`,
                  top: `${(LH - LD) / 2}px`,
                  transform: `rotateX(90deg) translateZ(${LH / 2}px)`,
                  boxShadow: 'inset 0 0 0 2px rgba(242, 216, 155, 0.5)',
                }}
              >
                <div className="ribbon-champagne absolute inset-y-0 left-1/2 w-[36px] -translate-x-1/2" />
                <div className="ribbon-champagne-v absolute inset-x-0 top-1/2 h-[36px] -translate-y-1/2" />

                {/* Sculptural 3D Multi-Loop Champagne Gold Satin Bow sitting strictly on the lid top */}
                <div
                  className="preserve-3d absolute top-1/2 left-1/2"
                  style={{ transform: 'translate(-50%, -50%) translateZ(12px)' }}
                >
                  {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, idx) => (
                    <div
                      key={deg}
                      className="ribbon-champagne absolute top-1/2 left-1/2 rounded-full"
                      style={{
                        width: idx % 2 === 0 ? '68px' : '54px',
                        height: idx % 2 === 0 ? '26px' : '22px',
                        transformOrigin: '0% 50%',
                        transform: `rotateZ(${deg}deg) rotateY(-46deg) translateY(-50%)`,
                        boxShadow:
                          'inset 0 2px 6px rgba(255,252,235,0.75), 0 4px 10px rgba(32,20,4,0.4)',
                      }}
                    />
                  ))}
                  {/* Central knotted satin crown */}
                  <div
                    className="wax-seal-gold absolute top-1/2 left-1/2 h-9 w-9 -translate-x-1/2 -translate-y-1/2 rounded-full"
                    style={{ transform: 'translate(-50%, -50%) translateZ(20px)' }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Action button */}
      <div className="relative z-30 mt-6">
        <button
          type="button"
          onClick={handleToggle}
          className="cursor-pointer rounded-full border border-[#D4AF63]/80 bg-[#D4AF63] px-9 py-3.5 font-label text-xs font-medium tracking-[0.16em] text-[#1D1712] uppercase shadow-[0_14px_34px_rgba(0,0,0,0.4)] transition-all duration-200 hover:bg-[#F2D89B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2D89B] whitespace-nowrap"
        >
          {isOpen ? 'Refermer le cadeau' : 'Ouvrir le cadeau'}
        </button>
      </div>
    </section>
  );
}
