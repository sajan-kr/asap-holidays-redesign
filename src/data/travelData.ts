export type TravelStyle = 'COUPLE' | 'FAMILY' | 'FRIENDS' | 'SOLO' | 'SENIORS';
export type RegionType = 'International' | 'Domestic';

export interface DestinationInfo {
  slug: string;
  name: string;
  country: string;
  region: RegionType;
  kicker: string;
  menuTag?: 'TRENDING' | 'HONEYMOON' | 'SEASON' | 'POPULAR' | 'NEW' | 'YATRA';
  tagline: string;
  description: string;
  startingPrice: number;
  idealDuration: string;
  bestTime: string;
  visaSummary: string;
  image: string;
  styles: TravelStyle[];
  highlights: string[];
  attractions: { title: string; detail: string }[];
  placesToVisit: string[];
  experiences: string[];
  foodHighlights: string[];
  adventure?: boolean;
}

export interface ItineraryDay {
  day: number;
  title: string;
  description: string;
  meals: string;
  stay?: string;
}

export interface HolidayPackage {
  id: number;
  slug: string;
  title: string;
  destinationSlug: string;
  destinationName: string;
  region: RegionType;
  nights: number;
  days: number;
  durationLabel: string;
  startingPrice: number;
  priceNote: string;
  who: TravelStyle;
  styles: TravelStyle[];
  exclusive?: boolean;
  isLuxury?: boolean;
  isWeekend?: boolean;
  summary: string;
  image: string;
  gallery: string[];
  cities: string[];
  highlights: string[];
  hotels: { tier: string; sampleHotels: string; note: string }[];
  inclusions: string[];
  exclusions: string[];
  policies: string[];
  hotelMultipliers: {
    threeStar: number;
    fourStar: number;
    fiveStar: number;
  };
  itinerary: ItineraryDay[];
}

export interface CruisePackage {
  id: string;
  name: string;
  cruiseLine: string;
  route: string;
  duration: string;
  departurePort: string;
  startingPrice: number;
  highlights: string[];
  cabins: { tier: string; price: number; perks: string }[];
  image: string;
}

export interface VisaCountry {
  slug: string;
  country: string;
  visaType: string;
  processingTime: string;
  validity: string;
  stayLimit: string;
  startingFee: number;
  entryType: string;
  documents: string[];
  notes: string;
}

export interface BlogArticle {
  slug: string;
  title: string;
  category: string;
  publishedAt: string;
  readTime: string;
  image: string;
  excerpt: string;
  sections: { heading: string; body: string }[];
  destinationSlug?: string;
}

export interface GoogleReview {
  id: string;
  author: string;
  tripTag: string;
  timeAgo: string;
  quote: string;
  initial: string;
  avatarColor: string;
}

export interface TravellerStory {
  id: string;
  name: string;
  trip: string;
  location: string;
  caption: string;
  image: string;
  destinationSlug: string;
}

import imgBali from '../assets/images/hero_bali_coastal_sanctuary_1797427381656.jpg';
import imgKashmir from '../assets/images/dest_kashmir_dal_lake_1797427382858.jpg';
import imgMaldives from '../assets/images/dest_maldives_overwater_villas_1797427382867.jpg';
import imgDubai from '../assets/images/dest_dubai_skyline_twilight_1797427383054.jpg';
import imgEurope from '../assets/images/dest_europe_alpine_town_1797427381441.jpg';
import imgKerala from '../assets/images/dest_kerala_backwaters_1797427383945.jpg';
import imgThailand from '../assets/images/dest_thailand_phuket_krabi_1797428098171.jpg';
import imgSingapore from '../assets/images/dest_singapore_marina_bay_1797428098758.jpg';
import imgLadakh from '../assets/images/dest_ladakh_pangong_lake_1797428097080.jpg';
import imgJapan from '../assets/images/dest_japan_fuji_tokyo_1797428096534.jpg';
import imgVietnam from '../assets/images/dest_vietnam_halong_bay_1797428099941.jpg';
import imgGoa from '../assets/images/dest_goa_beach_sunset_1797428101239.jpg';
import imgAndaman from '../assets/images/dest_andaman_havelock_beach_1797430612859.jpg';
import imgHimachal from '../assets/images/dest_himachal_manali_valleys_1797430614300.jpg';
import imgMalaysia from '../assets/images/dest_malaysia_kuala_lumpur_langkawi_1797430616132.jpg';
import imgAustralia from '../assets/images/dest_australia_sydney_harbour_1797430615852.jpg';
import imgGeorgia from '../assets/images/dest_georgia_kazbegi_mountains_1797430616204.jpg';
import imgAzerbaijan from '../assets/images/dest_azerbaijan_baku_towers_1797430618523.jpg';
import imgNepal from '../assets/images/dest_nepal_pokhara_himalayas_1797430613930.jpg';
import heroVideo from '../assets/videos/asap_hero_travel.mp4';

export const HERO_VIDEO = heroVideo;
export const IMG_BALI = imgBali;
export const IMG_KASHMIR = imgKashmir;
export const IMG_MALDIVES = imgMaldives;
export const IMG_DUBAI = imgDubai;
export const IMG_EUROPE = imgEurope;
export const IMG_KERALA = imgKerala;
export const IMG_THAILAND = imgThailand;
export const IMG_SINGAPORE = imgSingapore;
export const IMG_LADAKH = imgLadakh;
export const IMG_JAPAN = imgJapan;
export const IMG_VIETNAM = imgVietnam;
export const IMG_GOA = imgGoa;
export const IMG_ANDAMAN = imgAndaman;
export const IMG_HIMACHAL = imgHimachal;
export const IMG_MALAYSIA = imgMalaysia;
export const IMG_AUSTRALIA = imgAustralia;
export const IMG_GEORGIA = imgGeorgia;
export const IMG_AZERBAIJAN = imgAzerbaijan;
export const IMG_NEPAL = imgNepal;

export const HERO_IMAGE = IMG_BALI;

