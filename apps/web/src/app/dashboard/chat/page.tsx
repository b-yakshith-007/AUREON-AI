'use client';

import React, { useState } from 'react';
import {
  Send,
  Paperclip,
  Image as ImageIcon,
  Sparkles,
  Bot,
  User,
  Copy,
  RotateCcw,
  Check,
  ChevronDown,
} from 'lucide-react';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: 'Hello! I am Aureon AI, powered by advanced intelligence. How can I assist you with your projects, research, or coding today?',
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    // Simulate AI response stream
    setTimeout(() => {
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: `I have analyzed your request regarding "${userMessage.content}". As Aureon AI, I am fully equipped to handle advanced reasoning, code synthesis, document processing, and multi-step agent workflows. How would you like to proceed?`,
      };
      setMessages((prev) => [...prev, assistantMessage]);
      setLoading(false);
    }, 1000);
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="max-w-5xl mx-auto h-[calc(100vh-7rem)] flex flex-col justify-between">
      {/* Chat Header */}
      <div className="glass-panel px-6 py-4 rounded-2xl flex items-center justify-between mb-4 border border-gray-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 to-violet-600 flex items-center justify-center text-white shadow-md">
            <Bot size={22} />
          </div>
          <div>
            <h2 className="font-bold text-gray-100">Aureon Core Chat</h2>
            <p className="text-xs text-purple-400">Gemini Pro • Advanced Reasoning</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-obsidian-900 border border-gray-800 text-sm text-gray-300 hover:border-purple-500/50 transition-colors">
            <span>Gemini Pro</span>
            <ChevronDown size={14} />
          </button>
        </div>
      </div>

      {/* Messages Container */}
      <div className="flex-1 overflow-y-auto space-y-6 pr-4 scrollbar-thin">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex items-start gap-4 ${
              msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'
            }`}
          >
            <div
              className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 shadow-md ${
                msg.role === 'user'
                  ? 'bg-gradient-to-br from-cyan-500 to-blue-600 text-white'
                  : 'bg-gradient-to-br from-purple-600 to-violet-600 text-white'
              }`}
            >
              {msg.role === 'user' ? <User size={20} /> : <Bot size={20} />}
            </div>
            <div
              className={`max-w-2xl p-5 rounded-2xl leading-relaxed text-sm ${
                msg.role === 'user'
                  ? 'bg-purple-600 text-white rounded-tr-none shadow-lg shadow-purple-600/10'
                  : 'glass-panel text-gray-200 rounded-tl-none border border-gray-800'
              }`}
            >
              <p className="whitespace-pre-wrap">{msg.content}</p>
              {msg.role === 'assistant' && (
                <div className="flex items-center gap-3 mt-4 pt-3 border-t border-gray-800/80 text-gray-400">
                  <button
                    onClick={() => copyToClipboard(msg.content, msg.id)}
                    className="flex items-center gap-1.5 hover:text-purple-400 transition-colors text-xs"
                  >
                    {copiedId === msg.id ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                    <span>{copiedId === msg.id ? 'Copied' : 'Copy'}</span>
                  </button>
                  <button className="flex items-center gap-1.5 hover:text-purple-400 transition-colors text-xs">
                    <RotateCcw size={14} />
                    <span>Regenerate</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-600 to-violet-600 flex items-center justify-center text-white shadow-md animate-pulse">
              <Bot size={20} />
            </div>
            <div className="glass-panel px-5 py-4 rounded-2xl rounded-tl-none border border-gray-800 text-gray-400 text-sm flex items-center gap-3">
              <Sparkles size={16} className="text-purple-400 animate-spin" />
              <span>Aureon AI is thinking and synthesizing response...</span>
            </div>
          </div>
        )}
      </div>

      {/* Input Box */}
      <div className="mt-4">
        <form onSubmit={handleSend} className="glass-panel p-2.5 rounded-2xl border border-gray-800 flex items-center gap-3 shadow-xl">
          <div className="flex items-center gap-1 pl-2">
            <button
              type="button"
              className="p-2 rounded-xl text-gray-400 hover:text-purple-400 hover:bg-gray-800/50 transition-colors"
              title="Attach File"
            >
              <Paperclip size={18} />
            </button>
            <button
              type="button"
              className="p-2 rounded-xl text-gray-400 hover:text-purple-400 hover:bg-gray-800/50 transition-colors"
              title="Attach Image"
            >
              <ImageIcon size={18} />
            </button>
          </div>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask Aureon AI anything..."
            className="flex-1 bg-transparent border-none text-gray-200 placeholder-gray-500 focus:outline-none text-sm px-2"
          />
          <button
            type="submit"
            disabled={!input.trim() || loading}
            className={`p-3 rounded-xl bg-gradient-to-r from-purple-600 to-violet-600 text-white shadow-lg transition-all ${
              !input.trim() || loading ? 'opacity-50 cursor-not-allowed' : 'hover:from-purple-500 hover:to-violet-500'
            }`}
          >
            <Send size={18} />
          </button>
        </form>
        <p className="text-center text-[11px] text-gray-500 mt-2">
          Aureon AI can make mistakes. Verify important information. Powered by advanced Gemini models.
        </p>
      </div>
    </div>
  );
}
