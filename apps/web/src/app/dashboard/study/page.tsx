'use client';

import React from 'react';
import { GraduationCap, BookOpen, Brain, Award } from 'lucide-react';

export default function StudyPage() {
  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <div className="glass-panel px-6 py-4 rounded-2xl flex items-center justify-between border border-gray-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 to-orange-600 flex items-center justify-center text-white shadow-md">
            <GraduationCap size={22} />
          </div>
          <div>
            <h2 className="font-bold text-gray-100">Aureon Study Assistant</h2>
            <p className="text-xs text-amber-400">Exam prep, flashcards, MCQs, and step-by-step problem solving</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-panel p-6 rounded-2xl border border-gray-800 space-y-4">
          <BookOpen className="text-amber-400" size={28} />
          <h3 className="font-bold text-lg text-gray-100">Flashcards & Notes</h3>
          <p className="text-sm text-gray-400">Generate intelligent flashcards from textbooks and lecture notes.</p>
        </div>
        <div className="glass-panel p-6 rounded-2xl border border-gray-800 space-y-4">
          <Brain className="text-orange-400" size={28} />
          <h3 className="font-bold text-lg text-gray-100">Exam Simulator</h3>
          <p className="text-sm text-gray-400">Practice with custom MCQs and detailed step-by-step explanations.</p>
        </div>
        <div className="glass-panel p-6 rounded-2xl border border-gray-800 space-y-4">
          <Award className="text-yellow-400" size={28} />
          <h3 className="font-bold text-lg text-gray-100">Progress Tracker</h3>
          <p className="text-sm text-gray-400">Monitor learning mastery across subjects and engineering topics.</p>
        </div>
      </div>
    </div>
  );
}
