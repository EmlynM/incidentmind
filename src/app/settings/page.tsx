"use client";

import { Settings2, Key, Database, Bell } from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="p-8 max-w-6xl mx-auto animate-in fade-in">
      <header className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight mb-2 flex items-center">
          <Settings2 className="w-8 h-8 mr-3 text-primary" />
          Settings
        </h1>
        <p className="text-slate-400">Configure IncidentMind integrations and preferences.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="space-y-2">
          <button className="w-full text-left px-4 py-3 rounded-lg bg-white/10 text-white font-medium flex items-center">
            <Database className="w-5 h-5 mr-3" /> Hindsight Memory
          </button>
          <button className="w-full text-left px-4 py-3 rounded-lg text-slate-400 hover:bg-white/5 hover:text-slate-200 font-medium transition-colors flex items-center">
            <Key className="w-5 h-5 mr-3" /> LLM Configuration
          </button>
          <button className="w-full text-left px-4 py-3 rounded-lg text-slate-400 hover:bg-white/5 hover:text-slate-200 font-medium transition-colors flex items-center">
            <Bell className="w-5 h-5 mr-3" /> Notifications
          </button>
        </div>

        <div className="md:col-span-2 space-y-6">
          <div className="glass-panel p-6 rounded-xl border border-white/10">
            <h3 className="text-xl font-semibold mb-4">Hindsight Integration</h3>
            <p className="text-sm text-slate-400 mb-6">Connect IncidentMind to your Vectorize.io Hindsight project to enable long-term memory.</p>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Hindsight API URL</label>
                <input type="text" className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-2 text-sm text-slate-500" value="https://api.vectorize.io" disabled />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Hindsight API Key</label>
                <input type="password" className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-2 text-sm text-slate-500" value="************************" disabled />
                <p className="text-xs text-slate-500 mt-1">Configured via environment variables for security.</p>
              </div>
              <div className="pt-4 flex justify-end">
                <button className="bg-primary hover:bg-primary/90 text-white font-medium py-2 px-6 rounded-lg transition-colors cursor-not-allowed opacity-50">
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
