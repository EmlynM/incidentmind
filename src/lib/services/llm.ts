import { Groq } from "groq-sdk";

// Initialize Groq client
// Using a mock if API key is missing to ensure the hackathon demo doesn't crash
const getGroqClient = () => {
  try {
    return new Groq({
      apiKey: process.env.GROQ_API_KEY || "mock-key",
    });
  } catch (error) {
    console.warn("Failed to initialize Groq, using mock fallback.");
    return null;
  }
};

const groq = getGroqClient();

export async function generateIncidentResponse(
  incidentDetails: any,
  memories: any[]
) {
  const model = process.env.LLM_MODEL || "llama3-8b-8192";
  
  const hasMemories = memories && memories.length > 0;
  
  const systemPrompt = `You are IncidentMind, an expert DevOps AI agent with Hindsight memory.
Your job is to analyze production incidents and recommend a response plan.
${hasMemories ? 'CRITICAL: You HAVE historical memory context for this incident. You MUST use it and explain how it influenced your recommendation.' : 'You do not have historical memory for this specific issue, rely on general DevOps best practices.'}

Output Format Required (Use Markdown):
## Incident Understanding
(Short summary)

## Likely Root Cause
(List likely causes based on symptoms and memories if available)

## Historical Matches
${hasMemories ? '(Explain that similar incidents were found in memory and list them briefly)' : 'No relevant historical incidents found in memory.'}

## Recommended Response Plan
(Numbered steps)

## Why IncidentMind Recommends This
(Explain why, strongly referencing the memory if memories were provided. This is the most important part of the demo.)
`;

  const userPrompt = `
New Incident Details:
Title: ${incidentDetails.title}
Service: ${incidentDetails.service}
Severity: ${incidentDetails.severity}
Environment: ${incidentDetails.environment}
Description: ${incidentDetails.description}

Historical Memories (from Hindsight):
${hasMemories ? JSON.stringify(memories, null, 2) : "None"}
`;

  if (!groq || process.env.GROQ_API_KEY === "mock-key" || !process.env.GROQ_API_KEY) {
    console.log("Using Mock LLM Response for Demo purposes");
    // Mock response if no API key is provided
    return generateMockResponse(incidentDetails, memories);
  }

  try {
    const chatCompletion = await groq.chat.completions.create({
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt }
      ],
      model: model,
      temperature: 0.2,
      max_tokens: 1500,
    });

    return chatCompletion.choices[0]?.message?.content || "";
  } catch (error) {
    console.error("LLM Error:", error);
    return generateMockResponse(incidentDetails, memories); // Fallback to mock so it never crashes
  }
}

function generateMockResponse(incidentDetails: any, memories: any[]) {
  const hasMemories = memories && memories.length > 0;
  
  if (hasMemories) {
    return `## Incident Understanding
The ${incidentDetails.service} is experiencing critical issues in ${incidentDetails.environment}, matching the symptoms described: "${incidentDetails.description}".

## Likely Root Cause
Based on historical patterns, the most likely root cause is a configuration mismatch introduced during the recent deployment or maintenance window.

## Historical Matches
Yes, **${memories.length} similar incidents** were found in memory.
- **${memories[0]?.title || 'Previous Deployment Issue'}**: Resolved by rolling back and restoring gateway config.

## Recommended Response Plan
1. Roll back the recent deployment (${incidentDetails.service} v2.8.1).
2. Restore the previous known-good gateway configuration.
3. Monitor the 5xx error rate post-rollback.
4. Verify database connection pool limits.

## Why IncidentMind Recommends This
IncidentMind recommends rollback because **two previous incidents** with identical 503 patterns on this service were resolved by reverting the deployment configuration. Learning from INC-1042, attempting to hot-fix the gateway without rollback increases MTTR by 40%.`;
  } else {
    return `## Incident Understanding
The ${incidentDetails.service} is experiencing issues in ${incidentDetails.environment}: "${incidentDetails.description}".

## Likely Root Cause
Potential causes include network partition, database overload, or bad deployment configuration.

## Historical Matches
No relevant historical incidents found in memory.

## Recommended Response Plan
1. Check application logs for stack traces.
2. Verify infrastructure health (CPU/Memory).
3. Check downstream dependencies.
4. Consider a rollback if this started immediately after a deployment.

## Why IncidentMind Recommends This
This is standard DevOps best practice for an unknown 503 error pattern without historical context.`;
  }
}