export const DESTINATIONS: DestinationInfo[] = [
  {
    slug: 'bali',
    name: 'Bali',
    country: 'Indonesia',
    region: 'International',
    kicker: 'Trending now',
    menuTag: 'TRENDING',
    tagline: 'Private pool villas, Ubud rice terraces & cliffside sunsets',
    description:
      'From Ubud jungle sanctuaries and Tegalalang terraces to Uluwatu cliff temples and Nusa Penida lagoons, Bali pairs romantic private pool villas with warm Balinese hospitality.',
    startingPrice: 34999,
    idealDuration: '5–7 Nights',
    bestTime: 'April to October',
    visaSummary: 'Visa on Arrival available for Indian passport holders',
    image: IMG_BALI,
    styles: ['COUPLE', 'FRIENDS', 'FAMILY'],
    highlights: [
      'Private pool villa stays in Ubud and Seminyak',
      'Nusa Penida West Island fast-boat excursion',
      'Uluwatu Temple sunset & Kecak fire dance',
      'Tegalalang Rice Terrace & Kintamani volcano view',
    ],
    attractions: [
      { title: 'Uluwatu Cliff Temple', detail: 'Dramatic ocean cliff sunset & traditional Kecak fire dance.' },
      { title: 'Nusa Penida West Coast', detail: 'Kelingking T-Rex cliff, Broken Beach & Angel’s Billabong.' },
      { title: 'Tegalalang Rice Terraces', detail: 'Lush emerald valley swings & Luwak coffee tastings.' },
      { title: 'Tanah Lot Sea Temple', detail: 'Iconic offshore Hindu shrine perched on volcanic rock.' },
    ],
    placesToVisit: ['Seminyak', 'Ubud', 'Nusa Penida', 'Uluwatu', 'Kintamani', 'Gili Trawangan'],
    experiences: ['Floating breakfast in Ubud villa', 'Sunset Bounty Dinner Cruise', 'Mount Batur sunrise trek', 'Tanjung Benoa watersports'],
    foodHighlights: ['Nasi Goreng', 'Balinese Satay Lilit', 'Ubud Organic Cafes', 'Jimbaran Seafood Grill'],
  },
  {
    slug: 'maldives',
    name: 'Maldives',
    country: 'Maldives',
    region: 'International',
    kicker: 'Honeymoon favourite',
    menuTag: 'HONEYMOON',
    tagline: 'Overwater villas, coral reefs & turquoise lagoon bliss',
    description:
      'Wake up above crystal-clear Indian Ocean lagoons with seamless speedboat or seaplane transfers, all-inclusive dining plans, and curated sunset dolphin cruises.',
    startingPrice: 59999,
    idealDuration: '3–5 Nights',
    bestTime: 'November to April',
    visaSummary: 'Free 30-day Visa on Arrival for Indian travellers',
    image: IMG_MALDIVES,
    styles: ['COUPLE', 'FAMILY'],
    highlights: [
      'Overwater & beach villa split-stay options',
      'Return speedboat or seaplane airport transfers included',
      'Floating breakfast & candlelit beach dining setups',
      'House reef snorkelling and sunset kayak sessions',
    ],
    attractions: [
      { title: 'North & South Malé Atolls', detail: '20–45 min speedboat resorts with vibrant coral house reefs.' },
      { title: 'Baa Atoll UNESCO Biosphere', detail: 'Manta ray & whale shark snorkelling sanctuaries.' },
    ],
    placesToVisit: ['North Malé Atoll', 'South Malé Atoll', 'Maafushi', 'Baa Atoll'],
    experiences: ['Overwater villa sunrise plunge', 'Sunset dolphin cruise', 'Sandbank picnic', 'Couple spa over lagoon'],
    foodHighlights: ['All-Inclusive Island Buffets', 'Fresh Lagoon Catch', 'Indian & Jain Resort Menus'],
  },
  {
    slug: 'thailand',
    name: 'Thailand',
    country: 'Thailand',
    region: 'International',
    kicker: 'Popular escape',
    menuTag: 'POPULAR',
    tagline: 'Phuket beaches, Krabi limestone cliffs & vibrant Bangkok',
    description:
      'Island-hop across Phi Phi and Maya Bay by speedboat, explore Krabi emerald lagoons, and enjoy riverfront dinner cruises and street markets in Bangkok.',
    startingPrice: 18999,
    idealDuration: '5–7 Nights',
    bestTime: 'November to April',
    visaSummary: 'Visa-exempt / Digital Arrival card entry for Indian passport holders',
    image: IMG_THAILAND,
    styles: ['FRIENDS', 'COUPLE', 'FAMILY'],
    highlights: [
      'Phi Phi Island & Maya Bay speedboat tour with lunch',
      'Krabi 4-Island longtail boat sunset excursion',
      'Chao Phraya Princess dinner cruise in Bangkok',
      'Handpicked beachfront resorts in Patong & Ao Nang',
    ],
    attractions: [
      { title: 'Phi Phi Islands & Maya Bay', detail: 'Crystal turquoise bays framed by vertical limestone cliffs.' },
      { title: 'Krabi 4-Islands & Phra Nang', detail: 'Tup Island sandbar walk and emerald lagoon snorkelling.' },
      { title: 'Bangkok Grand Palace & Wat Arun', detail: 'Golden spires along the Chao Phraya riverfront.' },
    ],
    placesToVisit: ['Phuket', 'Krabi', 'Bangkok', 'Pattaya', 'Koh Samui'],
    experiences: ['Phi Phi speedboat', 'Coral Island Pattaya', 'Safari World Bangkok', 'Ao Nang Night Market'],
    foodHighlights: ['Pad Thai', 'Mango Sticky Rice', 'Tom Yum Soup', 'Indian Restaurants in Phuket & Bangkok'],
  },
  {
    slug: 'dubai',
    name: 'Dubai',
    country: 'UAE',
    region: 'International',
    kicker: 'Instant e-Visa',
    menuTag: 'POPULAR',
    tagline: 'Burj Khalifa views, Marina cruises & golden desert safaris',
    description:
      'A high-energy blend of futuristic architecture, theme parks, luxury shopping, and Arabian desert evenings—ideal for families, couples, and quick 4-night getaways.',
    startingPrice: 19999,
    idealDuration: '4–6 Nights',
    bestTime: 'October to March',
    visaSummary: 'E-Visa processed in 3–4 working days via ASAP Visa Desk',
    image: IMG_DUBAI,
    styles: ['FAMILY', 'COUPLE', 'FRIENDS'],
    highlights: [
      'Burj Khalifa 124th & 125th floor observatory tickets',
      'Premium red-dune desert safari with BBQ dinner',
      'Dubai Marina Dhow dinner cruise & Palm Jumeirah',
      'Abu Dhabi Grand Mosque & Ferrari World day trip',
    ],
    attractions: [
      { title: 'Burj Khalifa & Dubai Fountain', detail: 'World’s tallest tower observation deck & choreographed evening lake show.' },
      { title: 'Museum of the Future', detail: 'Architectural calligraphy landmark exploring 2071.' },
      { title: 'Sheikh Zayed Grand Mosque', detail: 'Stunning white marble sanctuary in Abu Dhabi.' },
    ],
    placesToVisit: ['Downtown Dubai', 'Dubai Marina', 'Palm Jumeirah', 'Abu Dhabi', 'Global Village'],
    experiences: ['4x4 Lahbab Desert Safari', 'Lotus Mega Yacht Cruise', 'Dubai Frame', 'Miracle Garden'],
    foodHighlights: ['Arabic Mezzeh & Shawarma', 'Marina Dhow Buffet', 'Meena Bazaar Indian Dining'],
  },
  {
    slug: 'singapore',
    name: 'Singapore',
    country: 'Singapore',
    region: 'International',
    kicker: 'Family favourite',
    tagline: 'Gardens by the Bay, Sentosa Island & Genting Dream Cruise',
    description:
      'Clean, seamless, and packed with world-class attractions from Universal Studios and Night Safari to luxury ocean voyages aboard Genting Dream.',
    startingPrice: 44999,
    idealDuration: '4–6 Nights',
    bestTime: 'Year-round destination',
    visaSummary: 'Authorised Singapore e-Visa processed in 4–5 working days',
    image: IMG_SINGAPORE,
    styles: ['FAMILY', 'COUPLE', 'SENIORS'],
    highlights: [
      'Universal Studios Singapore & S.E.A. Aquarium',
      'Gardens by the Bay Flower Dome & Cloud Forest',
      'Night Safari tram experience at Mandai Wildlife',
      'Optional 2N or 3N Genting Dream Cruise sailings',
    ],
    attractions: [
      { title: 'Gardens by the Bay', detail: 'Supertree Grove light show, Cloud Forest waterfall & Flower Dome.' },
      { title: 'Sentosa Island & Universal Studios', detail: 'Cable car rides, Wings of Time, and world-class theme park.' },
    ],
    placesToVisit: ['Marina Bay', 'Sentosa Island', 'Orchard Road', 'Little India', 'Jewel Changi'],
    experiences: ['Genting Dream 2N/3N Cruise', 'Night Safari Tram', 'Singapore Flyer', 'River Wonder'],
    foodHighlights: ['Little India Pure Veg', 'Maxwell Hawker Centre', 'Marina Waterfront Dining'],
  },
  {
    slug: 'europe',
    name: 'Europe',
    country: 'Multi-Country',
    region: 'International',
    kicker: 'Bucket list',
    tagline: 'Parisian boulevards, Swiss Alps & Italian heritage',
    description:
      'Custom multi-country rail and guided itineraries linking Paris, Lucerne, Interlaken, Venice, Florence, and Rome—with full Schengen visa documentation support.',
    startingPrice: 149990,
    idealDuration: '8–12 Nights',
    bestTime: 'April to September',
    visaSummary: 'Schengen Visa assistance with end-to-end VFS file preparation',
    image: IMG_EUROPE,
    styles: ['COUPLE', 'FAMILY', 'SENIORS'],
    highlights: [
      'Eiffel Tower Summit & Seine River evening cruise',
      'Mt. Titlis Cliff Walk & Jungfraujoch excursion',
      'High-speed Eurostar & Eurail city transfers',
      'Colosseum, Vatican Museums & Venetian gondola ride',
    ],
    attractions: [
      { title: 'Mt. Titlis & Jungfraujoch', detail: 'Revolving Rotair cable cars above eternal Swiss glaciers.' },
      { title: 'Eiffel Tower & Louvre', detail: 'Parisian monuments and Seine river cruises.' },
      { title: 'Rome Colosseum & Venice Canals', detail: 'Classical Italian plazas, gondolas, and Tuscany hills.' },
    ],
    placesToVisit: ['Paris', 'Lucerne', 'Interlaken', 'Venice', 'Florence', 'Rome'],
    experiences: ['Scenic Swiss GoldenPass train', 'Venice Gondola ride', 'Disneyland Paris', 'Vatican tour'],
    foodHighlights: ['Swiss Fondue', 'Italian Gelato & Wood-fired Pizza', 'Parisian Patisseries'],
  },
  {
    slug: 'japan',
    name: 'Japan',
    country: 'Japan',
    region: 'International',
    kicker: 'New',
    menuTag: 'NEW',
    tagline: 'Tokyo neon districts, Mt. Fuji views & Kyoto shrines',
    description:
      'Ride the Shinkansen bullet train between ultramodern Tokyo, scenic Hakone near Mt. Fuji, historic Kyoto temples, and lively Osaka food quarters.',
    startingPrice: 138500,
    idealDuration: '7–9 Nights',
    bestTime: 'March–May (Sakura) & Oct–Nov (Autumn)',
    visaSummary: 'Japan Tourist Sticker Visa assisted end-to-end',
    image: IMG_JAPAN,
    adventure: true,
    styles: ['COUPLE', 'FAMILY', 'SOLO'],
    highlights: [
      'Mt. Fuji 5th Station & Lake Ashi cruise',
      'Tokyo to Kyoto Shinkansen bullet train ride',
      'Arashiyama Bamboo Grove & Fushimi Inari Shrine',
      'Nara Deer Park & Osaka Dotonbori walking tour',
    ],
    attractions: [
      { title: 'Mt. Fuji & Chureito Pagoda', detail: 'Iconic snow-capped volcano framing five-story pagodas.' },
      { title: 'Kyoto Fushimi Inari & Arashiyama', detail: 'Thousands of vermilion torii gates and bamboo groves.' },
    ],
    placesToVisit: ['Tokyo', 'Hakone', 'Kyoto', 'Nara', 'Osaka'],
    experiences: ['Shinkansen Bullet Train', 'teamLab Planets Tokyo', 'Tea Ceremony in Kyoto'],
    foodHighlights: ['Ramen & Matcha Sweets', 'Tempura', 'Osaka Street Food'],
  },
  {
    slug: 'vietnam',
    name: 'Vietnam',
    country: 'Vietnam',
    region: 'International',
    kicker: 'Great value',
    tagline: 'Ha Long Bay cruises, Golden Bridge & Hoi An lanterns',
    description:
      'One of Asia’s best-value cultural escapes featuring limestone bay overnight cruises, Ba Na Hills Golden Bridge, lantern-lit Hoi An, and Cu Chi Tunnels.',
    startingPrice: 36900,
    idealDuration: '6–8 Nights',
    bestTime: 'February to April & August to October',
    visaSummary: 'Vietnam E-Visa issued in 3–5 working days',
    image: IMG_VIETNAM,
    styles: ['COUPLE', 'FRIENDS', 'FAMILY'],
    highlights: [
      'Overnight luxury cruise in Ha Long Bay',
      'Da Nang Ba Na Hills & Golden Hands Bridge',
      'Hoi An ancient town & coconut basket boat ride',
      'Hanoi Old Quarter & Mekong Delta boat excursion',
    ],
    attractions: [
      { title: 'Ha Long Bay UNESCO Cruise', detail: 'Overnight luxury junk boats amid emerald limestone karsts.' },
      { title: 'Golden Bridge, Ba Na Hills', detail: 'Giant stone hands cradling a scenic mountain skywalk.' },
    ],
    placesToVisit: ['Hanoi', 'Ha Long Bay', 'Da Nang', 'Hoi An', 'Ho Chi Minh City', 'Phu Quoc'],
    experiences: ['Ha Long kayaking', 'Hoi An lantern river boat', 'Cu Chi Tunnels'],
    foodHighlights: ['Vietnamese Egg Coffee', 'Pho & Banh Mi', 'Indian Dining in Hanoi & Da Nang'],
  },
  {
    slug: 'malaysia',
    name: 'Malaysia',
    country: 'Malaysia',
    region: 'International',
    kicker: 'Family & Value',
    tagline: 'Petronas Towers, Genting Highlands & Langkawi beaches',
    description:
      'Combine cosmopolitan Kuala Lumpur, cool mountain cable cars at Genting Highlands, and duty-free tropical island resorts in Langkawi.',
    startingPrice: 24999,
    idealDuration: '4–6 Nights',
    bestTime: 'Year-round destination',
    visaSummary: 'Visa-free entry with MDAC digital arrival card',
    image: IMG_MALAYSIA,
    styles: ['FAMILY', 'COUPLE', 'FRIENDS'],
    highlights: [
      'Petronas Twin Towers skybridge & KL Tower views',
      'Genting Highlands Skyway cable car & Batu Caves',
      'Langkawi SkyCab, SkyBridge & island hopping',
    ],
    attractions: [
      { title: 'Langkawi SkyBridge', detail: 'Curved suspension bridge high above tropical rainforest.' },
      { title: 'Batu Caves & Genting Highlands', detail: 'Rainbow steps & highland entertainment resort.' },
    ],
    placesToVisit: ['Kuala Lumpur', 'Genting Highlands', 'Langkawi', 'Penang'],
    experiences: ['Mangrove boat tour Langkawi', 'Sunway Lagoon Theme Park', 'KL Night Tour'],
    foodHighlights: ['Jalan Alor Night Market', 'Brickfields Indian Cuisine', 'Nasi Lemak'],
  },
  {
    slug: 'kashmir',
    name: 'Kashmir',
    country: 'India',
    region: 'Domestic',
    kicker: 'In season',
    menuTag: 'SEASON',
    tagline: 'Dal Lake shikaras, Gulmarg gondolas & saffron valleys',
    description:
      'Experience timeless Kashmir across Srinagar heritage houseboats, snow-dusted Gulmarg meadows, Betaab Valley in Pahalgam, and the glacial streams of Sonamarg.',
    startingPrice: 13164,
    idealDuration: '5–8 Nights',
    bestTime: 'March to October & Dec–Feb for snow',
    visaSummary: 'Domestic travel · No visa required',
    image: IMG_KASHMIR,
    styles: ['FAMILY', 'COUPLE', 'SENIORS'],
    highlights: [
      'Sunset Shikara ride across Dal Lake & Mughal Gardens',
      'Gulmarg Gondola Phase 1 & 2 cable car ride',
      'Pahalgam Aru, Betaab & Chandanwari valleys',
      'Handpicked heritage houseboats and valley resorts',
    ],
    attractions: [
      { title: 'Dal Lake & Mughal Gardens', detail: 'Cedarwood houseboats, Shalimar Bagh, and sunset shikaras.' },
      { title: 'Gulmarg Gondola Phase 2', detail: 'One of the world’s highest cable cars reaching 13,780 ft.' },
      { title: 'Pahalgam Betaab & Aru Valley', detail: 'Pine meadows and glacial Lidder river trails.' },
    ],
    placesToVisit: ['Srinagar', 'Gulmarg', 'Pahalgam', 'Sonamarg', 'Yusmarg', 'Doodhpathri'],
    experiences: ['Houseboat stay', 'Gondola Phase 1 & 2', 'Pahalgam pony trail', 'Saffron shopping'],
    foodHighlights: ['Kashmiri Kahwa & Noon Chai', 'Wazwan Feast', 'Vegetarian North Indian Resort Buffets'],
  },
  {
    slug: 'kerala',
    name: 'Kerala',
    country: 'India',
    region: 'Domestic',
    kicker: 'In season',
    menuTag: 'SEASON',
    tagline: 'Munnar tea estates, Thekkady wildlife & Alleppey houseboats',
    description:
      'Unwind across misty Western Ghats plantations, spice gardens, and overnight luxury houseboats gliding through calm palm-fringed Kerala backwaters.',
    startingPrice: 15800,
    idealDuration: '4–6 Nights',
    bestTime: 'September to March',
    visaSummary: 'Domestic travel · No visa required',
    image: IMG_KERALA,
    styles: ['FAMILY', 'COUPLE', 'SENIORS'],
    highlights: [
      'Private AC deluxe houseboat stay with all Kerala meals',
      'Munnar Eravikulam National Park & tea museum visit',
      'Periyar Lake boat safari in Thekkady',
      'Kovalam & Varkala cliff-beach extensions',
    ],
    attractions: [
      { title: 'Alleppey Backwater Houseboats', detail: 'Private floating suites cruising emerald coconut canals.' },
      { title: 'Munnar Tea Estates', detail: 'Rolling green hills, Eravikulam Park & Echo Point.' },
    ],
    placesToVisit: ['Munnar', 'Thekkady', 'Alleppey', 'Kumarakom', 'Fort Kochi', 'Kovalam'],
    experiences: ['Private houseboat overnight', 'Kathakali & Kalaripayattu show', 'Spice plantation walk'],
    foodHighlights: ['Appam & Stew', 'Karimeen Pollichathu', 'Traditional Sadya Feast'],
  },
  {
    slug: 'ladakh',
    name: 'Ladakh',
    country: 'India',
    region: 'Domestic',
    kicker: 'Adventure',
    tagline: 'Pangong Lake, Nubra Valley dunes & Khardung La passes',
    description:
      'Journey through stark Himalayan monasteries, double-humped camel dunes at Hunder, and the ever-changing blues of Pangong Tso via private SUV or Royal Enfield.',
    startingPrice: 21188,
    idealDuration: '5–7 Nights',
    bestTime: 'May to September',
    visaSummary: 'Inner Line Permits arranged by ASAP Holidays team',
    image: IMG_LADAKH,
    adventure: true,
    styles: ['FRIENDS', 'SOLO', 'COUPLE'],
    highlights: [
      'Cross Khardung La (17,582 ft) into Nubra Valley',
      'Overnight glamping near Pangong Tso lakefront',
      'Thiksey Monastery, Magnetic Hill & Hall of Fame',
      'Oxygen-supported SUVs or guided Himalayan bike batches',
    ],
    attractions: [
      { title: 'Pangong Tso Lake', detail: 'High-altitude sapphire lake changing shades through the day.' },
      { title: 'Nubra Valley & Hunder Dunes', detail: 'Silver sand dunes and Bactrian double-humped camels.' },
    ],
    placesToVisit: ['Leh', 'Nubra Valley', 'Turtuk', 'Pangong Lake', 'Hanle', 'Umling La'],
    experiences: ['Khardung La crossing', 'Royal Enfield bike expedition', 'Hanle stargazing'],
    foodHighlights: ['Ladakhi Thukpa & Momos', 'Apricot Jam', 'Hot Butter Tea & Camp Buffets'],
  },
  {
    slug: 'goa',
    name: 'Goa',
    country: 'India',
    region: 'Domestic',
    kicker: 'Friends & Beach',
    tagline: 'Golden coastlines, Portuguese heritage & sunset beach cafes',
    description:
      'From lively North Goa beach clubs and Fort Aguada sunsets to quiet South Goa luxury resorts and Old Goa heritage churches.',
    startingPrice: 9999,
    idealDuration: '3–5 Nights',
    bestTime: 'October to March',
    visaSummary: 'Domestic travel · No visa required',
    image: IMG_GOA,
    styles: ['FRIENDS', 'COUPLE', 'FAMILY'],
    highlights: [
      'North & South Goa curated beach resort stays',
      'Dudhsagar Falls jeep & spice plantation day tour',
      'Mandovi River sunset cruise & Fort Aguada',
    ],
    attractions: [
      { title: 'Baga, Calangute & Vagator', detail: 'Watersports, cliff cafes, and vibrant evening scene.' },
      { title: 'Old Goa Basilica & Fontainhas', detail: 'UNESCO heritage churches and pastel Latin Quarters.' },
    ],
    placesToVisit: ['Calangute', 'Candolim', 'Anjuna', 'Palolem', 'Old Goa'],
    experiences: ['Mandovi sunset cruise', 'Dudhsagar jeep safari', 'Parasailing & scuba at Grande Island'],
    foodHighlights: ['Goan Fish Curry', 'Bebinca', 'Beach Shack Grills'],
  },
  {
    slug: 'andaman',
    name: 'Andaman',
    country: 'India',
    region: 'Domestic',
    kicker: 'Island escape',
    tagline: 'Radhanagar Beach, Havelock corals & Neil Island lagoons',
    description:
      'Pristine turquoise waters, vibrant scuba and sea-walk reefs, and historic Cellular Jail light-and-sound evenings without needing a passport.',
    startingPrice: 22900,
    idealDuration: '5–6 Nights',
    bestTime: 'October to May',
    visaSummary: 'Domestic travel · No visa required',
    image: IMG_ANDAMAN,
    styles: ['COUPLE', 'FAMILY', 'SENIORS'],
    highlights: [
      'Private Makruzz/Nautika ferry transfers between islands',
      'Radhanagar Beach sunset & Elephant Beach water sports',
      'Neil Island Natural Bridge & Bharatpur Beach',
      'Port Blair Cellular Jail & Ross Island heritage tour',
    ],
    attractions: [
      { title: 'Radhanagar Beach (Havelock)', detail: 'Voted among Asia’s finest white-sand sunset beaches.' },
      { title: 'Cellular Jail & Ross Island', detail: 'Moving heritage sound-and-light tribute in Port Blair.' },
    ],
    placesToVisit: ['Port Blair', 'Havelock Island', 'Neil Island', 'Baratang'],
    experiences: ['Elephant Beach sea walk', 'Scuba diving at Nemo Reef', 'Bioluminescent kayaking'],
    foodHighlights: ['Fresh Andaman Grills', 'Coastal South & North Indian Resort Dining'],
  },
  {
    slug: 'himachal',
    name: 'Himachal',
    country: 'India',
    region: 'Domestic',
    kicker: 'Mountain escape',
    tagline: 'Shimla ridges, Manali snow valleys & Dharamshala hills',
    description:
      'Private cab and Volvo circuits through pine-covered Shimla, Solang Valley, Atal Tunnel, Kasol, and McLeodganj tea hills.',
    startingPrice: 12499,
    idealDuration: '4–7 Nights',
    bestTime: 'March to June & Oct to Feb',
    visaSummary: 'Domestic travel · No visa required',
    image: IMG_HIMACHAL,
    styles: ['FAMILY', 'COUPLE', 'FRIENDS'],
    highlights: [
      'Atal Tunnel & Sissu snow valley excursion',
      'Shimla Mall Road, Kufri & Jakhoo viewpoint',
      'Private sanitized Innova/Dzire from Delhi or Chandigarh',
    ],
    attractions: [
      { title: 'Solang Valley & Atal Tunnel', detail: 'Paragliding, snow biking, and Lahaul valley vistas.' },
      { title: 'Bir Billing & McLeodganj', detail: 'Asia’s premier paragliding site and Tibetan monasteries.' },
    ],
    placesToVisit: ['Shimla', 'Manali', 'Dharamshala', 'Dalhousie', 'Bir Billing', 'Spiti'],
    experiences: ['Tandem paragliding in Bir', 'Toy Train Kalka–Shimla', 'River rafting in Kullu'],
    foodHighlights: ['Himachali Dham', 'Old Manali Riverside Cafes', 'Tibetan Momos'],
  },
  {
    slug: 'georgia',
    name: 'Georgia',
    country: 'Georgia',
    region: 'International',
    kicker: 'Caucasus gem',
    tagline: 'Tbilisi old town, Kazbegi snow peaks & Kakheti wine valleys',
    description:
      'Dramatic Greater Caucasus mountain passes, cobblestone Tbilisi balconies, and rich hospitality just a short direct flight from India.',
    startingPrice: 39990,
    idealDuration: '5–7 Nights',
    bestTime: 'April to November',
    visaSummary: 'Georgia E-Visa or visa-exempt with valid US/UK/Schengen visa',
    image: IMG_GEORGIA,
    adventure: true,
    styles: ['COUPLE', 'FRIENDS', 'SOLO'],
    highlights: [
      'Kazbegi Gergeti Trinity Church 4x4 ascent',
      'Gudauri mountain ski/cable car viewpoint',
      'Tbilisi Sulphur Baths & Narikala Fortress cable car',
    ],
    attractions: [
      { title: 'Kazbegi & Ananuri Fortress', detail: 'Scenic Georgian Military Highway into snow peaks.' },
    ],
    placesToVisit: ['Tbilisi', 'Kazbegi', 'Gudauri', 'Kakheti', 'Batumi'],
    experiences: ['4x4 Mountain drive', 'Tbilisi cable car', 'Wine valley tour'],
    foodHighlights: ['Khachapuri Cheese Bread', 'Khinkali', 'Indian & Continental Options'],
  },
  {
    slug: 'azerbaijan',
    name: 'Azerbaijan',
    country: 'Azerbaijan',
    region: 'International',
    kicker: 'Land of fire',
    tagline: 'Baku Flame Towers, Old City & Shahdag snow mountains',
    description:
      'Caspian Sea boulevards, UNESCO-listed Icherisheher Old City, Gabala cable cars, and instant 3-day ASAN e-Visa processing.',
    startingPrice: 30100,
    idealDuration: '4–6 Nights',
    bestTime: 'April to October & Dec–Feb for snow',
    visaSummary: 'Fast ASAN E-Visa issued in 3 working days',
    image: IMG_AZERBAIJAN,
    adventure: true,
    styles: ['FRIENDS', 'COUPLE', 'FAMILY'],
    highlights: [
      'Baku Flame Towers, Heydar Aliyev Center & Caspian Boulevard',
      'Absheron Peninsula Ateshgah Fire Temple & Yanar Dag',
      'Gabala Tufandag Mountain Resort cable cars',
    ],
    attractions: [
      { title: 'Icherisheher & Flame Towers', detail: 'Medieval walled old city contrasting futuristic glass towers.' },
    ],
    placesToVisit: ['Baku', 'Gabala', 'Shahdag', 'Gobustan'],
    experiences: ['Gabala Cable Car', 'Mud Volcanoes 4x4 tour', 'Baku Nizami Street walk'],
    foodHighlights: ['Azerbaijani Plov', 'Pomegranate Juices', 'Indian Restaurants in Baku'],
  },
  {
    slug: 'australia',
    name: 'Australia',
    country: 'Australia',
    region: 'International',
    kicker: 'New',
    menuTag: 'NEW',
    tagline: 'Sydney Harbour, Great Barrier Reef & Gold Coast',
    description:
      'Grand 12-night Down Under journey covering Melbourne Great Ocean Road, Cairns Great Barrier Reef cruise, Gold Coast theme parks, and Sydney Opera House.',
    startingPrice: 139999,
    idealDuration: '10–13 Nights',
    bestTime: 'September to April',
    visaSummary: 'Australian Subclass 600 Tourist E-Visa assisted',
    image: IMG_AUSTRALIA,
    adventure: true,
    styles: ['FAMILY', 'COUPLE'],
    highlights: [
      'Sydney Opera House tour & Harbour Showboat Dinner Cruise',
      'Great Barrier Reef Outer Reef Pontoon from Cairns',
      'Great Ocean Road Twelve Apostles & Phillip Island',
    ],
    attractions: [
      { title: 'Sydney Harbour & Bondi', detail: 'Opera House, Harbour Bridge & scenic coastal walk.' },
    ],
    placesToVisit: ['Sydney', 'Melbourne', 'Cairns', 'Gold Coast'],
    experiences: ['Reef snorkelling', 'Movie World Gold Coast', 'Blue Mountains Scenic World'],
    foodHighlights: ['Melbourne Coffee Culture', 'Harbourfront Dining'],
  },
  {
    slug: 'nepal',
    name: 'Nepal',
    country: 'Nepal',
    region: 'International',
    kicker: 'Himalayan neighbour',
    tagline: 'Kathmandu shrines, Pokhara lakes & Annapurna sunrises',
    description:
      'Effortless passport/Voter-ID travel from India featuring Pashupatinath Darshan, Phewa Lake boating in Pokhara, and Sarangkot Himalayan sunrises.',
    startingPrice: 16042,
    idealDuration: '4–6 Nights',
    bestTime: 'September to May',
    visaSummary: 'No visa required for Indian citizens',
    image: IMG_NEPAL,
    adventure: true,
    styles: ['FAMILY', 'SENIORS', 'FRIENDS'],
    highlights: [
      'Kathmandu Pashupatinath, Swayambhunath & Boudhanath',
      'Pokhara Sarangkot sunrise & Phewa Lake boating',
      'Optional Everest Mountain Flight & Chitwan jungle safari',
    ],
    attractions: [
      { title: 'Pokhara & Sarangkot', detail: 'Mirror reflections of Annapurna peaks on Phewa Lake.' },
    ],
    placesToVisit: ['Kathmandu', 'Pokhara', 'Chitwan', 'Nagarkot'],
    experiences: ['Everest scenic flight', 'Pokhara ultralight / paragliding', 'Chitwan elephant/jeep safari'],
    foodHighlights: ['Nepalese Thakali Thali', 'Momos', 'Lakeside Cafes'],
  },
];

