export type Language = 'en' | 'ne';
export type PaymentMethodId = 'cod' | 'bank' | 'esewa' | 'khalti';
export type BottleQty = 1 | 2 | 3;

export const WHATSAPP_PHONE = '9779747585661';
export const UNIT_ORIGINAL_PRICE = 9999;
export const UNIT_DISCOUNT_PRICE = 5000;

export function formatRs(amount: number): string {
  return `Rs. ${amount.toLocaleString('en-IN')}`;
}

export interface IngredientGroup {
  id: string;
  label: string;
  items: string;
}

export interface TranslationContent {
  brandName: string;
  brandTag: string;
  spinCta: string;
  spinCtaApplied: string;
  langBtn: string;
  pureBadge: string;
  sizeLabel: string;
  ingredientsTitle: string;
  ingredientGroups: IngredientGroup[];
  discountBadge: string;
  unlockBadge: string;
  codLabel: string;
  productTitle: string;
  productSummary: string;
  benefits: [string, string, string];
  savePrefix: string;
  orderCardTitle: string;
  orderCardSub: string;
  labelName: string;
  placeholderName: string;
  labelPhone: string;
  placeholderPhone: string;
  labelAddress: string;
  placeholderAddress: string;
  labelQty: string;
  labelPayment: string;
  qtyOptions: Record<BottleQty, string>;
  paymentMethods: Record<PaymentMethodId, string>;
  btnConfirm: string;
  btnCopy: string;
  copySuccess: string;
  whatsappReadyMsg: string;
  whatsappOpenLink: string;
  validationName: string;
  validationPhone: string;
  validationAddress: string;
  modalLangSwitch: string;
  modalTitle: string;
  modalSub: string;
  modalCloseLabel: string;
  winBannerText: string;
  spinNow: string;
  spinningLabel: string;
  slices: {
    s50: [string] | [string, string];
    sFree: [string, string];
    s25: [string] | [string, string];
    sTry: [string, string];
  };
}

