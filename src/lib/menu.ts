
import chai from "@/assets/hi-chai-chai.webp.asset.json";
import coffee from "@/assets/hi-chai-coffee-cups.webp.asset.json";
import snacks from "@/assets/hi-chai-snacks.webp.asset.json";
import waffle from "@/assets/hi-chai-waffle.webp.asset.json";

export type MenuSection = {
  id: string;
  title: string;
  blurb: string;
  image: string;
  imageAlt: string;
  items: { name: string; note: string }[];
};

export const menuSections: MenuSection[] = [
  {
    id: "chai",
    title: "Signature Chai (Tea)",
    blurb: "Freshly brewed chai in a variety of classic and unique flavours.",
    image: chai.url,
    imageAlt: "A glass of steaming chai",
    items: [
      { name: "Adrak (Ginger)", note: "Classic chai with ginger." },
      { name: "Elaichi (Cardamom)", note: "Aromatic chai with cardamom." },
      { name: "Masala (Spice)", note: "Spiced chai with bold flavour." },
      { name: "Gulab (Rose)", note: "A fragrant rose-flavoured chai." },
      { name: "Kesar (Saffron)", note: "Rich chai with saffron notes." },
      { name: "Paan (Betel Leaf)", note: "A unique paan-inspired chai." },
    ],
  },
  {
    id: "hot-beverages",
    title: "Hot Beverages",
    blurb: "Warm favourites beyond chai.",
    image: coffee.url,
    imageAlt: "Hot beverages including coffee and hot chocolate",
    items: [
      { name: "Coffee", note: "Freshly prepared hot coffee." },
      { name: "Classic Hot Chocolate", note: "Smooth and comforting hot chocolate." },
      { name: "Madras Coffee", note: "Rich, frothy South Indian style coffee." },
    ],
  },
  {
    id: "cold-beverages",
    title: "Cold Beverages",
    blurb: "Refreshing drinks for every mood.",
    image: "/images/hi-chai-cold-beverages.webp",
    imageAlt: "Hi Chai cold coffee with chocolate drizzle",
    items: [
      { name: "Lemon Fizz", note: "Bright and refreshing lemon drink." },
      { name: "Green Mango Fizz", note: "Tangy green mango cooler." },
      { name: "Cafe Chill (Cold Coffee)", note: "Cool and creamy cold coffee." },
    ],
  },
  {
    id: "shakes",
    title: "Shakes",
    blurb: "Sweet and fruity shake favourites.",
    image: "/images/hi-chai-shakes.webp",
    imageAlt: "Hi Chai strawberry, mango and blueberry shakes",
    items: [
      { name: "Strawberry Swirl", note: "Strawberry shake with a smooth finish." },
      { name: "Mango Magic", note: "Sweet and creamy mango shake." },
      { name: "Blueberry Bliss", note: "Blueberry shake with a rich texture." },
    ],
  },
  {
    id: "quick-bites",
    title: "Quick Bites",
    blurb: "Perfect snacks to pair with chai.",
    image: snacks.url,
    imageAlt: "Indian cafe snacks and sandwiches",
    items: [
      { name: "Bun Maska", note: "Soft bun with buttery goodness." },
      { name: "Bombay Bhel", note: "Crunchy and tangy street-style snack." },
      { name: "Corn & Cheese Crunch", note: "Crispy snack with corn and cheese." },
      { name: "Omelette Sandwich", note: "Hot sandwich with omelette filling." },
      { name: "Potato Grill Sandwich", note: "Grilled sandwich with potato filling." },
      { name: "Paneer Pizza Sandwich", note: "A cheesy paneer-packed sandwich." },
    ],
  },

  {
    id: "waffles",
    title: "Waffles & Desserts",
    blurb: "Fresh waffles served with ice cream and delicious toppings.",
    image: waffle.url,
    imageAlt: "Round waffles with ice cream, chocolate and pistachio sauces",
    items: [
      { name: "Nutella Waffle", note: "Waffle topped with Nutella." },
      { name: "Pistachio Waffle", note: "Waffle with pistachio sauce and crushed pistachios." },
      { name: "Biscoff Waffle", note: "Waffle topped with Lotus Biscoff spread." },
    ],
  },
];