export const PACKAGES: HolidayPackage[] = [
  {
    id: 674,
    slug: 'best-kashmir-holiday-package-8n-9d',
    title: 'Best Kashmir Holiday Package 8N 9D',
    destinationSlug: 'kashmir',
    destinationName: 'Kashmir',
    region: 'Domestic',
    nights: 8,
    days: 9,
    durationLabel: '8N / 9D',
    startingPrice: 34999,
    priceNote: 'per person on twin sharing',
    who: 'FAMILY',
    styles: ['FAMILY', 'COUPLE', 'SENIORS'],
    exclusive: true,
    summary:
      'Complete Kashmir circuit covering Srinagar Dal Lake houseboats, Sonamarg glaciers, Gulmarg Gondola rides, Pahalgam alpine valleys, and Yusmarg meadows.',
    image: IMG_KASHMIR,
    gallery: [IMG_KASHMIR, IMG_LADAKH, IMG_EUROPE],
    cities: ['Srinagar', 'Sonamarg', 'Gulmarg', 'Pahalgam', 'Yusmarg'],
    highlights: [
      '1 Night heritage Dal Lake Houseboat + 7 Nights curated resorts',
      '1-Hour private Shikara ride on Dal Lake at sunset',
      'Day trips to Sonamarg Thajiwas Glacier & Yusmarg meadows',
      'Private AC Innova/Sedan for entire airport-to-airport itinerary',
    ],
    hotels: [
      { tier: '3-Star Comfort', sampleHotels: 'Hotel Comrade Inn / Similar + Deluxe Houseboat', note: 'Clean verified stays with breakfast & dinner' },
      { tier: '4-Star Deluxe', sampleHotels: 'Fortune Resort Heevan / Pine Spring / Similar', note: 'Heated valley resorts & premium houseboats' },
      { tier: '5-Star Luxury', sampleHotels: 'Taj Dal View / Khyber Himalayan Resort / Similar', note: 'Iconic mountain luxury properties' },
    ],
    inclusions: [
      '8 Nights accommodation in verified hotels and 1 night deluxe houseboat',
      'Daily breakfast and dinner (MAP meal plan)',
      'Private sanitized cab with experienced local Kashmir driver',
      'Complimentary 1-hour Shikara ride on Dal Lake',
      'All toll taxes, parking fees, and driver allowances',
    ],
    exclusions: [
      'Airfare / train tickets (can be bundled on request)',
      'Gulmarg Gondola tickets & pony rides in Pahalgam/Sonamarg',
      'Local union cabs for Aru, Betaab & Chandanwari valleys',
      'Personal expenses, lunch, and 5% GST',
    ],
    policies: [
      'Reserve with ₹5,000 booking token; balance 15 days prior to check-in.',
      'Free date modification up to 14 days before departure (subject to season diff).',
    ],
    hotelMultipliers: { threeStar: 1, fourStar: 1.32, fiveStar: 1.85 },
    itinerary: [
      { day: 1, title: 'Arrival in Srinagar & Dal Lake Shikara Ride', description: 'Meet our representative at Srinagar Airport and transfer to your deluxe houseboat on Dal Lake. Enjoy Kahwa tea and a 1-hour sunset Shikara ride.', meals: 'Dinner', stay: 'Srinagar Houseboat' },
      { day: 2, title: 'Srinagar Mughal Gardens & Heritage Walk', description: 'Visit Nishat Bagh, Shalimar Bagh, Chashme Shahi, and Shankaracharya Temple overlooking Dal Lake.', meals: 'Breakfast & Dinner', stay: 'Srinagar Hotel' },
      { day: 3, title: 'Sonamarg Meadow of Gold Excursion', description: 'Full-day drive along Sindh River to Sonamarg and Thajiwas Glacier trails.', meals: 'Breakfast & Dinner', stay: 'Srinagar Hotel' },
      { day: 4, title: 'Srinagar to Gulmarg & Gondola Cable Car', description: 'Drive through pine forests to Gulmarg (8,690 ft) and ride the Gulmarg Gondola to Kongdoori & Apharwat.', meals: 'Breakfast & Dinner', stay: 'Gulmarg Resort' },
      { day: 5, title: 'Gulmarg to Pahalgam via Saffron Fields', description: 'Journey south to Pahalgam stopping at Pampore saffron fields and Awantipora ruins.', meals: 'Breakfast & Dinner', stay: 'Pahalgam Resort' },
      { day: 6, title: 'Pahalgam: Aru, Betaab & Chandanwari Valleys', description: 'Explore Betaab Valley, Aru meadows, and Lidder river trails.', meals: 'Breakfast & Dinner', stay: 'Pahalgam Resort' },
      { day: 7, title: 'Baisaran Meadow & Return to Srinagar', description: 'Morning walk at Baisaran before driving back to Srinagar.', meals: 'Breakfast & Dinner', stay: 'Srinagar Hotel' },
      { day: 8, title: 'Yusmarg Hidden Alpine Meadow Excursion', description: 'Offbeat day trip to Yusmarg spruce forests and Doodhganga river.', meals: 'Breakfast & Dinner', stay: 'Srinagar Hotel' },
      { day: 9, title: 'Departure from Srinagar', description: 'Breakfast and private drop to Srinagar Airport.', meals: 'Breakfast' },
    ],
  },
  {
    id: 606,
    slug: 'centara-ras-fushi-maldives-3-nights-of-island-bliss',
    title: 'Centara Ras Fushi Maldives – 3 Nights of Island Bliss',
    destinationSlug: 'maldives',
    destinationName: 'Maldives',
    region: 'International',
    nights: 3,
    days: 4,
    durationLabel: '3N / 4D',
    startingPrice: 64000,
    priceNote: 'per person on twin sharing',
    who: 'COUPLE',
    styles: ['COUPLE'],
    exclusive: true,
    summary:
      'Adults-only 4-star superior resort in North Malé Atoll featuring lagoon overwater villas, speed boat transfers, and half-board or all-inclusive dining.',
    image: IMG_MALDIVES,
    gallery: [IMG_MALDIVES, IMG_BALI, IMG_THAILAND],
    cities: ['North Malé Atoll'],
    highlights: [
      '3 Nights in Ocean Front Beach Villa or Deluxe Water Villa',
      'Return shared speedboat transfer (20 mins from Velana Airport)',
      'Complimentary non-motorised watersports & snorkelling gear',
      'Honeymoon sparkling beverage & bed decoration for couples',
    ],
    hotels: [
      { tier: '3-Star Comfort', sampleHotels: 'Ocean Front Beach Villa (Centara Ras Fushi)', note: 'Direct white-sand lagoon frontage' },
      { tier: '4-Star Deluxe', sampleHotels: 'Deluxe Overwater Villa (Centara Ras Fushi)', note: 'Private lagoon ladder & sundeck' },
      { tier: '5-Star Luxury', sampleHotels: 'Deluxe Sunset Overwater Pool Villa', note: 'Private plunge pool & All-Inclusive Plus' },
    ],
    inclusions: [
      '3 Nights stay at Centara Ras Fushi Resort & Spa (Adults-Only)',
      'Half Board / All-Inclusive meal upgrade options',
      'Return speedboat transfers from Malé International Airport',
      'Maldives Green Tax & resort service charges included',
    ],
    exclusions: [
      'International airfare to Malé',
      'Spa treatments and motorised jet-ski/parasailing excursions',
      'Travel insurance & applicable TCS',
    ],
    policies: [
      'Valid passport (6+ months) required; free 30-day Visa on Arrival for Indians.',
      'Booking deposit of ₹5,000 holds quote priority with our Maldives desk.',
    ],
    hotelMultipliers: { threeStar: 0.94, fourStar: 1, fiveStar: 1.45 },
    itinerary: [
      { day: 1, title: 'Arrival in Malé & Speedboat to Centara Ras Fushi', description: 'Welcome at Velana Airport and 20-minute speedboat straight to your island villa.', meals: 'Dinner', stay: 'Centara Ras Fushi Villa' },
      { day: 2, title: 'House Reef Snorkelling & Sunset Lounge', description: 'Explore the turquoise house reef by kayak or snorkel and unwind at Viu Bar.', meals: 'Breakfast & Dinner', stay: 'Centara Ras Fushi Villa' },
      { day: 3, title: 'Spa Cenvaree & Overwater Dining', description: 'Poolside leisure, optional couples Thai spa, and oceanfront dinner.', meals: 'Breakfast & Dinner', stay: 'Centara Ras Fushi Villa' },
      { day: 4, title: 'Speedboat Transfer to Malé Airport', description: 'Breakfast by the lagoon before your airport speedboat transfer.', meals: 'Breakfast' },
    ],
  },
  {
    id: 473,
    slug: 'singapore-with-cruise-exclusive',
    title: 'Singapore with Cruise Exclusive',
    destinationSlug: 'singapore',
    destinationName: 'Singapore',
    region: 'International',
    nights: 5,
    days: 6,
    durationLabel: '5N / 6D',
    startingPrice: 61999,
    priceNote: 'per person on twin sharing',
    who: 'FAMILY',
    styles: ['FAMILY', 'COUPLE', 'SENIORS'],
    exclusive: true,
    summary:
      'Best-selling twin holiday combining 3 nights in Singapore (Universal Studios, Gardens by the Bay, Sentosa) with a 2-night Genting Dream Ocean Cruise.',
    image: IMG_SINGAPORE,
    gallery: [IMG_SINGAPORE, IMG_MALDIVES, IMG_THAILAND],
    cities: ['Singapore', 'Genting Dream Cruise'],
    highlights: [
      '3 Nights Singapore hotel + 2 Nights Genting Dream Cruise (all meals)',
      'Universal Studios Singapore & Sentosa Cable Car',
      'Gardens by the Bay Flower Dome & Cloud Forest',
      'Mandai Night Safari tram experience',
    ],
    hotels: [
      { tier: '3-Star Comfort', sampleHotels: 'Hotel Boss / V Hotel Lavender + Interior Cabin', note: 'Central MRT connectivity' },
      { tier: '4-Star Deluxe', sampleHotels: 'Grand Mercure Roxy / Furama + Oceanview Cabin', note: 'Spacious family rooms & sea window' },
      { tier: '5-Star Luxury', sampleHotels: 'Swissotel Stamford / Marina Bay + Balcony Stateroom', note: 'Private veranda cabin & skyline hotel' },
    ],
    inclusions: [
      '3 Nights Singapore hotel with daily breakfast + 2 Nights Cruise stateroom',
      'Full-board dining & live shows onboard Genting Dream',
      'All attraction tickets & airport/cruise terminal transfers',
      'Singapore e-Visa filing handled by ASAP Visa Desk',
    ],
    exclusions: [
      'International airfare & Singapore e-Visa embassy fee',
      'Cruise gratuities payable onboard',
      'Personal expenses & travel insurance',
    ],
    policies: [
      'Singapore e-Visa processed 15–20 days prior to departure.',
      'Cruise cabins subject to live deck inventory at time of confirmation.',
    ],
    hotelMultipliers: { threeStar: 0.94, fourStar: 1, fiveStar: 1.48 },
    itinerary: [
      { day: 1, title: 'Arrive in Singapore & Night Safari', description: 'Changi Airport pickup and nocturnal wildlife tram safari.', meals: 'At Leisure', stay: 'Singapore Hotel' },
      { day: 2, title: 'City Tour, Gardens by the Bay & Sentosa', description: 'Merlion Park, cooled conservatories, Sentosa Cable Car & Wings of Time.', meals: 'Breakfast', stay: 'Singapore Hotel' },
      { day: 3, title: 'Full Day at Universal Studios Singapore', description: 'Theme park thrills at Resorts World Sentosa.', meals: 'Breakfast', stay: 'Singapore Hotel' },
      { day: 4, title: 'Embark Genting Dream Cruise', description: 'Board at Marina Bay Cruise Centre; enjoy pools, waterpark & shows.', meals: 'Breakfast, Lunch & Dinner', stay: 'Genting Dream Stateroom' },
      { day: 5, title: 'At Sea / Melaka Port Call', description: 'Full day onboard entertainment and international/Indian buffets.', meals: 'Breakfast, Lunch & Dinner', stay: 'Genting Dream Stateroom' },
      { day: 6, title: 'Disembark & Airport Transfer', description: 'Morning disembarkation and Changi Airport transfer.', meals: 'Breakfast' },
    ],
  },
  {
    id: 593,
    slug: 'ladakh-getaway-leh-3n-nubra-1n-pangong-1n',
    title: 'Ladakh Getaway: Leh (3N) – Nubra (1N) – Pangong (1N)',
    destinationSlug: 'ladakh',
    destinationName: 'Ladakh',
    region: 'Domestic',
    nights: 5,
    days: 6,
    durationLabel: '5N / 6D',
    startingPrice: 23999,
    priceNote: 'per person on twin sharing',
    who: 'FRIENDS',
    styles: ['FRIENDS', 'SOLO', 'COUPLE'],
    summary:
      'Well-acclimatized 6-day Ladakh circuit across Sham Valley, Khardung La Pass, Nubra sand dunes, and Pangong Tso lake.',
    image: IMG_LADAKH,
    gallery: [IMG_LADAKH, IMG_KASHMIR, IMG_EUROPE],
    cities: ['Leh', 'Nubra Valley', 'Pangong Lake'],
    highlights: [
      'Cross Khardung La & Chang La high-altitude Himalayan passes',
      'Hunder double-humped camel dunes & Diskit Monastery',
      'Overnight lakeside cottages at Pangong Tso',
      'Oxygen cylinder, first-aid kit & Inner Line Permits included',
    ],
    hotels: [
      { tier: '3-Star Comfort', sampleHotels: 'Leh Heritage Inn + Hunder Deluxe Camps', note: 'Warm blankets, hot water & MAP meals' },
      { tier: '4-Star Deluxe', sampleHotels: 'Grand Dragon / Gomang + Luxury Glamping', note: 'Heated rooms & Pangong premium cottages' },
      { tier: '5-Star Luxury', sampleHotels: 'The Indus Valley / Chamba Camp Thiksey', note: 'Boutique Himalayan luxury stays' },
    ],
    inclusions: [
      '5 Nights accommodation in Leh, Nubra Valley & Pangong',
      'Daily breakfast and dinner across all stays',
      'Private Innova/Xylo/Tempo Traveller for full circuit',
      'Ladakh Inner Line Permits & environmental fees',
    ],
    exclusions: [
      'Flights to/from Leh Airport',
      'Camel rides, ATV rides, and monastery entry tickets',
      '5% GST & personal expenses',
    ],
    policies: [
      'Day 1 strict acclimatization rest recommended at Leh (11,500 ft).',
      'Oxygen cylinder provided in vehicle on high-pass days.',
    ],
    hotelMultipliers: { threeStar: 1, fourStar: 1.25, fiveStar: 1.65 },
    itinerary: [
      { day: 1, title: 'Arrive in Leh & Acclimatization Rest', description: 'Airport transfer and complete rest for altitude acclimatization.', meals: 'Dinner', stay: 'Leh Hotel' },
      { day: 2, title: 'Sham Valley: Sangam, Magnetic Hill & Shanti Stupa', description: 'Indus–Zanskar confluence, Gurudwara Pathar Sahib, and Shanti Stupa sunset.', meals: 'Breakfast & Dinner', stay: 'Leh Hotel' },
      { day: 3, title: 'Leh to Nubra Valley via Khardung La', description: 'Cross Khardung La to Diskit Monastery and Hunder sand dunes.', meals: 'Breakfast & Dinner', stay: 'Nubra Camp' },
      { day: 4, title: 'Nubra to Pangong Lake via Shyok Route', description: 'Scenic Shyok valley drive directly to Pangong Tso shores.', meals: 'Breakfast & Dinner', stay: 'Pangong Cottage' },
      { day: 5, title: 'Pangong Sunrise to Leh via Chang La', description: 'Watch sunrise at Pangong and visit Thiksey Monastery en route to Leh.', meals: 'Breakfast & Dinner', stay: 'Leh Hotel' },
      { day: 6, title: 'Departure from Leh Airport', description: 'Morning drop to Leh Airport.', meals: 'Breakfast' },
    ],
  },
  {
    id: 676,
    slug: 'japan-tour-package-explore-osaka-tokyo-7-nights-8-days',
    title: 'Japan Tour Package: Explore Osaka & Tokyo – 7 Nights / 8 Days',
    destinationSlug: 'japan',
    destinationName: 'Japan',
    region: 'International',
    nights: 7,
    days: 8,
    durationLabel: '7N / 8D',
    startingPrice: 199000,
    priceNote: 'per person on twin sharing',
    who: 'COUPLE',
    styles: ['COUPLE', 'FAMILY', 'SOLO'],
    exclusive: true,
    summary:
      'Iconic Golden Route itinerary combining Tokyo districts, Mt. Fuji & Hakone, Shinkansen bullet train, Kyoto temples, Nara, and Osaka.',
    image: IMG_JAPAN,
    gallery: [IMG_JAPAN, IMG_VIETNAM, IMG_SINGAPORE],
    cities: ['Tokyo', 'Mt. Fuji', 'Kyoto', 'Osaka'],
    highlights: [
      'Tokyo to Kyoto Shinkansen Nozomi bullet train experience',
      'Full-day Mt. Fuji 5th Station & Lake Ashi cruise',
      'Kyoto Arashiyama Bamboo Grove, Kinkaku-ji & Fushimi Inari',
      'Nara Deer Park & Osaka Dotonbori food street',
    ],
    hotels: [
      { tier: '3-Star Comfort', sampleHotels: 'Shinjuku Prince / Kyoto Karasuma / Similar', note: 'Steps from JR/Metro stations' },
      { tier: '4-Star Deluxe', sampleHotels: 'Keio Plaza Tokyo / Cross Hotel Kyoto', note: 'Spacious twin/king city stays' },
      { tier: '5-Star Luxury', sampleHotels: 'Park Hyatt / Conrad Tokyo / Ritz Kyoto', note: 'Panoramic skyline luxury' },
    ],
    inclusions: [
      '7 Nights in well-connected Tokyo & Kyoto/Osaka hotels',
      'Daily breakfast + Mt. Fuji excursion lunch',
      'Shinkansen bullet train reserved seats Tokyo to Kyoto',
      'Complete Japan Tourist Visa assistance',
    ],
    exclusions: [
      'International return airfare to Tokyo / from Osaka',
      'Japan Visa embassy stamping charges',
      'Local metro IC card top-ups & dinners',
    ],
    policies: [
      'Cherry blossom (Mar–Apr) & autumn (Oct–Nov) dates require 60+ days advance booking.',
    ],
    hotelMultipliers: { threeStar: 0.92, fourStar: 1, fiveStar: 1.5 },
    itinerary: [
      { day: 1, title: 'Arrive in Tokyo & Shinjuku Check-In', description: 'Airport transfer and evening walk in Shinjuku.', meals: 'At Leisure', stay: 'Tokyo Hotel' },
      { day: 2, title: 'Tokyo Cultural & Modern Highlights', description: 'Asakusa Senso-ji Temple, Tokyo Skytree, Meiji Shrine & Shibuya Crossing.', meals: 'Breakfast', stay: 'Tokyo Hotel' },
      { day: 3, title: 'Mt. Fuji & Hakone Lake Ashi Tour', description: 'Mt. Fuji 5th Station, Owakudani ropeway & Lake Ashi cruise.', meals: 'Breakfast & Lunch', stay: 'Tokyo Hotel' },
      { day: 4, title: 'Shinkansen Bullet Train to Kyoto', description: 'High-speed Shinkansen to Kyoto and evening Gion heritage walk.', meals: 'Breakfast', stay: 'Kyoto Hotel' },
      { day: 5, title: 'Arashiyama Bamboo Grove & Golden Pavilion', description: 'Explore Arashiyama, Kinkaku-ji & Fushimi Inari torii gates.', meals: 'Breakfast', stay: 'Kyoto Hotel' },
      { day: 6, title: 'Nara Deer Park & Transfer to Osaka', description: 'Sacred deer in Nara Park and Dotonbori evening walk.', meals: 'Breakfast', stay: 'Osaka Hotel' },
      { day: 7, title: 'Osaka Castle & Universal Studios / Shopping', description: 'Osaka Castle Park & Shinsaibashi shopping.', meals: 'Breakfast', stay: 'Osaka Hotel' },
      { day: 8, title: 'Departure from Kansai Airport', description: 'Breakfast and airport transfer.', meals: 'Breakfast' },
    ],
  },
  {
    id: 646,
    slug: 'romantic-candle-light-dinner-bali-tour-package',
    title: 'Romantic Candle Light Dinner Bali Tour Package',
    destinationSlug: 'bali',
    destinationName: 'Bali',
    region: 'International',
    nights: 5,
    days: 6,
    durationLabel: '5N / 6D',
    startingPrice: 34999,
    priceNote: 'per person on twin sharing',
    who: 'COUPLE',
    styles: ['COUPLE', 'FRIENDS'],
    exclusive: true,
    summary:
      'Curated Bali honeymoon escape combining lush Ubud jungle pool villas, Nusa Penida island hopping, Uluwatu cliff sunsets, and romantic Jimbaran dinner.',
    image: IMG_BALI,
    gallery: [IMG_BALI, IMG_MALDIVES, IMG_THAILAND],
    cities: ['Seminyak', 'Ubud', 'Nusa Penida'],
    highlights: [
      '3 Nights Seminyak resort + 2 Nights Ubud private pool villa',
      'Romantic Jimbaran beach candle-light dinner setup',
      'Nusa Penida West Island tour & floating breakfast',
      'Uluwatu Temple sunset & Tanah Lot coastal tour',
    ],
    hotels: [
      { tier: '3-Star Comfort', sampleHotels: 'Kuta / Seminyak Boutique + Ubud Pool Villa', note: 'Private pool villa included in Ubud' },
      { tier: '4-Star Deluxe', sampleHotels: 'FuramaXclusive Seminyak + Alaya/Aksari Ubud', note: 'Honeymoon flower bath & floating breakfast' },
      { tier: '5-Star Luxury', sampleHotels: 'W Bali / Ayana + Viceroy Ubud', note: 'Ultra-luxury cliff & jungle suites' },
    ],
    inclusions: [
      '5 Nights accommodation with daily breakfast',
      'Private AC vehicle for all airport transfers & sightseeing',
      'Return fast boat tickets to Nusa Penida with island lunch',
      'Romantic Jimbaran Bay candle-light seafood/veg dinner',
    ],
    exclusions: [
      'International return flights & Bali Visa on Arrival (~USD 35)',
      'Bali tourist levy (IDR 150,000) & optional Bali Swing',
      'Personal expenses & travel insurance',
    ],
    policies: [
      '6 months passport validity required; Visa on Arrival counter at Denpasar Airport.',
    ],
    hotelMultipliers: { threeStar: 1, fourStar: 1.28, fiveStar: 1.78 },
    itinerary: [
      { day: 1, title: 'Arrive in Denpasar & Transfer to Seminyak', description: 'Warm flower welcome and private transfer to Seminyak.', meals: 'At Leisure', stay: 'Seminyak Resort' },
      { day: 2, title: 'Nusa Penida West Island Fast-Boat Excursion', description: 'Kelingking Cliff, Broken Beach, Angel’s Billabong & Crystal Bay.', meals: 'Breakfast & Island Lunch', stay: 'Seminyak Resort' },
      { day: 3, title: 'Uluwatu Cliff Sunset & Jimbaran Candle-Light Dinner', description: 'Tanjung Benoa watersports, Uluwatu Kecak dance & beachfront candle-light dinner.', meals: 'Breakfast & Dinner', stay: 'Seminyak Resort' },
      { day: 4, title: 'Transfer to Ubud via Tanah Lot Temple', description: 'Visit Tanah Lot and check into your private pool villa in Ubud.', meals: 'Breakfast', stay: 'Ubud Pool Villa' },
      { day: 5, title: 'Floating Breakfast, Kintamani Volcano & Rice Terrace', description: 'Floating breakfast in villa pool, Tegalalang swing & Mt. Batur view.', meals: 'Breakfast', stay: 'Ubud Pool Villa' },
      { day: 6, title: 'Ubud Art Market & Departure', description: 'Free morning for spa before transfer to Denpasar Airport.', meals: 'Breakfast' },
    ],
  },
  {
    id: 451,
    slug: 'family-special-dubai-tour-4-nights-5-days',
    title: 'Family Special Dubai Tour – 4 Nights / 5 Days',
    destinationSlug: 'dubai',
    destinationName: 'Dubai',
    region: 'International',
    nights: 4,
    days: 5,
    durationLabel: '4N / 5D',
    startingPrice: 43999,
    priceNote: 'per person on twin sharing',
    who: 'FAMILY',
    styles: ['FAMILY', 'COUPLE', 'FRIENDS'],
    exclusive: true,
    summary:
      'Action-packed 5-day Dubai family holiday featuring Burj Khalifa 124th floor, Dubai Marina Dhow Cruise, 4x4 Desert Safari, and Abu Dhabi city excursion.',
    image: IMG_DUBAI,
    gallery: [IMG_DUBAI, IMG_SINGAPORE, IMG_MALDIVES],
    cities: ['Dubai', 'Abu Dhabi'],
    highlights: [
      'Burj Khalifa 124th & 125th floor observatory + Dubai Fountain show',
      '4x4 Red Dunes Desert Safari with Tanoura, fire show & BBQ dinner',
      'Dubai Marina luxury Dhow Cruise with international buffet',
      'Full-day Abu Dhabi Sheikh Zayed Grand Mosque tour',
    ],
    hotels: [
      { tier: '3-Star Comfort', sampleHotels: 'Admiral Plaza / Citymax Bur Dubai', note: 'Near metro & Indian restaurants' },
      { tier: '4-Star Deluxe', sampleHotels: 'Novotel Al Barsha / Hyatt Place', note: 'Spacious family interconnecting rooms' },
      { tier: '5-Star Luxury', sampleHotels: 'JW Marriott Marquis / Atlantis The Palm', note: 'Iconic skyline & Aquaventure access' },
    ],
    inclusions: [
      '4 Nights in centrally located Dubai hotel with breakfast',
      'Return Dubai DXB airport private transfers',
      'All sightseeing tours with entry tickets as per itinerary',
      'UAE Tourist Visa & Tourism Dirham guidance',
    ],
    exclusions: [
      'Return airfare from India',
      'Museum of the Future / Miracle Garden upgrades (optional)',
      'Tourism Dirham payable directly at hotel',
    ],
    policies: [
      'UAE Tourist e-Visa processed in 3–4 working days via ASAP Visa Desk.',
    ],
    hotelMultipliers: { threeStar: 0.88, fourStar: 1, fiveStar: 1.52 },
    itinerary: [
      { day: 1, title: 'Arrive in Dubai & Evening Marina Dhow Cruise', description: 'Private airport pickup and illuminated Dubai Marina dinner cruise.', meals: 'Dinner', stay: 'Dubai Hotel' },
      { day: 2, title: 'Dubai City Tour & Burj Khalifa At The Top', description: 'Jumeirah Mosque, Palm Jumeirah, Burj Khalifa 124th floor & Fountain show.', meals: 'Breakfast', stay: 'Dubai Hotel' },
      { day: 3, title: '4x4 Arabian Desert Safari & Camp Dinner', description: 'Lahbab red-dune bashing, camel ride, cultural shows & BBQ dinner.', meals: 'Breakfast & BBQ Dinner', stay: 'Dubai Hotel' },
      { day: 4, title: 'Abu Dhabi Grand Mosque & Yas Island', description: 'Sheikh Zayed Grand Mosque and Yas Island photo stops.', meals: 'Breakfast', stay: 'Dubai Hotel' },
      { day: 5, title: 'Gold Souk & Departure', description: 'Dubai Mall shopping and airport drop.', meals: 'Breakfast' },
    ],
  },
  {
    id: 624,
    slug: 'grand-european-highlights-2026-11n12d',
    title: 'Grand European Highlights 2026 – 11N/12D',
    destinationSlug: 'europe',
    destinationName: 'Europe',
    region: 'International',
    nights: 11,
    days: 12,
    durationLabel: '11N / 12D',
    startingPrice: 239990,
    priceNote: 'per person on twin sharing',
    who: 'COUPLE',
    styles: ['COUPLE', 'FAMILY', 'SENIORS'],
    exclusive: true,
    summary:
      'Seamless 12-day rail and coach journey across France, Switzerland, and Italy featuring Paris, Lucerne, Mt. Titlis, Venice, Florence, and Rome.',
    image: IMG_EUROPE,
    gallery: [IMG_EUROPE, IMG_JAPAN, IMG_DUBAI],
    cities: ['Paris', 'Lucerne', 'Interlaken', 'Venice', 'Florence', 'Rome'],
    highlights: [
      'Eiffel Tower 2nd Level / Summit & Seine River Bateaux Cruise',
      'Swiss Travel Pass / high-speed TGV & Frecciarossa rail links',
      'Mt. Titlis Rotair revolving cable car & Glacier Cave',
      'Venice island tour, Pisa Leaning Tower & Rome Colosseum',
    ],
    hotels: [
      { tier: '3-Star Comfort', sampleHotels: 'Ibis Styles Paris / Astoria Lucerne / Rome Express', note: 'Clean station-linked hotels' },
      { tier: '4-Star Deluxe', sampleHotels: 'Novotel Paris / Radisson Blu Lucerne / NH Rome', note: 'Central European 4-star comfort' },
      { tier: '5-Star Luxury', sampleHotels: 'Sofitel Paris / Schweizerhof Lucerne / St. Regis Rome', note: 'Historic grand hotels' },
    ],
    inclusions: [
      '11 Nights in quality European hotels with daily breakfast',
      'Intercity high-speed train tickets & Swiss mountain excursion',
      'Complete Schengen Visa file preparation & VFS appointment guidance',
    ],
    exclusions: [
      'International return flights & Schengen Embassy visa fees',
      'City tourist taxes payable directly at hotel check-in',
      'Lunches, dinners & optional Disneyland Paris tickets',
    ],
    policies: [
      'Schengen VFS appointments should be booked 45–60 days before travel.',
    ],
    hotelMultipliers: { threeStar: 0.9, fourStar: 1, fiveStar: 1.55 },
    itinerary: [
      { day: 1, title: 'Arrive in Paris', description: 'Private airport transfer and Champs-Élysées evening stroll.', meals: 'At Leisure', stay: 'Paris Hotel' },
      { day: 2, title: 'Paris Landmarks & Eiffel Tower', description: 'City highlights, Eiffel Tower entry & Seine River cruise.', meals: 'Breakfast', stay: 'Paris Hotel' },
      { day: 3, title: 'Disneyland Paris / Louvre Day', description: 'Optional Disneyland Paris or Louvre & Montmartre walk.', meals: 'Breakfast', stay: 'Paris Hotel' },
      { day: 4, title: 'TGV Train to Lucerne, Switzerland', description: 'High-speed rail to Switzerland and Chapel Bridge walk.', meals: 'Breakfast', stay: 'Lucerne Hotel' },
      { day: 5, title: 'Mt. Titlis Snow Excursion', description: 'Revolving Rotair cable car to 10,000 ft summit & Cliff Walk.', meals: 'Breakfast', stay: 'Lucerne Hotel' },
      { day: 6, title: 'Interlaken & Lake Brienz', description: 'Scenic Swiss lakes excursion.', meals: 'Breakfast', stay: 'Lucerne Hotel' },
      { day: 7, title: 'Alpine Train to Venice, Italy', description: 'Cross Gotthard route south to canal-lined Venice.', meals: 'Breakfast', stay: 'Venice Hotel' },
      { day: 8, title: 'Venice Islands & St. Mark’s Square', description: 'Vaporetto to St. Mark’s Basilica, Rialto & Burano.', meals: 'Breakfast', stay: 'Venice Hotel' },
      { day: 9, title: 'Florence & Leaning Tower of Pisa', description: 'High-speed train to Florence and afternoon Pisa tour.', meals: 'Breakfast', stay: 'Florence Hotel' },
      { day: 10, title: 'Florence Walk & Train to Rome', description: 'Florence Duomo & Ponte Vecchio, then train to Rome.', meals: 'Breakfast', stay: 'Rome Hotel' },
      { day: 11, title: 'Colosseum & Vatican Museums', description: 'Skip-the-line Roman Forum, Colosseum & Sistine Chapel.', meals: 'Breakfast', stay: 'Rome Hotel' },
      { day: 12, title: 'Departure from Rome', description: 'Breakfast and airport transfer.', meals: 'Breakfast' },
    ],
  },
  {
    id: 651,
    slug: 'grand-phuket-krabi-getaway',
    title: 'Grand Phuket & Krabi Getaway',
    destinationSlug: 'thailand',
    destinationName: 'Thailand',
    region: 'International',
    nights: 5,
    days: 6,
    durationLabel: '5N / 6D',
    startingPrice: 27900,
    priceNote: 'per person on twin sharing',
    who: 'FRIENDS',
    styles: ['FRIENDS', 'COUPLE', 'FAMILY'],
    summary:
      'Tropical island hopping across Phi Phi and Krabi 4-Islands paired with Bangkok riverfront dinner cruise and temple tours.',
    image: IMG_THAILAND,
    gallery: [IMG_THAILAND, IMG_BALI, IMG_VIETNAM],
    cities: ['Phuket', 'Krabi', 'Bangkok'],
    highlights: [
      'Phi Phi Island & Maya Bay speedboat tour with buffet lunch',
      'Krabi 4-Island tour covering Phra Nang Cave & Chicken Island',
      'Chao Phraya Princess Dinner Cruise in Bangkok',
      'Private airport & inter-resort ferry/road transfers',
    ],
    hotels: [
      { tier: '3-Star Comfort', sampleHotels: 'Patong Resort / Ao Nang Bay / Bangkok Suite', note: 'Beach walking distance' },
      { tier: '4-Star Deluxe', sampleHotels: 'Novotel Phuket / Holiday Inn Krabi / Amari Bangkok', note: 'Poolside luxury & breakfast' },
      { tier: '5-Star Luxury', sampleHotels: 'Katathani Phuket / Rayavadee Krabi', note: 'Beachfront luxury resorts' },
    ],
    inclusions: [
      '5 Nights across Phuket, Krabi & Bangkok with daily breakfast',
      'Shared speedboat island tours with national park lunch',
      'Bangkok Golden Buddha & Marble Temple tour',
      'Airport & Phuket–Krabi transfers',
    ],
    exclusions: [
      'International & internal Thailand flights',
      'National Park fees (~THB 400 per island tour)',
      'Personal expenses',
    ],
    policies: [
      '6 months passport validity + Thailand Digital Arrival Card completed pre-flight.',
    ],
    hotelMultipliers: { threeStar: 1, fourStar: 1.24, fiveStar: 1.72 },
    itinerary: [
      { day: 1, title: 'Arrive in Phuket', description: 'Airport pickup and evening at Patong or Kata beach.', meals: 'At Leisure', stay: 'Phuket Resort' },
      { day: 2, title: 'Phi Phi & Khai Island Speedboat Tour', description: 'Maya Bay, Pileh Lagoon, Viking Cave & snorkelling.', meals: 'Breakfast & Lunch', stay: 'Phuket Resort' },
      { day: 3, title: 'Scenic Transfer to Krabi', description: 'Drive past Phang Nga karsts to Ao Nang Night Market.', meals: 'Breakfast', stay: 'Krabi Resort' },
      { day: 4, title: 'Krabi 4-Island Boat Tour', description: 'Koh Poda, Tup sandbar, Chicken Island & Phra Nang Cave.', meals: 'Breakfast & Picnic Lunch', stay: 'Krabi Resort' },
      { day: 5, title: 'Bangkok & Chao Phraya Dinner Cruise', description: 'Evening river cruise past illuminated Grand Palace.', meals: 'Breakfast & Dinner', stay: 'Bangkok Hotel' },
      { day: 6, title: 'Bangkok Temples & Departure', description: 'Golden Buddha temple, shopping & airport drop.', meals: 'Breakfast' },
    ],
  },
  {
    id: 702,
    slug: 'kerala-backwaters-munnar-hills',
    title: 'Kerala Backwaters & Munnar Hills Escape',
    destinationSlug: 'kerala',
    destinationName: 'Kerala',
    region: 'Domestic',
    nights: 5,
    days: 6,
    durationLabel: '5N / 6D',
    startingPrice: 16800,
    priceNote: 'per person on twin sharing',
    who: 'SENIORS',
    styles: ['FAMILY', 'COUPLE', 'SENIORS'],
    summary:
      'Classic God’s Own Country itinerary pairing misty Munnar tea plantations, Thekkady spice forests, and an overnight Alleppey houseboat cruise.',
    image: IMG_KERALA,
    gallery: [IMG_KERALA, IMG_GOA, IMG_KASHMIR],
    cities: ['Cochin', 'Munnar', 'Thekkady', 'Alleppey'],
    highlights: [
      '2 Nights Munnar hill resort overlooking tea estates',
      '1 Night Thekkady resort near Periyar Tiger Reserve',
      '1 Night private AC Deluxe Houseboat with all traditional meals',
      'Cheeyappara Waterfalls & Fort Kochi heritage walk',
    ],
    hotels: [
      { tier: '3-Star Comfort', sampleHotels: 'Munnar Tea County / Deluxe Houseboat', note: 'AC houseboat & breakfast' },
      { tier: '4-Star Deluxe', sampleHotels: 'Fragrant Nature Munnar / Premium Houseboat', note: 'Panoramic valley balconies' },
      { tier: '5-Star Luxury', sampleHotels: 'Blanket Hotel & Spa / Spice Village / Luxury Cruise', note: 'Boutique luxury retreats' },
    ],
    inclusions: [
      '5 Nights accommodation across Munnar, Thekkady, Alleppey & Kochi',
      'Daily breakfast; All meals on Alleppey Houseboat',
      'Private AC sedan/SUV from Cochin Airport pickup to drop',
      'All parking, tolls, and driver bata',
    ],
    exclusions: [
      'Flights / rail tickets to Cochin',
      'Periyar Lake boating & Kathakali show tickets',
      'Personal expenses and 5% GST',
    ],
    policies: [
      'Houseboat AC operates from 9 PM to 6 AM in Deluxe tier (24-hr in Premium).',
    ],
    hotelMultipliers: { threeStar: 1, fourStar: 1.35, fiveStar: 1.9 },
    itinerary: [
      { day: 1, title: 'Cochin to Munnar Hills', description: 'Drive past Cheeyappara and Valara waterfalls into Munnar.', meals: 'At Leisure', stay: 'Munnar Resort' },
      { day: 2, title: 'Munnar Tea Museum & Eravikulam', description: 'Tea plantations, Mattupetty Dam & Echo Point.', meals: 'Breakfast', stay: 'Munnar Resort' },
      { day: 3, title: 'Munnar to Thekkady', description: 'Cardamom hills, Periyar boat safari & spice garden.', meals: 'Breakfast', stay: 'Thekkady Resort' },
      { day: 4, title: 'Alleppey Private Houseboat Cruise', description: 'Cruise backwater canals with freshly cooked Kerala meals onboard.', meals: 'Breakfast, Lunch & Dinner', stay: 'Private Houseboat' },
      { day: 5, title: 'Fort Kochi Heritage Walk', description: 'Chinese Fishing Nets, Mattancherry Palace & Jew Town.', meals: 'Breakfast', stay: 'Kochi Hotel' },
      { day: 6, title: 'Departure from Cochin', description: 'Breakfast and airport transfer.', meals: 'Breakfast' },
    ],
  },
  {
    id: 591,
    slug: 'leh-to-leh-apricot-blossom-bike-adventure-6-days',
    title: 'Leh to Leh: Apricot Blossom Bike Adventure (6 Days)',
    destinationSlug: 'ladakh',
    destinationName: 'Ladakh',
    region: 'Domestic',
    nights: 5,
    days: 6,
    durationLabel: '5N / 6D',
    startingPrice: 22000,
    priceNote: 'per person on twin sharing',
    who: 'SOLO',
    styles: ['SOLO', 'FRIENDS'],
    summary:
      'Guided Royal Enfield Himalayan expedition across Leh, Nubra Valley, Turtuk apricot orchards, and Pangong Tso with backup mechanic and oxygen.',
    image: IMG_LADAKH,
    gallery: [IMG_LADAKH, IMG_KASHMIR],
    cities: ['Leh', 'Nubra', 'Turtuk', 'Pangong'],
    highlights: [
      'Royal Enfield Himalayan 411/450 + Riding Gear + Fuel',
      'Backup support vehicle with mechanic, spares & oxygen',
      'Apricot blossom trails in Sham Valley & Turtuk',
    ],
    hotels: [
      { tier: '3-Star Comfort', sampleHotels: 'Leh Guesthouse + Nubra & Pangong Swiss Camps', note: 'Shared rider rooms' },
      { tier: '4-Star Deluxe', sampleHotels: 'Boutique Leh Hotel + Luxury Cottages', note: 'Private heated stays' },
      { tier: '5-Star Luxury', sampleHotels: 'Private SUV Support + Luxury Glamping', note: 'Premium solo suite upgrade' },
    ],
    inclusions: [
      '5 Nights accommodation with breakfast & dinner',
      'Royal Enfield bike with fuel for entire itinerary',
      'Road captain, backup SUV, mechanic & Inner Line Permits',
    ],
    exclusions: [
      'Airfare to Leh & refundable bike security deposit',
      'Lunches & personal riding gear upgrades',
    ],
    policies: [
      'Valid two-wheeler driving licence mandatory for riders.',
    ],
    hotelMultipliers: { threeStar: 1, fourStar: 1.25, fiveStar: 1.6 },
    itinerary: [
      { day: 1, title: 'Leh Arrival & Bike Handover', description: 'Acclimatization rest and evening bike briefing.', meals: 'Dinner', stay: 'Leh' },
      { day: 2, title: 'Sham Valley Warmup Ride', description: 'Ride to Sangam, Magnetic Hill & Alchi.', meals: 'Breakfast & Dinner', stay: 'Leh' },
      { day: 3, title: 'Leh to Nubra via Khardung La', description: 'Conquer Khardung La Pass and descend into Hunder.', meals: 'Breakfast & Dinner', stay: 'Nubra' },
      { day: 4, title: 'Turtuk & Shyok Ride to Pangong', description: 'Scenic Shyok river ride to Pangong Tso.', meals: 'Breakfast & Dinner', stay: 'Pangong' },
      { day: 5, title: 'Pangong to Leh via Chang La', description: 'Cross Chang La back to Leh celebration dinner.', meals: 'Breakfast & Dinner', stay: 'Leh' },
      { day: 6, title: 'Fly Out of Leh', description: 'Airport transfer after breakfast.', meals: 'Breakfast' },
    ],
  },
  {
    id: 710,
    slug: 'vietnam-heritage-halong-danang-hoi-an',
    title: 'Vietnam Heritage: Hanoi, Ha Long Bay & Da Nang',
    destinationSlug: 'vietnam',
    destinationName: 'Vietnam',
    region: 'International',
    nights: 6,
    days: 7,
    durationLabel: '6N / 7D',
    startingPrice: 36900,
    priceNote: 'per person on twin sharing',
    who: 'FRIENDS',
    styles: ['FRIENDS', 'COUPLE', 'FAMILY'],
    summary:
      'Discover Hanoi Old Quarter, sail overnight on an emerald Ha Long Bay cruise, and walk the Golden Hands Bridge in Da Nang & lantern-lit Hoi An.',
    image: IMG_VIETNAM,
    gallery: [IMG_VIETNAM, IMG_THAILAND, IMG_BALI],
    cities: ['Hanoi', 'Ha Long Bay', 'Da Nang', 'Hoi An'],
    highlights: [
      'Overnight 4-star Ha Long Bay cruise with kayaking & cave visit',
      'Ba Na Hills cable car & Golden Bridge day excursion',
      'Hoi An lantern town & coconut basket boat ride',
    ],
    hotels: [
      { tier: '3-Star Comfort', sampleHotels: 'Hanoi Old Quarter + Ha Long Cruise + Da Nang Beach', note: 'Central boutique hotels' },
      { tier: '4-Star Deluxe', sampleHotels: 'Silk Path Hanoi + Ambassador Cruise + Sala Da Nang', note: 'Oceanfront rooms' },
      { tier: '5-Star Luxury', sampleHotels: 'Sofitel Metropole + Paradise Elegance + InterContinental', note: 'Flagship luxury' },
    ],
    inclusions: [
      '6 Nights stay with daily breakfast + all cruise meals',
      'Private airport transfers & Ba Na Hills cable car ticket',
      'Vietnam E-Visa assistance option',
    ],
    exclusions: [
      'International & Hanoi–Da Nang domestic flight',
      'Vietnam E-Visa govt fee (~USD 25)',
    ],
    policies: [
      'Passport must be valid 6 months beyond departure.',
    ],
    hotelMultipliers: { threeStar: 1, fourStar: 1.28, fiveStar: 1.75 },
    itinerary: [
      { day: 1, title: 'Arrive in Hanoi', description: 'Hoan Kiem Lake & Old Quarter evening cyclo tour.', meals: 'At Leisure', stay: 'Hanoi' },
      { day: 2, title: 'Hanoi City Tour', description: 'Temple of Literature, Train Street & Ho Chi Minh complex.', meals: 'Breakfast', stay: 'Hanoi' },
      { day: 3, title: 'Overnight Ha Long Bay Cruise', description: 'Board luxury junk boat; kayaking, Titop island & sunset party.', meals: 'Breakfast, Lunch & Dinner', stay: 'Ha Long Cruise' },
      { day: 4, title: 'Fly to Da Nang & Hoi An Lanterns', description: 'Disembark, fly south and stroll Hoi An riverside.', meals: 'Breakfast & Brunch', stay: 'Da Nang' },
      { day: 5, title: 'Ba Na Hills & Golden Bridge', description: 'Cable car to French Village & Golden Hands Bridge.', meals: 'Breakfast & Lunch', stay: 'Da Nang' },
      { day: 6, title: 'Coconut Forest & Marble Mountains', description: 'Basket boat ride & My Khe beach evening.', meals: 'Breakfast', stay: 'Da Nang' },
      { day: 7, title: 'Departure from Da Nang', description: 'Airport transfer.', meals: 'Breakfast' },
    ],
  },
  {
    id: 720,
    slug: 'goa-beach-weekend-getaway-3n-4d',
    title: 'Goa Sunsets & Beach Resort Weekend – 3N/4D',
    destinationSlug: 'goa',
    destinationName: 'Goa',
    region: 'Domestic',
    nights: 3,
    days: 4,
    durationLabel: '3N / 4D',
    startingPrice: 12999,
    priceNote: 'per person on twin sharing',
    who: 'FRIENDS',
    styles: ['FRIENDS', 'COUPLE', 'FAMILY'],
    isWeekend: true,
    summary:
      'Quick 4-day coastal weekend break combining North Goa sunset forts, Old Goa heritage churches, Mandovi River cruise, and beachfront stays.',
    image: IMG_GOA,
    gallery: [IMG_GOA, IMG_KERALA, IMG_ANDAMAN],
    cities: ['Calangute', 'Anjuna', 'Old Goa'],
    highlights: [
      '3 Nights beach-walk boutique resort with daily breakfast',
      'North Goa Aguada Fort, Chapora & sunset beach clubs',
      'Old Goa Basilica of Bom Jesus & Mandovi evening cruise',
    ],
    hotels: [
      { tier: '3-Star Comfort', sampleHotels: 'Calangute Beachfront Suites / Similar', note: 'Walking distance to beach' },
      { tier: '4-Star Deluxe', sampleHotels: 'Novotel Goa Dona Sylvia / Resort Rio', note: 'Resort pool & breakfast buffet' },
      { tier: '5-Star Luxury', sampleHotels: 'Taj Holiday Village / W Goa', note: 'Private seafront suites' },
    ],
    inclusions: [
      '3 Nights accommodation with daily breakfast',
      'Return Dabolim/Mopa airport private cab transfers',
      'Private full-day North & South Goa sightseeing tour',
    ],
    exclusions: [
      'Return airfare / train tickets',
      'Watersports, Dudhsagar jeep fees & personal dining',
    ],
    policies: [
      'Flexible weekend check-in dates available year-round.',
    ],
    hotelMultipliers: { threeStar: 1, fourStar: 1.35, fiveStar: 1.95 },
    itinerary: [
      { day: 1, title: 'Arrive in Goa & Sunset Beach Walk', description: 'Airport pickup and evening leisure at Calangute/Candolim.', meals: 'At Leisure', stay: 'Goa Beach Resort' },
      { day: 2, title: 'North Goa Forts & Beaches', description: 'Fort Aguada, Sinquerim, Baga & Chapora sunset point.', meals: 'Breakfast', stay: 'Goa Beach Resort' },
      { day: 3, title: 'Old Goa Heritage & Mandovi River Cruise', description: 'UNESCO churches, Panjim Fontainhas walk & sunset river cruise.', meals: 'Breakfast', stay: 'Goa Beach Resort' },
      { day: 4, title: 'Departure', description: 'Morning leisure and airport drop.', meals: 'Breakfast' },
    ],
  },
  {
    id: 721,
    slug: 'andaman-coral-islands-havelock-neil-5n-6d',
    title: 'Andaman Coral Escape: Havelock & Neil – 5N/6D',
    destinationSlug: 'andaman',
    destinationName: 'Andaman',
    region: 'Domestic',
    nights: 5,
    days: 6,
    durationLabel: '5N / 6D',
    startingPrice: 24900,
    priceNote: 'per person on twin sharing',
    who: 'COUPLE',
    styles: ['COUPLE', 'FAMILY', 'SENIORS'],
    summary:
      'Passport-free island holiday linking Port Blair heritage with crystal lagoons on Havelock (Radhanagar Beach) and serene Neil Island via high-speed ferries.',
    image: IMG_ANDAMAN,
    gallery: [IMG_ANDAMAN, IMG_MALDIVES, IMG_GOA],
    cities: ['Port Blair', 'Havelock Island', 'Neil Island'],
    highlights: [
      '2 Nights Havelock beachfront resort + 1 Night Neil Island',
      'Makruzz / Nautika premium cruise ferry tickets included',
      'Radhanagar Beach sunset & Elephant Beach coral snorkelling',
    ],
    hotels: [
      { tier: '3-Star Comfort', sampleHotels: 'Hotel Shreesh / Havelock Island Beach Resort', note: 'Includes ferry transfers' },
      { tier: '4-Star Deluxe', sampleHotels: 'SeaShell Port Blair / Silver Sand Havelock', note: 'Private lagoon beach access' },
      { tier: '5-Star Luxury', sampleHotels: 'Taj Exotica Resort & Spa Andamans', note: 'Luxury private villas at Radhanagar' },
    ],
    inclusions: [
      '5 Nights accommodation across Port Blair, Havelock & Neil with breakfast',
      'All inter-island high-speed ferry tickets & airport transfers',
      'Cellular Jail light-and-sound show + Corbyn’s Cove visit',
    ],
    exclusions: [
      'Flights to Veer Savarkar Airport (IXZ)',
      'Scuba diving, sea walk & Elephant Beach speedboat upgrades',
    ],
    policies: [
      'Carry original photo ID proof for ferry boarding across islands.',
    ],
    hotelMultipliers: { threeStar: 1, fourStar: 1.32, fiveStar: 2.15 },
    itinerary: [
      { day: 1, title: 'Port Blair Arrival & Cellular Jail Show', description: 'Airport pickup, Corbyn’s Cove Beach and evening sound-and-light show.', meals: 'At Leisure', stay: 'Port Blair' },
      { day: 2, title: 'Ferry to Havelock & Radhanagar Sunset', description: 'Morning cruise to Havelock Island and sunset at Radhanagar Beach.', meals: 'Breakfast', stay: 'Havelock Resort' },
      { day: 3, title: 'Elephant Beach & Kalapathar Reefs', description: 'Snorkelling session at Elephant Beach reefs.', meals: 'Breakfast', stay: 'Havelock Resort' },
      { day: 4, title: 'Ferry to Neil Island Natural Bridge', description: 'Sail to tranquil Neil Island; visit Bharatpur & Laxmanpur Beach.', meals: 'Breakfast', stay: 'Neil Island' },
      { day: 5, title: 'Return Ferry to Port Blair', description: 'Morning ferry back and local Sagarika emporium shopping.', meals: 'Breakfast', stay: 'Port Blair' },
      { day: 6, title: 'Departure from Port Blair', description: 'Airport transfer after breakfast.', meals: 'Breakfast' },
    ],
  },
  {
    id: 722,
    slug: 'himachal-shimla-manali-snow-circuit-5n-6d',
    title: 'Shimla & Manali Himalayan Snow Escape – 5N/6D',
    destinationSlug: 'himachal',
    destinationName: 'Himachal',
    region: 'Domestic',
    nights: 5,
    days: 6,
    durationLabel: '5N / 6D',
    startingPrice: 14999,
    priceNote: 'per person on twin sharing',
    who: 'FAMILY',
    styles: ['FAMILY', 'COUPLE', 'FRIENDS'],
    isWeekend: true,
    summary:
      'Classic Himachal hill-station circuit covering Shimla Kufri cedar forests, Kullu valley rafting, Manali Hadimba Temple, Solang snow point, and Atal Tunnel.',
    image: IMG_HIMACHAL,
    gallery: [IMG_HIMACHAL, IMG_KASHMIR, IMG_LADAKH],
    cities: ['Shimla', 'Kufri', 'Manali', 'Solang Valley'],
    highlights: [
      'Private AC sedan/Innova pickup & drop from Chandigarh/Delhi',
      'Atal Tunnel & Solang Valley snow adventure excursion',
      'Shimla Ridge, Kufri pine trails & Manali Old Town cafes',
    ],
    hotels: [
      { tier: '3-Star Comfort', sampleHotels: 'Shimla Pineview / Manali Apple Country Inn', note: 'Valley-view rooms with MAP meals' },
      { tier: '4-Star Deluxe', sampleHotels: 'Radisson Jass Shimla / Manuallaya Manali', note: 'Heated highland hospitality' },
      { tier: '5-Star Luxury', sampleHotels: 'Wildflower Hall / Span Resort & Spa', note: 'Heritage mountain luxury' },
    ],
    inclusions: [
      '5 Nights in curated Shimla & Manali hotels with breakfast & dinner',
      'Private cab for entire Chandigarh/Delhi round-trip',
      'All tolls, green tax, Rohtang/Atal Tunnel permit assistance',
    ],
    exclusions: [
      'Train/airfare to Delhi or Chandigarh',
      'Paragliding, skiing & snow-scooter rentals in Solang',
    ],
    policies: [
      'Solang/Sissu snow access subject to Himachal weather clearances.',
    ],
    hotelMultipliers: { threeStar: 1, fourStar: 1.35, fiveStar: 1.95 },
    itinerary: [
      { day: 1, title: 'Chandigarh/Delhi to Shimla', description: 'Scenic pine drive and evening walk on Shimla Mall Road.', meals: 'Dinner', stay: 'Shimla Hotel' },
      { day: 2, title: 'Kufri Valley & Jakhoo Temple', description: 'Morning excursion to Kufri viewpoints and Ridge landmarks.', meals: 'Breakfast & Dinner', stay: 'Shimla Hotel' },
      { day: 3, title: 'Drive to Manali via Kullu Valley', description: 'Cross Pandoh Dam and Kullu river valleys into Manali.', meals: 'Breakfast & Dinner', stay: 'Manali Hotel' },
      { day: 4, title: 'Solang Valley & Atal Tunnel Excursion', description: 'Full day amid snow-covered slopes and Sissu village views.', meals: 'Breakfast & Dinner', stay: 'Manali Hotel' },
      { day: 5, title: 'Manali Hadimba Temple & Vashisht', description: 'Explore Hadimba Cedar Forest, hot springs & Tibetan Monastery.', meals: 'Breakfast & Dinner', stay: 'Manali Hotel' },
      { day: 6, title: 'Return Transfer to Chandigarh/Delhi', description: 'Scenic morning return journey.', meals: 'Breakfast' },
    ],
  },
  {
    id: 723,
    slug: 'malaysia-kuala-lumpur-langkawi-twin-5n-6d',
    title: 'Malaysia Highlights: Kuala Lumpur & Langkawi – 5N/6D',
    destinationSlug: 'malaysia',
    destinationName: 'Malaysia',
    region: 'International',
    nights: 5,
    days: 6,
    durationLabel: '5N / 6D',
    startingPrice: 28900,
    priceNote: 'per person on twin sharing',
    who: 'FAMILY',
    styles: ['FAMILY', 'COUPLE', 'FRIENDS'],
    summary:
      'Visa-free Southeast Asian favourite combining Kuala Lumpur Petronas Twin Towers & Genting Highlands with tropical Langkawi beaches and SkyBridge.',
    image: IMG_MALAYSIA,
    gallery: [IMG_MALAYSIA, IMG_SINGAPORE, IMG_THAILAND],
    cities: ['Kuala Lumpur', 'Genting Highlands', 'Langkawi'],
    highlights: [
      'Petronas Twin Towers photo stop, KL Tower & Batu Caves',
      'Genting Highlands two-way Awana SkyWay cable car',
      'Langkawi SkyCab, SkyBridge & Mangrove boat cruise',
    ],
    hotels: [
      { tier: '3-Star Comfort', sampleHotels: 'Hotel Sentral KL + Bella Vista Langkawi', note: 'Great city & beach locations' },
      { tier: '4-Star Deluxe', sampleHotels: 'Pullman KLCC + Holiday Villa Langkawi', note: 'Poolfront family comfort' },
      { tier: '5-Star Luxury', sampleHotels: 'Mandarin Oriental KL + Pelangi Beach Resort', note: 'Luxury beachfront & towers view' },
    ],
    inclusions: [
      '5 Nights accommodation across KL & Langkawi with daily breakfast',
      'Private airport transfers & Genting Highlands en-route Batu Caves',
      'Langkawi Island Hopping & SkyCab passes',
    ],
    exclusions: [
      'International & KL–Langkawi flights',
      'Tourism Tax (~MYR 10/room/night) paid at check-in',
    ],
    policies: [
      'Visa-free entry for Indian passport holders with MDAC completed 3 days pre-arrival.',
    ],
    hotelMultipliers: { threeStar: 1, fourStar: 1.28, fiveStar: 1.75 },
    itinerary: [
      { day: 1, title: 'Arrive in Kuala Lumpur & Night Tour', description: 'Airport pickup and illuminated Petronas Twin Towers evening.', meals: 'At Leisure', stay: 'Kuala Lumpur' },
      { day: 2, title: 'Batu Caves & Genting Highlands SkyWay', description: 'Rainbow temple steps and highland cable car resort day.', meals: 'Breakfast', stay: 'Kuala Lumpur' },
      { day: 3, title: 'KL City Tour & Fly to Langkawi', description: 'King’s Palace, Independence Square & short flight to Langkawi.', meals: 'Breakfast', stay: 'Langkawi Resort' },
      { day: 4, title: 'Langkawi SkyCab & Curved SkyBridge', description: 'Ride Oriental Village cable car above rainforest canopy.', meals: 'Breakfast', stay: 'Langkawi Resort' },
      { day: 5, title: 'Pregnant Maiden Island Hopping Tour', description: 'Freshwater lake cruise & eagle feeding bay.', meals: 'Breakfast', stay: 'Langkawi Resort' },
      { day: 6, title: 'Departure from Langkawi', description: 'Airport transfer after breakfast.', meals: 'Breakfast' },
    ],
  },
  {
    id: 724,
    slug: 'georgia-caucasus-tbilisi-kazbegi-5n-6d',
    title: 'Georgia Caucasus Escape: Tbilisi & Kazbegi – 5N/6D',
    destinationSlug: 'georgia',
    destinationName: 'Georgia',
    region: 'International',
    nights: 5,
    days: 6,
    durationLabel: '5N / 6D',
    startingPrice: 44990,
    priceNote: 'per person on twin sharing',
    who: 'FRIENDS',
    styles: ['FRIENDS', 'COUPLE', 'SOLO'],
    summary:
      'Budget-friendly European-feel mountain getaway exploring historic Tbilisi balconies, Ananuri Turquoise Lake, Gudauri ski slopes, and Kazbegi peaks.',
    image: IMG_GEORGIA,
    gallery: [IMG_GEORGIA, IMG_EUROPE, IMG_AZERBAIJAN],
    cities: ['Tbilisi', 'Gudauri', 'Kazbegi', 'Kakheti'],
    highlights: [
      '4x4 ascent to Gergeti Trinity Church below Mt. Kazbek',
      'Tbilisi Narikala Fortress cable car & Old Town walking tour',
      'Kakheti Signagi City of Love & vineyard valley tour',
    ],
    hotels: [
      { tier: '3-Star Comfort', sampleHotels: 'Tbilisi Old Town Boutique / Similar', note: 'Walkable historic district' },
      { tier: '4-Star Deluxe', sampleHotels: 'Iveria Inn / Gudauri Loft Mountain Hotel', note: 'Panoramic Caucasus mountain views' },
      { tier: '5-Star Luxury', sampleHotels: 'Rooms Hotel Kazbegi / Tbilisi Biltmore', note: 'Iconic alpine sanctuary' },
    ],
    inclusions: [
      '5 Nights accommodation with daily breakfast',
      'Private airport transfers & English-speaking driver-guide',
      'All mountain excursions to Kazbegi, Ananuri & Kakheti',
    ],
    exclusions: [
      'Return airfare from Delhi/Mumbai',
      'Georgia E-Visa fee & travel medical insurance',
    ],
    policies: [
      'Complimentary visa-free entry with valid multiple-entry US/UK/Schengen visa.',
    ],
    hotelMultipliers: { threeStar: 1, fourStar: 1.25, fiveStar: 1.7 },
    itinerary: [
      { day: 1, title: 'Arrive in Tbilisi', description: 'Transfer from Tbilisi Airport and evening Peace Bridge walk.', meals: 'At Leisure', stay: 'Tbilisi' },
      { day: 2, title: 'Tbilisi Old Town & Mtskheta Heritage', description: 'Narikala cable car, Sulphur Baths & Jvari Monastery.', meals: 'Breakfast', stay: 'Tbilisi' },
      { day: 3, title: 'Georgian Military Highway to Kazbegi', description: 'Ananuri Fortress, Gudauri Panorama & 4x4 Gergeti Church.', meals: 'Breakfast', stay: 'Kazbegi / Tbilisi' },
      { day: 4, title: 'Signagi & Kakheti Wine Valley', description: 'Bodbe Monastery & terraced Alazani Valley viewpoints.', meals: 'Breakfast', stay: 'Tbilisi' },
      { day: 5, title: 'Leisure & Chronicle of Georgia', description: 'Open day for Tbilisi cafes and dry bridge flea market.', meals: 'Breakfast', stay: 'Tbilisi' },
      { day: 6, title: 'Departure from Tbilisi', description: 'Airport transfer.', meals: 'Breakfast' },
    ],
  },
  {
    id: 725,
    slug: 'azerbaijan-baku-gabala-express-4n-5d',
    title: 'Azerbaijan Land of Fire: Baku & Gabala – 4N/5D',
    destinationSlug: 'azerbaijan',
    destinationName: 'Azerbaijan',
    region: 'International',
    nights: 4,
    days: 5,
    durationLabel: '4N / 5D',
    startingPrice: 31900,
    priceNote: 'per person on twin sharing',
    who: 'FRIENDS',
    styles: ['FRIENDS', 'COUPLE', 'FAMILY'],
    isWeekend: true,
    summary:
      'Short-haul international break just 4 hours from Delhi combining Baku Flame Towers, Icherisheher Old City, Ateshgah Fire Temple, and Gabala alpine cable cars.',
    image: IMG_AZERBAIJAN,
    gallery: [IMG_AZERBAIJAN, IMG_DUBAI, IMG_GEORGIA],
    cities: ['Baku', 'Absheron', 'Gabala'],
    highlights: [
      'Baku Flame Towers, Heydar Aliyev Center & Caspian Boulevard',
      'Ateshgah Fire Temple & Burning Mountain (Yanar Dag)',
      'Full-day Gabala Nohur Lake & Tufandag Mountain Cable Car',
    ],
    hotels: [
      { tier: '3-Star Comfort', sampleHotels: 'Midtown Baku / Nizami Boutique', note: 'Steps from Nizami Street cafes' },
      { tier: '4-Star Deluxe', sampleHotels: 'Winter Park Hotel / Courtyard Marriott', note: 'Modern comfort & Indian breakfast options' },
      { tier: '5-Star Luxury', sampleHotels: 'Fairmont Flame Towers / Four Seasons Baku', note: 'Iconic skyline suites' },
    ],
    inclusions: [
      '4 Nights in central Baku hotel with daily breakfast',
      'Private airport transfers & full-day Baku, Absheron & Gabala tours',
      '3-day ASAN E-Visa assistance',
    ],
    exclusions: [
      'Direct return flights from Delhi/Mumbai',
      'Gobustan / Tufandag cable car attraction fees & lunches',
    ],
    policies: [
      'Fast ASAN E-Visa approved within 3 working days.',
    ],
    hotelMultipliers: { threeStar: 1, fourStar: 1.24, fiveStar: 1.72 },
    itinerary: [
      { day: 1, title: 'Arrive in Baku & Nizami Boulevard', description: 'Airport transfer and evening walk at Fountains Square.', meals: 'At Leisure', stay: 'Baku Hotel' },
      { day: 2, title: 'Baku City & UNESCO Icherisheher', description: 'Highland Park Flame Towers view, Maiden Tower & Shirvanshah Palace.', meals: 'Breakfast', stay: 'Baku Hotel' },
      { day: 3, title: 'Gabala Alps & Tufandag Cable Car', description: 'Day excursion to Nohur Lake and Greater Caucasus peaks.', meals: 'Breakfast', stay: 'Baku Hotel' },
      { day: 4, title: 'Absheron Fire Temple & Yanar Dag', description: 'Historic Indian inscriptions at Ateshgah & Burning Mountain.', meals: 'Breakfast', stay: 'Baku Hotel' },
      { day: 5, title: 'Departure from Baku', description: 'Morning shopping & airport drop.', meals: 'Breakfast' },
    ],
  },
  {
    id: 726,
    slug: 'australia-grand-sydney-melbourne-cairns-10n-11d',
    title: 'Australia Explorer: Melbourne, Cairns & Sydney – 10N/11D',
    destinationSlug: 'australia',
    destinationName: 'Australia',
    region: 'International',
    nights: 10,
    days: 11,
    durationLabel: '10N / 11D',
    startingPrice: 179999,
    priceNote: 'per person on twin sharing',
    who: 'FAMILY',
    styles: ['FAMILY', 'COUPLE'],
    isLuxury: true,
    summary:
      'Grand Down Under family itinerary linking Melbourne’s Great Ocean Road, Great Barrier Reef cruise in Cairns, Gold Coast theme parks, and Sydney Harbour.',
    image: IMG_AUSTRALIA,
    gallery: [IMG_AUSTRALIA, IMG_SINGAPORE, IMG_MALDIVES],
    cities: ['Melbourne', 'Cairns', 'Gold Coast', 'Sydney'],
    highlights: [
      'Great Ocean Road Twelve Apostles & Phillip Island Penguin Parade',
      'Outer Great Barrier Reef cruise with glass-bottom boat & lunch',
      'Sydney Opera House tour, Bondi Beach & Blue Mountains',
    ],
    hotels: [
      { tier: '3-Star Comfort', sampleHotels: 'Ibis Styles Melbourne / Pacific Cairns / Vibe Sydney', note: 'Central city hotels' },
      { tier: '4-Star Deluxe', sampleHotels: 'Novotel Melbourne / Shangri-La Cairns / Hyatt Sydney', note: 'Harbour & esplanade stays' },
      { tier: '5-Star Luxury', sampleHotels: 'Crown Towers / Four Seasons Sydney Harbour', note: 'Harbour-view luxury suites' },
    ],
    inclusions: [
      '10 Nights across Melbourne, Cairns, Gold Coast & Sydney with breakfast',
      'All attraction tickets, Great Barrier Reef cruise & harbour transfers',
      'Australia Tourist Subclass 600 visa filing assistance',
    ],
    exclusions: [
      'International & domestic Australian airfares',
      'Australia Visa embassy fees & travel insurance',
    ],
    policies: [
      'Recommended visa application 45 days before travel.',
    ],
    hotelMultipliers: { threeStar: 0.92, fourStar: 1, fiveStar: 1.55 },
    itinerary: [
      { day: 1, title: 'Arrive in Melbourne', description: 'Airport pickup & Yarra River promenade.', meals: 'At Leisure', stay: 'Melbourne' },
      { day: 2, title: 'Great Ocean Road & Twelve Apostles', description: 'Full-day coastal drive past Apollo Bay & Loch Ard Gorge.', meals: 'Breakfast', stay: 'Melbourne' },
      { day: 3, title: 'Phillip Island Penguin Parade', description: 'Wildlife sanctuaries & sunset little penguin parade.', meals: 'Breakfast', stay: 'Melbourne' },
      { day: 4, title: 'Fly to Cairns & Tropical Esplanade', description: 'Transfer north to tropical Queensland.', meals: 'Breakfast', stay: 'Cairns' },
      { day: 5, title: 'Great Barrier Reef Cruise', description: 'Full-day outer reef pontoon, snorkelling & semi-submersible boat.', meals: 'Breakfast & Lunch', stay: 'Cairns' },
      { day: 6, title: 'Kuranda Skyrail & Gold Coast', description: 'Rainforest cableway & fly to Brisbane/Gold Coast.', meals: 'Breakfast', stay: 'Gold Coast' },
      { day: 7, title: 'Warner Bros. Movie World / Sea World', description: 'Full day at Gold Coast theme parks.', meals: 'Breakfast', stay: 'Gold Coast' },
      { day: 8, title: 'Fly to Sydney & Harbour Dinner Cruise', description: 'Twilight showboat cruise past Sydney Opera House.', meals: 'Breakfast & Dinner', stay: 'Sydney' },
      { day: 9, title: 'Sydney City, Opera House & Bondi', description: 'Guided Opera House tour, The Rocks & Bondi coastal trail.', meals: 'Breakfast', stay: 'Sydney' },
      { day: 10, title: 'Blue Mountains & Three Sisters', description: 'Scenic World cableway in Jamison Valley.', meals: 'Breakfast', stay: 'Sydney' },
      { day: 11, title: 'Departure from Sydney', description: 'Airport transfer.', meals: 'Breakfast' },
    ],
  },
  {
    id: 727,
    slug: 'nepal-kathmandu-pokhara-annapurna-5n-6d',
    title: 'Nepal Himalayan Journey: Kathmandu & Pokhara – 5N/6D',
    destinationSlug: 'nepal',
    destinationName: 'Nepal',
    region: 'International',
    nights: 5,
    days: 6,
    durationLabel: '5N / 6D',
    startingPrice: 17500,
    priceNote: 'per person on twin sharing',
    who: 'SENIORS',
    styles: ['FAMILY', 'SENIORS', 'FRIENDS'],
    isWeekend: true,
    summary:
      'Soulful Himalayan neighbour escape with Pashupatinath & Boudhanath temples in Kathmandu and tranquil Phewa Lake boating & Sarangkot sunrises in Pokhara.',
    image: IMG_NEPAL,
    gallery: [IMG_NEPAL, IMG_KASHMIR, IMG_HIMACHAL],
    cities: ['Kathmandu', 'Pokhara', 'Sarangkot'],
    highlights: [
      'Pashupatinath Temple, Swayambhunath Stupa & Patan Durbar Square',
      'Pokhara Sarangkot sunrise over Annapurna & Machapuchare peaks',
      'Phewa Lake boat ride to Barahi Island & Davis Falls',
    ],
    hotels: [
      { tier: '3-Star Comfort', sampleHotels: 'Kathmandu Thamel / Pokhara Lakeside Boutique', note: 'Peaceful lake-access rooms' },
      { tier: '4-Star Deluxe', sampleHotels: 'Aloft Kathmandu / Temple Tree Pokhara', note: 'Senior-friendly resort comfort' },
      { tier: '5-Star Luxury', sampleHotels: 'Dwarika’s / Hyatt Regency / Fishtail Lodge', note: 'Royal heritage luxury' },
    ],
    inclusions: [
      '5 Nights accommodation across Kathmandu & Pokhara with breakfast',
      'Private AC vehicle for entire Kathmandu–Pokhara circuit',
      'Optional Manakamana cable car stopover',
    ],
    exclusions: [
      'Flights to Kathmandu / domestic Kathmandu–Pokhara flight',
      'Monument entry fees & optional Everest scenic flight',
    ],
    policies: [
      'Indian citizens may travel using valid Passport or Voter ID card.',
    ],
    hotelMultipliers: { threeStar: 1, fourStar: 1.3, fiveStar: 1.85 },
    itinerary: [
      { day: 1, title: 'Arrive in Kathmandu', description: 'Warm marigold welcome and Pashupatinath evening aarti.', meals: 'Dinner', stay: 'Kathmandu' },
      { day: 2, title: 'Swayambhunath, Boudhanath & Patan', description: 'Guided UNESCO valley heritage tour.', meals: 'Breakfast', stay: 'Kathmandu' },
      { day: 3, title: 'Drive/Fly to Pokhara Lakeside', description: 'Check into lakeside hotel beside Phewa Lake.', meals: 'Breakfast', stay: 'Pokhara' },
      { day: 4, title: 'Sarangkot Sunrise & Phewa Boating', description: 'Early sunrise over Annapurna range, Davis Falls & lake boat.', meals: 'Breakfast', stay: 'Pokhara' },
      { day: 5, title: 'Return to Kathmandu & Thamel', description: 'Afternoon free for souvenir shopping in Thamel.', meals: 'Breakfast', stay: 'Kathmandu' },
      { day: 6, title: 'Departure from Tribhuvan Airport', description: 'Breakfast and drop.', meals: 'Breakfast' },
    ],
  },
  {
    id: 728,
    slug: 'maldives-ultra-luxury-seaplane-water-villa-4n-5d',
    title: 'Luxury Overwater Pool Villa Maldives – 4N/5D (All-Inclusive)',
    destinationSlug: 'maldives',
    destinationName: 'Maldives',
    region: 'International',
    nights: 4,
    days: 5,
    durationLabel: '4N / 5D',
    startingPrice: 265000,
    priceNote: 'per person · Seaplane & All-Inclusive',
    who: 'COUPLE',
    styles: ['COUPLE', 'FAMILY'],
    exclusive: true,
    isLuxury: true,
    summary:
      'Ultra-luxury 5-star Overwater Sunset Pool Villa retreat featuring scenic seaplane transfers, unlimited fine dining, spa credit, and private lagoon deck.',
    image: IMG_MALDIVES,
    gallery: [IMG_MALDIVES, IMG_BALI, IMG_AUSTRALIA],
    cities: ['Baa Atoll', 'Seaplane Lagoon'],
    highlights: [
      '4 Nights Overwater Sunset Pool Villa with private lagoon infinity pool',
      'Return scenic Trans Maldivian Seaplane transfers included',
      'All-Inclusive dining, floating breakfast & sunset dolphin cruise',
    ],
    hotels: [
      { tier: '3-Star Comfort', sampleHotels: 'Lagoon Beach Pool Suite (5-Star Resort)', note: 'Private pool beach suite' },
      { tier: '4-Star Deluxe', sampleHotels: 'Overwater Ocean Pool Villa (5-Star Luxury)', note: 'Direct coral reef deck' },
      { tier: '5-Star Luxury', sampleHotels: 'Sunset Overwater Residence (Top Tier)', note: 'Butler service & champagne dining' },
    ],
    inclusions: [
      '4 Nights 5-Star Overwater Pool Villa stay',
      'All-Inclusive meals & premium beverages across specialty restaurants',
      'Return Seaplane transfers + VIP Lounge access at Malé',
      'Complimentary honeymoon floating breakfast & couple spa ritual',
    ],
    exclusions: [
      'International return business/economy airfare to Malé',
      'Scuba certification dives & personal expenses',
    ],
    policies: [
      'Seaplane flights operate during daylight hours only (6:00 AM – 3:30 PM arrivals).',
    ],
    hotelMultipliers: { threeStar: 0.88, fourStar: 1, fiveStar: 1.3 },
    itinerary: [
      { day: 1, title: 'Malé VIP Lounge & Seaplane to Lagoon Villa', description: 'Scenic seaplane over emerald atolls straight to your overwater villa.', meals: 'All-Inclusive', stay: 'Overwater Pool Villa' },
      { day: 2, title: 'Floating Breakfast & Coral Reef Snorkelling', description: 'Champagne floating breakfast in villa pool & guided reef safari.', meals: 'All-Inclusive', stay: 'Overwater Pool Villa' },
      { day: 3, title: 'Sunset Dolphin Cruise & Underwater/Beach Dinner', description: 'Luxury dhoni sunset sail followed by candlelit private dining.', meals: 'All-Inclusive', stay: 'Overwater Pool Villa' },
      { day: 4, title: 'Overwater Spa & Island Leisure', description: 'Complimentary 60-minute couple Balinese massage & sunset paddleboarding.', meals: 'All-Inclusive', stay: 'Overwater Pool Villa' },
      { day: 5, title: 'Seaplane Return to Malé', description: 'Final lagoon breakfast before seaplane airport transfer.', meals: 'Breakfast' },
    ],
  },
];

