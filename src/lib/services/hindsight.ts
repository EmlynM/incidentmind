import { HindsightClient } from "@vectorize-io/hindsight-client";

const getHindsightClient = () => {
  const apiKey = process.env.HINDSIGHT_API_KEY;
  if (!apiKey || apiKey === "your_hindsight_api_key_here") {
    console.warn("HINDSIGHT_API_KEY is not configured.");
    return null;
  }
  
  const baseUrl = process.env.HINDSIGHT_API_URL || "https://api.vectorize.io";
  return new HindsightClient({ apiKey, baseUrl });
};

export async function searchHindsightMemory(query: string, service?: string) {
  const client = getHindsightClient();
  
  if (!client) {
    console.log("[Hindsight] Memory unavailable (no API key).");
    return []; // Return empty gracefully so the app doesn't crash, but UI will show 0 memories used
  }

  console.log(`[Hindsight] Searching memory for: "${query}"`);

  try {
    const response: any = await client.recall('incidentmind-bank', query, {
      tags: service ? [`service:${service}`] : undefined
    });
    
    // Process and return results based on expected structure
    const matches = (response.items || response.results || []).map((doc: any) => ({
      id: doc.id || Math.random().toString(),
      title: doc.metadata?.title || doc.content?.substring(0, 30) || "Historical Incident",
      service: doc.metadata?.service || service || "Unknown Service",
      rootCause: doc.metadata?.rootCause || "Unknown root cause",
      resolution: doc.metadata?.resolution || "Unknown resolution",
      outcome: doc.metadata?.outcome || "Unknown outcome",
      severity: doc.metadata?.severity || "High",
      date: doc.created_at || doc.timestamp || new Date().toISOString(),
    }));
    
    return matches;
  } catch (error) {
    console.error("[Hindsight] Search failed:", error);
    return []; // Graceful degradation
  }
}

export async function storeIncidentOutcome(incidentData: any) {
  const client = getHindsightClient();
  
  const newMemory = {
    id: `INC-${Math.floor(1000 + Math.random() * 9000)}`,
    title: incidentData.title,
    date: new Date().toISOString(),
    service: incidentData.service,
    severity: incidentData.severity,
    environment: incidentData.environment,
    rootCause: incidentData.actualRootCause,
    resolution: incidentData.resolutionSteps,
    outcome: `Resolved. ${incidentData.whatWorked} worked.`,
    status: "resolved",
  };

  if (!client) {
    console.log("[Hindsight] Memory unavailable (no API key). Cannot store.");
    return newMemory; // Return the object to UI so the demo flow can proceed without crashing
  }
  
  console.log(`[Hindsight] Storing new memory: ${incidentData.title}`);

  try {
    const contentText = `Incident: ${incidentData.title}
Service: ${incidentData.service}
Root Cause: ${incidentData.actualRootCause}
Resolution: ${incidentData.resolutionSteps}
Outcome: Resolved. ${incidentData.whatWorked} worked.`;

    await client.retain('incidentmind-bank', contentText, {
      metadata: {
        type: 'incident_resolution',
        service: incidentData.service,
        title: incidentData.title,
        rootCause: incidentData.actualRootCause,
        resolution: incidentData.resolutionSteps,
        outcome: `Resolved. ${incidentData.whatWorked} worked.`,
        severity: incidentData.severity
      },
      tags: ["incident", `service:${incidentData.service}`]
    });
  } catch (error) {
    console.error("[Hindsight] Store failed:", error);
  }

  return newMemory;
}

export async function getAllMemories() {
  const client = getHindsightClient();
  
  if (!client) {
    return []; // Return empty if no real connection
  }
  
  try {
    const response: any = await client.listMemories('incidentmind-bank', { limit: 50 });
    return (response.items || response.results || []).map((doc: any) => ({
      id: doc.id || Math.random().toString(),
      title: doc.metadata?.title || doc.content?.substring(0, 30) || "Historical Incident",
      service: doc.metadata?.service || "Unknown Service",
      rootCause: doc.metadata?.rootCause || "Unknown root cause",
      resolution: doc.metadata?.resolution || "Unknown resolution",
      outcome: doc.metadata?.outcome || "Unknown outcome",
      severity: doc.metadata?.severity || "High",
      date: doc.created_at || doc.timestamp || new Date().toISOString(),
    }));
  } catch (error) {
    console.error("[Hindsight] Get memories failed:", error);
    return [];
  }
}
