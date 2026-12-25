export const siteConfig = {
  siteUrl: 'https://neetikayastha.com.np',
  brandName: 'Neeti Kayastha',
  siteName: 'Neeti Kayastha — Clinical Dietician',
  tagline: 'Clinical Dietician & Registered Nurse',
  credentialsShort: 'PhD Scholar • Clinical Dietician & Registered Nurse',
  defaultTitle: 'Neeti Kayastha | Clinical Dietician & Nutritionist — Kathmandu, Nepal',
  defaultDescription:
    'Neeti Kayastha is a Clinical Dietician, Registered Nurse, and PhD Scholar based in Kathmandu, Nepal. 8+ years experience in therapeutic nutrition, PMOS & PCOS, fertility, pregnancy, weight management, and metabolic health. Book an in-person or online consultation.',

  contact: {
    phoneDisplay: '+977-9808531814',
    phoneHref: 'tel:+9779808531814',
    whatsappNumber: '9779808531814',
    whatsappDefaultMessage:
      'Namaste Neeti, I would like to inquire about booking a nutrition consultation.',
    email: 'neeti2020k@gmail.com',
    city: 'Kathmandu, Nepal',
    responseTime: 'Within 24 Hours',
  },

  registration: {
    council: 'Nepal Nursing Council',
    regNo: '27480',
    validUntil: '2032-07-05',
    validUntilDisplay: 'July 5, 2032',
  },

  geo: {
    region: 'NP-BA',
    placename: 'Kathmandu, Nepal',
    latitude: '27.7172',
    longitude: '85.3240',
  },

  social: {
    linkedin: 'https://www.linkedin.com/in/neeti-kayastha-78a3b9261/',
    // TODO: Add verified URLs when available (auto-wired into JSON-LD sameAs & Footer)
    instagram: null,
    youtube: null,
    googleScholar: null,
    googleBusinessProfile: null,
  },

  clinic: {
    // TODO: Fill in when confirmed — PracticalInfoSection auto-hides any null field
    address: null,
    mapEmbedUrl: null,
    mapLinkUrl: null,
    hours: null,
    fees: null,
    firstVisitChecklist: [
      'Recent lab reports (HbA1c, lipid profile, thyroid panel, CBC, or ultrasound if relevant)',
      'List of current medications, prescriptions, and supplements',
      'A brief overview of your typical daily meals and work/family routine',
      'Your primary health goals or questions for the consultation',
    ],
  },
}

export function getSameAsLinks() {
  return Object.values(siteConfig.social).filter(Boolean)
}
