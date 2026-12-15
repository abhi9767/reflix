import { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { OrderSection } from './components/OrderSection';
import { ProductShowcase } from './components/ProductShowcase';
import { SpinWheelModal } from './components/SpinWheelModal';
import { Language } from './data/translations';

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [wheelOpen, setWheelOpen] = useState<boolean>(true);
  const [discountApplied, setDiscountApplied] = useState<boolean>(false);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const toggleLanguage = () => {
    setLang((prev) => (prev === 'en' ? 'ne' : 'en'));
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <Header
        lang={lang}
        onToggleLanguage={toggleLanguage}
        onOpenWheel={() => setWheelOpen(true)}
        discountApplied={discountApplied}
      />

      <main id="top" className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-5 py-7 sm:py-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <ProductShowcase lang={lang} />
          <OrderSection
            lang={lang}
            discountApplied={discountApplied}
            onOpenWheel={() => setWheelOpen(true)}
          />
        </div>
      </main>

      <SpinWheelModal
        isOpen={wheelOpen}
        lang={lang}
        onToggleLanguage={toggleLanguage}
        onWinDiscount={() => setDiscountApplied(true)}
        onClose={() => setWheelOpen(false)}
      />
    </div>
  );
}