export const translations: Record<Language, TranslationContent> = {
  en: {
    brandName: 'REFLEX',
    brandTag: 'Herbal Massage Rollon / Massage Oil • 50 ml',
    spinCta: 'Spin & Win 50% OFF',
    spinCtaApplied: '50% OFF Unlocked',
    langBtn: 'नेपाली',
    pureBadge: 'REFLEX Herbal Massage Oil • 50 ml',
    sizeLabel: 'Net Vol: 50 ml',
    ingredientsTitle: 'Key Ingredients & Botanicals',
    ingredientGroups: [
      {
        id: 'carrier',
        label: 'Carrier Oils',
        items: 'Sesame oil and Sunflower oil',
      },
      {
        id: 'cooling',
        label: 'Cooling & Soothing Actives',
        items: 'Mentha, Peppermint, Menthol crystals, and Camphor',
      },
      {
        id: 'targeted',
        label: 'Targeted Pain-Relief Actives',
        items: 'Capsaicin / Capsaicin resin, Dhasingre, Methyl Salicylate, and Clove oil',
      },
      {
        id: 'herbal',
        label: 'Herbal Extracts',
        items: 'GokulDhup, Ginger, Black Pepper, and Turmeric curcuminoids',
      },
    ],
    discountBadge: '50% OFF APPLIED!',
    unlockBadge: 'Spin to Unlock 50% OFF',
    codLabel: 'Pay Cash on Delivery',
    productTitle: 'REFLEX Herbal Massage Oil (50 ml)',
    productSummary:
      'Bring fast, soothing relief to aching joints, stiff backs, and tired muscles with REFLEX Herbal Massage Oil. Crafted with a balanced blend of natural herbs and therapeutic oils, it penetrates deeply to ease soreness, support recovery after strains or physical exertion, and promote healthy circulation and flexibility.',
    benefits: [
      'Targeted relief for aching joints, stiff backs & muscle strains',
      'Herbal & therapeutic oil blend for soreness, circulation & recovery',
      'Cash on Delivery across Nepal — pay at your doorstep',
    ],
    savePrefix: 'You save',
    orderCardTitle: 'Quick Order (Cash on Delivery)',
    orderCardSub: 'No advance payment needed. Confirm in 30 seconds.',
    labelName: 'Your Full Name',
    placeholderName: 'e.g., Sita Sharma',
    labelPhone: 'Phone Number',
    placeholderPhone: '98XXXXXXXX',
    labelAddress: 'Delivery Address (City / Tole)',
    placeholderAddress: 'e.g., Baneshwor, Kathmandu',
    labelQty: 'Bottle Quantity',
    labelPayment: 'Payment Method',
    qtyOptions: {
      1: '1 Bottle — Rs. 5,000',
      2: '2 Bottles — Rs. 10,000',
      3: '3 Bottles — Rs. 15,000',
    },
    paymentMethods: {
      cod: 'Cash on Delivery',
      bank: 'Mobile Banking',
      esewa: 'eSewa',
      khalti: 'Khalti',
    },
    btnConfirm: 'Confirm Order Now',
    btnCopy: 'Copy Order Summary',
    copySuccess: 'Order summary copied! You can paste it into WhatsApp or any chat.',
    whatsappReadyMsg: 'Your WhatsApp order summary is ready.',
    whatsappOpenLink: 'Open WhatsApp chat',
    validationName: 'Please enter your full name.',
    validationPhone: 'Please enter a valid 10-digit phone number (e.g., 98XXXXXXXX).',
    validationAddress: 'Please enter your delivery address (City / Tole).',
    modalLangSwitch: 'नेपालीमा हेर्नुहोस्',
    modalTitle: 'Spin & Win Your Discount!',
    modalSub: 'Try your luck before ordering',
    modalCloseLabel: 'Close spin wheel',
    winBannerText: '50% OFF Unlocked! Applying discount...',
    spinNow: 'SPIN NOW',
    spinningLabel: 'Spinning...',
    slices: {
      s50: ['50% OFF'],
      sFree: ['FREE', 'DELIVERY'],
      s25: ['25% OFF'],
      sTry: ['TRY', 'AGAIN'],
    },
  },
  ne: {
    brandName: 'रिफ्लेक्स (REFLEX)',
    brandTag: 'हर्बल मसाज रोलअन / मसाज तेल • ५० मि.लि.',
    spinCta: 'घुमाउनुहोस् र ५०% छुट पाउनुहोस्',
    spinCtaApplied: '५०% छुट लागू भयो',
    langBtn: 'English',
    pureBadge: 'रिफ्लेक्स हर्बल मसाज तेल • ५० मि.लि.',
    sizeLabel: 'परिमाण: ५० मि.लि.',
    ingredientsTitle: 'मुख्य जडीबुटी तथा तत्वहरू',
    ingredientGroups: [
      {
        id: 'carrier',
        label: 'आधार तेल (Carrier Oils)',
        items: 'तिलको तेल (Sesame oil) र सूर्यमुखीको तेल (Sunflower oil)',
      },
      {
        id: 'cooling',
        label: 'शीतलता र आराम दिने तत्व',
        items: 'मेन्था (Mentha), पुदिना/पेपरमिन्ट (Peppermint), मेन्थोल क्रिस्टल र कपुर (Camphor)',
      },
      {
        id: 'targeted',
        label: 'दुखाइ कम गर्ने मुख्य तत्व',
        items: 'क्याप्साइसिन / क्याप्साइसिन रेजिन (Capsaicin), धसिङ्ग्रे (Dhasingre), मिथाइल स्यालिसिलेट (Methyl Salicylate) र ल्वाङको तेल (Clove oil)',
      },
      {
        id: 'herbal',
        label: 'जडीबुटी अर्कहरू',
        items: 'गोकुल धूप (GokulDhup), अदुवा/सुठो (Ginger), मरिच (Black Pepper) र बेसारका कर्क्युमिनोइड्स (Turmeric curcuminoids)',
      },
    ],
    discountBadge: '५०% छुट लागू भयो!',
    unlockBadge: '५०% छुट पाउन चक्र घुमाउनुहोस्',
    codLabel: 'क्यास अन डेलिभरी',
    productTitle: 'रिफ्लेक्स हर्बल मसाज तेल (REFLEX Herbal Massage Oil – 50 ml)',
    productSummary:
      'जोर्नीको दुखाइ, ढाड कडा हुने समस्या र थाकेका मांसपेशीलाई छिटो आराम दिन रिफ्लेक्स हर्बल मसाज तेल तयार पारिएको हो। प्राकृतिक जडीबुटी र औषधीय तेलहरूको सन्तुलित मिश्रणले भित्री तहसम्म पुगेर दुखाइ कम गर्न, काम वा शारीरिक परिश्रमपछिको थकान तथा चोटपटकबाट छिटो तङ्ग्रिन, र रक्तसञ्चार तथा लचकता सुधार गर्न मद्दत गर्छ।',
    benefits: [
      'जोर्नी, कम्मर, मांसपेशी र मर्केको दुखाइमा छिटो राहत',
      'दुखाइ कम गर्न र रिकभरीका लागि प्राकृतिक जडीबुटी सूत्र',
      'नेपालभर क्यास अन डेलिभरी — घरमै सामान पाएपछि पैसा दिनुहोस्',
    ],
    savePrefix: 'तपाईंको बचत:',
    orderCardTitle: 'द्रुत अर्डर (क्यास अन डेलिभरी)',
    orderCardSub: 'अग्रिम भुक्तानी पर्दैन। ३० सेकेन्डमा अर्डर पक्का गर्नुहोस्।',
    labelName: 'तपाईंको पूरा नाम',
    placeholderName: 'उदाहरण: सीता शर्मा',
    labelPhone: 'फोन नम्बर',
    placeholderPhone: '98XXXXXXXX',
    labelAddress: 'डेलिभरी ठेगाना (शहर / टोल)',
    placeholderAddress: 'उदाहरण: बानेश्वर, काठमाडौं',
    labelQty: 'बोतल संख्या',
    labelPayment: 'भुक्तानी माध्यम',
    qtyOptions: {
      1: '१ बोतल — रु. ५,०००',
      2: '२ बोतल — रु. १०,०००',
      3: '३ बोतल — रु. १५,०००',
    },
    paymentMethods: {
      cod: 'क्यास अन डेलिभरी',
      bank: 'मोबाइल बैंकिङ',
      esewa: 'ईसेवा',
      khalti: 'खल्ती',
    },
    btnConfirm: 'अहिले अर्डर पुष्टि गर्नुहोस्',
    btnCopy: 'अर्डर विवरण कपी गर्नुहोस्',
    copySuccess: 'अर्डर विवरण कपी भयो! अब WhatsApp वा कुनै पनि च्याटमा पेस्ट गर्न सक्नुहुन्छ।',
    whatsappReadyMsg: 'तपाईंको WhatsApp अर्डर विवरण तयार छ।',
    whatsappOpenLink: 'WhatsApp च्याट खोल्नुहोस्',
    validationName: 'कृपया आफ्नो पूरा नाम लेख्नुहोस्।',
    validationPhone: 'कृपया मान्य १० अंकको फोन नम्बर लेख्नुहोस् (जस्तै: 98XXXXXXXX)।',
    validationAddress: 'कृपया डेलिभरी ठेगाना (शहर / टोल) लेख्नुहोस्।',
    modalLangSwitch: 'Switch to English',
    modalTitle: 'घुमाउनुहोस् र छुट जित्नुहोस्!',
    modalSub: 'अर्डर गर्नुअघि आफ्नो भाग्य जाँच्नुहोस्',
    modalCloseLabel: 'चक्र बन्द गर्नुहोस्',
    winBannerText: '५०% छुट प्राप्त भयो! छुट लागू हुँदैछ...',
    spinNow: 'अहिले घुमाउनुहोस्',
    spinningLabel: 'घुम्दैछ...',
    slices: {
      s50: ['५०% छुट'],
      sFree: ['निःशुल्क', 'डेलिभरी'],
      s25: ['२५% छुट'],
      sTry: ['केही', 'छैन'],
    },
  },
};

