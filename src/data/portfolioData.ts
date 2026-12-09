import heroBridePrepImg from '../assets/images/hero_bride_prep_1796765320713.jpg';
import heroWeddingDesktopMp4 from '../assets/videos/hero_wedding_desktop.mp4';
import heroWeddingMobileMp4 from '../assets/videos/hero_wedding_mobile.mp4';
import aboutNoraEzeImg from '../assets/images/about_nora_james_1796725154823.jpg';
import igboWeddingCoupleImg from '../assets/images/igbo_wedding_couple_1796741186292.jpg';
import igboWeddingWineImg from '../assets/images/igbo_wedding_wine_moment_1796741187308.jpg';
import yorubaWeddingLeadImg from '../assets/images/wedding_traditional_joy_1796725925083.jpg';
import yorubaWeddingDetailsImg from '../assets/images/chika_tunde_details_1796727035296.jpg';
import yorubaWeddingEntranceImg from '../assets/images/chika_tunde_grand_entrance_1796729935952.jpg';
import whiteWeddingChurchImg from '../assets/images/white_wedding_church_ceremony_1796741187832.jpg';
import whiteWeddingArchImg from '../assets/images/zainab_malik_abuja_1796727036108.jpg';
import whiteWeddingReceptionImg from '../assets/images/collection_weddings_love_1796725155616.jpg';
import preWeddingCoupleImg from '../assets/images/prewedding_nigerian_couple_1796741187836.jpg';
import modernNigerianBrideImg from '../assets/images/modern_nigerian_bride_portrait_1796763990516.jpg';
import adeyemiFamilyImg from '../assets/images/adeyemi_family_portrait_1796741189035.jpg';
import amaka30thToastImg from '../assets/images/amaka_30th_toast_1796727037259.jpg';
import amaka30thTableImg from '../assets/images/collection_events_lagos_1796725155904.jpg';
import sundayTableSpreadImg from '../assets/images/sunday_table_spread_1796727036759.jpg';
import sundayTableJollofImg from '../assets/images/brand_culinary_editorial_1796725927273.jpg';
import omalichaBeautyCampaignImg from '../assets/images/omalicha_beauty_campaign_1796727037387.jpg';
import omalichaBeautyModelImg from '../assets/images/omalicha_beauty_model_1796729935145.jpg';
import lagosFashionEditorialImg from '../assets/images/lagos_fashion_editorial_1796729936021.jpg';
import lagosLeatherBronzeImg from '../assets/images/brand_fashion_accessories_1796725928659.jpg';
import nigerianGraduationImg from '../assets/images/nigerian_graduation_portrait_1796741189174.jpg';
import founderPortraitImg from '../assets/images/collection_portraits_editorial_1796725155935.jpg';
import personalPortraitManImg from '../assets/images/portrait_nigerian_man_fade_1796725925209.jpg';
import personalPortraitOutdoorImg from '../assets/images/portrait_outdoor_natural_1796725925116.jpg';
import serviceEventsImg from '../assets/images/event_corporate_toast_1796725926954.jpg';

export type CollectionCategory =
  | 'all'
  | 'weddings'
  | 'events'
  | 'portraits'
  | 'brand';

export interface ProjectImage {
  id: string;
  src: string;
  alt: string;
  aspectClass: string;
  width: number;
  height: number;
  objectPosition?: string;
  momentCaption?: string;
}

export interface ConceptProject {
  id: string;
  category: Exclude<CollectionCategory, 'all'>;
  categoryLabel: string;
  title: string;
  conceptLabel: 'Concept Project' | 'Concept Photography';
  editorialNote?: string;
  leadPhoto: ProjectImage;
  supportingPhotos?: ProjectImage[];
}

export interface ServiceOffering {
  id: string;
  tierLabel: string;
  title: string;
  bookingType: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  width: number;
  height: number;
  objectPosition?: string;
}

export const HERO_IMAGE = {
  src: heroBridePrepImg,
  alt: 'Nigerian bride in a champagne silk robe, coral and gold jewellery and champagne-gold gele getting ready in soft morning light in Lagos',
  width: 1376,
  height: 768,
};

export const HERO_VIDEO = {
  desktopMp4: heroWeddingDesktopMp4,
  mobileMp4: heroWeddingMobileMp4,
};

