export type Category = "household" | "roti" | "bakery" | "cake";

export type Product = {
  id: string;
  name: string;
  bagLabel: string;
  tag: string;
  categories: Category[];
  color: string;
  description: string;
  uses: string[];
  note?: string;
  sizes: number[];
};

export const filters: { id: "all" | Category; label: string }[] = [
  { id: "all", label: "All" },
  { id: "household", label: "Household" },
  { id: "roti", label: "Roti" },
  { id: "bakery", label: "Bakery" },
  { id: "cake", label: "Cake & sweets" },
];

export const products: Product[] = [
  {
    id: "hammer",
    name: "Hammer",
    bagLabel: "Hammer",
    tag: "Household flour",
    categories: ["household", "roti"],
    color: "#3A76C0",
    description:
      "General-purpose wheat flour for everyday household food products. A dependable all-rounder for homes, shops and small food businesses.",
    uses: ["Roti, godamba and paratha", "String hoppers, pittu and hoppers", "Snacks, short eats and general cooking"],
    note: "Halal certified (HAC) for industrial use",
    sizes: [25, 50],
  },
  {
    id: "blue",
    name: "Blue",
    bagLabel: "Blue",
    tag: "Roti flour",
    categories: ["roti"],
    color: "#1F4FA3",
    description:
      "Wheat flour suited to soft, stretchy doughs that tear less when thrown and folded. The go-to bag for roti shops and kottu stalls.",
    uses: ["Godamba and pol roti", "Kottu and egg roti", "Paratha and chapati"],
    sizes: [10, 25],
  },
  {
    id: "red",
    name: "Red",
    bagLabel: "Red",
    tag: "Cake flour",
    categories: ["cake", "bakery"],
    color: "#C8372A",
    description: "Soft wheat cake flour for a fine, even crumb and good rise in rich cakes and sweet bakes.",
    uses: ["Butter and chocolate cakes", "Muffins, brownies and cupcakes", "Biscuits and cookies"],
    sizes: [25],
  },
  {
    id: "semolina",
    name: "Semolina (Rulang)",
    bagLabel: "Semolina",
    tag: "Granulated wheat",
    categories: ["cake", "household"],
    color: "#D99A22",
    description: "Granulated wheat (rulang) for traditional sweets and savoury dishes.",
    uses: ["Rulang cake and rulang aluwa", "Puddings and sweets", "Uppuma and kesari"],
    sizes: [25],
  },
  {
    id: "clover-premium",
    name: "Clover Premium",
    bagLabel: "Clover",
    tag: "Premium bread flour",
    categories: ["bakery"],
    color: "#2F8A4A",
    description:
      "Premium-grade bread flour for bakeries that want consistent loaves. Good mixing tolerance, good volume, fine texture and excellent aroma.",
    uses: ["Open-top bread and sandwich loaves", "Buns and tea buns", "Sweet and savoury rolls"],
    sizes: [25],
  },
  {
    id: "clover-s",
    name: "Clover S",
    bagLabel: "Clover",
    tag: "Bakery flour, bulk bag",
    categories: ["bakery"],
    color: "#3E7A3A",
    description: "Bread flour from the Clover line in a 50 kg bag for high-volume bakery production.",
    uses: ["Daily bread production", "Buns and rolls", "Bakery products in volume"],
    sizes: [50],
  },
  {
    id: "mill",
    name: "Mill",
    bagLabel: "Mill",
    tag: "General flour, bulk bag",
    categories: ["household", "bakery"],
    color: "#7A5530",
    description: "Wheat flour in a 50 kg bulk bag for bakeries, food producers and wholesalers buying in volume.",
    uses: ["Bakery and food production", "Wholesale and repacking", "Large kitchens and caterers"],
    sizes: [50],
  },
];

export const productById = (id: string) => products.find((p) => p.id === id);
