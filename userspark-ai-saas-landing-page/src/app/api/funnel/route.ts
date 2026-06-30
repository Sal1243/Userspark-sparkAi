import { db } from "@/db";
import { funnelSubmissions } from "@/db/schema";
import { desc, sql } from "drizzle-orm";
import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const list = await db.select().from(funnelSubmissions).orderBy(desc(funnelSubmissions.createdAt)).limit(10);
    
    // Calculate aggregate metrics
    const [stats] = await db
      .select({
        count: sql<number>`count(*)`,
        totalValue: sql<number>`sum(${funnelSubmissions.calculatedValue})`,
      })
      .from(funnelSubmissions);

    return NextResponse.json({
      success: true,
      submissions: list,
      stats: {
        count: Number(stats?.count || 0),
        totalValue: Number(stats?.totalValue || 0),
      }
    });
  } catch (error: any) {
    console.error("Failed to fetch funnel submissions:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { businessType, leadVolume, biggestProblem, email } = body;

    if (!businessType || !leadVolume || !biggestProblem) {
      return NextResponse.json(
        { success: false, error: "Missing required fields (businessType, leadVolume, biggestProblem)" },
        { status: 400 }
      );
    }

    // Calculate dynamic value based on lead volume & industry
    let baseValuePerLead = 150; // default estimated value per lead saved/converted
    if (businessType === "Roofing") baseValuePerLead = 450;
    else if (businessType === "Real Estate") baseValuePerLead = 600;
    else if (businessType === "Dental") baseValuePerLead = 250;
    else if (businessType === "Agency") baseValuePerLead = 300;

    let leadCount = 25;
    if (leadVolume === "0-50") leadCount = 25;
    else if (leadVolume === "50-200") leadCount = 125;
    else if (leadVolume === "200-500") leadCount = 350;
    else if (leadVolume === "500+") leadCount = 750;

    // Calculation: leadCount * baseValuePerLead * 0.20 (estimated qualification increase) * 12 (annual value)
    const calculatedValue = Math.round(leadCount * baseValuePerLead * 0.20 * 12);

    const [newSubmission] = await db
      .insert(funnelSubmissions)
      .values({
        businessType,
        leadVolume,
        biggestProblem,
        email: email || "",
        calculatedValue,
      })
      .returning();

    return NextResponse.json({ success: true, submission: newSubmission });
  } catch (error: any) {
    console.error("Failed to create funnel submission:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
