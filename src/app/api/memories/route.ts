import { NextResponse } from "next/server";
import { getAllMemories } from "@/lib/services/hindsight";

export async function GET() {
  try {
    const memories = await getAllMemories();
    return NextResponse.json(memories);
  } catch (error) {
    console.error("Memories API Error:", error);
    return NextResponse.json(
      { error: "Failed to retrieve memories." },
      { status: 500 }
    );
  }
}