export const WHO_TRAVEL_GROUPS = [
  { key: 'COUPLE' as TravelStyle, label: 'Couple', caption: 'for two', rotate: '-4deg', image: IMG_BALI },
  { key: 'FAMILY' as TravelStyle, label: 'Family', caption: 'all together', rotate: '3deg', image: IMG_SINGAPORE },
  { key: 'FRIENDS' as TravelStyle, label: 'Friends', caption: 'the gang', rotate: '-2deg', image: IMG_GOA },
  { key: 'SOLO' as TravelStyle, label: 'Solo', caption: 'just me', rotate: '4deg', image: IMG_LADAKH },
  { key: 'SENIORS' as TravelStyle, label: 'Seniors', caption: 'easy pace', rotate: '-3deg', image: IMG_KERALA },
];

export const DURATION_BENTO: Record<'s' | 'm' | 'l', string[]> = {
  s: ['Thailand', 'Dubai', 'Bali', 'Goa', 'Maldives', 'Nepal'],
  m: ['Kashmir', 'Singapore', 'Vietnam', 'Kerala', 'Malaysia', 'Andaman'],
  l: ['Europe', 'Australia', 'Japan', 'Ladakh', 'Georgia', 'Azerbaijan'],
};

export const GOOGLE_REVIEWS: GoogleReview[] = [
  {
    id: 'r1',
    author: 'g.sujith kavin nishanth',
    tripTag: 'Family trip',
    timeAgo: '4 months ago',
    quote:
      'Our family had an excellent experience with ASAP Holidays from start to finish. The entire trip was very well organised, comfortable, and stress-free. Every arrangement including hotel stay, transportation, sightseeing, and timing was perfectly managed. ASAP Team especially Yusuf and Bankil were very professional, friendly, and always available to help whenever needed.',
    initial: 'G',
    avatarColor: '#E46F00',
  },
  {
    id: 'r2',
    author: 'Varun Baya',
    tripTag: 'Malaysia',
    timeAgo: '3 months ago',
    quote:
      'Had a fantastic family trip to Langkawi and Kuala Lumpur, all thanks to Yusuf Ji and the team at ASAP Travels. The entire trip was well-organized, hassle-free, and perfectly coordinated. From bookings to on-ground support, everything was handled professionally. Highly recommended for anyone looking for a reliable travel partner.',
    initial: 'V',
    avatarColor: '#1565C0',
  },
  {
    id: 'r3',
    author: 'Manisha Mondal',
    tripTag: 'Thailand',
    timeAgo: '4 months ago',
    quote:
      'It was a wonderful experience for us. Me and my colleague went on a 6 day trip to Thailand from Phuket to Pattaya to Bangkok and we felt extremely comfortable and safe throughout the trip. Everything was arranged to the point — special thanks to Mr Amarjeet who coordinated with us for the entire trip.',
    initial: 'M',
    avatarColor: '#C2185B',
  },
  {
    id: 'r4',
    author: 'Rohan & Meera Kulkarni',
    tripTag: 'Bali Honeymoon',
    timeAgo: '2 months ago',
    quote:
      'Our ASAP Holidays specialist arranged our Seminyak resort and Ubud private pool villa seamlessly. Even when our Nusa Penida boat schedule shifted, their WhatsApp team confirmed an alternative private driver within minutes.',
    initial: 'R',
    avatarColor: '#2E7D32',
  },
];

