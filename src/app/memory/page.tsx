"use client";

import { useEffect, useState } from "react";
import { Brain, Search, Database, Clock, RefreshCw } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

export default function MemoryExplorer() {
  const [memories, setMemories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetchMemories();
  }, []);

  const fetchMemories = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/memories");
      const data = await res.json();
      setMemories(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const filteredMemories = memories.filter(m => 
    m.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    m.service.toLowerCase().includes(searchTerm.toLowerCase()) ||
    m.rootCause.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-8 max-w-6xl mx-auto h-full flex flex-col animate-in fade-in">
      <header className="mb-8 flex justify-between items-end shrink-0">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2 flex items-center">
            <Brain className="w-8 h-8 mr-3 text-primary" />
            Hindsight Memory
          </h1>
          <p className="text-slate-400">Explore past incidents and resolutions learned by IncidentMind.</p>
        </div>
        <div className="flex gap-4 items-center">
          <div className="relative w-64">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
            <input 
              type="text"
              placeholder="Search memories..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="w-full bg-black/40 border border-white/10 rounded-lg pl-9 pr-4 py-2 text-sm focus:outline-none focus:border-primary/50"
            />
          </div>
          <button 
            onClick={fetchMemories}
            className="p-2 rounded-lg border border-white/10 hover:bg-white/5 text-slate-400"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto pr-2 pb-16">
        {loading ? (
          <div className="flex flex-col items-center justify-center h-64 text-slate-500">
            <Loader2 className="w-8 h-8 animate-spin mb-4 text-primary" />
            <p>Retrieving memories from Hindsight...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredMemories.map(memory => (
              <div key={memory.id} className="glass-panel rounded-xl p-6 border border-white/5 hover:border-primary/30 transition-colors group">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="font-semibold text-lg text-slate-200 group-hover:text-primary transition-colors">{memory.title}</h3>
                    <div className="flex gap-3 text-xs text-slate-500 mt-2">
                      <span className="flex items-center"><Database className="w-3 h-3 mr-1" /> {memory.service}</span>
                      <span className="flex items-center"><Clock className="w-3 h-3 mr-1" /> {formatDistanceToNow(new Date(memory.date), { addSuffix: true })}</span>
                    </div>
                  </div>
                  <span className={`px-2 py-1 text-xs font-medium rounded border ${
                    memory.severity === 'Critical' ? 'bg-red-500/10 border-red-500/20 text-red-400' : 
                    memory.severity === 'High' ? 'bg-orange-500/10 border-orange-500/20 text-orange-400' : 
                    'bg-yellow-500/10 border-yellow-500/20 text-yellow-400'
                  }`}>
                    {memory.severity}
                  </span>
                </div>
                
                <div className="space-y-3">
                  <div>
                    <span className="text-xs font-semibold text-slate-500 uppercase">Root Cause</span>
                    <p className="text-sm text-slate-300 mt-1">{memory.rootCause}</p>
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-emerald-500/70 uppercase">Resolution</span>
                    <p className="text-sm text-slate-300 mt-1">{memory.resolution}</p>
                  </div>
                  <div className="pt-3 border-t border-white/5">
                    <span className="text-xs font-semibold text-primary/70 uppercase">Outcome Learned</span>
                    <p className="text-sm text-slate-400 mt-1 italic">{memory.outcome}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function Loader2({ className }: { className?: string }) {
  return (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12a9 9 0 1 1-6.219-8.56"></path>
    </svg>
  );
}
