import { useState } from 'react';
import { Leaf, Sprout } from 'lucide-react';
import { Language, translations } from '../data/translations';

interface ProductShowcaseProps {
  lang: Language;
}

export function ProductShowcase({ lang }: ProductShowcaseProps) {
  const t = translations[lang];
  const [imgError, setImgError] = useState(false);

  return (
    <section className="lg:col-span-5" aria-label="Product showcase">
      <article className="rounded-3xl bg-surface-container border border-outline-variant p-5 sm:p-6 shadow-sm flex flex-col gap-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span
            role="status"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-secondary text-on-secondary font-label font-bold text-xs sm:text-sm"
          >
            <Leaf className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{t.pureBadge}</span>
          </span>
          <span className="font-mono text-xs sm:text-sm text-primary bg-primary-container/60 px-3 py-1 rounded-full font-bold tabular-nums">
            {t.sizeLabel}
          </span>
        </div>

        {/* Product Packaging Visual */}
        <div className="rounded-2xl bg-gradient-to-br from-botanical-sage to-botanical-sand p-5 sm:p-6 flex items-center justify-center overflow-hidden">
          {!imgError ? (
            <img
              src="/assets/reflex-oil-box.png"
              alt="REFLEX Herbal Massage Oil 50 ml box packaging"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full max-w-[270px] aspect-[3/4] object-contain rounded-xl bg-surface-container p-3 shadow-md"
            />
          ) : (
            <div className="w-full max-w-[270px] aspect-[3/4] rounded-xl bg-surface-container p-6 shadow-md flex flex-col items-center justify-center text-center gap-3 border border-outline-variant/60">
              <div className="w-16 h-16 rounded-full bg-primary-container text-primary flex items-center justify-center">
                <Sprout className="w-8 h-8" aria-hidden="true" />
              </div>
              <p className="font-headline font-bold text-2xl text-primary">REFLEX</p>
              <p className="font-body text-sm text-on-surface-variant">
                Herbal Massage Oil • 50 ml
              </p>
            </div>
          )}
        </div>

        {/* Key Ingredients & Botanicals */}
        <div className="rounded-2xl bg-secondary-container/75 border border-secondary/40 p-4 sm:p-5 flex flex-col gap-3">
          <div className="flex items-center gap-2">
            <Sprout className="w-4.5 h-4.5 text-primary shrink-0" aria-hidden="true" />
            <h2 className="font-label font-bold text-sm sm:text-base text-on-secondary-container">
              {t.ingredientsTitle}
            </h2>
          </div>

          <ul className="flex flex-col gap-2.5 text-xs sm:text-sm text-on-surface-variant leading-relaxed">
            {t.ingredientGroups.map((group) => (
              <li
                key={group.id}
                className="rounded-xl bg-surface-container/75 px-3 py-2 border border-secondary/20"
              >
                <span className="font-bold text-on-secondary-container">{group.label}: </span>
                <span>{group.items}</span>
              </li>
            ))}
          </ul>
        </div>
      </article>
    </section>
  );
}
