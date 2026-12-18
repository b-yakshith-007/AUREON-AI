'use client';

import React from 'react';
import Link from 'next/link';
import {
  MessageSquare,
  Code2,
  FileText,
  Eye,
  Mic,
  GraduationCap,
  Briefcase,
  Search,
  Sparkles,
  Bot,
  ArrowRight,
  Zap,
  ShieldCheck,
} from 'lucide-react';

const modules = [
  {
    title: 'Aureon Chat',
    description: 'Advanced conversational AI with complex reasoning and streaming responses.',
    icon: MessageSquare,
    href: '/dashboard/chat',
    color: 'from-purple-500 to-violet-600',
  },
  {
    title: 'Aureon Developer',
    description: 'Universal coding assistant, multi-language debugging, and sandboxed execution.',
    icon: Code2,
    href: '/dashboard/developer',
    color: 'from-violet-500 to-indigo-600',
  },
  {
    title: 'Aureon Documents',
    description: 'Create, edit, convert, and analyze PDF, Word, Excel, and text documents.',
    icon: FileText,
    href: '/dashboard/documents',
    color: 'from-cyan-500 to-blue-600',
  },
  {
    title: 'Aureon Vision',
    description: 'Multimodal image intelligence, object recognition, OCR, and diagram analysis.',
    icon: Eye,
    href: '/dashboard/vision',
    color: 'from-fuchsia-500 to-purple-600',
  },
  {
    title: 'Aureon Voice',
    description: 'Hands-free voice assistant with animated waveform orb and speech translation.',
    icon: Mic,
    href: '/dashboard/voice',
    color: 'from-emerald-500 to-teal-600',
  },
  {
    title: 'Aureon Study',
    description: 'Specialized education workspace, exam prep, flashcards, and step-by-step math.',
    icon: GraduationCap,
    href: '/dashboard/study',
    color: 'from-amber-500 to-orange-600',
  },
  {
    title: 'Aureon Work',
    description: 'Professional productivity, writing assistance, email drafting, and reports.',
    icon: Briefcase,
    href: '/dashboard/work',
    color: 'from-blue-500 to-cyan-600',
  },
  {
    title: 'Aureon Research',
    description: 'Intelligent web research with verified source citations and summaries.',
    icon: Search,
    href: '/dashboard/research',
    color: 'from-rose-500 to-pink-600',
  },
  {
    title: 'Aureon Create',
    description: 'Creative studio for AI image generation, social media, and content design.',
    icon: Sparkles,
    href: '/dashboard/create',
    color: 'from-purple-600 to-pink-500',
  },
  {
    title: 'Aureon Agents',
    description: 'Multi-step autonomous AI agents for complex multi-task execution.',
    icon: Bot,
    href: '/dashboard/agents',
    color: 'from-cyan-600 to-teal-500',
  },
];

export default function DashboardHome() {
  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-12">
      {/* Welcome Banner */}
      <div className="glass-panel p-8 rounded-3xl relative overflow-hidden border border-purple-500/20 bg-gradient-to-r from-purple-950/30 via-obsidian-900 to-cyan-950/20 shadow-2xl">
        <div className="absolute right-0 top-0 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-400 text-xs font-semibold">
            <Zap size={14} />
            <span>Welcome to Aureon AI 2.0 Ecosystem</span>
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight text-gray-100">
            One Intelligence. <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">Infinite Possibilities.</span>
          </h1>
          <p className="text-gray-400 max-w-2xl text-base">
            Select a specialized workspace below to begin creating, coding, analyzing, or collaborating with next-generation AI intelligence.
          </p>
        </div>
      </div>

      {/* Modules Grid */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-200">Ecosystem Workspaces</h2>
          <div className="flex items-center gap-2 text-xs text-gray-400">
            <ShieldCheck size={16} className="text-emerald-400" />
            <span>Secure & Sandboxed Environment</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {modules.map((mod) => {
            const Icon = mod.icon;
            return (
              <Link
                key={mod.title}
                href={mod.href}
                className="glass-panel p-6 rounded-2xl border border-gray-800/80 hover:border-purple-500/40 transition-all duration-300 group hover:shadow-xl hover:shadow-purple-500/5 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${mod.color} flex items-center justify-center text-white shadow-lg`}>
                    <Icon size={24} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-100 group-hover:text-purple-400 transition-colors">
                      {mod.title}
                    </h3>
                    <p className="text-sm text-gray-400 mt-1 line-clamp-2">
                      {mod.description}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold text-purple-400 mt-6 group-hover:translate-x-1 transition-transform">
                  <span>Launch Workspace</span>
                  <ArrowRight size={14} />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
