export type TreatmentCategory =
  | 'Consultation'
  | 'Injectables & Volume'
  | 'Skin & Regenerative';

export interface TreatmentItem {
  id: string;
  number: string;
  name: string;
  subtitle: string;
  category: TreatmentCategory;
  shortSummary: string;
  description: string;
  featuredOnHome?: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const CLINIC_CONFIG = {
  brandName: 'Tini Touch Aesthetics',
  founderName: 'Christina Wardle, BSN, RN',
  founderTitle: 'Founder & Lead Aesthetic Injector',
  tagline: 'Subtle enhancements, timeless confidence.',
  domain: 'tinitouchaesthetics.com',
  locationShort: 'South Reno, Nevada',
  serviceArea: 'Serving South Reno, Carson Valley, Genoa, Minden, Gardnerville & Lake Tahoe',
  // Verified clinic details:
  addressLine: '5443 Kietzke Ln., Reno, NV 89511',
  hours: 'Thursday – Saturday (By Appointment)',
  hoursAfterHoursPrefix: 'Need a different day? Call or text ',
  hoursAfterHoursSuffix: ' to request an appointment outside regular hours.',
  phoneDisplay: '(408) 406-7819',
  phoneHref: 'tel:+14084067819',
  emailDisplay: 'Christina@tinitouchaesthetics.com',
  instagramHandle: '@tinitouchaesthetics',
  instagramUrl: 'https://instagram.com/tinitouchaesthetics',
  // Live Square Appointments booking portal:
  bookingPortalUrl: 'https://squareup.com/appointments/book/L67F8ASVBXBES',
  medicalDirectorNote:
    'All medical aesthetic procedures are performed by Christina Wardle, BSN, RN under physician medical direction in accordance with Nevada nursing and medical aesthetics standards.',
};

export const CLINIC_IMAGES = {
  logoEmblem: {
    src: '/src/assets/images/tini_touch_logo_emblem_1796776725663.jpg',
    alt: 'Tini Touch Aesthetics circular botanical syringe emblem',
  },
  heroTreatment: {
    src: '/assets/aistudio/IMG_3370_a3e80578.jpeg',
    alt: 'Christina Wardle, BSN, RN performing SkinPen Precision microneedling treatment in her South Reno suite',
  },
  founderPortrait: {
    src: '/assets/aistudio/IMG_3506_43c9c927.jpeg',
    alt: 'Christina Wardle, BSN, RN seated in a navy velvet chair inside Tini Touch Aesthetics',
  },
  suiteChair: {
    src: '/assets/aistudio/IMG_3324_3c196fa3.jpeg',
    alt: 'Tini Touch Aesthetics treatment room featuring the illuminated wall sign, treatment chair, and botanical gold line art',
  },
  treatmentWithLogo: {
    src: '/assets/aistudio/IMG_3526_b12851fd.webp',
    alt: 'Christina Wardle performing a neck skin rejuvenation treatment beneath the illuminated Tini Touch Aesthetics wall emblem',
  },
  patientGiftBag: {
    src: '/assets/aistudio/IMG_3313_f6a4b10c.jpeg',
    alt: 'Navy and gold Tini Touch Aesthetics patient gift bag on a brass procedure tray',
  },
};

export const CREDIBILITY_METRICS = [
  {
    value: '16+ Years',
    label: 'High-Acuity Clinical Nursing',
  },
  {
    value: '10+ Years',
    label: 'Stanford University Medical Center',
  },
  {
    value: 'ICU & PACU',
    label: 'Airway & Vascular Safety Foundation',
  },
  {
    value: 'South Reno',
    label: 'Serving Reno & Carson Valley',
  },
];

export const FOUNDER_BIO_PARAGRAPHS = [
  'With over 16 years of clinical experience in high-acuity healthcare, Christina Wardle brings a rare blend of anatomical precision, safety-first medicine, and an artistic eye to aesthetic nursing in South Reno. Before founding Tini Touch Aesthetics, Christina spent over a decade at Stanford University Medical Center and practiced locally as an Intensive Care Unit and pre-op/PACU sedation Nurse. Her deep foundation in critical care and airway/vascular anatomy ensures that every treatment is performed with the highest standard of medical rigor and patient safety.',
  'Certified in neurotoxins, dermal fillers, biostimulators, facial balancing, and microneedling through the National Laser and Injection Institute and advanced hands-on injector mentorship, Christina founded Tini Touch Aesthetics on a simple philosophy: subtle enhancements, timeless confidence. Rather than chasing overdone trends, she specializes in conservative, regenerative, and natural-looking results—giving clients a refreshed, well-rested glow while keeping them looking unmistakably like themselves.',
  'A South Bay native who has called Genoa and the Carson Valley home since 2021, Christina loves spending her time outside the treatment room running marathons, hiking and snowboarding in the Sierra Nevada, cheering on the Oregon Ducks and 49ers, and exploring the green belts with her husband, Brandon, and their two doodles, Freddie Mercury and Elton John.',
];

export const TREATMENTS: TreatmentItem[] = [
  {
    id: 'tini-touch-consult',
    number: '01',
    name: 'The Tini Touch Consult',
    subtitle: 'Personalized Aesthetic Strategy · Facial Balancing',
    category: 'Consultation',
    shortSummary:
      'One-on-one anatomical assessment and a conservative, zero-pressure treatment roadmap tailored to your features.',
    description:
      'Not sure where to start? Every great transformation begins with a conversation. During this comprehensive one-on-one consultation, we evaluate your facial anatomy, skin health, and long-term goals to build a customized, conservative treatment roadmap. Whether you are brand new to aesthetics or looking to refine your current routine, you will leave with an honest, zero-pressure plan tailored specifically to your features.',
    featuredOnHome: true,
  },
  {
    id: 'tini-tox',
    number: '02',
    name: 'Tini Tox',
    subtitle: 'Neurotoxins · Botox® · Dysport® · Daxxify®',
    category: 'Injectables & Volume',
    shortSummary:
      'Precision micro-dosing to soften forehead lines, 11s, and crow’s feet while preserving natural expression.',
    description:
      'Smooth fine lines, soften dynamic wrinkles, and prevent deep-set creases without losing your natural expression. Using precision micro-dosing tailored to your unique muscle movement, Tini Tox relaxes targeted areas—including forehead lines, frown lines ("11s"), and crow’s feet—for a refreshed, rested appearance. We offer a curated selection of leading neurotoxins, including classic Botox®, fast-acting Dysport®, and long-lasting, peptide-powered Daxxify®.',
    featuredOnHome: true,
  },
  {
    id: 'tini-skin-refresh',
    number: '03',
    name: 'The Tini Skin Refresh',
    subtitle: 'SkinPen® Precision Microneedling · Collagen Induction',
    category: 'Skin & Regenerative',
    shortSummary:
      'FDA-cleared SkinPen® microneedling for firmer, smoother, luminous skin with minimal downtime.',
    description:
      'Press reset on dullness, uneven texture, fine lines, and acne scarring. Using the FDA-cleared SkinPen® Precision device, this collagen-induction therapy creates thousands of controlled micro-channels in the skin to trigger your body’s natural healing cascade. The result is firmer, smoother, more luminous skin from the inside out—with minimal downtime and lasting cellular renewal.',
    featuredOnHome: true,
  },
  {
    id: 'golden-refresh',
    number: '04',
    name: 'The Golden Refresh',
    subtitle: 'SkinPen® Microneedling · Integrity PRP',
    category: 'Skin & Regenerative',
    shortSummary:
      'Pair SkinPen® Precision with your body’s own Platelet-Rich Plasma to accelerate healing and radiance.',
    description:
      'Take your microneedling results to the next level by pairing SkinPen® Precision with your body’s own liquid gold. Using Integrity Medical’s advanced Platelet-Rich Plasma (PRP) system, we isolate concentrated growth factors from a quick blood draw and infuse them directly into your micro-channels. This powerhouse duo accelerates healing, boosts collagen and elastin production, and delivers next-level radiance and tone.',
  },
  {
    id: 'tini-bio-boost',
    number: '05',
    name: 'Tini Bio Boost',
    subtitle: 'Under-Eye Integrity PRF · Additive-Free Regenerative Care',
    category: 'Skin & Regenerative',
    shortSummary:
      '100% additive-free Platelet-Rich Fibrin to restore volume and thicken delicate under-eye skin without synthetic filler.',
    description:
      'Say goodbye to tired-looking eyes, hollowness, and dark circles—naturally. Utilizing 100% additive-free Platelet-Rich Fibrin (PRF) prepared with the Integrity Medical centrifuge system, this regenerative treatment uses your own fibrin matrix, stem cells, and slow-release growth factors to gently restore lost volume and thicken delicate under-eye skin over time, without synthetic fillers.',
  },
  {
    id: 'tini-sculpt',
    number: '06',
    name: 'Tini Sculpt',
    subtitle: 'Sculptra® Biostimulator · Deep Collagen Restoration',
    category: 'Injectables & Volume',
    shortSummary:
      'Poly-L-lactic acid biostimulator that rebuilds your skin’s own structural collagen for subtle lift lasting two years or more.',
    description:
      'Think of Sculptra® as a long-term investment in your skin’s structural foundation. Rather than simply filling lines, this poly-L-lactic acid (PLLA) biostimulator works deep within the dermis to stimulate your body’s own collagen production gradually over several months. Ideal for restoring subtle facial volume, improving skin thickness, and lifting contours, Tini Sculpt delivers soft, natural-looking rejuvenation that can last two years or more.',
    featuredOnHome: true,
  },
  {
    id: 'glass-tini',
    number: '07',
    name: 'The Glass Tini',
    subtitle: 'Microneedling + Daxxify® "Glass Skin" Facial',
    category: 'Skin & Regenerative',
    shortSummary:
      'Event-ready superficial SkinPen® + topical Daxxify® infusion to refine pores, oil, and micro-texture.',
    description:
      'The ultimate event-ready glow treatment. Combining gentle SkinPen® microneedling with a customized topical Daxxify® infusion, The Glass Tini works superficially in the dermis to visibly shrink pore size, regulate excess oil and sebum production, and smooth micro-texture. You walk away with a dewy, poreless, airbrushed finish that looks effortless on camera and in person.',
  },
  {
    id: 'tini-reset',
    number: '08',
    name: 'Tini Reset',
    subtitle: 'Filler Adjustment · Hylenex® Dissolving',
    category: 'Injectables & Volume',
    shortSummary:
      'Targeted hyaluronidase (Hylenex®) treatments to conservatively dissolve migrated or heavy filler.',
    description:
      'Have old dermal filler that has migrated, feels heavy, or no longer aligns with your aesthetic goals? Tini Reset offers a safe, conservative path back to your natural baseline. Using targeted hyaluronidase (Hylenex®) treatments, we gently dissolve unwanted hyaluronic acid filler so we can refresh your features with a clean slate and a lighter, more balanced approach.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-rn-background',
    question: 'Why does choosing an ICU & Stanford-trained RN matter for aesthetics?',
    answer:
      'Facial aesthetics sits directly over intricate vascular and muscular anatomy. Christina brings over 16 years of high-acuity nursing—including more than a decade at Stanford University Medical Center and local ICU and pre-op/PACU sedation care—so every injection is grounded in sterile technique, anatomical precision, and calm emergency-ready clinical judgment.',
  },
  {
    id: 'faq-tox-difference',
    question: 'What is the difference between Botox®, Dysport®, and Daxxify®?',
    answer:
      'All three are FDA-approved neurotoxins designed to relax targeted muscle movement and soften expression lines. Botox® is the long-standing benchmark, Dysport® tends to kick in quickly and diffuse smoothly across broader zones like the forehead, and Daxxify® uses a novel peptide formulation designed for longer-lasting results. During your appointment, Christina helps select the right option for your muscle strength and schedule.',
  },
  {
    id: 'faq-prf-vs-filler',
    question: 'How does Under-Eye Integrity PRF differ from traditional under-eye filler?',
    answer:
      'Traditional tear-trough filler uses hyaluronic acid gel, which isn’t ideal for every under-eye anatomy and can sometimes hold excess fluid. Tini Bio Boost uses 100% additive-free Platelet-Rich Fibrin (PRF) drawn from your own blood to gradually thicken delicate skin, improve dark shadowing, and support natural collagen with zero synthetic filler.',
  },
  {
    id: 'faq-consult',
    question: 'What happens during The Tini Touch Consult if I’m brand new to aesthetics?',
    answer:
      'You’ll never be rushed or upsold. Christina evaluates your facial balance, skin quality, medical history, and personal timeline, then walks you through conservative options—whether that starts with medical-grade skincare, SkinPen® microneedling, or light micro-dosed neurotoxin—so you leave with an honest plan at your own pace.',
  },
  {
    id: 'faq-location',
    question: 'Where is Tini Touch Aesthetics located and what areas do you serve?',
    answer:
      'Tini Touch Aesthetics is located at 5443 Kietzke Ln., Reno, NV 89511 in South Reno—conveniently situated for patients coming from Reno, Carson Valley, Genoa, Minden, Gardnerville, and Lake Tahoe. Regular hours are Thursday – Saturday (by appointment), with appointments outside regular hours available by calling or texting (408) 406-7819.',
  },
];
