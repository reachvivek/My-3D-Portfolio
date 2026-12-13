import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { PricingPackage } from "@/lib/models";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await connectDB();
    const packages = await PricingPackage.find({ active: true })
      .sort({ collectionOrder: 1, order: 1 })
      .lean();

    // Group by collection
    const collectionsMap = new Map<string, {
      id: string;
      label: string;
      short: string;
      footer: string;
      order: number;
      packages: Array<{
        _id: string;
        name: string;
        persona: string;
        originalPrice: string;
        price: string;
        offerTag: string;
        note: string;
        recommended: boolean;
        includes: string[];
      }>;
    }>();

    for (const p of packages as Array<Record<string, unknown>>) {
      const id = String(p.collectionId);
      if (!collectionsMap.has(id)) {
        collectionsMap.set(id, {
          id,
          label: String(p.collectionLabel || ""),
          short: String(p.collectionShort || ""),
          footer: String(p.collectionFooter || ""),
          order: Number(p.collectionOrder || 0),
          packages: [],
        });
      }
      collectionsMap.get(id)!.packages.push({
        _id: String(p._id),
        name: String(p.name || ""),
        persona: String(p.persona || ""),
        originalPrice: String(p.originalPrice || ""),
        price: String(p.price || ""),
        offerTag: String(p.offerTag || ""),
        note: String(p.note || ""),
        recommended: Boolean(p.recommended),
        includes: Array.isArray(p.includes) ? (p.includes as string[]) : [],
      });
    }

    const collections = Array.from(collectionsMap.values()).sort((a, b) => a.order - b.order);
    return NextResponse.json(collections);
  } catch {
    return NextResponse.json({ error: "Failed to fetch pricing" }, { status: 500 });
  }
}
