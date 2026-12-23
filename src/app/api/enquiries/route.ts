import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { enquirySchema } from "@/lib/validation";
import Enquiry from "@/models/Enquiry";

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  if (body?.website) return NextResponse.json({ id: "ok" });

  const result = enquirySchema.safeParse(body);
  if (!result.success) {
    return NextResponse.json({ error: result.error.issues[0].message }, { status: 400 });
  }

  try {
    await connectDB();
    const doc = await Enquiry.create(result.data);
    return NextResponse.json({ id: String(doc._id) }, { status: 201 });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Could not save. Please try again." }, { status: 500 });
  }
}