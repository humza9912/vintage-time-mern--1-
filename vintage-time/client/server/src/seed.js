import dotenv from "dotenv";
import connectDB from "./config/db.js";
import User from "./models/User.js";
import Watch from "./models/Watch.js";

dotenv.config();
await connectDB();

const watches = [
  {
    name: "Seiko 5 Automatic 6309 Classic",
    brand: "Seiko",
    era: "1978",
    movement: "Automatic 17 Jewels",
    condition: "Restored Mint",
    price: 18500,
    stock: 2,
    image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=800&q=80",
    description: "Iconic 1970s Japanese automatic timepiece with day-date complication and brushed stainless steel case."
  },
  {
    name: "Casio F-91W & A158 Retro Digital",
    brand: "Casio",
    era: "1989",
    movement: "Quartz Module 593",
    condition: "New Old Stock",
    price: 7500,
    stock: 5,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80",
    description: "Timeless Casio digital heritage watch with micro-light illuminator, daily alarm, and stainless bracelet."
  },
  {
    name: "Roamer Searock Swiss Mechanical",
    brand: "Roamer",
    era: "1968",
    movement: "Manual Wind MST 471",
    condition: "Collector Grade",
    price: 34000,
    stock: 1,
    image: "https://images.unsplash.com/photo-1509048191080-d2984bad6ae5?auto=format&fit=crop&w=800&q=80",
    description: "Swiss-made Roamer Searock featuring champagne sunburst dial, gold-plated indices, and original signed crown."
  },
  {
    name: "Timex Marlin Hand-Wound Dress Watch",
    brand: "Timex",
    era: "1965",
    movement: "Mechanical Manual",
    condition: "Very Good",
    price: 16000,
    stock: 3,
    image: "https://images.unsplash.com/photo-1539874754764-5a96559165b0?auto=format&fit=crop&w=800&q=80",
    description: "Mid-century American dress classic with domed acrylic crystal and genuine brown leather strap."
  },
  {
    name: "Camy Geneve Sputnik 17 Jewels",
    brand: "Camy",
    era: "1972",
    movement: "Swiss Mechanical",
    condition: "Collector Grade",
    price: 22500,
    stock: 2,
    image: "https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?auto=format&fit=crop&w=800&q=80",
    description: "Rare Swiss Camy Geneve vintage dress piece with textured silver dial and slim cushion profile."
  },
  {
    name: "Zeenat Classic Heritage Gold-Tone",
    brand: "Zeenat",
    era: "1975",
    movement: "Manual Wind 17 Jewels",
    condition: "Serviced Vintage",
    price: 14500,
    stock: 2,
    image: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=800&q=80",
    description: "Beloved South Asian collector classic with warm patina dial, baton markers, and freshly oiled movement."
  },
  {
    name: "Zenith Defy El Primero Heritage",
    brand: "Zenith",
    era: "1971",
    movement: "Automatic High-Beat",
    condition: "Museum Grade",
    price: 95000,
    stock: 1,
    image: "https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&w=800&q=80",
    description: "Swiss haute horlogerie vintage Zenith featuring octagonal case geometry and precision mechanical caliber."
  }
];

try {
  await Watch.deleteMany();
  await User.deleteMany();

  await User.create({
    name: "Admin Vintage Time",
    email: "admin@vintagetime.pk",
    password: "admin123",
    isAdmin: true
  });

  await Watch.insertMany(watches);
  console.log("Database seeded with 7 Vintage Watches + Admin account!");
  process.exit();
} catch (error) {
  console.error("Seed error:", error);
  process.exit(1);
}
