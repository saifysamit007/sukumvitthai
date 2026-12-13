export const OFFICIAL_LOGO_URL =
  'https://instagram.fdac138-2.fna.fbcdn.net/v/t51.82787-19/572386432_17846727087596347_3067331885399741674_n.jpg';

export const BRAND_INFO = {
  name: 'Sukumvit Thai Restaurant',
  shortName: 'Sukumvit',
  thaiScript: 'สุขุมวิท',
  description:
    'Serving flavors that fly you straight to Thailand. Heartfelt, homemade Thai food in Bangladesh. A warm welcome & comforting food awaits.',
  tagline: 'Authentic Thai Flavors. Heartfelt Hospitality.',
} as const;

export const RESTAURANT_IMAGES = {
  heroFeast: '/src/assets/images/hero_thai_feast_1797186021569.jpg',
  tomYum: '/src/assets/images/philosophy_tom_yum_1797186021343.jpg',
  padThai: '/src/assets/images/menu_pad_thai_1797186021822.jpg',
  greenCurry: '/src/assets/images/menu_green_curry_1797186020719.jpg',
  ingredients: '/src/assets/images/experience_ingredients_1797186022825.jpg',
  diningRoom: '/src/assets/images/story_dining_room_1797186024643.jpg',
} as const;

export type MenuCategory =
  | 'Starters'
  | 'Soups'
  | 'Main Course'
  | 'Noodles & Rice'
  | 'Desserts'
  | 'Beverages';

export const MENU_CATEGORIES: MenuCategory[] = [
  'Starters',
  'Soups',
  'Main Course',
  'Noodles & Rice',
  'Desserts',
  'Beverages',
];

export interface MenuItem {
  id: string;
  category: MenuCategory;
  name: string;
  description: string;
  samplePriceBdt: number;
  highlight?: 'Popular' | "Chef's Recommendation";
  image?: string;
  imageAlt?: string;
  imageFocus?: string;
  spiceNote?: string;
}

/**
 * Editable sample menu data.
 * Replace dish names, descriptions, and BDT pricing with finalized restaurant menu items.
 */
