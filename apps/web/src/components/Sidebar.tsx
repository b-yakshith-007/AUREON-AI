'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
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
  Settings,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

const navItems = [
  { name: 'Aureon Chat', href: '/dashboard/chat', icon: MessageSquare },
  { name: 'Aureon Developer', href: '/dashboard/developer', icon: Code2 },
  { name: 'Aureon Documents', href: '/dashboard/documents', icon: FileText },
  { name: 'Aureon Vision', href: '/dashboard/vision', icon: Eye },
  { name: 'Aureon Voice', href: '/dashboard/voice', icon: Mic },
  { name: 'Aureon Study', href: '/dashboard/study', icon: GraduationCap },
  { name: 'Aureon Work', href: '/dashboard/work', icon: Briefcase },
  { name: 'Aureon Research', href: '/dashboard/research', icon: Search },
  { name: 'Aureon Create', href: '/dashboard/create', icon: Sparkles },
  { name: 'Aureon Agents', href: '/dashboard/agents', icon: Bot },
];

export default function Sidebar({ collapsed, onToggle }: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside
      className={`relative flex flex-col h-screen bg-obsidian-950 border-r border-gray-800/60 transition-all duration-300 ${
        collapsed ? 'w-20' : 'w-72'
      }`}
    >
      {/* Brand Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-800/60">
        {!collapsed && (
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 via-violet-600 to-cyan-400 p-[1px] shadow-lg shadow-purple-500/20">
              <div className="w-full h-full bg-obsidian-950 rounded-[11px] flex items-center justify-center font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">
                A
              </div>
            </div>
            <div>
              <h1 className="font-bold text-lg tracking-wider text-gray-100">AUREON</h1>
              <span className="text-[10px] text-purple-400 uppercase tracking-widest font-semibold">AI Ecosystem</span>
            </div>
          </div>
        )}
        <button
          onClick={onToggle}
          className="p-2 rounded-lg bg-obsidian-800/80 hover:bg-gray-800 text-gray-400 hover:text-white transition-colors"
          title={collapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
        >
          {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </button>
      </div>

      {/* Navigation Links */}
      <div className="flex-1 overflow-y-auto py-4 px-3 space-y-1.5 scrollbar-thin">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center gap-3 px-3.5 py-3 rounded-xl font-medium transition-all group ${
                isActive
                  ? 'bg-gradient-to-r from-purple-600/20 to-violet-600/10 text-purple-400 border border-purple-500/30 shadow-sm'
                  : 'text-gray-400 hover:text-gray-100 hover:bg-gray-800/50'
              }`}
              title={collapsed ? item.name : undefined}
            >
              <Icon
                size={22}
                className={`transition-colors flex-shrink-0 ${
                  isActive ? 'text-purple-400' : 'text-gray-400 group-hover:text-gray-200'
                }`}
              />
              {!collapsed && <span className="text-sm truncate">{item.name}</span>}
            </Link>
          );
        })}
      </div>

      {/* Footer / Settings */}
      <div className="p-3 border-t border-gray-800/60">
        <Link
          href="/dashboard/settings"
          className="flex items-center gap-3 px-3.5 py-3 rounded-xl text-gray-400 hover:text-gray-100 hover:bg-gray-800/50 transition-colors"
          title={collapsed ? 'Settings' : undefined}
        >
          <Settings size={22} className="flex-shrink-0" />
          {!collapsed && <span className="text-sm">Settings</span>}
        </Link>
      </div>
    </aside>
  );
}