export interface OrderSummaryInput {
  name: string;
  phone: string;
  address: string;
  qty: BottleQty;
  paymentId: PaymentMethodId;
  discountApplied: boolean;
}

export function buildBilingualOrderSummary({
  name,
  phone,
  address,
  qty,
  paymentId,
  discountApplied,
}: OrderSummaryInput): string {
  const unitPrice = discountApplied ? UNIT_DISCOUNT_PRICE : UNIT_ORIGINAL_PRICE;
  const totalPayable = qty * unitPrice;
  const originalTotal = qty * UNIT_ORIGINAL_PRICE;
  const paymentEn = translations.en.paymentMethods[paymentId];
  const paymentNe = translations.ne.paymentMethods[paymentId];
  const bottleLabelEn = qty === 1 ? '1 Bottle' : `${qty} Bottles`;
  const nepaliDigits: Record<BottleQty, string> = { 1: '१ बोतल', 2: '२ बोतल', 3: '३ बोतल' };

  return [
    'REFLEX Herbal Massage Oil (50 ml) — Order Summary / अर्डर विवरण',
    `Product / सामग्री: REFLEX Herbal Massage Oil (50 ml) — रिफ्लेक्स हर्बल मसाज तेल`,
    discountApplied
      ? `Discount / छुट: 50% OFF Applied (५०% छुट लागू) — Saved ${formatRs(originalTotal - totalPayable)}`
      : 'Discount / छुट: Standard Price',
    `Quantity / बोतल संख्या: ${bottleLabelEn} (${nepaliDigits[qty]})`,
    `Payment Method / भुक्तानी माध्यम: ${paymentEn} (${paymentNe})`,
    `Total Payable / जम्मा रकम: ${formatRs(totalPayable)}${discountApplied ? ` (Orig: ${formatRs(originalTotal)})` : ''}`,
    `Name / नाम: ${name.trim()}`,
    `Phone / फोन: ${phone.trim()}`,
    `Address / ठेगाना: ${address.trim()}`,
  ].join('\n');
}