export const SAMPLE_MENU_ITEMS: MenuItem[] = [
  {
    id: 'starter-sample-1',
    category: 'Starters',
    name: 'Crispy Thai Herb Rolls (Sample)',
    description:
      'Golden hand-rolled pastry filled with aromatic glass noodles, garden vegetables, and sweet chili-tamarind dip.',
    samplePriceBdt: 420,
    highlight: 'Popular',
    image: RESTAURANT_IMAGES.heroFeast,
    imageAlt: 'Table spread featuring fresh Thai herbs and starters',
    imageFocus: 'object-left-bottom',
    spiceNote: 'Mild',
  },
  {
    id: 'starter-sample-2',
    category: 'Starters',
    name: 'Grilled Lemongrass Skewers (Sample)',
    description:
      'Tender marinated skewers kissed by charcoal flame, served alongside roasted peanut relish and pickled cucumber.',
    samplePriceBdt: 490,
    spiceNote: 'Mild',
  },
  {
    id: 'soup-sample-1',
    category: 'Soups',
    name: 'Tom Yum Goong (Sample)',
    description:
      'Hot and sour aromatic broth simmered with lemongrass, galangal, makrut lime leaves, mushrooms, and prawns.',
    samplePriceBdt: 680,
    highlight: "Chef's Recommendation",
    image: RESTAURANT_IMAGES.tomYum,
    imageAlt: 'Authentic Thai Tom Yum Goong soup served in stoneware bowl',
    imageFocus: 'object-center',
    spiceNote: 'Medium Spice',
  },
  {
    id: 'soup-sample-2',
    category: 'Soups',
    name: 'Tom Kha Coconut Broth (Sample)',
    description:
      'Silky coconut milk soup gently infused with young galangal, bruised lemongrass, oyster mushrooms, and fresh lime.',
    samplePriceBdt: 590,
    spiceNote: 'Gentle Warmth',
  },
  {
    id: 'main-sample-1',
    category: 'Main Course',
    name: 'Gaeng Keow Wan Green Curry (Sample)',
    description:
      'Velvety green curry crafted from stone-pounded fresh herbs, coconut cream, Thai eggplant, and sweet basil.',
    samplePriceBdt: 780,
    highlight: "Chef's Recommendation",
    image: RESTAURANT_IMAGES.greenCurry,
    imageAlt: 'Thai Green Curry in celadon ceramic bowl with steamed jasmine rice',
    imageFocus: 'object-center',
    spiceNote: 'Aromatic Spice',
  },
  {
    id: 'main-sample-2',
    category: 'Main Course',
    name: 'Holy Basil Stir-Fry (Sample)',
    description:
      'Wok-seared with garlic, red bird’s eye chili, crisp green beans, and fragrant Thai holy basil leaves.',
    samplePriceBdt: 690,
    highlight: 'Popular',
    spiceNote: 'Warm Spice',
  },
  {
    id: 'noodle-sample-1',
    category: 'Noodles & Rice',
    name: 'Classic Pad Thai (Sample)',
    description:
      'Wok-tossed rice noodles glazed in house tamarind reduction with seared prawns, chives, bean sprouts, and roasted peanuts.',
    samplePriceBdt: 650,
    highlight: 'Popular',
    image: RESTAURANT_IMAGES.padThai,
    imageAlt: 'Classic Pad Thai noodles with prawns, peanuts, and fresh lime',
    imageFocus: 'object-center',
    spiceNote: 'Savory & Tangy',
  },
  {
    id: 'noodle-sample-2',
    category: 'Noodles & Rice',
    name: 'Pineapple & Cashew Jasmine Rice (Sample)',
    description:
      'Fragrant steamed jasmine rice tossed with golden turmeric, roasted cashews, sweet pineapple, and scallions.',
    samplePriceBdt: 540,
    spiceNote: 'Mild',
  },
  {
    id: 'dessert-sample-1',
    category: 'Desserts',
    name: 'Mango Sticky Rice (Sample)',
    description:
      'Warm pandan-scented glutinous rice bathed in lightly salted coconut cream and paired with ripe seasonal mango.',
    samplePriceBdt: 460,
    highlight: 'Popular',
    spiceNote: 'Sweet & Silky',
  },
  {
    id: 'dessert-sample-2',
    category: 'Desserts',
    name: 'Warm Coconut & Pandan Custard (Sample)',
    description:
      'Traditional steamed custard scented with fresh pandan leaf and topped with toasted sesame.',
    samplePriceBdt: 380,
    spiceNote: 'Delicate',
  },
  {
    id: 'beverage-sample-1',
    category: 'Beverages',
    name: 'Thai Iced Tea — Cha Yen (Sample)',
    description:
      'Slow-brewed spiced Ceylon tea poured over ice and finished with chilled evaporated milk.',
    samplePriceBdt: 280,
    highlight: 'Popular',
    spiceNote: 'Chilled',
  },
  {
    id: 'beverage-sample-2',
    category: 'Beverages',
    name: 'Lemongrass & Ginger Cooler (Sample)',
    description:
      'House-steeped fresh lemongrass infusion brightened with young ginger and squeezed lime.',
    samplePriceBdt: 240,
    spiceNote: 'Refreshing',
  },
];

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: string;
  spanClass: string;
  aspectClass: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    src: RESTAURANT_IMAGES.heroFeast,
    alt: 'Candlelit Thai dinner spread with Pad Thai, Green Curry, and Tom Yum on dark teakwood',
    caption: 'A shared table of comforting Thai favorites by candlelight',
    category: 'Dining Experience',
    spanClass: 'md:col-span-7',
    aspectClass: 'aspect-[16/10]',
  },
  {
    id: 'gal-2',
    src: RESTAURANT_IMAGES.ingredients,
    alt: 'Fresh Thai herbs, lemongrass, galangal, makrut lime leaves, and granite mortar and pestle',
    caption: 'Fresh aromatics pounded daily for depth of flavor',
    category: 'Kitchen Craft',
    spanClass: 'md:col-span-5',
    aspectClass: 'aspect-[4/5]',
  },
  {
    id: 'gal-3',
    src: RESTAURANT_IMAGES.tomYum,
    alt: 'Steaming Tom Yum Goong soup with prawns, lemongrass, and lime leaves',
    caption: 'Fragrant broth balanced with citrus, herbs, and warmth',
    category: 'Thai Cuisine',
    spanClass: 'md:col-span-4',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-4',
    src: RESTAURANT_IMAGES.padThai,
    alt: 'Classic Pad Thai noodles garnished with crushed peanuts, chives, and lime',
    caption: 'Hand-tossed noodles with tamarind glaze and crisp lime',
    category: 'Thai Cuisine',
    spanClass: 'md:col-span-4',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-5',
    src: RESTAURANT_IMAGES.greenCurry,
    alt: 'Thai Green Curry served in celadon bowl alongside steamed jasmine rice',
    caption: 'Velvety coconut curries paired with fragrant jasmine rice',
    category: 'Thai Cuisine',
    spanClass: 'md:col-span-4',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-6',
    src: RESTAURANT_IMAGES.diningRoom,
    alt: 'Intimate deep teal Thai restaurant dining room with brass lamps and teak tables',
    caption: 'Warm brass light and serene teal walls welcoming every guest',
    category: 'Atmosphere',
    spanClass: 'md:col-span-12',
    aspectClass: 'aspect-[21/9]',
  },
];

export interface RestaurantContactInfo {
  address: string;
  phone: string;
  email: string;
  openingHours: string;
  googleMapsUrl: string;
  instagramHandle: string;
  instagramUrl: string;
}

export const DEFAULT_CONTACT_PLACEHOLDERS: RestaurantContactInfo = {
  address: '[Restaurant Address Placeholder — Street, Neighborhood, Dhaka, Bangladesh]',
  phone: '[+880 1XXX-XXXXXX — Contact Phone Placeholder]',
  email: '[hello@sukumvit-placeholder.example]',
  openingHours: '[Opening Hours Placeholder — e.g., Daily, 12:00 PM – 10:30 PM]',
  googleMapsUrl: '',
  instagramHandle: '@sukumvit_placeholder',
  instagramUrl: '',
};