export const NORA_PORTRAIT = {
  src: aboutNoraEzeImg,
  alt: 'Nora Eze holding a medium-format camera inside her sunlit Lagos studio',
  width: 896,
  height: 1200,
};

export const CONCEPT_PROJECTS: ConceptProject[] = [
  {
    id: 'chika-emeka',
    category: 'weddings',
    categoryLabel: 'Traditional Weddings',
    title: 'Chika and Emeka, Igbo Traditional Wedding in Lagos',
    conceptLabel: 'Concept Project',
    editorialNote:
      'Planning your traditional wedding? From the coral beads and isiagu to the palm wine ceremony, I capture your elders, your traditions and the joy in the room.',
    leadPhoto: {
      id: 'chika-emeka-lead',
      src: igboWeddingCoupleImg,
      alt: 'Igbo bride Chika in burgundy lace, coral bead okuku crown and George wrapper standing hand-in-hand with groom Emeka in black gold-lion isiagu and red cap surrounded by cheering family',
      aspectClass: 'aspect-[4/3]',
      width: 1200,
      height: 896,
      objectPosition: 'object-top',
      momentCaption: 'Coral Beads and Family Blessing',
    },
    supportingPhotos: [
      {
        id: 'chika-emeka-wine',
        src: igboWeddingWineImg,
        alt: 'Igbo bride Chika smiling joyfully as she presents the traditional palm-wine cup to groom Emeka in isiagu and red cap during Igba Nkwu',
        aspectClass: 'aspect-[4/3]',
        width: 1200,
        height: 896,
        objectPosition: 'object-top',
        momentCaption: 'Igba Nkwu, Carrying the Wine',
      },
    ],
  },
  {
    id: 'tolu-femi',
    category: 'weddings',
    categoryLabel: 'Traditional Weddings',
    title: 'Tolu and Femi, Yoruba Traditional Wedding in Lagos',
    conceptLabel: 'Concept Project',
    editorialNote:
      'From the morning preparations and the moment your gele is tied to the celebrations with your family, I’ll be there to capture the moments that matter.',
    leadPhoto: {
      id: 'tolu-femi-lead',
      src: yorubaWeddingLeadImg,
      alt: 'Yoruba bride Tolu in cream floral lace and champagne gele with groom Femi in fitted olive attire laughing as family elders applaud in Lagos',
      aspectClass: 'aspect-[4/3]',
      width: 1200,
      height: 896,
      objectPosition: 'object-top',
      momentCaption: 'Morning Prayers and Applause',
    },
    supportingPhotos: [
      {
        id: 'tolu-femi-detail',
        src: yorubaWeddingDetailsImg,
        alt: 'Close-up of Tolu and Femi holding hands with orange coral beads and embroidered cream and olive traditional attire',
        aspectClass: 'aspect-[4/3]',
        width: 1200,
        height: 896,
        objectPosition: 'object-center',
        momentCaption: 'Coral Beads and Aso Oke',
      },
      {
        id: 'tolu-femi-celebration',
        src: yorubaWeddingEntranceImg,
        alt: 'Tolu in cream lace, ipele shawl and coral beads dancing happily beside Femi in olive senator attire and fila cap down a sunlit Lagos courtyard',
        aspectClass: 'aspect-[4/3]',
        width: 1200,
        height: 896,
        objectPosition: 'object-top',
        momentCaption: 'Courtyard Reception Entrance',
      },
    ],
  },
  {
    id: 'zainab-malik',
    category: 'weddings',
    categoryLabel: 'White Weddings',
    title: 'Zainab and Malik, White Wedding in Abuja',
    conceptLabel: 'Concept Project',
    editorialNote:
      'From walking out of the church to cheering guests in aso ebi to quiet evening portraits, I make sure you have every part of your wedding day.',
    leadPhoto: {
      id: 'zainab-malik-church',
      src: whiteWeddingChurchImg,
      alt: 'Nigerian bride Zainab in ivory lace gown and groom Malik in a tailored charcoal suit walking joyfully down Abuja cathedral steps flanked by cheering guests in sage green and champagne aso-ebi',
      aspectClass: 'aspect-[4/3]',
      width: 1200,
      height: 896,
      objectPosition: 'object-top',
      momentCaption: 'Leaving the Church',
    },
    supportingPhotos: [
      {
        id: 'zainab-malik-sunset',
        src: whiteWeddingArchImg,
        alt: 'Abuja wedding portrait of Zainab in draped ivory silk and Malik in a charcoal tuxedo standing together under warm sandstone arches at sunset',
        aspectClass: 'aspect-[3/4]',
        width: 896,
        height: 1200,
        objectPosition: 'object-top',
        momentCaption: 'Sunset Couple Portraits',
      },
      {
        id: 'zainab-malik-garden',
        src: whiteWeddingReceptionImg,
        alt: 'Zainab and Malik laughing together in a tropical palm courtyard before joining their evening reception',
        aspectClass: 'aspect-[4/3]',
        width: 1200,
        height: 896,
        objectPosition: 'object-top',
        momentCaption: 'Before the Evening Reception',
      },
    ],
  },
  {
    id: 'seyi-tobi',
    category: 'weddings',
    categoryLabel: 'Pre-Wedding Sessions',
    title: 'Seyi and Tobi, Pre-Wedding Session in Lagos',
    conceptLabel: 'Concept Project',
    editorialNote:
      'A pre-wedding shoot should feel like an easy walk, not a stiff performance. I guide you gently so you feel relaxed together before your wedding weekend starts.',
    leadPhoto: {
      id: 'seyi-tobi-lead',
      src: preWeddingCoupleImg,
      alt: 'Nigerian pre-wedding portrait of Seyi in an ivory draped dress and Tobi in sand linen laughing together beneath sunlit coastal arches in Victoria Island, Lagos',
      aspectClass: 'aspect-[4/3]',
      width: 1200,
      height: 896,
      objectPosition: 'object-top',
    },
  },
  {
    id: 'modern-nigerian-bride',
    category: 'weddings',
    categoryLabel: 'Bridal Portraits',
    title: 'Bridal Morning Portraits in Lagos',
    conceptLabel: 'Concept Project',
    editorialNote:
      'Before your guests arrive and the music starts, we take a few calm minutes by the window. You get clean, honest portraits of your dress, your veil and how you felt that morning.',
    leadPhoto: {
      id: 'modern-bride-lead',
      src: modernNigerianBrideImg,
      alt: 'Serene morning portrait of a Nigerian bride in an ivory lace gown and cathedral veil seated beside sunlit curtains holding white bridal roses',
      aspectClass: 'aspect-[3/4]',
      width: 896,
      height: 1200,
      objectPosition: 'object-top',
    },
  },
  {
    id: 'amaka-30th',
    category: 'events',
    categoryLabel: 'Birthdays and Celebrations',
    title: 'Amaka’s 30th Birthday in Port Harcourt',
    conceptLabel: 'Concept Project',
    editorialNote:
      'When you host a milestone dinner, you want to enjoy your friends instead of worrying about cameras. I capture the toasts, the dinner table and the real laughter.',
    leadPhoto: {
      id: 'amaka-30th-lead',
      src: amaka30thToastImg,
      alt: 'Amaka raising a champagne glass in warm candlelight surrounded by cheering friends at her 30th birthday dinner in Port Harcourt',
      aspectClass: 'aspect-[4/3]',
      width: 1200,
      height: 896,
      objectPosition: 'object-top',
    },
    supportingPhotos: [
      {
        id: 'amaka-30th-table',
        src: amaka30thTableImg,
        alt: 'Friends conversing warmly around a candlelit Nigerian birthday dinner table',
        aspectClass: 'aspect-[4/3]',
        width: 1200,
        height: 896,
        objectPosition: 'object-center',
      },
    ],
  },
  {
    id: 'adeyemi-family',
    category: 'portraits',
    categoryLabel: 'Family Photography',
    title: 'The Adeyemi Family, Home Session in Lagos',
    conceptLabel: 'Concept Project',
    editorialNote:
      'Your children do not need to sit still in a studio. I come to your home and photograph your family talking, playing and simply enjoying each other.',
    leadPhoto: {
      id: 'adeyemi-family-lead',
      src: adeyemiFamilyImg,
      alt: 'Warm family portrait of Nigerian parents and their two young children sitting closely together on a sunlit cream linen sofa inside their Lagos home',
      aspectClass: 'aspect-[4/3]',
      width: 1200,
      height: 896,
      objectPosition: 'object-top',
    },
  },
  {
    id: 'milestones-branding',
    category: 'portraits',
    categoryLabel: 'Graduations and Portraits',
    title: 'Graduations, Founders and Personal Portraits in Lagos',
    conceptLabel: 'Concept Photography',
    editorialNote:
      'Whether you are graduating, turning a new age or updating photos for your business, I guide you gently so you feel comfortable and your photographs look natural and true to you.',
    leadPhoto: {
      id: 'portrait-graduation',
      src: nigerianGraduationImg,
      alt: 'Smiling Nigerian woman graduate in black academic gown, mortarboard and green-and-ivory woven aso-oke honour stole holding her scroll outdoors',
      aspectClass: 'aspect-[3/4]',
      width: 896,
      height: 1200,
      objectPosition: 'object-top',
      momentCaption: 'Graduation Portrait',
    },
    supportingPhotos: [
      {
        id: 'portrait-founder',
        src: founderPortraitImg,
        alt: 'Nigerian business owner in tailored olive blazer seated in soft natural window light',
        aspectClass: 'aspect-[3/4]',
        width: 896,
        height: 1200,
        objectPosition: 'object-top',
        momentCaption: 'Business Founder Portrait',
      },
      {
        id: 'portrait-man',
        src: personalPortraitManImg,
        alt: 'Natural-light portrait of a Nigerian man with a crisp fade in a sand linen shirt',
        aspectClass: 'aspect-[3/4]',
        width: 896,
        height: 1200,
        objectPosition: 'object-top',
        momentCaption: 'Studio Portrait',
      },
      {
        id: 'portrait-outdoor',
        src: personalPortraitOutdoorImg,
        alt: 'Outdoor portrait of a smiling Nigerian woman with box braids in sunlit Lagos foliage',
        aspectClass: 'aspect-[3/4]',
        width: 896,
        height: 1200,
        objectPosition: 'object-top',
        momentCaption: 'Outdoor Portrait',
      },
    ],
  },
  {
    id: 'the-lagos-edit',
    category: 'brand',
    categoryLabel: 'Fashion Photography',
    title: 'The Lagos Edit, Nigerian Fashion Lookbook',
    conceptLabel: 'Concept Project',
    editorialNote:
      'Clear lookbook photography that shows your fabric, fit and accessories properly for customers in Nigeria and abroad.',
    leadPhoto: {
      id: 'lagos-edit-lookbook',
      src: lagosFashionEditorialImg,
      alt: 'Nigerian fashion model with sleek box braids in terracotta and cream tailored linen carrying a dark brown handbag across a sunlit Victoria Island terrace',
      aspectClass: 'aspect-[4/3]',
      width: 1200,
      height: 896,
      objectPosition: 'object-top',
      momentCaption: 'Victoria Island Lookbook',
    },
    supportingPhotos: [
      {
        id: 'lagos-edit-accessories',
        src: lagosLeatherBronzeImg,
        alt: 'Handcrafted dark espresso leather bag and hammered bronze earrings styled on sunlit travertine stone',
        aspectClass: 'aspect-[4/3]',
        width: 1200,
        height: 896,
        objectPosition: 'object-center',
        momentCaption: 'Bags and Jewellery',
      },
    ],
  },
  {
    id: 'omalicha-beauty',
    category: 'brand',
    categoryLabel: 'Beauty and Product Photography',
    title: 'Omalicha Beauty, Skincare Campaign in Nigeria',
    conceptLabel: 'Concept Project',
    editorialNote:
      'Clean packaging shots and natural skin portraits made to help Nigerian beauty brands stand out everywhere they sell.',
    leadPhoto: {
      id: 'omalicha-beauty-lead',
      src: omalichaBeautyCampaignImg,
      alt: 'Ọmalicha Radiance Serum bottle and Hydrating Moisture Balm jar styled on honed travertine with raw shea butter',
      aspectClass: 'aspect-[4/3]',
      width: 1200,
      height: 896,
      objectPosition: 'object-center',
      momentCaption: 'Skincare Product Setup',
    },
    supportingPhotos: [
      {
        id: 'omalicha-beauty-model',
        src: omalichaBeautyModelImg,
        alt: 'Radiant dark-skinned Nigerian beauty model holding the Ọmalicha Radiance Serum bottle in warm morning window light',
        aspectClass: 'aspect-[4/3]',
        width: 1200,
        height: 896,
        objectPosition: 'object-top',
        momentCaption: 'Beauty Campaign Portrait',
      },
    ],
  },
  {
    id: 'sunday-table',
    category: 'brand',
    categoryLabel: 'Food and Hospitality',
    title: 'The Sunday Table, Restaurant Photography in Lagos',
    conceptLabel: 'Concept Project',
    editorialNote:
      'Bright, inviting food photography that makes guests want to book a table and order straight away.',
    leadPhoto: {
      id: 'sunday-table-lead',
      src: sundayTableSpreadImg,
      alt: 'Contemporary Lagos restaurant Sunday table with grilled suya skewers, fried yam and pepper sauces on terrazzo',
      aspectClass: 'aspect-[4/3]',
      width: 1200,
      height: 896,
      objectPosition: 'object-center',
    },
    supportingPhotos: [
      {
        id: 'sunday-table-jollof',
        src: sundayTableJollofImg,
        alt: 'Nigerian jollof platter with fried plantain and chilled hibiscus drink beside a sunlit Lagos restaurant window',
        aspectClass: 'aspect-[4/3]',
        width: 1200,
        height: 896,
        objectPosition: 'object-center',
      },
    ],
  },
];

