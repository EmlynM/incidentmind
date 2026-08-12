"use client";

import { useState } from "react";
import { Brain, Search, Loader2, CheckCircle2, ChevronRight, Wand2 } from "lucide-react";

export default function AnalyzePage() {
  const [formData, setFormData] = useState({
    title: "",
    service: "",
    severity: "High",
    environment: "Production",
    description: "",
  });

  const [loading, setLoading] = useState(false);
  const [loadingStage, setLoadingStage] = useState(0);
  const [result, setResult] = useState<any>(null);
  
  // Resolution State
  const [showResolution, setShowResolution] = useState(false);
  const [resolveForm, setResolveForm] = useState({
    actualRootCause: "",
    resolutionSteps: "",
    whatWorked: "",
  });
  const [resolved, setResolved] = useState(false);

  const handleDemoClick = () => {
    setFormData({
      title: "Checkout API returning 503",
      service: "Checkout API",
      severity: "Critical",
      environment: "Production",
      description: "After deployment v2.8.1, the checkout API began returning HTTP 503 errors. Error rate increased significantly within five minutes of deployment."
    });
  };

  const loadingSteps = [
    "Understanding incident...",
    "Searching Hindsight memory...",
    "Comparing historical incidents...",
    "Generating context-aware response plan..."
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);
    setResolved(false);
    setShowResolution(false);

    // Simulate multi-stage loading for demo effect
    for (let i = 0; i < loadingSteps.length; i++) {
      setLoadingStage(i);
      await new Promise(r => setTimeout(r, 800));
    }

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      setResult(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleResolve = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      await fetch("/api/resolve", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          ...resolveForm
        })
      });
      setResolved(true);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 max-w-6xl mx-auto flex gap-8 h-[calc(100vh-4rem)] overflow-hidden">
      
      {/* Left Column: Input Form */}
      <div className="w-1/3 flex flex-col gap-4 overflow-y-auto pr-2 pb-16">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold tracking-tight">New Incident</h2>
          <button 
            onClick={handleDemoClick}
            className="text-xs bg-primary/20 text-primary border border-primary/30 px-3 py-1 rounded-full hover:bg-primary/30 transition-colors flex items-center"
          >
            <Wand2 className="w-3 h-3 mr-1" />
            Demo Mode
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-400 mb-1">Title</label>
            <input 
              type="text" 
              required
              value={formData.title}
              onChange={e => setFormData({...formData, title: e.target.value})}
              className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all"
              placeholder="e.g. High latency on search API"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-1">Service</label>
              <input 
                type="text" 
                required
                value={formData.service}
                onChange={e => setFormData({...formData, service: e.target.value})}
                className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-primary/50"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-1">Environment</label>
              <select 
                value={formData.environment}
                onChange={e => setFormData({...formData, environment: e.target.value})}
                className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-primary/50 text-slate-200"
              >
                <option>Production</option>
                <option>Staging</option>
                <option>Development</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-400 mb-1">Severity</label>
            <div className="flex gap-2">
              {['Critical', 'High', 'Medium', 'Low'].map(sev => (
                <button
                  key={sev}
                  type="button"
                  onClick={() => setFormData({...formData, severity: sev})}
                  className={`flex-1 py-1.5 text-xs font-medium rounded border ${
                    formData.severity === sev 
                      ? 'bg-white/10 border-white/20 text-white' 
                      : 'bg-black/20 border-transparent text-slate-400 hover:bg-white/5'
                  }`}
                >
                  {sev}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-400 mb-1">Description</label>
            <textarea 
              required
              rows={6}
              value={formData.description}
              onChange={e => setFormData({...formData, description: e.target.value})}
              className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-primary/50 resize-none"
              placeholder="Describe the incident symptoms, logs, or metrics..."
            />
          </div>
          <button 
            type="submit" 
            disabled={loading || !formData.title}
            className="w-full bg-primary hover:bg-primary/90 text-white font-medium py-3 rounded-lg shadow-[0_0_20px_rgba(124,58,237,0.2)] disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
          >
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Brain className="w-5 h-5" />}
            {loading ? "Analyzing..." : "Analyze with IncidentMind"}
          </button>
        </form>
      </div>

      {/* Right Column: AI Response & Memory */}
      <div className="w-2/3 glass-panel rounded-2xl border border-white/10 overflow-hidden relative flex flex-col">
        {!loading && !result && (
          <div className="flex-1 flex flex-col items-center justify-center text-slate-500 opacity-60">
            <Brain className="w-16 h-16 mb-4 text-slate-600" />
            <p>Enter incident details and analyze to see IncidentMind in action.</p>
          </div>
        )}

        {loading && (
          <div className="flex-1 flex flex-col items-center justify-center">
            <div className="relative w-24 h-24 mb-8">
              <div className="absolute inset-0 border-4 border-primary/20 rounded-full animate-pulse" />
              <div className="absolute inset-0 border-4 border-primary border-t-transparent rounded-full animate-spin" />
              <Brain className="absolute inset-0 m-auto w-8 h-8 text-primary" />
            </div>
            <div className="space-y-3 w-64">
              {loadingSteps.map((step, idx) => (
                <div key={idx} className={`flex items-center gap-3 text-sm transition-opacity duration-500 ${idx === loadingStage ? 'text-primary font-medium opacity-100' : idx < loadingStage ? 'text-slate-400 opacity-100' : 'text-slate-600 opacity-40'}`}>
                  {idx < loadingStage ? <CheckCircle2 className="w-4 h-4 text-emerald-500" /> : <div className="w-4 h-4 rounded-full border-2 border-current" />}
                  {step}
                </div>
              ))}
            </div>
          </div>
        )}

        {!loading && result && (
          <div className="flex-1 overflow-y-auto p-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Memory Indicator */}
            <div className="flex items-center gap-2 mb-6 p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20 w-fit">
              <div className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
              </div>
              <span className="text-sm font-medium text-emerald-400">
                Hindsight Memory Used: {result.memoriesUsed?.length || 0} previous incidents retrieved
              </span>
            </div>

            {/* Markdown-like rendering for simplicity in demo */}
            <div className="prose prose-invert prose-emerald max-w-none prose-h2:text-xl prose-h2:mt-8 prose-h2:mb-4 prose-h2:text-primary-foreground prose-h2:font-semibold prose-li:text-slate-300">
              {result.response.split('\n').map((line: string, i: number) => {
                if (line.startsWith('## ')) {
                  const heading = line.replace('## ', '');
                  const isWhy = heading.toLowerCase().includes('why');
                  return (
                    <h2 key={i} className={isWhy ? "text-primary border-b border-primary/20 pb-2 flex items-center gap-2" : ""}>
                      {isWhy && <Brain className="w-5 h-5" />}
                      {heading}
                    </h2>
                  );
                }
                if (line.startsWith('- ')) return <li key={i}>{line.replace('- ', '').replace(/\*\*(.*?)\*\*/g, '$1')}</li>; // crude markdown list parsing
                if (line.match(/^\d+\.\s/)) return <p key={i} className="pl-4 border-l-2 border-white/10 my-2">{line}</p>;
                if (line.trim() === '') return <br key={i} />;
                return <p key={i} className="text-slate-300 leading-relaxed">{line.replace(/\*\*(.*?)\*\*/g, '$1')}</p>;
              })}
            </div>

            {/* Resolve Flow */}
            {!resolved && !showResolution && (
              <div className="mt-12 pt-8 border-t border-white/10">
                <button 
                  onClick={() => setShowResolution(true)}
                  className="bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400 border border-emerald-500/30 font-medium py-3 px-6 rounded-lg transition-colors flex items-center gap-2"
                >
                  <CheckCircle2 className="w-5 h-5" />
                  Resolve & Teach IncidentMind
                </button>
              </div>
            )}

            {showResolution && !resolved && (
              <div className="mt-12 pt-8 border-t border-white/10 animate-in fade-in zoom-in-95">
                <h3 className="text-xl font-bold mb-4">Teach IncidentMind</h3>
                <p className="text-sm text-slate-400 mb-6">Store this resolution in Hindsight memory so the agent can learn for next time.</p>
                <form onSubmit={handleResolve} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1">Actual Root Cause</label>
                    <input type="text" required className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-2 text-sm"
                      value={resolveForm.actualRootCause} onChange={e => setResolveForm({...resolveForm, actualRootCause: e.target.value})}
                      placeholder="e.g. Deployment v2.8.1 contained faulty gateway mapping" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1">Resolution Steps</label>
                    <input type="text" required className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-2 text-sm"
                      value={resolveForm.resolutionSteps} onChange={e => setResolveForm({...resolveForm, resolutionSteps: e.target.value})}
                      placeholder="e.g. Rolled back to v2.8.0" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1">What Worked?</label>
                    <input type="text" required className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-2 text-sm"
                      value={resolveForm.whatWorked} onChange={e => setResolveForm({...resolveForm, whatWorked: e.target.value})}
                      placeholder="e.g. Quick rollback instantly resolved the 503s" />
                  </div>
                  <button type="submit" className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-medium py-3 rounded-lg mt-4 transition-colors">
                    Save Learning to Hindsight
                  </button>
                </form>
              </div>
            )}

            {resolved && (
              <div className="mt-12 pt-8 border-t border-white/10 animate-in zoom-in fade-in duration-500">
                <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-xl p-6 text-center">
                  <div className="w-16 h-16 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="w-8 h-8 text-emerald-400" />
                  </div>
                  <h3 className="text-xl font-bold text-emerald-400 mb-2">Incident Learned Successfully</h3>
                  <p className="text-slate-300 text-sm">
                    This outcome has been stored in Hindsight. IncidentMind will use this experience when analyzing future incidents.
                  </p>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
