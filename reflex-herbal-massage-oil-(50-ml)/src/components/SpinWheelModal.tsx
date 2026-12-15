import { useEffect, useRef, useState } from 'react';
import { Languages, Sparkles, X } from 'lucide-react';
import { Language, translations } from '../data/translations';

interface SpinWheelModalProps {
  isOpen: boolean;
  lang: Language;
  onToggleLanguage: () => void;
  onWinDiscount: () => void;
  onClose: () => void;
}

export function SpinWheelModal({
  isOpen,
  lang,
  onToggleLanguage,
  onWinDiscount,
  onClose,
}: SpinWheelModalProps) {
  const t = translations[lang];
  const [rotation, setRotation] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [hasWon, setHasWon] = useState(false);
  const [isFadingOut, setIsFadingOut] = useState(false);

  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
    };
  }, []);

  useEffect(() => {
    if (isOpen) {
      setIsFadingOut(false);
      setHasWon(false);
      setIsSpinning(false);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !isSpinning) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, isSpinning, onClose]);

  if (!isOpen) return null;

  const handleSpin = () => {
    if (isSpinning) return;
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];

    setIsSpinning(true);
    setHasWon(false);

    // Top-right slice (50% OFF) is centered at 45deg clockwise from top.
    // Landing at angle ≡ 315deg (mod 360) aligns 45deg directly under the top pointer (0deg).
    // 1395 = 3 * 360 + 315. For repeat spins, step cleanly by multiples of 1440deg.
    const nextRotation = rotation === 0 ? 1395 : rotation + 1440;
    setRotation(nextRotation);

    const winTimer = window.setTimeout(() => {
      setIsSpinning(false);
      setHasWon(true);
      onWinDiscount();

      const fadeTimer = window.setTimeout(() => {
        setIsFadingOut(true);
        const closeTimer = window.setTimeout(() => {
          onClose();
        }, 280);
        timersRef.current.push(closeTimer);
      }, 1150);

      timersRef.current.push(fadeTimer);
    }, 3250);

    timersRef.current.push(winTimer);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="wheelModalTitle"
      className={`fixed inset-0 z-50 flex items-center justify-center bg-on-surface/70 backdrop-blur-[2px] p-4 transition-opacity duration-300 ${
        isFadingOut ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <div
        className={`relative w-full max-w-md rounded-2xl bg-surface-container border border-outline-variant p-6 sm:p-7 shadow-2xl flex flex-col items-center gap-4 transition-all duration-300 ${
          isFadingOut ? 'scale-95 opacity-0' : 'scale-100 opacity-100'
        }`}
      >
        <button
          type="button"
          onClick={onClose}
          disabled={isSpinning}
          aria-label={t.modalCloseLabel}
          className="absolute top-3.5 right-3.5 w-10 h-10 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-container-low disabled:opacity-40 transition-colors focus-visible:outline-2 focus-visible:outline-primary cursor-pointer"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={onToggleLanguage}
          disabled={isSpinning}
          className="inline-flex items-center gap-1.5 min-h-[38px] px-4 py-1.5 rounded-full bg-secondary-container text-on-secondary-container font-label font-bold text-xs sm:text-sm hover:bg-secondary/30 transition-colors disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-primary cursor-pointer"
        >
          <Languages className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{t.modalLangSwitch}</span>
        </button>

        <div className="text-center flex flex-col gap-1">
          <h2
            id="wheelModalTitle"
            className="font-headline font-bold text-2xl sm:text-3xl text-primary text-balance leading-tight"
          >
            {t.modalTitle}
          </h2>
          <p className="font-body text-sm sm:text-base text-on-surface-variant">
            {t.modalSub}
          </p>
        </div>

        {/* 4-Slice Spin Wheel */}
        <div className="relative w-64 h-64 flex items-center justify-center my-1">
          {/* Top Pointer */}
          <svg
            className="w-8 h-8 absolute -top-2.5 z-10 drop-shadow-md"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <polygon points="12,23 2,2 22,2" className="fill-accent-sale" />
            <polygon
              points="12,20 5,4 19,4"
              className="fill-none stroke-on-accent-sale/40"
              strokeWidth="1"
            />
          </svg>

          <svg
            viewBox="0 0 200 200"
            style={{ transform: `rotate(${rotation}deg)` }}
            className="w-60 h-60 rounded-full border-4 border-secondary shadow-lg wheel-spin-transition"
          >
            {/* Top-Right: 50% OFF */}
            <path d="M100,100 L100,0 A100,100 0 0,1 200,100 Z" className="fill-primary" />
            {/* Bottom-Right: FREE DELIVERY */}
            <path
              d="M100,100 L200,100 A100,100 0 0,1 100,200 Z"
              className="fill-botanical-sand"
            />
            {/* Bottom-Left: 25% OFF */}
            <path
              d="M100,100 L100,200 A100,100 0 0,1 0,100 Z"
              className="fill-secondary"
            />
            {/* Top-Left: TRY AGAIN */}
            <path
              d="M100,100 L0,100 A100,100 0 0,1 100,0 Z"
              className="fill-botanical-sage"
            />

            {/* Divider Lines */}
            <line x1="100" y1="0" x2="100" y2="200" stroke="#FFFFFF" strokeWidth="1.5" strokeOpacity="0.6" />
            <line x1="0" y1="100" x2="200" y2="100" stroke="#FFFFFF" strokeWidth="1.5" strokeOpacity="0.6" />

            {/* 50% OFF Label */}
            <text
              x="143"
              y="58"
              textAnchor="middle"
              dominantBaseline="middle"
              transform="rotate(45 143 58)"
              className="fill-on-primary font-label font-bold"
              style={{ fontSize: '12.5px' }}
            >
              {t.slices.s50[0]}
            </text>

            {/* FREE DELIVERY Label */}
            <text
              x="144"
              y="142"
              textAnchor="middle"
              transform="rotate(135 144 144)"
              className="fill-on-surface font-label font-bold"
              style={{ fontSize: '10.5px' }}
            >
              <tspan x="144" dy="-4">{t.slices.sFree[0]}</tspan>
              <tspan x="144" dy="12">{t.slices.sFree[1]}</tspan>
            </text>

            {/* 25% OFF Label */}
            <text
              x="57"
              y="144"
              textAnchor="middle"
              dominantBaseline="middle"
              transform="rotate(-135 57 144)"
              className="fill-on-secondary font-label font-bold"
              style={{ fontSize: '12px' }}
            >
              {t.slices.s25[0]}
            </text>

            {/* TRY AGAIN Label */}
            <text
              x="56"
              y="56"
              textAnchor="middle"
              transform="rotate(-45 56 56)"
              className="fill-on-surface font-label font-bold"
              style={{ fontSize: '11px' }}
            >
              <tspan x="56" dy="-4">{t.slices.sTry[0]}</tspan>
              <tspan x="56" dy="12">{t.slices.sTry[1]}</tspan>
            </text>

            {/* Center Hub */}
            <circle
              cx="100"
              cy="100"
              r="16"
              className="fill-surface-container stroke-secondary"
              strokeWidth="3.5"
            />
            <circle cx="100" cy="100" r="5" className="fill-primary" />
          </svg>
        </div>

        {hasWon && (
          <div
            role="status"
            aria-live="polite"
            className="w-full rounded-xl bg-primary-container text-on-primary-container border border-primary/20 px-4 py-3 text-center flex items-center justify-center gap-2 font-label font-bold text-sm sm:text-base shadow-xs"
          >
            <Sparkles className="w-4.5 h-4.5 text-primary shrink-0" aria-hidden="true" />
            <span>{t.winBannerText}</span>
          </div>
        )}

        <button
          type="button"
          onClick={handleSpin}
          disabled={isSpinning || hasWon}
          className="w-full min-h-[48px] px-6 py-3 rounded-xl bg-primary text-on-primary font-label font-bold text-base tracking-wide hover:opacity-95 active:scale-[0.99] disabled:opacity-75 transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary cursor-pointer"
        >
          {isSpinning ? t.spinningLabel : t.spinNow}
        </button>
      </div>
    </div>
  );
}
