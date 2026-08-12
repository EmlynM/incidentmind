import { NextResponse } from "next/server";
import { searchHindsightMemory } from "@/lib/services/hindsight";
import { generateIncidentResponse } from "@/lib/services/llm";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    
    // 1. Understand Incident & Search Memory
    const memories = await searchHindsightMemory(body.description, body.service);
    
    // 2. Generate LLM Response using memory
    const llmResponse = await generateIncidentResponse(body, memories);

    // 3. Return combined payload to UI
    return NextResponse.json({
      response: llmResponse,
      memoriesUsed: memories,
      confidence: memories.length > 0 ? "High" : "Medium",
    });

  } catch (error) {
    console.error("Analysis API Error:", error);
    return NextResponse.json(
      { error: "Failed to analyze incident." },
      { status: 500 }
    );
  }
}
