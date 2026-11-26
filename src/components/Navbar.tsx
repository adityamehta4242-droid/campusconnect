import React from 'react';
import { 
  GraduationCap, 
  Sparkles, 
  Trash2, 
  Info, 
  Settings 
} from 'lucide-react';

interface NavbarProps {
  onClearChat: () => void;
  onOpenCampusInfo: () => void;
  onOpenSettings: () => void;
  hasMessages: boolean;
  providerName?: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  onClearChat,
  onOpenCampusInfo,
  onOpenSettings,
  hasMessages,
  providerName = 'Lovable AI'
}) => {
  return (
    <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-slate-200/80 shadow-xs transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Brand / Logo */}
        <div className="flex items-center gap-3">
          <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-purple-600 shadow-md shadow-blue-500/20 text-white">
            <GraduationCap className="w-5 h-5" />
            <div className="absolute -top-1 -right-1 bg-amber-400 text-slate-900 rounded-full p-0.5 shadow-xs">
              <Sparkles className="w-2.5 h-2.5" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-lg tracking-tight bg-gradient-to-r from-slate-900 via-blue-950 to-indigo-900 bg-clip-text text-transparent">
                CampusConnect <span className="text-blue-600 font-extrabold">AI</span>
              </span>
              <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-200/60">
                100+ Colleges & JECRC (2026–27)
              </span>
            </div>
            <p className="text-[11px] text-slate-500 hidden sm:block">
              All-India College Enquiry & Admission Guide • 1800-120-5616
            </p>
          </div>
        </div>

        {/* Center: Online Status Indicator */}
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-50 border border-slate-200/70 shadow-2xs">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
          </span>
          <span className="text-xs font-semibold text-slate-700">Online</span>
          <span className="text-[11px] text-slate-400 hidden md:inline">• {providerName}</span>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* 100+ Colleges & JECRC Info Button */}
          <button
            onClick={onOpenCampusInfo}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg border border-slate-200 transition-colors"
            title="Browse 100+ Premier Colleges & JECRC University Details"
          >
            <Info className="w-3.5 h-3.5 text-blue-600" />
            <span className="hidden sm:inline">Colleges Directory (100+)</span>
          </button>

          {/* AI Settings / Model config */}
          <button
            onClick={onOpenSettings}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 hover:text-purple-600 hover:bg-purple-50 rounded-lg border border-slate-200 transition-colors"
            title="AI Engine Settings & API Keys"
          >
            <Settings className="w-3.5 h-3.5 text-purple-600" />
            <span className="hidden md:inline">AI Engine</span>
          </button>

          {/* Clear Chat Button */}
          <button
            onClick={onClearChat}
            disabled={!hasMessages}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-all ${
              hasMessages 
                ? 'text-slate-600 hover:text-rose-600 hover:bg-rose-50 border-slate-200 hover:border-rose-200' 
                : 'text-slate-300 border-slate-100 cursor-not-allowed bg-slate-50/50'
            }`}
            title="Clear Chat History"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Clear Chat</span>
          </button>
        </div>

      </div>
    </header>
  );
};
