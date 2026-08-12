# IncidentMind - 60 Second Hackathon Demo Script

> **Tip for Recording:** Keep your screen recording focused on the IncidentMind browser window. Move the mouse purposefully. Don't speak too fast, let the UI do the talking.

---

### [0:00 - 0:05] The Hook
*(Screen shows the IncidentMind Dashboard. Dark mode looks sleek.)*
**Speaker:** "Hi everyone, we built IncidentMind. Normal AI gives you generic DevOps advice. IncidentMind is an AI incident response agent that uses Hindsight memory to remember exactly what happened to *your* system before."

### [0:05 - 0:15] The Incident
*(Click on "Analyze an Incident" in the top right.)*
**Speaker:** "Let's say a P0 incident fires: our Checkout API is returning 503 errors right after a deployment."
*(Click the "Demo Mode" wand icon in the UI. The form auto-fills instantly.)*
**Speaker:** "We input the symptoms and ask IncidentMind to analyze."
*(Click 'Analyze with IncidentMind')*

### [0:15 - 0:30] Hindsight Retrieval (The Magic)
*(The UI shows the loading steps: "Searching Hindsight memory...", "Comparing historical incidents...")*
**Speaker:** "Right now, it's not just prompting an LLM. It's querying the Vectorize.io Hindsight API to search our historical infrastructure memories for this exact pattern."

### [0:30 - 0:45] The Contextual Response
*(The AI response appears. Scroll down to highlight 'Historical Matches' and 'Why IncidentMind Recommends This'.)*
**Speaker:** "Look here: IncidentMind found two historical matches in Hindsight. Instead of giving us generic troubleshooting steps, the AI explicitly recommends rolling back the deployment *because* it remembers that a rollback resolved this exact 503 issue last month."

### [0:45 - 0:60] The Learning Loop (Resolution)
*(Scroll down and click 'Resolve & Teach IncidentMind'. The form appears.)*
**Speaker:** "When we fix the issue, we don't just close a Jira ticket. We store the resolution back into Hindsight."
*(Quickly fill in the resolution: "Rolled back to v2.8.0", then click "Save Learning")*
**Speaker:** "IncidentMind just learned from this outage. The next time it happens, our MTTR will be even faster. That's the power of Hindsight memory."
*(End video on the green success confirmation message)*
