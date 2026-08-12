"use client";

import Link from "next/link";
import { ArrowRight, Activity, Brain, Clock, ShieldCheck, Zap } from "lucide-react";
import { demoMetrics, demoIncidents } from "@/lib/demo-data";
import { formatDistanceToNow } from "date-fns";

export default function Dashboard() {
  return (
    <div className="p-8 max-w-6xl mx-auto space-y-8 animate-in fade-in duration-500">
      <header className="flex items-end justify-between">
        <div>
          <h1 className="text-4xl font-bold tracking-tight mb-2">Dashboard</h1>
          <p className="text-slate-400">Your incident response agent with a memory.</p>
        </div>
        <div className="flex gap-4">
          <Link 
            href="/memory" 
            className="px-4 py-2 rounded-lg font-medium text-sm border border-white/10 hover:bg-white/5 transition-colors"
          >
            Explore Memory
          </Link>
          <Link 
            href="/analyze" 
            className="px-4 py-2 rounded-lg font-medium text-sm bg-primary hover:bg-primary/90 text-primary-foreground shadow-[0_0_20px_rgba(124,58,237,0.3)] transition-all flex items-center"
          >
            Analyze an Incident
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </div>
      </header>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard 
          title="Incidents Remembered" 
          value={demoMetrics.memoriesCreated} 
          icon={Brain} 
          trend="+3 this week" 
        />
        <MetricCard 
          title="Successful Resolutions" 
          value={demoMetrics.resolvedIncidents} 
          icon={ShieldCheck} 
          trend="100% success rate" 
        />
        <MetricCard 
          title="Knowledge Reused" 
          value={demoMetrics.memoriesReused} 
          icon={Activity} 
          trend="35% reuse rate" 
        />
        <div className="glass-panel rounded-xl p-5 relative overflow-hidden group">
          <div className="absolute -right-6 -top-6 w-24 h-24 bg-emerald-500/10 rounded-full blur-2xl group-hover:bg-emerald-500/20 transition-all" />
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-slate-400">Resolution Time</h3>
            <Clock className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-white">{demoMetrics.avgResolutionTimeWithMemory}m</span>
            <span className="text-sm text-emerald-400 font-medium tracking-tight border border-emerald-500/20 bg-emerald-500/10 px-2 py-0.5 rounded-full">
              with memory
            </span>
          </div>
          <div className="mt-2 text-xs text-slate-500 flex items-center">
            <span className="line-through mr-1">{demoMetrics.avgResolutionTimeNoMemory}m</span> without memory
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Incidents */}
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-xl font-semibold tracking-tight">Recent Incidents</h2>
          <div className="glass-panel rounded-xl overflow-hidden border border-white/5">
            <div className="divide-y divide-white/5">
              {demoIncidents.slice(0, 4).map((incident) => (
                <div key={incident.id} className="p-4 hover:bg-white/[0.02] transition-colors flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className={`w-2 h-2 rounded-full ${incident.severity === 'Critical' ? 'bg-red-500' : incident.severity === 'High' ? 'bg-orange-500' : 'bg-yellow-500'}`} />
                    <div>
                      <div className="font-medium text-slate-200">{incident.title}</div>
                      <div className="text-xs text-slate-500 mt-1 flex gap-3">
                        <span>{incident.id}</span>
                        <span>{incident.service}</span>
                        <span>{formatDistanceToNow(new Date(incident.date), { addSuffix: true })}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-xs font-medium px-2 py-1 rounded bg-white/5 text-slate-300">
                    {incident.status}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* How it works */}
        <div className="space-y-4">
          <h2 className="text-xl font-semibold tracking-tight">Hindsight Impact</h2>
          <div className="glass-panel rounded-xl p-6 border border-primary/20 relative overflow-hidden h-[calc(100%-2.5rem)]">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl" />
            
            <div className="space-y-6 relative z-10">
              <div className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center shrink-0 border border-slate-700">
                  <span className="text-xs font-bold text-slate-400">1</span>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-200 mb-1">New Incident Occurs</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">IncidentMind analyzes the symptoms and environment.</p>
                </div>
              </div>
              
              <div className="w-0.5 h-6 bg-gradient-to-b from-slate-700 to-primary/50 ml-4 -my-4" />
              
              <div className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center shrink-0 border border-primary/30">
                  <Brain className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-primary-foreground mb-1">Hindsight Memory</h4>
                  <p className="text-xs text-primary-foreground/70 leading-relaxed">Retrieves similar past incidents, root causes, and successful fixes.</p>
                </div>
              </div>

              <div className="w-0.5 h-6 bg-gradient-to-b from-primary/50 to-emerald-500/50 ml-4 -my-4" />

              <div className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center shrink-0 border border-emerald-500/30">
                  <Zap className="w-4 h-4 text-emerald-400" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-emerald-400 mb-1">Smarter Resolution</h4>
                  <p className="text-xs text-emerald-400/70 leading-relaxed">Generates a highly contextual plan. New outcomes are saved back to memory.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function MetricCard({ title, value, icon: Icon, trend }: { title: string, value: number, icon: any, trend: string }) {
  return (
    <div className="glass-panel rounded-xl p-5 border border-white/5 hover:border-white/10 transition-colors">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-slate-400">{title}</h3>
        <Icon className="w-4 h-4 text-slate-500" />
      </div>
      <div className="text-3xl font-bold text-white mb-1">{value}</div>
      <div className="text-xs text-slate-500">{trend}</div>
    </div>
  );
}
