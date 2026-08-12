# IncidentMind 🧠

> "An AI Incident Response Agent That Remembers What Happened Before."

IncidentMind is an AI-powered incident response assistant for software and DevOps teams. Normal AI gives you a generic answer based on public knowledge. IncidentMind uses **Hindsight** to remember what happened to *your* system before, recalling root causes, fixes, and outcomes to generate smarter, context-aware response plans.

Built for the **AI Agents That Learn Using Hindsight Hackathon**.

## 🌟 The Core Innovation: Hindsight Memory

Memory in IncidentMind is not an optional feature or a generic chat log—it is the core intelligence layer.

1. **New Incident**: An engineer submits incident details (e.g., "Checkout API returning 503").
2. **Hindsight Retrieval**: The backend queries the Hindsight Memory layer for similar historical incidents.
3. **Contextual Analysis**: The LLM analyzes the incident *using* the retrieved memories to pinpoint exactly what happened last time.
4. **Resolution**: The engineer resolves the incident.
5. **Hindsight Learning**: The outcome (what worked, what failed, root cause) is stored back into Hindsight.
6. **Continuous Improvement**: The agent becomes smarter and more tailored to your infrastructure over time.

## 🏗️ Architecture

```mermaid
graph TD
    User([Engineer]) -->|Submits Incident| UI[IncidentMind UI]
    UI -->|POST /api/analyze| Backend[API Routes]
    
    Backend -->|1. Search Similar| Hindsight[(Hindsight Memory)]
    Hindsight -.->|Historical Incidents| Backend
    
    Backend -->|2. Analyze with Context| LLM[Groq LLM]
    LLM -.->|Response Plan| Backend
    
    Backend -->|3. Return Recommendation| UI
    
    User -->|Resolves Incident| UI
    UI -->|POST /api/resolve| Backend
    Backend -->|4. Store Learning| Hindsight
```

## 🚀 Setup & Running Locally

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Environment Variables**
   Create a `.env` file based on `.env.example`:
   ```bash
   cp .env.example .env
   ```
   Add your keys:
   - `HINDSIGHT_API_KEY`: Get from [Hindsight Cloud](https://ui.hindsight.vectorize.io)
   - `GROQ_API_KEY`: Get from Groq Console

3. **Start the Development Server**
   ```bash
   npm run dev
   ```

4. **Open Application**
   Navigate to `http://localhost:3000`

## 🎥 How to Demo (60-Second Script)

1. Open **IncidentMind** at `http://localhost:3000`.
2. Click **"Analyze an Incident"**.
3. Click the **"Demo Mode"** button (magic wand) to auto-fill the form with a critical 503 error scenario.
4. Click **"Analyze with IncidentMind"**.
5. *Point out the loading sequence:* Explain that the agent is actively querying Hindsight for similar past incidents.
6. *Review the Response:* Show the **Historical Matches** and **Why IncidentMind Recommends This** sections. Highlight that the AI didn't just guess; it knew that a previous deployment rollback fixed this *exact* issue.
7. Click **"Resolve & Teach IncidentMind"**.
8. Auto-fill the resolution and click **"Save Learning to Hindsight"**.
9. Conclude: *"IncidentMind just learned from this incident. The next time it happens, MTTR will be even faster. That's the power of Hindsight."*

## 🛠️ Tech Stack

- **Frontend:** Next.js (App Router), React, TypeScript, Tailwind CSS
- **Icons & UI:** Lucide React, Custom Glassmorphism UI
- **Backend:** Next.js API Routes
- **AI Agent:** Groq SDK (llama3-8b-8192)
- **Memory Layer:** Hindsight by Vectorize.io (`@vectorize-io/hindsight-client`)

## 🔮 Future Scope

- Slack/Microsoft Teams integration for ChatOps.
- PagerDuty automated incident ingestion.
- Predictive incident detection before alerts fire.
- Multi-agent architecture (DB Agent, Network Agent) all sharing one Hindsight brain.
