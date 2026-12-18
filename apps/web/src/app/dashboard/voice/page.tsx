'use client';

import React, { useState } from 'react';
import { Mic, MicOff, Volume2, Sparkles } from 'lucide-react';

export default function VoicePage() {
  const [listening, setListening] = useState(false);

  return (
    <div className="max-w-5xl mx-auto h-[calc(100vh-7rem)] flex flex-col items-center justify-center text-center gap-8">
      <div className="space-y-3">
        <h2 className="text-3xl font-extrabold text-gray-100">Aureon Voice Assistant</h2>
        <p className="text-gray-400 text-sm">Real-time speech-to-text, text-to-speech, and hands-free conversation.</p>
      </div>

      {/* Animated Orb */}
      <div className="relative flex items-center justify-center">
        {listening && (
          <div className="absolute w-48 h-48 rounded-full bg-emerald-500/20 animate-ping" />
        )}
        <div className={`w-36 h-36 rounded-full bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center shadow-2xl shadow-emerald-500/30 transition-all ${listening ? 'scale-110' : ''}`}>
          <Volume2 size={48} className="text-white animate-pulse" />
        </div>
      </div>

      <button
        onClick={() => setListening(!listening)}
        className={`flex items-center gap-3 px-8 py-4 rounded-2xl font-semibold text-white shadow-lg transition-all ${
          listening ? 'bg-rose-600 hover:bg-rose-500' : 'bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500'
        }`}
      >
        {listening ? <MicOff size={20} /> : <Mic size={20} />}
        <span>{listening ? 'Stop Listening' : 'Start Voice Conversation'}</span>
      </button>
    </div>
  );
}
