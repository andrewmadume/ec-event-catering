export const site = {
  name: "EC Event Catering",
  url: import.meta.env.VITE_SITE_URL || "", // Full production site root, without trailing slash.
  phone: "",
  whatsapp: "",
  email: "",
  address: "",
  hours: "",
  currency: "",
  social: [] as { name: string; url: string }[],
  quoteEndpoint: "", // Same-origin HTTPS POST endpoint. See README contract.
  turnstileSiteKey: "", // Public Cloudflare Turnstile site key, needed only when enabling delivery.
  additionalServices: [] as string[],
  testimonials: [] as {
    name: string;
    event: string;
    quote: string;
    rating?: number;
  }[],
};
export const photo = (id: string, width = 1400) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;
export const images = {
  hero: "photo-1511795409834-ef04bbd61622",
  wedding: "photo-1519225421980-715cb0215aed",
  food: "photo-1555244162-803834f70033",
  corporate: "photo-1511578314322-379afb476865",
  party: "photo-1530103862676-de8c9debad1d",
  buffet: "photo-1555939594-58d7cb561ad1",
  outdoor: "photo-1519741497674-611481863552",
  starters: "photo-1547592180-85f173990554",
  mains: "photo-1544025162-d76694265947",
  desserts: "photo-1488477181946-6428a0291777",
  drinks: "photo-1513558161293-cdaf765edfd7",
};
export const services = [
  {
    slug: "weddings",
    title: "Wedding Catering",
    short: "A beautiful beginning, shared around the table.",
    image: images.wedding,
    description:
      "From intimate vows to grand receptions, bring your guests together over a dining experience shaped around your celebration.",
    details: [
      "Traditional & modern weddings",
      "Intimate celebrations & large receptions",
      "Buffet & plated dining enquiries",
    ],
  },
  {
    slug: "corporate",
    title: "Corporate Catering",
    short: "Thoughtful hospitality for every business occasion.",
    image: images.corporate,
    description:
      "Set the tone for your next business gathering with thoughtful food presentation and professional service. Discuss your schedule, guest requirements and preferred format with us.",
    details: [
      "Meetings, conferences & workshops",
      "Product launches & office functions",
      "Corporate celebrations",
    ],
  },
  {
    slug: "private-parties",
    title: "Birthday & Private Party Catering",
    short: "Good food. Great company. Your kind of celebration.",
    image: images.party,
    description:
      "Make space for the people who matter. Plan catering around your birthday, anniversary or private gathering, with food and presentation that complement the occasion.",
    details: [
      "Birthdays & anniversaries",
      "Graduations & family gatherings",
      "Private celebrations",
    ],
  },
  {
    slug: "buffet",
    title: "Buffet Catering",
    short: "Beautifully presented. Made to bring people together.",
    image: images.food,
    description:
      "Explore an inviting buffet experience with a considered flow, thoughtful presentation and a selection discussed around your guests’ preferences.",
    details: [
      "Hot & cold selection enquiries",
      "Salads, sides & dessert displays",
      "Serving station planning",
    ],
  },
  {
    slug: "special-occasions",
    title: "Special Occasion Catering",
    short: "For the moments that deserve something special.",
    image: images.desserts,
    description:
      "Every celebration has its own character. Tell us what you have in mind and discuss a catering proposal designed around the details of your day.",
    details: [
      "Milestone celebrations",
      "Custom catering enquiries",
      "Personalised event planning",
    ],
  },
  {
    slug: "outdoor-events",
    title: "Outdoor & Event Catering",
    short: "Exceptional occasions, beyond the dining room.",
    image: images.outdoor,
    description:
      "From garden gatherings to larger outdoor occasions, discuss a practical catering approach that takes your setting, guest numbers and event format into account.",
    details: [
      "Garden parties & outdoor celebrations",
      "Community events & private functions",
      "Venue and setup requirements",
    ],
  },
];
export type MenuItem = {
  name: string;
  description: string;
  image: string;
  category: string;
  price?: string;
  availability: "example" | "available" | "unavailable";
  dietary?: string[];
  visible: boolean;
};
export const menuCategories = [
  "Starters",
  "Main Courses",
  "Side Dishes",
  "Desserts",
  "Beverages",
];
export const menuItems: MenuItem[] = [
  {
    name: "Fresh & seasonal",
    description:
      "Fresh salads, vegetable platters and considered accompaniments.",
    image: images.starters,
    category: "Starters",
    availability: "example",
    visible: true,
  },
  {
    name: "Little bites, lasting impressions",
    description:
      "Finger foods, savoury pastries and skewer ideas for a welcoming start.",
    image: images.food,
    category: "Starters",
    availability: "example",
    visible: true,
  },
  {
    name: "The heart of the occasion",
    description:
      "Discuss grilled, roasted, traditional or vegetarian main course ideas.",
    image: images.mains,
    category: "Main Courses",
    availability: "example",
    visible: true,
  },
  {
    name: "Perfect accompaniments",
    description:
      "Seasonal vegetables, rice and roasted potato ideas to complete the table.",
    image: images.starters,
    category: "Side Dishes",
    availability: "example",
    visible: true,
  },
  {
    name: "A sweet finale",
    description:
      "Dessert cups, fruit platters, pastries and cakes to inspire your celebration.",
    image: images.desserts,
    category: "Desserts",
    availability: "example",
    visible: true,
  },
  {
    name: "Raise a glass",
    description:
      "Juices, water, soft drinks and tea or coffee ideas for your event.",
    image: images.drinks,
    category: "Beverages",
    availability: "example",
    visible: true,
  },
];
export type Package = {
  name: string;
  description: string;
  guestRange?: string;
  food: string[];
  inclusions: string[];
  extras: string[];
  price?: string;
  confirmed: boolean;
};
export const packages: Package[] = [
  "Intimate Events",
  "Standard Events",
  "Premium Events",
  "Luxury Events",
  "Corporate Catering",
  "Custom Catering",
].map((name) => ({
  name,
  description: (
    {
      "Intimate Events": "A considered starting point for smaller gatherings.",
      "Standard Events": "Explore an approach for your next celebration.",
      "Premium Events": "Discuss the finer details of a memorable occasion.",
      "Luxury Events": "Shape an experience around your individual vision.",
      "Corporate Catering": "Plan hospitality around your business occasion.",
      "Custom Catering": "Start with your idea. Build a proposal together.",
    } as Record<string, string>
  )[name],
  food: [],
  inclusions: [],
  extras: [],
  confirmed: false,
}));
export const galleryCategories = [
  "Wedding Catering",
  "Buffet Displays",
  "Corporate Events",
  "Food Presentation",
  "Starters & Finger Foods",
  "Main Courses",
  "Desserts",
  "Table Settings",
  "Outdoor Events",
  "Special Celebrations",
];
export const gallery = galleryCategories.map((category, i) => ({
  category,
  image: [
    images.wedding,
    images.food,
    images.corporate,
    images.buffet,
    images.starters,
    images.mains,
    images.desserts,
    images.hero,
    images.outdoor,
    images.party,
  ][i],
  alt: `${category} inspiration — stock photograph`,
}));
