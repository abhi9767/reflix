import { FormEvent, useRef, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  CreditCard,
  Dices,
  ExternalLink,
  MessageCircle,
  Phone,
  Tag,
} from 'lucide-react';
import {
  BottleQty,
  buildBilingualOrderSummary,
  formatRs,
  Language,
  PaymentMethodId,
  translations,
  UNIT_DISCOUNT_PRICE,
  UNIT_ORIGINAL_PRICE,
  WHATSAPP_PHONE,
} from '../data/translations';

interface OrderSectionProps {
  lang: Language;
  discountApplied: boolean;
  onOpenWheel: () => void;
}

interface FieldErrors {
  name?: string;
  phone?: string;
  address?: string;
}

const PAYMENT_OPTIONS: PaymentMethodId[] = ['cod', 'bank', 'esewa', 'khalti'];
const QUANTITY_OPTIONS: BottleQty[] = [1, 2, 3];

export function OrderSection({
  lang,
  discountApplied,
  onOpenWheel,
}: OrderSectionProps) {
  const t = translations[lang];

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [qty, setQty] = useState<BottleQty>(1);
  const [paymentId, setPaymentId] = useState<PaymentMethodId>('cod');
  const [errors, setErrors] = useState<FieldErrors>({});
  const [copySuccess, setCopySuccess] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);

  const nameInputRef = useRef<HTMLInputElement>(null);
  const phoneInputRef = useRef<HTMLInputElement>(null);
  const addressInputRef = useRef<HTMLInputElement>(null);

  const unitPrice = discountApplied ? UNIT_DISCOUNT_PRICE : UNIT_ORIGINAL_PRICE;
  const currentTotal = qty * unitPrice;
  const originalTotal = qty * UNIT_ORIGINAL_PRICE;
  const savingsAmount = originalTotal - currentTotal;

  const formatQtyOptionLabel = (optionQty: BottleQty): string => {
    if (discountApplied) {
      return t.qtyOptions[optionQty];
    }
    const stdTotal = formatRs(optionQty * UNIT_ORIGINAL_PRICE);
    if (lang === 'en') {
      return `${optionQty} ${optionQty === 1 ? 'Bottle' : 'Bottles'} — ${stdTotal}`;
    }
    const neDigits: Record<BottleQty, string> = { 1: '१ बोतल', 2: '२ बोतल', 3: '३ बोतल' };
    return `${neDigits[optionQty]} — ${stdTotal}`;
  };

  const validateForm = (): boolean => {
    const nextErrors: FieldErrors = {};
    const trimmedName = name.trim();
    const cleanedPhone = phone.replace(/[\s\-+()]/g, '');
    const trimmedAddress = address.trim();

    if (!trimmedName) {
      nextErrors.name = t.validationName;
    }

    if (!/^\d{10,13}$/.test(cleanedPhone)) {
      nextErrors.phone = t.validationPhone;
    }

    if (!trimmedAddress) {
      nextErrors.address = t.validationAddress;
    }

    setErrors(nextErrors);

    if (nextErrors.name) {
      nameInputRef.current?.focus();
    } else if (nextErrors.phone) {
      phoneInputRef.current?.focus();
    } else if (nextErrors.address) {
      addressInputRef.current?.focus();
    }

    return Object.keys(nextErrors).length === 0;
  };

  const handleConfirmOrder = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validateForm()) return;

    const summary = buildBilingualOrderSummary({
      name,
      phone,
      address,
      qty,
      paymentId,
      discountApplied,
    });

    const url = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(summary)}`;
    setWhatsappUrl(url);

    // Open via anchor click rather than window.open to respect iframe/browser restrictions
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  const handleCopySummary = async () => {
    const summary = buildBilingualOrderSummary({
      name: name.trim() || 'Customer',
      phone: phone.trim() || '98XXXXXXXX',
      address: address.trim() || 'Nepal',
      qty,
      paymentId,
      discountApplied,
    });

    let copied = false;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(summary);
        copied = true;
      } catch {
        copied = false;
      }
    }

    if (!copied) {
      const textarea = document.createElement('textarea');
      textarea.value = summary;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
      } catch {
        // Ignore fallback failure
      }
      document.body.removeChild(textarea);
    }

    setCopySuccess(true);
  };

  return (
    <section
      className="lg:col-span-7 flex flex-col gap-6"
      aria-label="Product offer and quick order form"
    >
      {/* Offer & Pricing Hero */}
      <div className="flex flex-col gap-3.5">
        <div className="flex flex-wrap items-center gap-3">
          {discountApplied ? (
            <span
              role="status"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-accent-sale text-on-accent-sale font-label font-bold text-xs sm:text-sm shadow-xs"
            >
              <Tag className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{t.discountBadge}</span>
            </span>
          ) : (
            <button
              type="button"
              onClick={onOpenWheel}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-secondary text-on-secondary font-label font-bold text-xs sm:text-sm hover:opacity-95 transition cursor-pointer"
            >
              <Dices className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{t.unlockBadge}</span>
            </button>
          )}
          <span className="font-label font-bold text-sm text-primary">{t.codLabel}</span>
        </div>

        <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-[42px] text-primary leading-[1.12] text-balance">
          {t.productTitle}
        </h1>

        <p className="font-body text-base sm:text-[17px] text-on-surface-variant leading-relaxed max-w-prose text-pretty">
          {t.productSummary}
        </p>

        {/* 3-Point Benefit Checklist */}
        <ul className="flex flex-col gap-2.5 pt-1">
          {t.benefits.map((benefit, idx) => (
            <li key={idx} className="flex items-center gap-3">
              <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-primary-container text-on-primary-container shrink-0">
                <Check className="w-3.5 h-3.5 stroke-[2.5]" aria-hidden="true" />
              </span>
              <span className="font-body text-sm sm:text-base text-on-surface">{benefit}</span>
            </li>
          ))}
        </ul>

        {/* Live Quantity Pricing */}
        <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2 pt-2">
          <span className="font-mono font-bold text-3xl sm:text-4xl text-accent-sale tabular-nums">
            {formatRs(currentTotal)}
          </span>
          {discountApplied && (
            <>
              <span className="font-mono text-lg sm:text-xl text-on-surface-variant line-through tabular-nums">
                {formatRs(originalTotal)}
              </span>
              <span className="font-label font-bold text-xs sm:text-sm px-3.5 py-1 rounded-full bg-secondary-container text-on-secondary-container tabular-nums">
                {t.savePrefix} {formatRs(savingsAmount)}
              </span>
            </>
          )}
        </div>
      </div>

      {/* Quick Order Card */}
      <article className="rounded-3xl bg-surface-container border border-outline-variant p-5 sm:p-6 shadow-sm flex flex-col gap-5">
        <header className="flex items-center justify-between gap-3 border-b border-outline-variant/70 pb-4">
          <div className="flex flex-col gap-0.5">
            <h2 className="font-title font-bold text-lg sm:text-xl text-primary">
              {t.orderCardTitle}
            </h2>
            <p className="font-body text-sm text-on-surface-variant">{t.orderCardSub}</p>
          </div>
          <CreditCard className="w-6 h-6 text-primary shrink-0" aria-hidden="true" />
        </header>

        <form onSubmit={handleConfirmOrder} className="flex flex-col gap-4" noValidate>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Full Name */}
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="customerName"
                className="font-label font-bold text-sm text-on-surface"
              >
                {t.labelName}
              </label>
              <input
                ref={nameInputRef}
                id="customerName"
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                }}
                placeholder={t.placeholderName}
                required
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'error-name' : undefined}
                className={`w-full min-h-[48px] px-4 py-3 rounded-xl bg-surface-container border text-base text-on-surface placeholder:text-outline focus:outline-none focus:ring-2 transition ${
                  errors.name
                    ? 'border-accent-sale focus:border-accent-sale focus:ring-accent-sale/20'
                    : 'border-outline-variant focus:border-primary focus:ring-primary/20'
                }`}
              />
              {errors.name && (
                <p id="error-name" role="alert" className="text-xs font-medium text-accent-sale">
                  {errors.name}
                </p>
              )}
            </div>

            {/* Phone Number */}
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="customerPhone"
                className="font-label font-bold text-sm text-on-surface"
              >
                {t.labelPhone}
              </label>
              <div className="relative flex items-center">
                <Phone
                  className="w-4 h-4 absolute left-3.5 text-on-surface-variant pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  ref={phoneInputRef}
                  id="customerPhone"
                  type="tel"
                  inputMode="numeric"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                  }}
                  placeholder={t.placeholderPhone}
                  required
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? 'error-phone' : undefined}
                  className={`w-full min-h-[48px] pl-10 pr-4 py-3 rounded-xl bg-surface-container border text-base text-on-surface placeholder:text-outline focus:outline-none focus:ring-2 tabular-nums transition ${
                    errors.phone
                      ? 'border-accent-sale focus:border-accent-sale focus:ring-accent-sale/20'
                      : 'border-outline-variant focus:border-primary focus:ring-primary/20'
                  }`}
                />
              </div>
              {errors.phone && (
                <p id="error-phone" role="alert" className="text-xs font-medium text-accent-sale">
                  {errors.phone}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Delivery Address */}
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="customerAddress"
                className="font-label font-bold text-sm text-on-surface"
              >
                {t.labelAddress}
              </label>
              <input
                ref={addressInputRef}
                id="customerAddress"
                type="text"
                value={address}
                onChange={(e) => {
                  setAddress(e.target.value);
                  if (errors.address) setErrors((prev) => ({ ...prev, address: undefined }));
                }}
                placeholder={t.placeholderAddress}
                required
                aria-invalid={Boolean(errors.address)}
                aria-describedby={errors.address ? 'error-address' : undefined}
                className={`w-full min-h-[48px] px-4 py-3 rounded-xl bg-surface-container border text-base text-on-surface placeholder:text-outline focus:outline-none focus:ring-2 transition ${
                  errors.address
                    ? 'border-accent-sale focus:border-accent-sale focus:ring-accent-sale/20'
                    : 'border-outline-variant focus:border-primary focus:ring-primary/20'
                }`}
              />
              {errors.address && (
                <p
                  id="error-address"
                  role="alert"
                  className="text-xs font-medium text-accent-sale"
                >
                  {errors.address}
                </p>
              )}
            </div>

            {/* Bottle Quantity */}
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="bottleQty"
                className="font-label font-bold text-sm text-on-surface"
              >
                {t.labelQty}
              </label>
              <select
                id="bottleQty"
                value={qty}
                onChange={(e) => setQty(Number(e.target.value) as BottleQty)}
                className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-surface-container border border-outline-variant text-base text-on-surface focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 tabular-nums cursor-pointer"
              >
                {QUANTITY_OPTIONS.map((optionQty) => (
                  <option key={optionQty} value={optionQty}>
                    {formatQtyOptionLabel(optionQty)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Payment Method Selector */}
          <fieldset className="flex flex-col gap-2 pt-1">
            <legend className="font-label font-bold text-sm text-on-surface pb-1">
              {t.labelPayment}
            </legend>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {PAYMENT_OPTIONS.map((method) => {
                const isSelected = paymentId === method;
                return (
                  <label
                    key={method}
                    className={`relative flex items-center gap-2 min-h-[48px] px-3 py-2.5 rounded-xl border cursor-pointer transition-colors ${
                      isSelected
                        ? 'border-primary bg-primary-container/45 text-on-primary-container'
                        : 'border-outline-variant bg-surface-container text-on-surface hover:bg-surface-container-low/60'
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value={method}
                      checked={isSelected}
                      onChange={() => setPaymentId(method)}
                      className="accent-primary w-4 h-4 shrink-0 cursor-pointer"
                    />
                    <span className="font-label font-bold text-xs sm:text-sm leading-tight">
                      {t.paymentMethods[method]}
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          {/* Action Buttons Side-by-Side */}
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              type="submit"
              className="flex-1 inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-xl bg-primary text-on-primary font-label font-bold text-sm sm:text-base hover:opacity-95 active:scale-[0.99] transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary cursor-pointer"
            >
              <MessageCircle className="w-4.5 h-4.5 shrink-0" aria-hidden="true" />
              <span>{t.btnConfirm}</span>
            </button>

            <button
              type="button"
              onClick={handleCopySummary}
              className="flex-1 inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-xl border border-primary bg-surface-container text-primary font-label font-bold text-sm sm:text-base hover:bg-primary-container/35 active:scale-[0.99] transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary cursor-pointer"
            >
              <Copy className="w-4.5 h-4.5 shrink-0" aria-hidden="true" />
              <span>{t.btnCopy}</span>
            </button>
          </div>

          {/* Inline Copy Confirmation & Direct WhatsApp Fallback */}
          {copySuccess && (
            <div
              role="status"
              aria-live="polite"
              className="rounded-xl bg-primary-container text-on-primary-container px-4 py-3 text-sm font-label font-bold flex items-center gap-2 border border-primary/15"
            >
              <CheckCircle2 className="w-4.5 h-4.5 shrink-0 text-primary" aria-hidden="true" />
              <span>{t.copySuccess}</span>
            </div>
          )}

          {whatsappUrl && (
            <div
              role="status"
              aria-live="polite"
              className="rounded-xl bg-secondary-container text-on-secondary-container px-4 py-3 text-sm font-label flex flex-wrap items-center justify-between gap-2 border border-secondary/30"
            >
              <span className="font-bold">{t.whatsappReadyMsg}</span>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-bold text-primary underline underline-offset-4 hover:opacity-80"
              >
                <span>{t.whatsappOpenLink}</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          )}
        </form>
      </article>
    </section>
  );
}
