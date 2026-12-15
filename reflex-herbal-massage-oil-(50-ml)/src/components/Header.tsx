import { Dices, Languages, Sparkles } from 'lucide-react';
import { Language, translations } from '../data/translations';

interface HeaderProps {
  lang: Language;
  onToggleLanguage: () => void;
  onOpenWheel: () => void;
  discountApplied: boolean;
}

export function Header({
  lang,
  onToggleLanguage,
  onOpenWheel,
  discountApplied,
}: HeaderProps) {
  const t = translations[lang];

  return (
    <header className="bg-primary text-on-primary sticky top-0 z-30 shadow-sm border-b border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-5 py-3 flex items-center justify-between gap-3">
        <a
          href="#top"
          className="flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary rounded-md min-w-0"
        >
          <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-secondary text-on-secondary shrink-0 shadow-xs">
            <Sparkles className="w-4.5 h-4.5" aria-hidden="true" />
          </span>
          <div className="flex flex-col min-w-0">
            <span className="font-headline font-bold text-lg sm:text-xl text-on-primary leading-tight tracking-wide truncate">
              {t.brandName}
            </span>
            <span className="font-label text-[11px] sm:text-xs text-botanical-sand truncate">
              {t.brandTag}
            </span>
          </div>
        </a>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenWheel}
            className="inline-flex items-center gap-1.5 min-h-[44px] px-3 sm:px-4 py-2 rounded-full bg-secondary text-on-secondary font-label font-bold text-xs sm:text-sm hover:opacity-95 active:scale-[0.99] transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-on-primary cursor-pointer"
          >
            <Dices className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="hidden md:inline">
              {discountApplied ? t.spinCtaApplied : t.spinCta}
            </span>
            <span className="md:hidden">
              {discountApplied ? '50% OFF' : lang === 'en' ? '50% Spin' : '५०% अफर'}
            </span>
          </button>

          <button
            type="button"
            onClick={onToggleLanguage}
            aria-label="Switch language between English and Nepali"
            className="inline-flex items-center gap-1.5 sm:gap-2 min-h-[44px] px-3.5 sm:px-4 py-2 rounded-full bg-surface-container text-primary font-label font-bold text-xs sm:text-sm hover:bg-secondary-container transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary cursor-pointer"
          >
            <Languages className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{t.langBtn}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