export const TRAVELLER_STORIES: TravellerStory[] = [
  { id: 's1', name: 'Ananya & Kabir', trip: 'Bali Villa Escape', location: 'Ubud, Bali', caption: 'Floating breakfast overlooking the jungle', image: IMG_BALI, destinationSlug: 'bali' },
  { id: 's2', name: 'Sharma Family', trip: 'Kashmir 8N/9D', location: 'Dal Lake, Srinagar', caption: 'Golden sunrise shikara ride', image: IMG_KASHMIR, destinationSlug: 'kashmir' },
  { id: 's3', name: 'Neha & Arjun', trip: 'Maldives Water Villa', location: 'North Malé Atoll', caption: 'Crystal lagoon right off our deck', image: IMG_MALDIVES, destinationSlug: 'maldives' },
  { id: 's4', name: 'Riya & Crew', trip: 'Ladakh Expedition', location: 'Pangong Tso', caption: 'Biking across Khardung La at 17,582 ft', image: IMG_LADAKH, destinationSlug: 'ladakh' },
  { id: 's5', name: 'Mehta Parents', trip: 'Kerala Backwaters', location: 'Alleppey', caption: 'Peaceful private houseboat sunset', image: IMG_KERALA, destinationSlug: 'kerala' },
];

export const PARTNERS = [
  'IndiGo',
  'Air India',
  'Emirates',
  'Singapore Airlines',
  'Qatar Airways',
  'Thai Airways',
  'Genting Dream Cruise',
  'Taj Hotels',
  'Marriott International',
  'Hilton Resorts',
  'Accor Hotels',
  'Cordelia Cruises',
];

