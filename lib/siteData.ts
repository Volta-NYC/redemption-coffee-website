export const SITE = {
  name: "Redemption Coffee",
  tagline: "Coffee, tea, and community - crafted fresh on Forest Ave.",
  orderUrl:
    "https://www.grubhub.com/restaurant/redemption-coffee-572-forest-ave-staten-island/5591744",
  phone: "(718) 682-1060",
  email: "hello@redemptioncoffeesi.com",
  address: "572 Forest Ave, Staten Island, NY 10310",
  socials: {
    instagram: "https://instagram.com/redemptioncoffeesi",
    facebook: "https://facebook.com/",
    tiktok: "https://www.tiktok.com/",
  },
};

export const NAV = [
  { label: "Menu", href: "/menu" },
  { label: "Locations", href: "/locations" },
  { label: "Calendar", href: "/calendar" },
  { label: "About Us", href: "/about-us" },
  { label: "Contact", href: "/contact" },
] as const;

export const PHOTOS = {
  hero: "https://s3-media0.fl.yelpcdn.com/bphoto/ZnnK-DSiBMaHimL6WcGfEw/o.jpg",
  storefront: "https://s3-media0.fl.yelpcdn.com/bphoto/RnTSCZAg6T8X7FFWmOpKzA/o.jpg",
  interior: "https://s3-media0.fl.yelpcdn.com/bphoto/b1n5SIwSA9ymgdq7XQQ_lQ/o.jpg",
  shot0: "https://pub-ba1a74be17d7442a9f2541946eb9510e.r2.dev/shops/894ca0b7-03c2-4bd0-8ce3-08354a2c73a8/0.jpg",
  shot1: "https://pub-ba1a74be17d7442a9f2541946eb9510e.r2.dev/shops/894ca0b7-03c2-4bd0-8ce3-08354a2c73a8/1.jpg",
  shot2: "https://pub-ba1a74be17d7442a9f2541946eb9510e.r2.dev/shops/894ca0b7-03c2-4bd0-8ce3-08354a2c73a8/2.jpg",
  shot3: "https://pub-ba1a74be17d7442a9f2541946eb9510e.r2.dev/shops/894ca0b7-03c2-4bd0-8ce3-08354a2c73a8/3.jpg",
  shot4: "https://pub-ba1a74be17d7442a9f2541946eb9510e.r2.dev/shops/894ca0b7-03c2-4bd0-8ce3-08354a2c73a8/4.jpg",
} as const;

export const MENU_SECTIONS = [
  {
    title: "Coffee & Espresso",
    items: [
      { name: "Drip Coffee", price: "$3.25", desc: "Fresh brewed daily roast." },
      { name: "Americano", price: "$4.00", desc: "Bold espresso and hot water." },
      { name: "Cappuccino", price: "$4.95", desc: "Espresso with steamed milk foam." },
      { name: "Latte", price: "$5.25", desc: "Smooth espresso and milk." },
      { name: "Mocha", price: "$5.75", desc: "Espresso, chocolate, and milk." },
      { name: "Caramel Macchiato", price: "$5.95", desc: "Vanilla, caramel, and espresso." },
    ],
  },
  {
    title: "Teas & Other Drinks",
    items: [
      { name: "Chai Latte", price: "$5.25", desc: "Spiced chai with steamed milk." },
      { name: "Matcha Latte", price: "$5.75", desc: "Ceremonial matcha and milk." },
      { name: "Iced Tea", price: "$3.95", desc: "Unsweetened black tea on ice." },
      { name: "Lemonade", price: "$3.95", desc: "Classic chilled lemonade." },
      { name: "Hot Chocolate", price: "$4.50", desc: "Rich cocoa and steamed milk." },
    ],
  },
  {
    title: "Specialty Drinks",
    items: [
      { name: "Dubai Mocha", price: "$6.95", desc: "Chocolate espresso with pistachio notes." },
      { name: "Golden Latte", price: "$6.25", desc: "Turmeric, ginger, and warm milk." },
      { name: "Nutella Latte", price: "$6.25", desc: "Hazelnut chocolate latte." },
      { name: "Cinnamon Honey Latte", price: "$6.00", desc: "Sweet honey and cinnamon finish." },
    ],
  },
  {
    title: "Pastries",
    items: [
      { name: "Butter Croissant", price: "$4.25", desc: "Flaky, buttery, and fresh baked." },
      { name: "Almond Croissant", price: "$4.95", desc: "Almond cream filled croissant." },
      { name: "Chocolate Croissant", price: "$4.95", desc: "Croissant with chocolate center." },
      { name: "Blueberry Muffin", price: "$4.25", desc: "Soft muffin with blueberries." },
      { name: "Banana Bread", price: "$4.50", desc: "House-style banana loaf slice." },
    ],
  },
  {
    title: "Healthy Bites",
    items: [
      { name: "Overnight Oats", price: "$6.50", desc: "Oats, fruit, and honey." },
      { name: "Yogurt Parfait", price: "$6.25", desc: "Greek yogurt, granola, and berries." },
      { name: "Avocado Toast", price: "$8.50", desc: "Smashed avocado on toasted bread." },
    ],
  },
  {
    title: "Sandwiches",
    items: [
      { name: "Egg & Cheese", price: "$6.95", desc: "Classic breakfast sandwich." },
      { name: "Bacon Egg & Cheese", price: "$7.95", desc: "Breakfast favorite on a roll." },
      { name: "Turkey & Swiss", price: "$9.95", desc: "Turkey, swiss, greens, and aioli." },
      { name: "Caprese Panini", price: "$10.25", desc: "Fresh mozzarella, tomato, basil." },
    ],
  },
  {
    title: "Kids",
    items: [
      { name: "Kids Hot Chocolate", price: "$3.75", desc: "Small hot cocoa." },
      { name: "Kids Steamer", price: "$3.50", desc: "Warm milk with vanilla." },
    ],
  },
] as const;

export const SOURCE_NOTE =
  "Menu sections are based on the Redemption Coffee Grubhub listing. Item photos are shown when an exact Grubhub image match is available; otherwise a placeholder is used.";
