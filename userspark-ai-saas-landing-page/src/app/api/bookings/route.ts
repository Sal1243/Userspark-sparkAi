import { db } from "@/db";
import { bookings } from "@/db/schema";
import { desc } from "drizzle-orm";
import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const list = await db.select().from(bookings).orderBy(desc(bookings.createdAt)).limit(10);
    return NextResponse.json({ success: true, bookings: list });
  } catch (error: any) {
    console.error("Failed to fetch bookings:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, company, phone, notes, bookingDate, bookingTime } = body;

    if (!name || !email || !bookingDate || !bookingTime) {
      return NextResponse.json(
        { success: false, error: "Missing required fields (name, email, bookingDate, bookingTime)" },
        { status: 400 }
      );
    }

    const [newBooking] = await db
      .insert(bookings)
      .values({
        name,
        email,
        company: company || "",
        phone: phone || "",
        notes: notes || "",
        bookingDate,
        bookingTime,
      })
      .returning();

    return NextResponse.json({ success: true, booking: newBooking });
  } catch (error: any) {
    console.error("Failed to create booking:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
