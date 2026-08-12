import React from 'react';
import { Layers, ShieldCheck, Sparkles, Tag, Mail } from 'lucide-react';

interface HeaderProps {
  onOpenTestModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenTestModal }) => {
  return (
    <header className="border-b border-slate-200 bg-white/80 backdrop-blur-md sticky top-0 z-30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-600 flex items-center justify-center text-white shadow-md shadow-indigo-200">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold text-slate-900 tracking-tight">
                  Tags & Emails Equal Splitter
                </h1>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-100">
                  <Sparkles className="w-3 h-3" /> Accurate & Fast
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                Divide lists into mathematically equal parts while preserving exact original order
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onOpenTestModal}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-200 rounded-lg transition-colors cursor-pointer"
              title="Run automated verification suite for all edge cases"
            >
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Verify Algorithm (10 Tests)</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
