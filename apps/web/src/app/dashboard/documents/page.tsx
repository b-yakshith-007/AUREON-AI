'use client';

import React, { useState } from 'react';
import { FileText, Download, Sparkles, Plus, Edit3, FileSpreadsheet, FileCheck } from 'lucide-react';

export default function DocumentsPage() {
  const [docTitle, setDocTitle] = useState('Project_Proposal_Aureon.docx');
  const [docContent, setDocContent] = useState(`# Aureon AI 2.0 Project Proposal

## Executive Summary
Aureon AI is the premier next-generation intelligence ecosystem designed to empower developers, students, and enterprises with advanced tools across coding, documents, vision, and voice.

## Objectives
1. Deliver high-performance AI reasoning and code generation.
2. Provide seamless document creation, OCR, and editing capabilities.
3. Maintain robust sandboxed security and privacy controls.

## Conclusion
Aureon AI sets a new benchmark in commercial AI platforms.`);

  return (
    <div className="max-w-7xl mx-auto h-[calc(100vh-7rem)] flex flex-col gap-6">
      {/* Header */}
      <div className="glass-panel px-6 py-4 rounded-2xl flex items-center justify-between border border-gray-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-white shadow-md">
            <FileText size={22} />
          </div>
          <div>
            <h2 className="font-bold text-gray-100">Aureon Documents Workspace</h2>
            <p className="text-xs text-cyan-400">PDF, Word, Excel creation, editing, and Document AI</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-obsidian-900 border border-gray-800 text-sm text-gray-300 hover:border-cyan-500/50 transition-colors">
            <Sparkles size={16} className="text-cyan-400" />
            <span>AI Summarize & Rewrite</span>
          </button>
          <button className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 text-white font-semibold text-sm shadow-lg hover:from-cyan-500 hover:to-blue-500 transition-all">
            <Download size={16} />
            <span>Export File</span>
          </button>
        </div>
      </div>

      {/* Editor Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 flex-1 overflow-hidden">
        {/* Sidebar file list */}
        <div className="glass-panel rounded-2xl border border-gray-800 p-4 flex flex-col gap-3">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Workspace Files</span>
            <button className="p-1.5 rounded-lg bg-cyan-500/10 text-cyan-400 hover:bg-cyan-500/20 transition-colors">
              <Plus size={16} />
            </button>
          </div>
          <div className="space-y-2 overflow-y-auto flex-1">
            <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-sm font-medium flex items-center gap-3">
              <FileText size={18} />
              <span className="truncate">Project_Proposal.docx</span>
            </div>
            <div className="p-3 rounded-xl bg-obsidian-900 border border-gray-800 text-gray-300 text-sm font-medium flex items-center gap-3 hover:border-gray-700 transition-colors cursor-pointer">
              <FileSpreadsheet size={18} className="text-emerald-400" />
              <span className="truncate">Financial_Model.xlsx</span>
            </div>
            <div className="p-3 rounded-xl bg-obsidian-900 border border-gray-800 text-gray-300 text-sm font-medium flex items-center gap-3 hover:border-gray-700 transition-colors cursor-pointer">
              <FileCheck size={18} className="text-purple-400" />
              <span className="truncate">Research_Paper.pdf</span>
            </div>
          </div>
        </div>

        {/* Main Document Editor */}
        <div className="lg:col-span-3 glass-panel rounded-2xl border border-gray-800 flex flex-col overflow-hidden">
          <div className="bg-obsidian-950 px-6 py-3 border-b border-gray-800 flex items-center justify-between">
            <input
              type="text"
              value={docTitle}
              onChange={(e) => setDocTitle(e.target.value)}
              className="bg-transparent font-semibold text-gray-200 text-sm focus:outline-none border-b border-transparent focus:border-cyan-500"
            />
            <div className="flex items-center gap-2 text-xs text-gray-400">
              <Edit3 size={14} className="text-cyan-400" />
              <span>Auto-saved</span>
            </div>
          </div>
          <textarea
            value={docContent}
            onChange={(e) => setDocContent(e.target.value)}
            className="flex-1 bg-transparent p-6 text-sm text-gray-200 resize-none focus:outline-none leading-relaxed"
          />
        </div>
      </div>
    </div>
  );
}