export const SERVICES: ServiceOffering[] = [
  {
    id: 'service-weddings',
    tierLabel: 'Primary Focus',
    title: 'Traditional and White Weddings',
    bookingType: 'Traditional or White Wedding',
    description:
      'I photograph Igbo, Yoruba and all Nigerian traditional weddings, church and civil weddings, and multi-day celebrations. Tell me what you have planned, and I will capture your culture, your family and every moment you care about.',
    imageSrc: igboWeddingCoupleImg,
    imageAlt: 'Nigerian Igbo bride and groom smiling warmly surrounded by applauding family',
    width: 1200,
    height: 896,
    objectPosition: 'object-top',
  },
  {
    id: 'service-bridal-prewedding',
    tierLabel: 'Primary Focus',
    title: 'Pre-Wedding and Bridal Portraits',
    bookingType: 'Pre-Wedding or Bridal Portraits',
    description:
      'Worried about looking stiff in photos? You will not have to guess what to do. I give calm, easy guidance so you feel comfortable in front of the camera.',
    imageSrc: preWeddingCoupleImg,
    imageAlt: 'Nigerian couple laughing happily during an outdoor pre-wedding session in Lagos',
    width: 1200,
    height: 896,
    objectPosition: 'object-top',
  },
  {
    id: 'service-celebrations-family',
    tierLabel: 'Primary Focus',
    title: 'Birthdays, Families and Graduations',
    bookingType: 'Birthday or Milestone Celebration',
    description:
      'From 30th and 50th birthdays to at-home family sessions and graduations, I photograph the milestones you want your family to keep for years.',
    imageSrc: adeyemiFamilyImg,
    imageAlt: 'Warm Nigerian family portrait inside a bright Lagos living room',
    width: 1200,
    height: 896,
    objectPosition: 'object-top',
  },
  {
    id: 'service-brand',
    tierLabel: 'Brand and Commercial Photography',
    title: 'Fashion, Beauty and Brand Work',
    bookingType: 'Fashion, Beauty, Food or Brand Shoot',
    description:
      'Clean, confident photography for Nigerian fashion labels, skincare founders, restaurants and business owners selling locally or internationally.',
    imageSrc: serviceEventsImg,
    imageAlt: 'Nigerian creative guests mingling warmly in a contemporary Lagos space',
    width: 1200,
    height: 896,
    objectPosition: 'object-center',
  },
];

export const PHOTOGRAPHY_TYPE_OPTIONS = [
  'Traditional or White Wedding',
  'Pre-Wedding or Bridal Portraits',
  'Birthday or Milestone Celebration',
  'Family Portraits',
  'Graduation and Personal Portraits',
  'Fashion, Beauty, Food or Brand Shoot',
  'Destination Wedding or Travel Shoot',
  'Other',
] as const;
