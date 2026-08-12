"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Brain, Activity, History, Settings, BarChart2 } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { name: "Dashboard", href: "/", icon: BarChart2 },
  { name: "Analyze Incident", href: "/analyze", icon: Activity },
  { name: "Memory", href: "/memory", icon: History },
  { name: "Settings", href: "/settings", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 border-r border-white/10 bg-[#050508] flex flex-col h-full">
      <div className="h-16 flex items-center px-6 border-b border-white/5">
        <Brain className="w-6 h-6 text-primary mr-3" />
        <span className="font-bold text-lg tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-400">
          IncidentMind
        </span>
      </div>
      
      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4 px-2">
          Menu
        </div>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 group",
                isActive 
                  ? "bg-primary/10 text-primary" 
                  : "text-slate-400 hover:bg-white/5 hover:text-slate-200"
              )}
            >
              <Icon className={cn("w-5 h-5 mr-3 transition-colors duration-200", isActive ? "text-primary" : "text-slate-500 group-hover:text-slate-300")} />
              {item.name}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-white/5">
        <div className="glass-panel p-4 rounded-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-16 h-16 bg-primary/20 rounded-full blur-2xl -mr-8 -mt-8" />
          <div className="text-xs text-slate-400 mb-1">Status</div>
          <div className="flex items-center text-sm font-medium text-emerald-400">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse mr-2" />
            Hindsight Active
          </div>
        </div>
      </div>
    </aside>
  );
}
