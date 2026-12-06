export const IMAGES = {
  heroLiving: '/src/assets/images/hero_kolkata_living_1796555808840.jpg',
  modularKitchen: '/src/assets/images/modular_kitchen_kolkata_1796555809468.jpg',
  masterBedroom: '/src/assets/images/master_bedroom_design_1796555809677.jpg',
  poojaDining: '/src/assets/images/pooja_dining_interior_1796555810891.jpg',
  ballygungeFoyer: '/src/assets/images/ballygunge_heritage_foyer_1796555811128.jpg',
  experienceCentre: '/src/assets/images/experience_centre_showroom_1796555812310.jpg',
  fb01CeilingHeart: '/src/assets/images/gallery/fb_01.jpg',
  fb02WalnutBedroom: '/src/assets/images/gallery/fb_02.jpg',
  fb03CurvedLiving: '/src/assets/images/gallery/fb_03.jpg',
  fb04ArchWardrobe: '/src/assets/images/gallery/fb_04.jpg',
  fb05PanoramicHall: '/src/assets/images/gallery/fb_05.jpg',
  fb06YellowCeiling: '/src/assets/images/gallery/fb_06.jpg',
  fb07BurgundySuite: '/src/assets/images/gallery/fb_07.jpg',
  fb08WoodCanopyBedroom: '/src/assets/images/gallery/fb_08.jpg',
  fb09MintKitchen: '/src/assets/images/gallery/fb_09.jpg',
  fb10AmberWardrobe: '/src/assets/images/gallery/fb_10.jpg',
  fb11BlushLiving: '/src/assets/images/gallery/fb_11.jpg',
} as const;

export const SITE_CONFIG = {
  brandName: 'Mahir Interior',
  tagline: 'Bespoke Residential Interiors in Kolkata & Howrah',
  domain: 'https://mahirinterior.in',
  phoneDisplay: '+91 6291 575 484',
  phoneHref: 'tel:+916291575484',
  whatsappNumber: '916291575484',
  whatsappPrefill: 'I would like to do interiors for my house!',
  email: 'consult@mahirinterior.in',
  hours: 'Mon–Sun: 10:00 AM – 9:00 PM',
  primaryAddress: "Station Road, near St. Xavier's School, Bagnan, Howrah, West Bengal 711303",
  experienceCentreName: 'Mahir Interior Studio — Bagnan, Howrah',
  socialLinks: {
    instagram: 'https://www.instagram.com/mahirinterior.kolkata',
    facebook: 'https://www.facebook.com/mahirinteriorkolkata',
    youtube: 'https://www.youtube.com/@mahirinterior',
    pinterest: 'https://www.pinterest.com/mahirinterior',
    linkedin: 'https://www.linkedin.com/company/mahir-interior',
    googleReviews: 'https://share.google/xXWHEadkt5otbOIsP',
  },
};

export function buildWhatsAppUrl(customMessage?: string): string {
  const msg = encodeURIComponent(customMessage || SITE_CONFIG.whatsappPrefill);
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${msg}`;
}