export const CRUISES: CruisePackage[] = [
  {
    id: 'genting-dream-singapore',
    name: 'Genting Dream — Straits of Malacca & Phuket',
    cruiseLine: 'Resorts World Cruises',
    route: 'Singapore · Melaka / Penang / Phuket · Singapore',
    duration: '2N, 3N & 5N Sailings',
    departurePort: 'Marina Bay Cruise Centre, Singapore',
    startingPrice: 28900,
    image: IMG_SINGAPORE,
    highlights: [
      'Up to 6 complimentary international & Indian vegetarian dining venues',
      '6-slide waterpark, ropes course, Zouk beach club & Zodiac Theatre shows',
      'Seamless pre/post Singapore hotel + airport transfer bundling',
    ],
    cabins: [
      { tier: 'Interior Stateroom', price: 28900, perks: 'Cozy twin/queen cabin, full cruise dining & entertainment' },
      { tier: 'Oceanview Stateroom', price: 33500, perks: 'Picture porthole sea view, ideal for families up to 4' },
      { tier: 'Balcony Stateroom', price: 41900, perks: 'Private open-air veranda & priority boarding option' },
      { tier: 'Palace Suite', price: 78000, perks: '24-hr butler, private pool deck & specialty dining access' },
    ],
  },
  {
    id: 'dubai-gulf-mega-cruise',
    name: 'Arabian Gulf Luxury Cruise — Dubai, Abu Dhabi & Doha',
    cruiseLine: 'MSC Cruises / Costa Cruises',
    route: 'Dubai · Abu Dhabi · Sir Bani Yas Island · Doha · Dubai',
    duration: '7 Nights / 8 Days',
    departurePort: 'Port Rashid, Dubai',
    startingPrice: 64500,
    image: IMG_DUBAI,
    highlights: [
      'Unpack once while visiting UAE & Qatar waterfront capitals',
      'Sir Bani Yas Island private beach & wildlife reserve day',
      'Dedicated UAE multi-entry visa & pre-cruise hotel support',
    ],
    cabins: [
      { tier: 'Interior Fantastica', price: 64500, perks: 'All main restaurant & buffet meals, Broadway entertainment' },
      { tier: 'Oceanview Stateroom', price: 74900, perks: 'Panoramic sea window & flexible dining seating' },
      { tier: 'Balcony Cabin', price: 89500, perks: 'Private sea balcony watching Dubai & Doha skylines' },
    ],
  },
  {
    id: 'cordelia-india-coast',
    name: 'Cordelia Cruises — Mumbai, Goa & Lakshadweep',
    cruiseLine: 'Cordelia Cruises (Empress)',
    route: 'Mumbai · Goa · Lakshadweep · Mumbai',
    duration: '2N, 3N & 5N Sailings',
    departurePort: 'Ballard Pier, Mumbai / Kochi',
    startingPrice: 24400,
    image: IMG_GOA,
    highlights: [
      'No passport required — domestic ocean cruising from Mumbai & Kochi',
      'Curated Indian, Jain & international culinary spreads included',
      'Snorkelling & glass-bottom boat shore excursions at Kadmat/Agatti',
    ],
    cabins: [
      { tier: 'Interior Cabin', price: 24400, perks: 'Full-board meals, live Bollywood & magic shows, pool deck' },
      { tier: 'Oceanview Cabin', price: 31200, perks: 'Arabian Sea window views & priority deck access' },
      { tier: 'Mini Suite', price: 48500, perks: 'Private balcony, express check-in & complimentary laundry' },
    ],
  },
];

