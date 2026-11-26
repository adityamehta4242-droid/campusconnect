import React, { useState, useRef, useEffect } from 'react';
import { Send, Sparkles } from 'lucide-react';
import { QUICK_QUESTIONS } from '../constants/quickQuestions';

interface ChatInputProps {
  onSendMessage: (message: string) => void;
  isLoading: boolean;
  hasMessages: boolean;
}

export const ChatInput: React.FC<ChatInputProps> = ({
  onSendMessage,
  isLoading,
  hasMessages
}) => {
  const [input, setInput] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (!isLoading) {
      textareaRef.current?.focus({ preventScroll: true });
    }
  }, [isLoading]);

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || isLoading) return;

    onSendMessage(trimmed);
    setInput('');
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const handleInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInput(e.target.value);
    e.target.style.height = 'auto';
    e.target.style.height = `${Math.min(e.target.scrollHeight, 120)}px`;
  };

  return (
    <div className="shrink-0 pt-2 pb-4 px-4 sm:px-6 bg-gradient-to-t from-slate-50 via-slate-50/95 to-slate-50/0">
      <div className="max-w-4xl mx-auto space-y-2">
        
        {/* Quick follow-up chips when conversation is active */}
        {hasMessages && (
          <div className="flex items-center gap-1.5 overflow-x-auto py-1 scrollbar-none no-scrollbar text-xs">
            <span className="text-[11px] font-semibold text-slate-400 shrink-0 flex items-center gap-1 pl-1">
              <Sparkles className="w-3 h-3 text-indigo-500" />
              Quick:
            </span>
            {QUICK_QUESTIONS.slice(0, 4).map((q) => (
              <button
                key={q.id}
                onClick={() => onSendMessage(q.text)}
                disabled={isLoading}
                className="whitespace-nowrap px-2.5 py-1 rounded-full bg-white hover:bg-blue-50 border border-slate-200 hover:border-blue-300 text-slate-600 hover:text-blue-700 transition-colors shadow-2xs text-[11px] shrink-0 disabled:opacity-50"
              >
                {q.text}
              </button>
            ))}
          </div>
        )}

        {/* Input Box Card */}
        <form
          onSubmit={handleSubmit}
          className="relative flex items-end gap-2 bg-white rounded-2xl border border-slate-300/80 shadow-md focus-within:border-blue-500 focus-within:ring-3 focus-within:ring-blue-500/15 transition-all p-2 sm:p-2.5"
        >
          <textarea
            ref={textareaRef}
            rows={1}
            value={input}
            onChange={handleInput}
            onKeyDown={handleKeyDown}
            placeholder="Ask about admissions, courses, fees, documents, hostel, or campus life..."
            disabled={isLoading}
            className="w-full resize-none border-0 bg-transparent px-2 py-1.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-0 max-h-28 overflow-y-auto leading-relaxed"
          />

          <div className="flex items-center gap-1.5 shrink-0 pb-0.5">
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              className={`flex items-center justify-center w-9 h-9 rounded-xl transition-all ${
                input.trim() && !isLoading
                  ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-sm shadow-blue-500/30 hover:scale-105 active:scale-95'
                  : 'bg-slate-100 text-slate-300 cursor-not-allowed'
              }`}
              title="Send message (Enter)"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </form>

        {/* Helper footer */}
        <div className="flex items-center justify-between px-2 text-[11px] text-slate-400">
          <span className="hidden sm:inline">
            Press <kbd className="px-1.5 py-0.5 text-[10px] font-semibold bg-white border border-slate-200 rounded text-slate-600 shadow-2xs">Enter ↵</kbd> to send, <kbd className="px-1.5 py-0.5 text-[10px] font-semibold bg-white border border-slate-200 rounded text-slate-600 shadow-2xs">Shift + Enter</kbd> for new line
          </span>
          <span className="mx-auto sm:mx-0">
            JECRC University • Helpline: <a href="tel:18001205616" className="text-blue-600 hover:underline">1800-120-5616</a> • <a href="mailto:admissions@jecrcu.edu.in" className="text-blue-600 hover:underline">admissions@jecrcu.edu.in</a>
          </span>
        </div>

      </div>
    </div>
  );
};
