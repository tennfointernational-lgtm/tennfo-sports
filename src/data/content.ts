export type Language = 'en' | 'ta';

export type SportCategory = 'all' | 'courts' | 'turf' | 'indoor-track';

export interface BilingualText {
  en: string;
  ta: string;
}

export interface SportFacility {
  id: string;
  index: string;
  category: Exclude<SportCategory, 'all'>;
  categoryLabel: BilingualText;
  title: BilingualText;
  description: BilingualText;
  formOptionValue: string;
  specHighlight: BilingualText;
  dimensions: string;
  image?: string;
  blueprintType?: 'pickleball' | 'cricket' | 'athletics' | 'multisport';
  alt: string;
}

export interface ServiceItem {
  id: string;
  index: string;
  title: BilingualText;
  description: BilingualText;
  featured?: boolean;
}

export interface ProcessStep {
  id: string;
  stepNumber: string;
  title: BilingualText;
  description: BilingualText;
}

export interface TrustItem {
  id: string;
  title: BilingualText;
  subtitle: BilingualText;
}

export const CONTACT_INFO = {
  phoneDisplay: '+91 91590 44291',
  phoneHref: 'tel:+919159044291',
  whatsappNumber: '919159044291',
  websiteDisplay: 'tennfosports.com',
  websiteHref: 'https://tennfosports.com',
  location: {
    en: 'Bengaluru, Karnataka, India',
    ta: 'பெங்களூரு, கர்நாடகா, இந்தியா',
  },
  address: {
    en: 'No. 114/3, Sarjapur Main Road, Kodathi Village Road, Kodathi, Carmelaram Post, Kodathi Dinna,\nBengaluru - 560 035',
    ta: 'எண். 114/3, சர்ஜாபூர் மெயின் ரோடு, கொடத்தி வில்லேஜ் ரோடு, கொடத்தி, கார்மெலாரம் போஸ்ட், கொடத்தி தின்னா,\nபெங்களூரு - 560 035',
  },
} as const;

export const GENERATED_IMAGES = {
  hero: '/src/assets/images/hero_sports_arena_1796256520107.jpg',
  about: '/src/assets/images/about_turnkey_facility_1796256519914.jpg',
  tennis: '/src/assets/images/sport_tennis_court_1796256520408.jpg',
  badminton: '/src/assets/images/sport_badminton_indoor_1796256522861.jpg',
  football: '/src/assets/images/sport_football_turf_1796256523576.jpg',
  basketball: '/src/assets/images/sport_basketball_court_1796256527182.jpg',
} as const;

export const NAV_LINKS: Array<{ id: string; href: string; label: BilingualText }> = [
  { id: 'about', href: '#about', label: { en: 'About', ta: 'எங்களைப் பற்றி' } },
  { id: 'sports', href: '#sports', label: { en: 'Sports', ta: 'விளையாட்டுகள்' } },
  { id: 'services', href: '#services', label: { en: 'Services', ta: 'சேவைகள்' } },
  { id: 'process', href: '#process', label: { en: 'Approach', ta: 'எங்கள் அணுகுமுறை' } },
  { id: 'contact', href: '#contact', label: { en: 'Contact', ta: 'தொடர்பு' } },
];

export const TRUST_PILLARS: TrustItem[] = [
  {
    id: 'end-to-end',
    title: { en: 'End-to-End', ta: 'தொடக்கம் முதல் முடிவு வரை' },
    subtitle: { en: 'Project solutions', ta: 'முழுமையான திட்டத் தீர்வுகள்' },
  },
  {
    id: 'multi-sport',
    title: { en: 'Multi-Sport', ta: 'பல விளையாட்டுகள்' },
    subtitle: { en: 'Facilities & arenas', ta: 'வசதிகள் மற்றும் அரங்குகள்' },
  },
  {
    id: 'one-partner',
    title: { en: 'One Partner', ta: 'ஒரே நம்பகமான கூட்டாளர்' },
    subtitle: { en: 'Design to installation', ta: 'வடிவமைப்பு முதல் நிறுவுதல் வரை' },
  },
  {
    id: 'bengaluru',
    title: { en: 'Bengaluru, India', ta: 'பெங்களூரு, இந்தியா' },
    subtitle: { en: 'Serving projects across India', ta: 'இந்தியா முழுவதும் திட்ட சேவை' },
  },
];

