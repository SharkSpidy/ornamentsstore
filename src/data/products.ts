export type Category = "rings" | "necklaces" | "earrings";

export interface Product {
  id: string;
  name: string;
  category: Category;
  price: number;
  material: string;
  description: string;
  image: string;
  featured?: boolean;
}

export const products: Product[] = [
  {
    id: "r-01",
    name: "Solene Band",
    category: "rings",
    price: 320,
    material: "18k gold vermeil",
    description: "A slim, softly hammered band that catches light from every angle.",
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80",
    featured: true,
  },
  {
    id: "r-02",
    name: "Vesper Signet",
    category: "rings",
    price: 410,
    material: "Sterling silver, onyx",
    description: "A modern take on the signet, set with a hand-polished onyx face.",
    image: "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "r-03",
    name: "Ines Halo",
    category: "rings",
    price: 560,
    material: "14k gold, moissanite",
    description: "A delicate halo setting designed to look like caught starlight.",
    image: "https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?auto=format&fit=crop&w=800&q=80",
    featured: true,
  },
  {
    id: "r-04",
    name: "Marchetti Stack",
    category: "rings",
    price: 275,
    material: "18k gold vermeil",
    description: "Three slender bands sold together, made to be worn stacked or apart.",
    image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "n-01",
    name: "Filament Chain",
    category: "necklaces",
    price: 480,
    material: "18k gold vermeil",
    description: "An impossibly fine cable chain, weighted to sit close to the collarbone.",
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80",
    featured: true,
  },
  {
    id: "n-02",
    name: "Aster Pendant",
    category: "necklaces",
    price: 390,
    material: "14k gold, pearl",
    description: "A single freshwater pearl suspended from a hand-set gold bail.",
    image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "n-03",
    name: "Corda Layer Set",
    category: "necklaces",
    price: 620,
    material: "Sterling silver",
    description: "Two layered chains of differing weight, designed to move independently.",
    image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=800&q=80",
    featured: true,
  },
  {
    id: "n-04",
    name: "Meridian Bar",
    category: "necklaces",
    price: 340,
    material: "18k gold vermeil",
    description: "A minimal horizontal bar pendant, sized to sit just below the throat.",
    image: "https://images.unsplash.com/photo-1602752275849-93e5c186eb95?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "e-01",
    name: "Dune Hoops",
    category: "earrings",
    price: 260,
    material: "14k gold",
    description: "Softly brushed hoops, medium weight, finished by hand.",
    image: "https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=800&q=80",
    featured: true,
  },
  {
    id: "e-02",
    name: "Salt Studs",
    category: "earrings",
    price: 180,
    material: "Sterling silver, diamond",
    description: "A single point of light — bezel-set diamonds on a low profile post.",
    image: "https://images.unsplash.com/photo-1589207212797-cfd21cb624d0?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "e-03",
    name: "Willow Drops",
    category: "earrings",
    price: 310,
    material: "18k gold vermeil",
    description: "Elongated drops that sway gently, cut to catch movement and light.",
    image: "https://images.unsplash.com/photo-1608042314453-ae338d80c427?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "e-04",
    name: "Ember Climbers",
    category: "earrings",
    price: 295,
    material: "14k gold, garnet",
    description: "A trio of garnet points that trace the curve of the ear.",
    image: "https://images.unsplash.com/photo-1553938437-9a12b8d1c1ee?auto=format&fit=crop&w=800&q=80",
  },
];

export const categoryLabels: Record<Category, { title: string; blurb: string }> = {
  rings: {
    title: "Rings",
    blurb: "Bands and settings meant for daily wear, cast slowly and finished by hand.",
  },
  necklaces: {
    title: "Necklaces",
    blurb: "Chains and pendants weighted to sit quietly against the skin.",
  },
  earrings: {
    title: "Earrings",
    blurb: "Studs, hoops and drops sized for movement and everyday light.",
  },
};
