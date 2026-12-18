'use client';

import React, { useState } from 'react';
import { Eye, Upload, Sparkles, Image as ImageIcon, CheckCircle2 } from 'lucide-react';

export default function VisionPage() {
  const [analyzed, setAnalyzed] = useState(false);

  return (
    <div className="max-w-7xl mx-auto h-[calc(100vh-7rem)] flex flex-col gap-6">
      <div className="glass-panel px-6 py-4 rounded-2xl flex items-center justify-between border border-gray-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-fuchsia-500 to-purple-600 flex items-center justify-center text-white shadow-md">
            <Eye size={22} />
          </div>
          <div>
            <h2 className="font-bold text-gray-100">Aureon Vision & Multimodal</h2>
            <p className="text-xs text-fuchsia-400">Image identification, OCR, screenshot analysis & diagram interpretation</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 flex-1 overflow-hidden">
        <div className="glass-panel rounded-2xl border border-gray-800 p-8 flex flex-col items-center justify-center text-center border-dashed border-gray-700">
          <div className="w-16 h-16 rounded-2xl bg-fuchsia-500/10 text-fuchsia-400 flex items-center justify-center mb-4">
            <Upload size={32} />
          </div>
          <h3 className="text-lg font-bold text-gray-200 mb-2">Upload or Drop Image</h3>
          <p className="text-sm text-gray-400 max-w-sm mb-6">Supports PNG, JPG, WEBP screenshots, diagrams, and scanned document photographs.</p>
          <button
            onClick={() => setAnalyzed(true)}
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-fuchsia-600 to-purple-600 text-white font-semibold text-sm shadow-lg hover:from-fuchsia-500 hover:to-purple-500 transition-all"
          >
            Simulate Vision Analysis
          </button>
        </div>

        <div className="glass-panel rounded-2xl border border-gray-800 p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-sm font-bold text-fuchsia-400 mb-4">
              <Sparkles size={18} />
              <span>Multimodal Intelligence Results</span>
            </div>
            {analyzed ? (
              <div className="space-y-4 text-sm text-gray-300">
                <div className="p-4 rounded-xl bg-obsidian-900 border border-gray-800 flex items-center gap-3">
                  <CheckCircle2 size={18} className="text-emerald-400" />
                  <span>Image identified as Architecture Diagram (Confidence: 99.4%)</span>
                </div>
                <p className="leading-relaxed">
                  The uploaded diagram illustrates a multi-tier cloud infrastructure with client requests routed through an API Gateway to microservices and relational storage. OCR extracted all labels successfully.
                </p>
              </div>
            ) : (
              <p className="text-gray-500 text-sm">Upload an image or click analyze to view multimodal intelligence output.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
