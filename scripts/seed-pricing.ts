import mongoose from "mongoose";
import * as dotenv from "dotenv";
import { PricingPackage } from "../src/lib/models";

dotenv.config({ path: ".env.local" });

type Seed = {
  collectionId: string;
  collectionLabel: string;
  collectionShort: string;
  collectionFooter: string;
  collectionOrder: number;
  packages: Array<{
    name: string;
    persona: string;
    price: string;
    note?: string;
    recommended?: boolean;
    includes: string[];
  }>;
};

const data: Seed[] = [
  {
    collectionId: "websites",
    collectionLabel: "Websites",
    collectionShort: "Sites",
    collectionFooter: "Beyond 10 pages: custom quote.",
    collectionOrder: 1,
    packages: [
      { name: "Starter", persona: "For founders & MVPs", price: "3,500", note: "up to 4 pages", includes: ["Responsive design", "Scroll animations", "Contact form", "SEO setup", "Mobile-first", "1 revision"] },
      { name: "Professional", persona: "For growing brands", price: "7,500", note: "up to 6 pages", recommended: true, includes: ["Includes Starter +", "GSAP cinematics", "Page transitions", "Blog section", "Analytics", "2 revisions"] },
      { name: "Flagship", persona: "For high-end experiences", price: "14,000", note: "up to 10 pages", includes: ["Includes Pro +", "3D hero scene", "Parallax effects", "Multi-language", "Self-edit CMS", "3 revisions"] },
    ],
  },
  {
    collectionId: "website-cms",
    collectionLabel: "Website + Admin",
    collectionShort: "Site+CMS",
    collectionFooter: "Includes database, APIs, and deployment.",
    collectionOrder: 2,
    packages: [
      { name: "Starter + Admin", persona: "For solo operators", price: "8,000", note: "up to 4 pages", includes: ["Full Starter site", "Content editor", "Enquiry inbox", "Basic analytics", "Secure login", "1 revision"] },
      { name: "Pro + Admin", persona: "For teams", price: "15,000", note: "up to 6 pages", recommended: true, includes: ["Full Pro site", "Full CMS", "Enquiry system", "Charts & reports", "Media uploads", "2 revisions"] },
      { name: "Flagship + Admin", persona: "For enterprises", price: "22,000", note: "up to 10 pages", includes: ["Full Flagship site", "CMS + team roles", "Blog manager", "Analytics suite", "Email alerts", "3 revisions"] },
    ],
  },
  {
    collectionId: "ecommerce",
    collectionLabel: "E-Commerce",
    collectionShort: "Shop",
    collectionFooter: "Shopify, WooCommerce, or fully custom.",
    collectionOrder: 3,
    packages: [
      { name: "Starter Store", persona: "For first-time sellers", price: "10,000", note: "50 products", includes: ["Product catalog", "Cart & checkout", "Stripe / Tabby", "Order emails", "Mobile-ready", "1 revision"] },
      { name: "Growth Store", persona: "For scaling businesses", price: "18,000", note: "200 products", recommended: true, includes: ["Includes Starter +", "Admin panel", "Promo codes", "Customer accounts", "Shipping calc", "2 revisions"] },
      { name: "Enterprise", persona: "For established brands", price: "30,000", note: "unlimited", includes: ["Includes Growth +", "Multi-currency", "Inventory sync", "Sales dashboard", "Subscriptions", "3 revisions"] },
    ],
  },
  {
    collectionId: "creative",
    collectionLabel: "Creative & 3D",
    collectionShort: "3D",
    collectionFooter: "3D configurator: from 8,000 AED.",
    collectionOrder: 4,
    packages: [
      { name: "Motion Pack", persona: "For visual polish", price: "2,500", includes: ["Scroll animations", "Page transitions", "Hover effects", "Parallax layers", "SVG animations"] },
      { name: "3D Experience", persona: "For immersive sites", price: "6,000", recommended: true, includes: ["3D scenes", "Product viewer", "Custom lighting", "Mobile fallback", "Perf optimized"] },
      { name: "Cinematic", persona: "For award-level work", price: "9,000", includes: ["Motion narrative", "3D hero + products", "Brand reveal", "Video layers", "GSAP timelines"] },
    ],
  },
  {
    collectionId: "apps",
    collectionLabel: "Apps & AI",
    collectionShort: "Apps",
    collectionFooter: "SaaS with billing: from 18,000 AED.",
    collectionOrder: 5,
    packages: [
      { name: "Web App", persona: "For SaaS founders", price: "12,000", note: "from", includes: ["Auth & accounts", "Core features", "Admin panel", "Database", "APIs", "Deployment"] },
      { name: "Mobile App", persona: "For consumer products", price: "15,000", note: "from", recommended: true, includes: ["iOS + Android", "8-12 screens", "Push notifs", "API connected", "App Store pub", "2 revisions"] },
      { name: "AI-Powered", persona: "For smart products", price: "6,000", note: "from", includes: ["AI chatbot", "LLM integration", "Document Q&A", "Custom training", "API delivery"] },
    ],
  },
  {
    collectionId: "aftercare",
    collectionLabel: "Aftercare",
    collectionShort: "Care",
    collectionFooter: "Extra revisions: 500 AED each.",
    collectionOrder: 6,
    packages: [
      { name: "Quick Fix", persona: "For one-off updates", price: "500", note: "per request", includes: ["Text / image swaps", "Color changes", "Bug fixes", "Layout tweaks", "Same-day"] },
      { name: "Feature Add", persona: "For upgrades", price: "1,500", note: "from", recommended: true, includes: ["New page/section", "Integrations", "Animation upgrade", "SEO pass", "Payment setup"] },
      { name: "Monthly Plan", persona: "For ongoing care", price: "3,500", note: "/month", includes: ["10 hrs dedicated", "Priority support", "Unlimited tweaks", "Perf monitoring", "Security updates"] },
    ],
  },
];

async function main() {
  const uri = process.env.MONGODB_URI;
  if (!uri) { console.error("MONGODB_URI missing"); process.exit(1); }
  await mongoose.connect(uri);

  const existing = await PricingPackage.countDocuments();
  if (existing > 0) {
    console.log(`Found ${existing} existing packages. Pass --force to wipe and re-seed.`);
    if (!process.argv.includes("--force")) { await mongoose.disconnect(); return; }
    await PricingPackage.deleteMany({});
    console.log("Wiped existing packages.");
  }

  let count = 0;
  for (const col of data) {
    for (let i = 0; i < col.packages.length; i++) {
      const p = col.packages[i];
      await PricingPackage.create({
        collectionId: col.collectionId,
        collectionLabel: col.collectionLabel,
        collectionShort: col.collectionShort,
        collectionFooter: col.collectionFooter,
        collectionOrder: col.collectionOrder,
        name: p.name,
        persona: p.persona,
        originalPrice: p.price,
        price: p.price,
        offerTag: "",
        note: p.note || "",
        recommended: p.recommended || false,
        includes: p.includes,
        order: i,
        active: true,
      });
      count++;
    }
  }
  console.log(`✓ Seeded ${count} packages across ${data.length} collections.`);
  await mongoose.disconnect();
}

main().catch(e => { console.error(e); process.exit(1); });
