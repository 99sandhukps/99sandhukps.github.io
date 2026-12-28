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
    title: "Chai",
    blurb: "Brewed fresh, poured hot. Tell us how strong you like it.",
    image: chai.url,
    imageAlt: "A glass of steaming cardamom chai",
    items: [
      { name: "Elaichi (Cardamom) Chai", note: "Our house favourite, fragrant with green cardamom." },
      { name: "Chai, your way", note: "Light and milky to dark and strong — pick your colour." },
      { name: "Bulk Chai", note: "Hot chai for a crowd in insulated containers." },
    ],
  },
  {
    id: "coffee",
    title: "Coffee",
    blurb: "For the days chai needs a friend.",
    image: coffee.url,
    imageAlt: "A cup of frothy Madras coffee",
    items: [
      { name: "Madras Coffee", note: "Rich, smooth, aromatic and beautifully frothy." },
    ],
  },
  {
    id: "snacks",
    title: "Snacks",
    blurb: "The bites that make chai time, chai time.",
    image: snacks.url,
    imageAlt: "Crispy samosas with mint and tamarind chutney",
    items: [
      { name: "Samosa", note: "Charlottetown's favourite partner for a cup of chai." },
      { name: "Bombay Bhel", note: "Crunchy, tangy street-style puffed rice." },
      { name: "Paneer Pizza Sandwich", note: "Soft, spicy, cheesy and packed into every bite." },
    ],
  },
  {
    id: "desserts",
    title: "Waffle Desserts",
    blurb: "Warm waffles, generous drizzle.",
    image: waffle.url,
    imageAlt: "A waffle dessert with pistachio cream and chocolate",
    items: [
      { name: "Nutella Waffle", note: "Warm waffle with a heavy hand of Nutella." },
      { name: "Pistachio Waffle", note: "Pistachio cream, chocolate and crushed pistachio." },
      { name: "Biscoff Waffle", note: "Caramelised Biscoff spread and crumble." },
    ],
  },
];
