import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { PricingPackage } from "@/lib/models";
import { requireAdmin } from "@/lib/admin-auth";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const denied = await requireAdmin(request);
  if (denied) return denied;
  await connectDB();
  const all = await PricingPackage.find()
    .sort({ collectionOrder: 1, order: 1 })
    .lean();
  return NextResponse.json(all);
}

export async function POST(req: NextRequest) {
  const denied = await requireAdmin(req);
  if (denied) return denied;
  await connectDB();
  const body = await req.json();
  const created = await PricingPackage.create(body);
  return NextResponse.json(created, { status: 201 });
}

// Bulk update - accepts { updates: [{ _id, ...fields }] }
export async function PATCH(req: NextRequest) {
  const denied = await requireAdmin(req);
  if (denied) return denied;
  await connectDB();
  const body = await req.json();
  const updates: Array<{ _id: string; [key: string]: unknown }> = body.updates || [];
  const results = await Promise.all(
    updates.map((u) => {
      const { _id, ...rest } = u;
      return PricingPackage.findByIdAndUpdate(_id, rest, { new: true });
    })
  );
  return NextResponse.json({ success: true, count: results.filter(Boolean).length });
}
