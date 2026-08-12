import { NextResponse } from "next/server";
import { storeIncidentOutcome } from "@/lib/services/hindsight";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    
    // Store resolution in Hindsight
    const newMemory = await storeIncidentOutcome(body);

    return NextResponse.json({
      success: true,
      memory: newMemory
    });

  } catch (error) {
    console.error("Resolution API Error:", error);
    return NextResponse.json(
      { error: "Failed to store incident resolution." },
      { status: 500 }
    );
  }
}
