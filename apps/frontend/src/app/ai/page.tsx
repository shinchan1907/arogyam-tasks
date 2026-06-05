"use client";

import { useState } from 'react';
import { Bot, Send, User, Sparkles, Activity, AlertTriangle } from 'lucide-react';

export default function AIPage() {
  const [messages, setMessages] = useState<{role: 'user' | 'ai', text: string}[]>([
    { role: 'ai', text: 'Hello! I am your Arogyam Digital Ops Analyst. Would you like me to generate a weekly department summary, check for task bottlenecks, or rebalance workload?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim()) return;
    const userMsg = input;
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setInput('');
    setIsLoading(true);

    try {
      setTimeout(() => {
        setMessages(prev => [...prev, { 
          role: 'ai', 
          text: `I've analyzed the current sprint using the 'get_campaign_risks' MCP tool. \n\nWe have 2 high-risk items in the "Allergy Rakshak Launch". Ankit is currently at 110% capacity. I recommend re-assigning the 'Meta Ads Setup' to Priya, who currently has 40% availability.` 
        }]);
        setIsLoading(false);
      }, 1500);
    } catch (err) {
      setIsLoading(false);
    }
  };

  return (
    <div className="h-[calc(100vh-140px)] flex gap-6">
      <div className="w-80 flex flex-col gap-4 hidden lg:flex">
        <div className="glass-panel p-5 bg-primary/10 border-primary/20">
          <div className="flex items-center gap-3 mb-4">
            <Sparkles className="text-primary" size={24} />
            <h2 className="font-semibold text-white">Suggested Prompts</h2>
          </div>
          <div className="flex flex-col gap-2">
            <button className="text-left p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors text-sm text-zinc-300">Generate Weekly Team Summary</button>
            <button className="text-left p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors text-sm text-zinc-300">Analyze Handoff Failures</button>
            <button className="text-left p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors text-sm text-zinc-300">Rebalance Current Workload</button>
          </div>
        </div>
        
        <div className="glass-panel p-5 flex-1 bg-black/40">
          <h3 className="text-sm font-medium text-zinc-400 mb-4 uppercase tracking-wider">System Health</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-zinc-300 flex items-center gap-2"><Activity size={16} className="text-emerald-400" /> Velocity</span>
              <span className="font-mono text-sm text-white">92%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-zinc-300 flex items-center gap-2"><AlertTriangle size={16} className="text-orange-400" /> At Risk</span>
              <span className="font-mono text-sm text-white">3 tasks</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 glass-panel flex flex-col bg-black/20 overflow-hidden relative">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent pointer-events-none" />
        
        <div className="p-5 border-b border-white/5 bg-black/20 flex items-center gap-3 z-10">
          <div className="h-10 w-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg">
            <Bot size={20} className="text-white" />
          </div>
          <div>
            <h1 className="font-semibold text-white">Digital Ops Analyst</h1>
            <p className="text-xs text-accent">Gemini 1.5 Pro via MCP</p>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6 z-10 scrollbar-thin scrollbar-thumb-white/10">
          {messages.map((m, i) => (
            <div key={i} className={`flex gap-4 ${m.role === 'user' ? 'flex-row-reverse' : ''}`}>
              <div className={`h-8 w-8 rounded-full flex items-center justify-center shrink-0 shadow-lg ${
                m.role === 'ai' ? 'bg-gradient-to-br from-primary to-accent text-white' : 'bg-zinc-700 text-white'
              }`}>
                {m.role === 'ai' ? <Bot size={16} /> : <User size={16} />}
              </div>
              <div className={`p-4 rounded-2xl max-w-[80%] whitespace-pre-wrap leading-relaxed ${
                m.role === 'user' ? 'bg-primary/80 text-white rounded-tr-sm' : 'glass-panel bg-zinc-900/80 text-zinc-200 rounded-tl-sm'
              }`}>
                {m.text}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex gap-4">
              <div className="h-8 w-8 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center shrink-0 animate-pulse">
                <Bot size={16} className="text-white" />
              </div>
              <div className="p-4 rounded-2xl glass-panel bg-zinc-900/80 text-zinc-400 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-primary animate-bounce" />
                <div className="w-2 h-2 rounded-full bg-primary animate-bounce delay-75" />
                <div className="w-2 h-2 rounded-full bg-primary animate-bounce delay-150" />
              </div>
            </div>
          )}
        </div>

        <div className="p-4 border-t border-white/5 bg-black/40 z-10">
          <div className="flex gap-3">
            <input 
              type="text" 
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && sendMessage()}
              placeholder="Ask the Digital Ops Analyst..."
              className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
            />
            <button 
              onClick={sendMessage}
              disabled={isLoading || !input.trim()}
              className="bg-primary hover:bg-primary/90 disabled:opacity-50 text-white h-12 w-12 rounded-xl flex items-center justify-center transition-all shadow-lg shadow-primary/20"
            >
              <Send size={18} className="ml-1" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