export const ABOUT_CHECKLIST: BilingualText[] = [
  { en: 'Sports facility planning', ta: 'விளையாட்டு வசதி திட்டமிடல்' },
  { en: 'Design & consultancy', ta: 'வடிவமைப்பு மற்றும் ஆலோசனை' },
  { en: 'Construction & installation', ta: 'கட்டுமானம் மற்றும் நிறுவுதல்' },
  { en: 'Renovation & upgrades', ta: 'புதுப்பித்தல் மற்றும் மேம்பாடு' },
];

export const SPORT_FILTERS: Array<{ id: SportCategory; label: BilingualText }> = [
  { id: 'all', label: { en: 'All Facilities', ta: 'அனைத்து வசதிகள்' } },
  { id: 'courts', label: { en: 'Courts', ta: 'மைதானங்கள்' } },
  { id: 'turf', label: { en: 'Turf & Cricket', ta: 'புல்வெளி & கிரிக்கெட்' } },
  { id: 'indoor-track', label: { en: 'Indoor & Track', ta: 'உள் அரங்கம் & தடகளம்' } },
];

export const SPORTS_FACILITIES: SportFacility[] = [
  {
    id: 'tennis',
    index: '01',
    category: 'courts',
    categoryLabel: { en: 'Courts', ta: 'மைதானங்கள்' },
    title: { en: 'Tennis Courts', ta: 'டென்னிஸ் மைதானங்கள்' },
    description: {
      en: 'Court construction, surfacing, fencing and lighting.',
      ta: 'மைதான கட்டுமானம், தரை அமைப்பு, வேலி மற்றும் விளக்குகள்.',
    },
    formOptionValue: 'Tennis',
    specHighlight: {
      en: 'ITF-grade acrylic surfacing · Chain-link fencing · LED floodlights',
      ta: 'அக்ரிலிக் தரை அமைப்பு · வேலி அமைப்பு · LED விளக்குகள்',
    },
    dimensions: '23.77m × 10.97m',
    image: GENERATED_IMAGES.tennis,
    alt: 'Outdoor blue and green acrylic hard tennis court with crisp white lines and perimeter fencing',
  },
  {
    id: 'pickleball',
    index: '02',
    category: 'courts',
    categoryLabel: { en: 'Courts', ta: 'மைதானங்கள்' },
    title: { en: 'Pickleball Courts', ta: 'பிக்கில்பால் மைதானங்கள்' },
    description: {
      en: 'New courts, markings, nets and complete fit-outs.',
      ta: 'புதிய மைதானங்கள், கோடுகள், வலைகள் மற்றும் முழு அமைப்புகள்.',
    },
    formOptionValue: 'Pickleball',
    specHighlight: {
      en: 'Cushioned acrylic finish · Non-volley markings · Competition net posts',
      ta: 'சிறப்பு அக்ரிலிக் தரை · துல்லிய கோடுகள் · போட்டி வலை அமைப்பு',
    },
    dimensions: '13.41m × 6.10m',
    blueprintType: 'pickleball',
    alt: 'Architectural blueprint of a regulation pickleball court layout',
  },
  {
    id: 'badminton',
    index: '03',
    category: 'indoor-track',
    categoryLabel: { en: 'Indoor', ta: 'உள் அரங்கம்' },
    title: { en: 'Badminton Courts', ta: 'பேட்மிண்டன் மைதானங்கள்' },
    description: {
      en: 'Indoor court flooring, layout, lighting and equipment.',
      ta: 'உள் அரங்க தரை, வடிவமைப்பு, விளக்குகள் மற்றும் உபகரணங்கள்.',
    },
    formOptionValue: 'Badminton',
    specHighlight: {
      en: 'BWF-style PVC mat over sprung wood · Anti-glare linear lighting',
      ta: 'PVC மற்றும் மர தரை அமைப்பு · கண் கூசாத உள் அரங்க விளக்குகள்',
    },
    dimensions: '13.40m × 6.10m',
    image: GENERATED_IMAGES.badminton,
    alt: 'Modern indoor badminton hall with green synthetic PVC court flooring and anti-glare overhead lighting',
  },
  {
    id: 'football',
    index: '04',
    category: 'turf',
    categoryLabel: { en: 'Turf', ta: 'செயற்கை புல்வெளி' },
    title: { en: 'Football Turf', ta: 'கால்பந்து செயற்கை புல்வெளி' },
    description: {
      en: 'Artificial turf, base preparation, goals and netting.',
      ta: 'செயற்கை புல்வெளி, அடித்தளப் பணி, கோல்கள் மற்றும் வலைகள்.',
    },
    formOptionValue: 'Football Turf',
    specHighlight: {
      en: 'Sub-base drainage · High-density synthetic turf · Ball-stop netting',
      ta: 'வடிகால் அடித்தளம் · உயர் தர செயற்கை புல்வெளி · பாதுகாப்பு வலைகள்',
    },
    dimensions: '5-a-side to 11-a-side',
    image: GENERATED_IMAGES.football,
    alt: 'Floodlit artificial football turf arena with white boundary markings and goalposts at dusk',
  },
  {
    id: 'basketball',
    index: '05',
    category: 'courts',
    categoryLabel: { en: 'Courts', ta: 'மைதானங்கள்' },
    title: { en: 'Basketball Courts', ta: 'கூடைப்பந்து மைதானங்கள்' },
    description: {
      en: 'Outdoor and indoor courts with sports flooring and hoops.',
      ta: 'வெளிப்புற மற்றும் உள் அரங்க மைதானங்கள், தரை மற்றும் வளையங்கள்.',
    },
    formOptionValue: 'Basketball',
    specHighlight: {
      en: 'Multi-coat acrylic or maple floor · Tempered glass hoop systems',
      ta: 'வெளிப்புற மற்றும் உள் அரங்க தரை · உறுதியான கூடைப்பந்து வளையங்கள்',
    },
    dimensions: '28.00m × 15.00m',
    image: GENERATED_IMAGES.basketball,
    alt: 'Outdoor navy and slate acrylic basketball court with tempered glass hoop backboard',
  },
  {
    id: 'cricket',
    index: '06',
    category: 'turf',
    categoryLabel: { en: 'Cricket', ta: 'கிரிக்கெட்' },
    title: { en: 'Cricket Facilities', ta: 'கிரிக்கெட் வசதிகள்' },
    description: {
      en: 'Practice pitches, nets, turf wickets and training areas.',
      ta: 'பயிற்சி பிட்ச்கள், வலைகள், டர்ஃப் விக்கெட்டுகள் மற்றும் பயிற்சி பகுதிகள்.',
    },
    formOptionValue: 'Cricket',
    specHighlight: {
      en: 'Turf & astro-pitch lanes · Heavy-duty practice cages · Run-up zones',
      ta: 'டர்ஃப் மற்றும் ஆஸ்ட்ரோ பிட்ச்கள் · வலை பயிற்சி கூண்டுகள்',
    },
    dimensions: '20.12m Pitch',
    blueprintType: 'cricket',
    alt: 'Architectural blueprint of cricket practice lanes and pitch dimensions',
  },
  {
    id: 'athletics',
    index: '07',
    category: 'indoor-track',
    categoryLabel: { en: 'Athletics', ta: 'தடகளம்' },
    title: { en: 'Athletics Tracks', ta: 'தடகள ஓடுதளங்கள்' },
    description: {
      en: 'Running tracks and field-event facility development.',
      ta: 'ஓடுதளங்கள் மற்றும் தடகளப் போட்டி வசதிகள் அமைத்தல்.',
    },
    formOptionValue: 'Athletics',
    specHighlight: {
      en: 'Synthetic EPDM / PU track systems · Precision lane markings & curbing',
      ta: 'செயற்கை ஓடுதள அமைப்பு · துல்லிய பாதை கோடுகள் மற்றும் தடகள வசதிகள்',
    },
    dimensions: '200m / 400m Oval',
    blueprintType: 'athletics',
    alt: 'Architectural blueprint of a synthetic multi-lane athletics running track',
  },
  {
    id: 'multisport',
    index: '08',
    category: 'indoor-track',
    categoryLabel: { en: 'Multi-Sport', ta: 'பல்நோக்கு' },
    title: { en: 'Multi-Sport Arenas', ta: 'பல்நோக்கு விளையாட்டு அரங்குகள்' },
    description: {
      en: 'Flexible spaces for volleyball, skating and more.',
      ta: 'வாலிபால், ஸ்கேட்டிங் உள்ளிட்ட பல விளையாட்டுகளுக்கான இடங்கள்.',
    },
    formOptionValue: 'Multi-sport / Other',
    specHighlight: {
      en: 'Convertible multi-line layouts · Durable modular & synthetic surfaces',
      ta: 'பல்வேறு விளையாட்டுகளுக்கான நெகிழ்வான அமைப்புகள் மற்றும் தரைகள்',
    },
    dimensions: 'Custom Footprint',
    blueprintType: 'multisport',
    alt: 'Architectural blueprint of a multi-sport arena integrating overlapping court zones',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'planning',
    index: '01',
    title: { en: 'Planning & Feasibility', ta: 'திட்டமிடல் மற்றும் சாத்தியக்கூறு ஆய்வு' },
    description: {
      en: 'Site review, requirements assessment and project planning.',
      ta: 'தள ஆய்வு, தேவைகள் மதிப்பீடு மற்றும் திட்டமிடல்.',
    },
    featured: true,
  },
  {
    id: 'design',
    index: '02',
    title: { en: 'Design & Consultancy', ta: 'வடிவமைப்பு மற்றும் ஆலோசனை' },
    description: {
      en: 'Sports layouts, specifications and technical guidance.',
      ta: 'விளையாட்டு அமைப்புகள், விவரக்குறிப்புகள் மற்றும் தொழில்நுட்ப வழிகாட்டுதல்.',
    },
    featured: true,
  },
  {
    id: 'turnkey',
    index: '03',
    title: { en: 'Turnkey Construction', ta: 'முழுமையான கட்டுமானம்' },
    description: {
      en: 'Coordinated construction delivery for sports facilities.',
      ta: 'விளையாட்டு வசதிகளுக்கான ஒருங்கிணைந்த கட்டுமானப் பணி.',
    },
  },
  {
    id: 'flooring',
    index: '04',
    title: { en: 'Sports Flooring & Turf', ta: 'விளையாட்டு தரை மற்றும் டர்ஃப்' },
    description: {
      en: 'Surface systems selected for the sport and site conditions.',
      ta: 'விளையாட்டு மற்றும் தளத் தேவைகளுக்கு ஏற்ற தரை அமைப்புகள்.',
    },
  },
  {
    id: 'equipment',
    index: '05',
    title: { en: 'Equipment & Installation', ta: 'உபகரணங்கள் மற்றும் நிறுவுதல்' },
    description: {
      en: 'Supply coordination, installation and project fit-out.',
      ta: 'உபகரண ஒருங்கிணைப்பு, நிறுவுதல் மற்றும் திட்ட நிறைவு அமைப்புகள்.',
    },
  },
  {
    id: 'renovation',
    index: '06',
    title: { en: 'Renovation & Maintenance', ta: 'புதுப்பித்தல் மற்றும் பராமரிப்பு' },
    description: {
      en: 'Upgrades and maintenance planning for existing facilities.',
      ta: 'ஏற்கனவே உள்ள வசதிகளுக்கான மேம்பாடு மற்றும் பராமரிப்பு திட்டமிடல்.',
    },
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    id: 'understand',
    stepNumber: '01',
    title: { en: 'Understand', ta: 'தேவைகளைப் புரிந்துகொள்' },
    description: {
      en: 'Discuss your sport, site, audience and project goals.',
      ta: 'விளையாட்டு, தளம், பயனாளர்கள் மற்றும் திட்ட இலக்குகளைப் பேசுதல்.',
    },
  },
  {
    id: 'plan',
    stepNumber: '02',
    title: { en: 'Plan & Design', ta: 'திட்டமிட்டு வடிவமை' },
    description: {
      en: 'Develop a practical concept, layout and scope.',
      ta: 'நடைமுறை கருத்தாக்கம், அமைப்பு மற்றும் பணிவரம்பை உருவாக்குதல்.',
    },
  },
  {
    id: 'build',
    stepNumber: '03',
    title: { en: 'Build & Install', ta: 'கட்டமைத்து நிறுவு' },
    description: {
      en: 'Coordinate construction, surfaces and equipment installation.',
      ta: 'கட்டுமானம், தரை அமைப்பு மற்றும் உபகரண நிறுவுதலை ஒருங்கிணைத்தல்.',
    },
  },
  {
    id: 'handover',
    stepNumber: '04',
    title: { en: 'Handover', ta: 'ஒப்படை' },
    description: {
      en: 'Review the completed facility and hand it over to the client.',
      ta: 'முடிக்கப்பட்ட வசதியை ஆய்வு செய்து வாடிக்கையாளரிடம் ஒப்படைத்தல்.',
    },
  },
];

