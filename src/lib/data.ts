import hero from "@/assets/hero.jpg";
import alps from "@/assets/alps.jpg";
import kyoto from "@/assets/kyoto.jpg";
import paris from "@/assets/paris.jpg";

export const images = { hero, alps, kyoto, paris };

export const company = {
  name: "Actour GO",
  phone: "+44 20 7946 0321",
  email: "hello@actourgo.co.uk",
  address: "27 Kingsbridge Lane, Southwark, London SE1 4QT, United Kingdom",
  hours: "Mon–Sat, 9:00 – 18:00",
};

export type Tour = {
  slug: string;
  title: string;
  country: string;
  days: number;
  price: number;
  rating: number;
  image: string;
  summary: string;
  highlights: string[];
};

export const tours: Tour[] = [
  { slug: "kyoto-autumn-trails", title: "Kyoto Autumn Trails", country: "Japan", days: 8, price: 2190, rating: 4.9, image: kyoto, summary: "Walk among maple-lit temples, tea houses and bamboo groves in Japan's ancient capital.", highlights: ["Kiyomizu-dera at sunrise", "Private tea ceremony", "Arashiyama bamboo forest", "Nara day trip"] },
  { slug: "alpine-moonlight", title: "Alpine Moonlight Escape", country: "Switzerland", days: 6, price: 1840, rating: 4.8, image: alps, summary: "Cosy chalets, snowshoe hikes and starry skies high in the Swiss Alps.", highlights: ["Chalet stay with fireplace", "Snowshoe night walk", "Glacier Express ride", "Fondue evening"] },
  { slug: "paris-stroll", title: "Paris Stroll", country: "France", days: 5, price: 1290, rating: 4.7, image: paris, summary: "Golden-hour cafés, river cruises and Montmartre's winding streets.", highlights: ["Seine dinner cruise", "Louvre skip-the-line", "Montmartre walking tour", "Versailles excursion"] },
  { slug: "tropical-lagoon", title: "Tropical Lagoon Retreat", country: "Maldives", days: 7, price: 2890, rating: 5.0, image: hero, summary: "Overwater villas, coral reefs and sunsets over endless turquoise lagoons.", highlights: ["Overwater villa", "Snorkelling safari", "Sandbank picnic", "Spa ritual"] },
  { slug: "highlands-explorer", title: "Scottish Highlands Explorer", country: "Scotland", days: 5, price: 990, rating: 4.8, image: alps, summary: "Lochs, castles and misty glens across the wild Scottish Highlands.", highlights: ["Loch Ness cruise", "Eilean Donan Castle", "Isle of Skye", "Whisky distillery"] },
  { slug: "spanish-red-valley", title: "Spanish Red Valley", country: "Spain", days: 6, price: 1150, rating: 4.6, image: paris, summary: "Sun-baked canyons, tapas trails and flamenco nights in southern Spain.", highlights: ["Alhambra visit", "Tapas trail", "Flamenco show", "Canyon hike"] },
];

export const destinations = [
  { name: "Maldives", image: hero, tours: 12 },
  { name: "Kyoto", image: kyoto, tours: 9 },
  { name: "Swiss Alps", image: alps, tours: 7 },
  { name: "Paris", image: paris, tours: 11 },
  { name: "Reykjavik", image: alps, tours: 5 },
  { name: "Moscow", image: paris, tours: 4 },
];

export type Post = { slug: string; title: string; date: string; image: string; excerpt: string; body: string[] };

export const posts: Post[] = [
  { slug: "top-5-destinations", title: "Top 5 Destinations This Year", date: "12 Oct 2026", image: hero, excerpt: "From turquoise lagoons to maple-lit temples, here are the places our travellers loved most.", body: ["Every year our team tracks which trips travellers rave about. This year, five places stood out above the rest.", "The Maldives topped the list for honeymooners, while Kyoto charmed culture lovers with its autumn colours. The Swiss Alps, Paris and the Scottish Highlands round out the top five.", "Whichever you choose, our specialists will tailor every detail so you can simply enjoy the journey."] },
  { slug: "secrets-of-the-deserts", title: "Secrets of the Deserts", date: "28 Sep 2026", image: paris, excerpt: "Silent dunes, star-filled skies and the oasis towns few travellers ever see.", body: ["Deserts reward the patient traveller with silence and some of the clearest night skies on Earth.", "We share our favourite camps, guides and the best months to visit."] },
  { slug: "perfect-tours-for-surfing", title: "Perfect Tours for Surfing", date: "15 Sep 2026", image: hero, excerpt: "Catch your best wave yet on these handpicked surf breaks around the world.", body: ["Whether you're a beginner or chasing barrels, there's a break for you.", "From Portugal to Bali, here's where to go and when."] },
  { slug: "prepare-for-holiday", title: "How to Prepare for Your Holiday", date: "02 Sep 2026", image: alps, excerpt: "Our stress-free checklist for packing, documents and travel insurance.", body: ["A great trip begins long before take-off.", "Use our checklist to make sure nothing is forgotten — passports, adapters, insurance and more."] },
];