export const VISA_COUNTRIES: VisaCountry[] = [
  {
    slug: 'dubai-uae',
    country: 'Dubai / UAE',
    visaType: '30-Day / 60-Day Tourist e-Visa',
    processingTime: '3–4 Working Days',
    validity: '60 Days from Issue',
    stayLimit: '30 Days Single/Multi Entry',
    startingFee: 6900,
    entryType: 'E-Visa (PDF)',
    documents: [
      'Clear colour scan of Passport front & last page (6+ months validity)',
      'Recent white-background passport photograph',
      'Confirmed return flight & hotel booking (handled by ASAP Holidays if booked with us)',
    ],
    notes: 'Express 48-hour processing also available for urgent departures.',
  },
  {
    slug: 'schengen-europe',
    country: 'Schengen (Europe)',
    visaType: 'Short-Stay Tourist Sticker Visa',
    processingTime: '15–21 Working Days',
    validity: 'Up to 90 Days',
    stayLimit: 'As per approved itinerary',
    startingFee: 11500,
    entryType: 'Biometric Sticker Visa (VFS)',
    documents: [
      'Original Passport valid 6+ months beyond return date',
      '3-month stamped bank statements & 3 years ITR acknowledgements',
      'Confirmed day-by-day itinerary, hotels & travel medical insurance (€30,000 cover)',
      'Employment NOC / Business registration & covering letter drafted by our desk',
    ],
    notes: 'Our visa specialists prepare your complete VFS checklist, cover letter, and confirmed bookings.',
  },
  {
    slug: 'singapore',
    country: 'Singapore',
    visaType: 'Authorised E-Visa',
    processingTime: '4–5 Working Days',
    validity: 'Up to 2 Years (Consulate discretion)',
    stayLimit: '30 Days per visit',
    startingFee: 3400,
    entryType: 'E-Visa',
    documents: [
      'Original Passport (6+ months validity)',
      '2 recent matte-finish photos (35mm x 45mm, 80% face coverage)',
      'Form 14A filled & signed + 3-month bank statement',
    ],
    notes: 'ASAP Holidays processes applications through authorised Singapore consulate channels.',
  },
  {
    slug: 'japan',
    country: 'Japan',
    visaType: 'Single / Multiple Entry Tourist Visa',
    processingTime: '6–8 Working Days',
    validity: '90 Days from Issue',
    stayLimit: '15–30 Days',
    startingFee: 3800,
    entryType: 'Sticker Visa via VFS',
    documents: [
      'Original Passport + duly signed Japan Visa Application Form',
      '6-month bank statement & latest ITR',
      'Detailed day-wise schedule, hotel confirmations & flight itinerary',
    ],
    notes: 'Streamlined documentation available when booked alongside an ASAP Holidays Japan package.',
  },
  {
    slug: 'vietnam',
    country: 'Vietnam',
    visaType: 'Official Government E-Visa',
    processingTime: '3–5 Working Days',
    validity: '30–90 Days',
    stayLimit: '30 Days Single/Multiple',
    startingFee: 2950,
    entryType: 'E-Visa',
    documents: [
      'Passport bio page clear scan',
      'Digital white-background portrait photo',
      'Entry port & tentative arrival date',
    ],
    notes: 'Accepted at Hanoi, Ho Chi Minh City, Da Nang, and Phu Quoc airports.',
  },
  {
    slug: 'bali-thailand',
    country: 'Bali & Thailand',
    visaType: 'Visa on Arrival / Visa-Exempt Entry',
    processingTime: 'On Arrival / Instant E-Arrival',
    validity: '30–60 Days',
    stayLimit: '30–60 Days',
    startingFee: 0,
    entryType: 'On Arrival / Digital Arrival Card',
    documents: [
      'Passport valid for at least 6 months from arrival date',
      'Confirmed return air tickets & hotel vouchers',
      'Digital arrival declaration (TDAC / Indonesia All-in-One Customs)',
    ],
    notes: 'We pre-verify all entry declarations and hotel vouchers 48 hours before your departure.',
  },
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: 'kashmir-best-season-guide',
    title: 'Kashmir Season by Season: Tulip Bloom, Summer Valleys & Gulmarg Snow',
    category: 'India Travel Guide',
    publishedAt: 'November 2026',
    readTime: '5 min read',
    image: IMG_KASHMIR,
    destinationSlug: 'kashmir',
    excerpt:
      'Choosing between April tulip gardens, pleasant June meadows, golden October Chinar leaves, or January skiing in Gulmarg.',
    sections: [
      {
        heading: 'Spring (March – May): Tulip Festival & Flowing Rivers',
        body: 'Srinagar’s Indira Gandhi Memorial Tulip Garden opens in late March and April with over a million blooms overlooking Dal Lake. Daytime temperatures sit comfortably between 14°C and 22°C, making it ideal for families and senior travellers.',
      },
      {
        heading: 'Summer (June – August): Escape the Plains',
        body: 'When North India hits 44°C, Pahalgam, Sonamarg, and Yusmarg stay crisp and green at 18°C–26°C. This is peak season for pony trails, Lidder river rafting, and high-altitude passes toward Leh.',
      },
      {
        heading: 'Winter (December – February): Fresh Powder in Gulmarg',
        body: 'For travellers seeking snow sports, Gondola Phase 2 reaches Apharwat Peak at 13,780 ft. Book heated resorts early and carry layered thermal wear.',
      },
    ],
  },
  {
    slug: 'schengen-visa-checklist-india',
    title: 'Schengen Visa Checklist for Indian Travellers: Avoid Common Rejections',
    category: 'Visa Advisory',
    publishedAt: 'October 2026',
    readTime: '6 min read',
    image: IMG_EUROPE,
    destinationSlug: 'europe',
    excerpt:
      'How to sequence your primary country embassy, financial proofs, and intercity rail bookings for smooth Schengen approval.',
    sections: [
      {
        heading: 'Rule of Longest Stay (Where to Apply)',
        body: 'Always submit your Schengen file at the embassy or VFS centre of the country where you will spend the maximum number of nights—not simply your first landing city.',
      },
      {
        heading: 'Financial & Cover Letter Clarity',
        body: 'Ensure your last 3 months of bank statements are stamped by the bank with healthy consistent balances rather than sudden last-minute cash deposits, and pair them with a clear day-by-day cover letter.',
      },
    ],
  },
  {
    slug: 'bali-honeymoon-area-guide',
    title: 'Ubud vs Seminyak vs Uluwatu: How to Split Your Bali Stay',
    category: 'Destination Planning',
    publishedAt: 'September 2026',
    readTime: '4 min read',
    image: IMG_BALI,
    destinationSlug: 'bali',
    excerpt:
      'Why splitting 5 or 6 nights between coastal Seminyak and jungle pool villas in Ubud saves hours of Bali traffic.',
    sections: [
      {
        heading: 'Seminyak or Canggu (First 2–3 Nights)',
        body: 'Ideal immediately after landing in Denpasar: easy access to Nusa Penida fast boats from Sanur Harbour, sunset beach clubs, and Uluwatu Temple.',
      },
      {
        heading: 'Ubud Pool Villas (Last 2–3 Nights)',
        body: 'Move inland to Ubud for tranquil jungle infinity pools, floating breakfasts, Tegalalang rice terraces, and early-morning Kintamani volcano views.',
      },
    ],
  },
  {
    slug: 'bir-billing-himachal-adventure',
    title: 'Bir Billing & Himachal: Paragliding Season, Cafes & Stays',
    category: 'Adventure Guide',
    publishedAt: 'August 2026',
    readTime: '4 min read',
    image: IMG_LADAKH,
    destinationSlug: 'ladakh',
    excerpt:
      'Everything to know before booking tandem paragliding in Asia’s highest take-off site along with quiet monastery stays.',
    sections: [
      {
        heading: 'Best Flying Windows',
        body: 'October–November and March–May offer the cleanest thermals from Billing (2,400 m) down to the Bir landing site, with 20–30 minute tandem flights led by certified pilots.',
      },
      {
        heading: 'Combining With Dharamshala & McLeodganj',
        body: 'Pair 2 nights in Bir with 2 nights in McLeodganj or Palampur tea gardens for an effortless 4–5 day Himalayan road trip from Delhi or Chandigarh.',
      },
    ],
  },
];

