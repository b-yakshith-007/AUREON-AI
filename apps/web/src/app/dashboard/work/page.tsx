'use client';

import React from 'react';
import { Briefcase, Mail, FileSpreadsheet, Calendar } from 'lucide-react';

export default function WorkPage() {
  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <div className="glass-panel px-6 py-4 rounded-2xl flex items-center justify-between border border-gray-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-500 to-cyan-600 flex items-center justify-center text-white shadow-md">
            <Briefcase size={22} />
          </div>
          <div>
            <h2 className="font-bold text-gray-100">Aureon Work Productivity</h2>
            <p className="text-xs text-blue-400">Email drafting, resume creation, meeting summaries & reports</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-panel p-6 rounded-2xl border border-gray-800 space-y-4">
          <Mail className="text-blue-400" size={28} />
          <h3 className="font-bold text-lg text-gray-100">Email & Cover Letters</h3>
          <p className="text-sm text-gray-400">Draft professional emails, proposals, and cover letters instantly.</p>
        </div>
        <div className="glass-panel p-6 rounded-2xl border border-gray-800 space-y-4">
          <FileSpreadsheet className="text-cyan-400" size={28} />
          <h3 className="font-bold text-lg text-gray-100">Data Analysis & Reports</h3>
          <p className="text-sm text-gray-400">Analyze datasets, summarize meeting notes, and generate executive reports.</p>
        </div>
        <div className="glass-panel p-6 rounded-2xl border border-gray-800 space-y-4">
          <Calendar className="text-indigo-400" size={28} />
          <h3 className="font-bold text-lg text-gray-100">Task Management</h3>
          <p className="text-sm text-gray-400">Organize project timelines, priorities, and workflow automations.</p>
        </div>
      </div>
    </div>
  );
}