export const UI_COPY = {
  header: {
    cta: { en: 'Get a Quote', ta: 'விலைப்புள்ளி பெற' },
    openMenu: { en: 'Open navigation menu', ta: 'வழிசெலுத்தல் மெனுவைத் திற' },
    closeMenu: { en: 'Close navigation menu', ta: 'வழிசெலுத்தல் மெனுவை மூடு' },
  },
  hero: {
    eyebrow: {
      en: 'Complete Sports Infrastructure Solutions',
      ta: 'முழுமையான விளையாட்டு உள்கட்டமைப்பு தீர்வுகள்',
    },
    headlinePrefix: { en: 'Building the ', ta: 'விளையாட்டின் ' },
    headlineAccent: { en: 'Future', ta: 'எதிர்காலத்தை' },
    headlineSuffix: { en: ' of Sports.', ta: ' உருவாக்குகிறோம்.' },
    description: {
      en: 'We specialise in turnkey construction, installation, consulting and design for sports arenas and fields of play across a wide range of sports.',
      ta: 'பலவகையான விளையாட்டுகளுக்கான அரங்குகள் மற்றும் விளையாட்டு மைதானங்களை வடிவமைத்தல், turnkey கட்டுமானம், நிறுவுதல் மற்றும் ஆலோசனை சேவைகளை ஒரே இடத்தில் வழங்குகிறோம்.',
    },
    primaryCta: { en: 'Discuss Your Project', ta: 'உங்கள் திட்டத்தைப் பேசுங்கள்' },
    secondaryCta: { en: 'Explore Facilities', ta: 'விளையாட்டு வசதிகளைப் பார்க்க' },
    highlights: [
      { en: 'Design & Consultancy', ta: 'வடிவமைப்பு மற்றும் ஆலோசனை' },
      { en: 'Turnkey Construction', ta: 'முழுமையான கட்டுமானம்' },
      { en: 'Installation & Delivery', ta: 'நிறுவுதல் மற்றும் ஒப்படைப்பு' },
    ],
  },
  about: {
    kicker: { en: 'Who We Are', ta: 'நாங்கள் யார்' },
    title: {
      en: 'Your Complete Sports Infrastructure Partner',
      ta: 'உங்கள் முழுமையான விளையாட்டு உள்கட்டமைப்பு கூட்டாளர்',
    },
    lead: {
      en: 'TENNFO SPORTS brings together planning, design, construction, installation and consultancy to help clients create high-quality sports environments.',
      ta: 'தரமான விளையாட்டு சூழல்களை உருவாக்க திட்டமிடல், வடிவமைப்பு, கட்டுமானம், நிறுவுதல் மற்றும் ஆலோசனை சேவைகளை TENNFO SPORTS ஒருங்கிணைத்து வழங்குகிறது.',
    },
    body: {
      en: 'From a single court to a multi-sport facility, we work to understand your site, goals and project requirements, then help shape a practical solution from concept through delivery.',
      ta: 'ஒரு தனிப்பட்ட விளையாட்டு மைதானம் முதல் பல விளையாட்டுகள் கொண்ட வளாகம் வரை, உங்கள் இடம், இலக்குகள் மற்றும் திட்டத் தேவைகளைப் புரிந்து கொண்டு, கருத்தாக்கம் முதல் நிறைவு வரை நடைமுறைத் தீர்வுகளை உருவாக்க உதவுகிறோம்.',
    },
    photoCaption: {
      en: 'One team. One vision. Complete sports solutions.',
      ta: 'ஒரே குழு. ஒரே நோக்கம். முழுமையான விளையாட்டு தீர்வுகள்.',
    },
    cta: { en: 'Talk to Our Team', ta: 'எங்கள் குழுவைத் தொடர்புகொள்ளுங்கள்' },
  },
  sports: {
    kicker: { en: 'Sports We Build For', ta: 'நாங்கள் உருவாக்கும் விளையாட்டு வசதிகள்' },
    title: { en: 'Facilities for Every Game', ta: 'ஒவ்வொரு விளையாட்டிற்குமான வசதிகள்' },
    description: {
      en: 'Explore sports surfaces, courts and arenas that can be planned and developed to suit your project.',
      ta: 'உங்கள் திட்டத்திற்கு ஏற்ற விளையாட்டு தரைகள், மைதானங்கள் மற்றும் அரங்குகளைத் திட்டமிட்டு உருவாக்குகிறோம்.',
    },
    enquireAction: { en: 'Enquire about this facility', ta: 'இந்த வசதிக்கு விசாரிக்க' },
  },
  services: {
    kicker: { en: 'What We Do', ta: 'எங்கள் சேவைகள்' },
    title: {
      en: 'From First Sketch to Final Handover',
      ta: 'முதல் வடிவமைப்பு முதல் இறுதி ஒப்படைப்பு வரை',
    },
    description: {
      en: 'A coordinated service approach to help simplify your sports infrastructure project.',
      ta: 'உங்கள் விளையாட்டு உள்கட்டமைப்பு திட்டத்தை எளிதாக்க ஒருங்கிணைந்த சேவை அணுகுமுறை.',
    },
  },
  process: {
    kicker: { en: 'Our Approach', ta: 'எங்கள் அணுகுமுறை' },
    title: {
      en: 'A Clear Path to a Better Playing Experience',
      ta: 'சிறந்த விளையாட்டு அனுபவத்திற்கான தெளிவான செயல்முறை',
    },
    description: {
      en: 'We align each stage with your objectives, site conditions, timeline and budget.',
      ta: 'உங்கள் இலக்குகள், தள நிலை, காலக்கெடு மற்றும் பட்ஜெட்டுக்கு ஏற்ப ஒவ்வொரு கட்டத்தையும் ஒருங்கிணைக்கிறோம்.',
    },
    stepLabel: { en: 'Step', ta: 'கட்டம்' },
  },
  ctaBand: {
    title: {
      en: 'Planning a Sports Facility?',
      ta: 'விளையாட்டு வசதி அமைக்கத் திட்டமிடுகிறீர்களா?',
    },
    description: {
      en: 'Let’s discuss your vision and explore the right solution.',
      ta: 'உங்கள் திட்ட நோக்கத்தைப் பகிர்ந்து சரியான தீர்வைத் தேர்வு செய்வோம்.',
    },
    button: { en: 'Start a Conversation', ta: 'இப்போதே பேசத் தொடங்குங்கள்' },
  },
  contact: {
    kicker: { en: 'Get in Touch', ta: 'தொடர்பு கொள்ளுங்கள்' },
    title: { en: 'Let’s Build Something Great', ta: 'சிறப்பான ஒன்றை உருவாக்குவோம்' },
    description: {
      en: 'Tell us a little about your project. Our team will get in touch to discuss the next steps.',
      ta: 'உங்கள் திட்டத்தைப் பற்றி சுருக்கமாகத் தெரிவியுங்கள். அடுத்த கட்டங்களைப் பேச எங்கள் குழு தொடர்புகொள்ளும்.',
    },
    panelDescription: {
      en: 'Your complete partner for sports arena design, construction, installation and consultancy.',
      ta: 'விளையாட்டு அரங்க வடிவமைப்பு, கட்டுமானம், நிறுவுதல் மற்றும் ஆலோசனைக்கான உங்கள் முழுமையான கூட்டாளர்.',
    },
    phoneLabel: { en: 'Phone / WhatsApp', ta: 'தொலைபேசி / வாட்ஸ்அப்' },
    locationLabel: { en: 'Location', ta: 'இடம்' },
    websiteLabel: { en: 'Website', ta: 'இணையதளம்' },
    formTitle: { en: 'Project Enquiry', ta: 'திட்ட விசாரணை' },
    nameLabel: { en: 'Your Name', ta: 'உங்கள் பெயர்' },
    namePlaceholder: { en: 'Enter your full name', ta: 'உங்கள் முழுப் பெயரை உள்ளிடவும்' },
    phoneFieldLabel: { en: 'Phone Number', ta: 'தொலைபேசி எண்' },
    phonePlaceholder: { en: '+91 98765 43210', ta: '+91 98765 43210' },
    emailLabel: { en: 'Email Address', ta: 'மின்னஞ்சல்' },
    emailPlaceholder: { en: 'you@example.com', ta: 'you@example.com' },
    sportLabel: { en: 'Sport / Facility', ta: 'விளையாட்டு / வசதி' },
    sportPlaceholder: { en: 'Select a facility', ta: 'வசதியைத் தேர்வு செய்க' },
    detailsLabel: { en: 'Project Details', ta: 'திட்ட விவரங்கள்' },
    detailsPlaceholder: {
      en: 'Tell us about your site, location and requirements...',
      ta: 'உங்கள் தளம், இடம் மற்றும் தேவைகளைப் பற்றித் தெரிவியுங்கள்...',
    },
    submitButton: {
      en: 'Prepare WhatsApp Enquiry',
      ta: 'வாட்ஸ்அப் விசாரணையைத் தயார் செய்க',
    },
    privacyNote: {
      en: 'This form prepares a WhatsApp message with your enquiry details. No information is stored on this website.',
      ta: 'இந்த படிவம் உங்கள் விசாரணை விவரங்களுடன் வாட்ஸ்அப் செய்தியைத் தயார் செய்கிறது. இந்த இணையதளத்தில் தகவல்கள் சேமிக்கப்படாது.',
    },
    validationName: {
      en: 'Please enter your name.',
      ta: 'தயவுசெய்து உங்கள் பெயரை உள்ளிடவும்.',
    },
    validationPhone: {
      en: 'Please enter a valid phone number (at least 10 digits).',
      ta: 'தயவுசெய்து சரியான தொலைபேசி எண்ணை உள்ளிடவும் (குறைந்தது 10 இலக்கங்கள்).',
    },
    validationEmail: {
      en: 'Please enter a valid email address or leave this field blank.',
      ta: 'தயவுசெய்து சரியான மின்னஞ்சல் முகவரியை உள்ளிடவும் அல்லது காலியாக விடவும்.',
    },
    readyTitle: {
      en: 'Your enquiry message is ready',
      ta: 'உங்கள் விசாரணை செய்தி தயாராக உள்ளது',
    },
    readySubtitle: {
      en: 'Review your summary below and open WhatsApp to send it directly to our Bengaluru team.',
      ta: 'கீழே உள்ள சுருக்கத்தைச் சரிபார்த்து, எங்கள் பெங்களூரு குழுவிற்கு நேரடியாக அனுப்ப வாட்ஸ்அப்பைத் திறக்கவும்.',
    },
    openWhatsappCta: {
      en: 'Send via WhatsApp',
      ta: 'வாட்ஸ்அப் மூலம் அனுப்புங்கள்',
    },
    copyMessageCta: { en: 'Copy Message', ta: 'செய்தியை நகலெடு' },
    copiedCta: { en: 'Copied', ta: 'நகலெடுக்கப்பட்டது' },
    editDetailsCta: { en: 'Edit Details', ta: 'விவரங்களைத் திருத்து' },
  },
  footer: {
    description: {
      en: 'Building better places to play. Turnkey sports infrastructure — design, construction, installation and consultancy.',
      ta: 'சிறந்த விளையாட்டு இடங்களை உருவாக்குகிறோம். முழுமையான விளையாட்டு உள்கட்டமைப்பு — வடிவமைப்பு, கட்டுமானம், நிறுவுதல் மற்றும் ஆலோசனை.',
    },
    rights: { en: 'All rights reserved.', ta: 'அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.' },
  },
  floatingWhatsapp: {
    label: { en: 'WhatsApp', ta: 'வாட்ஸ்அப்' },
    defaultMessage:
      'Hello TENNFO SPORTS, I would like to discuss a sports infrastructure project.',
  },
} as const;

export const FORM_SPORT_OPTIONS = [
  'Tennis',
  'Pickleball',
  'Badminton',
  'Football Turf',
  'Basketball',
  'Cricket',
  'Athletics',
  'Multi-sport / Other',
] as const;
