---
title: IncidentMind - AI Agents That Learn Using Hindsight
theme: night
---

# IncidentMind 🧠
**"An AI Incident Response Agent That Remembers What Happened Before."**

Built for the *AI Agents That Learn Using Hindsight* Hackathon

---

## 🛑 The Problem
When a production incident occurs, engineers lose critical time:
- Searching old Jira tickets
- Digging through Slack channels
- Reading outdated postmortems

Generic AI chatbots can't help because they **don't know your specific infrastructure**. They lack memory.

---

## 💡 The Solution: IncidentMind
IncidentMind is an AI-powered incident response assistant with a persistent memory layer powered by **Vectorize.io Hindsight**.

It doesn't just guess based on internet data. It remembers previous outages, root causes, and successful fixes specific to your environments.

---

## ⚙️ How It Works (The Architecture)

1. **New Incident**: Engineer inputs the symptoms (e.g., "Checkout API 503 errors").
2. **Hindsight Search**: The backend queries Hindsight for similar historical incidents.
3. **Contextual Analysis**: A fast LLM (Groq) analyzes the symptoms *combined* with the historical Hindsight data.
4. **Recommendation**: The AI generates a response plan explicitly citing previous incidents.
5. **Learning**: Once resolved, the outcome is stored back into Hindsight so the agent gets smarter for next time.

---

## 🧠 Why Hindsight is the Core Innovation

Memory is not a decorative feature in IncidentMind—it is the **core intelligence layer**. 

**Without Hindsight:**
> "Possible causes for a 503 include network issues, database overload, or bad deployments." *(Generic, unhelpful)*

**With Hindsight:**
> "This matches 2 previous incidents on the Checkout API. Both occurred immediately after deployments and were resolved by a rollback. I recommend rolling back to v2.8.0." *(Actionable, context-aware)*

---

## 📈 Real-World Impact

By utilizing Hindsight memory, IncidentMind provides:
- **Faster MTTR (Mean Time To Resolution):** Engineers don't repeat past mistakes.
- **Continuous Learning:** The organization's tribal knowledge is digitized and instantly accessible.
- **Confidence:** AI recommendations are backed by real historical evidence, not hallucinations.

---

## 🚀 Tech Stack

- **Frontend & Backend:** Next.js (App Router), Tailwind CSS
- **AI Agent LLM:** Groq (llama3-8b-8192) for blazing-fast inference
- **Memory Layer:** `@vectorize-io/hindsight-client` SDK

---

## 🎉 Thank You

**IncidentMind:** Turning every incident into a permanent learning experience.