export const GENERAL_FAQS = [
  {
    q: 'Are ASAP Holidays packages 100% customisable?',
    a: 'Yes. Every domestic and international itinerary on ASAP Holidays can be tailored to your preferred travel dates, departure airport, hotel category (3-Star, 4-Star, 5-Star, or Private Pool Villa), meal plan, and sightseeing pace.',
  },
  {
    q: 'How does Reserve Now, Pay Later work?',
    a: 'You can lock in your itinerary and expert consultation with a small ₹5,000 token amount (adjusted directly into your final trip price), with the remaining balance payable after your travel coordinator confirms hotels and flights.',
  },
  {
    q: 'Does ASAP Holidays assist with Schengen, Dubai, Singapore & Japan visas?',
    a: 'Yes. Our New Delhi visa desk handles Dubai, Singapore, Vietnam, and Azerbaijan e-visas as well as end-to-end documentation, cover letters, and VFS checklist preparation for Schengen and Japan sticker visas.',
  },
  {
    q: 'Is ASAP Holidays an IATA-accredited agency?',
    a: 'Yes. ASAP Holidays (a unit of VMS Travel Tech India Pvt. Ltd.) has operated from Dwarka Sector-11, New Delhi since 2016 as an IATA-accredited travel company.',
  },
];

export function formatINR(amount: number): string {
  return '₹' + Math.round(Number(amount) || 0).toLocaleString('en-IN');
}
