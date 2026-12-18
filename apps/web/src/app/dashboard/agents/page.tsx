'use client';

import React from 'react';
import { Bot, Cpu, CheckCircle } from 'lucide-react';

export default function AgentsPage() {
  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <div className="glass-panel px-6 py-4 rounded-2xl flex items-center justify-between border border-gray-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-600 to-teal-500 flex items-center justify-center text-white shadow-md">
            <Bot size={22} />
          </div>
          <div>
            <h2 className="font-bold text-gray-100">Aureon Multi-Step Agents</h2>
            <p className="text-xs text-cyan-400">Autonomous task planning, tool execution, and problem solving</p>
          </div>
        </div>
      </div>

      <div className="glass-panel p-8 rounded-2xl border border-gray-800 space-y-6">
        <div className="flex items-center gap-3">
          <Cpu className="text-cyan-400" size={28} />
          <h3 className="text-2xl font-bold text-gray-100">Autonomous Agent Orchestration</h3>
        </div>
        <p className="text-gray-400 text-sm leading-relaxed">
          Aureon Agents can plan, execute, and verify complex multi-step tasks such as deep research reporting, full project structure generation, and multi-file code reviews with strict user approval gates.
        </p>
        <div className="flex items-center gap-2 text-xs text-emerald-400">
          <CheckCircle size={16} />
          <span>Secure Permission Gates Active</span>
        </div>
      </div>
    </div>
  );
}
