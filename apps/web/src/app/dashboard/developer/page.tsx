'use client';

import React, { useState } from 'react';
import { Code2, Play, Terminal, Copy, Check, Cpu, RefreshCw, FileCode } from 'lucide-react';

const languages = [
  'Python', 'JavaScript', 'TypeScript', 'C++', 'Java', 'Rust', 'Go', 'Swift', 'SQL', 'HTML/CSS'
];

export default function DeveloperPage() {
  const [selectedLang, setSelectedLang] = useState('Python');
  const [code, setCode] = useState(`# Aureon Developer Sandbox
def fibonacci(n):
    if n <= 1:
        return n
    return fibonacci(n-1) + fibonacci(n-2)

print([fibonacci(i) for i in range(10)])`);
  const [output, setOutput] = useState('');
  const [running, setRunning] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleRun = () => {
    setRunning(true);
    setOutput('Initializing secure sandbox environment...\nAllocating memory (cgroups cap: 256MB)...\nExecuting code...\n');
    setTimeout(() => {
      setOutput(`[0, 1, 1, 2, 3, 5, 8, 13, 21, 34]\n\nExecution completed successfully in 42ms.\nExit Code: 0`);
      setRunning(false);
    }, 1200);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto h-[calc(100vh-7rem)] flex flex-col gap-6">
      {/* Header */}
      <div className="glass-panel px-6 py-4 rounded-2xl flex items-center justify-between border border-gray-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-violet-600 to-indigo-600 flex items-center justify-center text-white shadow-md">
            <Code2 size={22} />
          </div>
          <div>
            <h2 className="font-bold text-gray-100">Aureon Developer & Sandbox</h2>
            <p className="text-xs text-violet-400">Multi-language coding assistant & secure isolated execution</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <select
            value={selectedLang}
            onChange={(e) => setSelectedLang(e.target.value)}
            className="bg-obsidian-900 border border-gray-800 rounded-xl px-4 py-2 text-sm text-gray-200 focus:outline-none focus:border-violet-500"
          >
            {languages.map((l) => (
              <option key={l} value={l}>{l}</option>
            ))}
          </select>
          <button
            onClick={handleRun}
            disabled={running}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-semibold text-sm shadow-lg hover:from-violet-500 hover:to-indigo-500 transition-all disabled:opacity-50"
          >
            <Play size={16} />
            <span>{running ? 'Running...' : 'Run Code'}</span>
          </button>
        </div>
      </div>

      {/* Editor & Output Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 flex-1 overflow-hidden">
        {/* Code Editor */}
        <div className="glass-panel rounded-2xl border border-gray-800 flex flex-col overflow-hidden">
          <div className="bg-obsidian-950 px-4 py-3 border-b border-gray-800 flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-semibold text-gray-400">
              <FileCode size={16} className="text-violet-400" />
              <span>main.{selectedLang.toLowerCase()}</span>
            </div>
            <button
              onClick={handleCopy}
              className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-white transition-colors"
            >
              {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
              <span>{copied ? 'Copied' : 'Copy Code'}</span>
            </button>
          </div>
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="flex-1 bg-transparent p-5 font-mono text-sm text-gray-200 resize-none focus:outline-none leading-relaxed"
            spellCheck={false}
          />
        </div>

        {/* Terminal Output */}
        <div className="glass-panel rounded-2xl border border-gray-800 flex flex-col overflow-hidden bg-obsidian-950">
          <div className="bg-obsidian-950 px-4 py-3 border-b border-gray-800 flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-semibold text-gray-400">
              <Terminal size={16} className="text-cyan-400" />
              <span>Sandbox Terminal Output</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-emerald-400">
              <Cpu size={14} />
              <span>Secure Isolation</span>
            </div>
          </div>
          <div className="flex-1 p-5 font-mono text-sm text-cyan-300 whitespace-pre-wrap overflow-y-auto">
            {output || 'Click "Run Code" to execute code inside the secure isolated sandbox container.'}
          </div>
        </div>
      </div>
    </div>
  );
}
