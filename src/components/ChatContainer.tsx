import React, { useEffect, useRef, useState } from 'react';
import { 
  GraduationCap, 
  User, 
  Copy, 
  Check, 
  Sparkles, 
  AlertCircle, 
  RotateCcw
} from 'lucide-react';
import type { Message } from '../types';

interface ChatContainerProps {
  messages: Message[];
  isLoading: boolean;
  onRetry: (messageText: string) => void;
}

export const ChatContainer: React.FC<ChatContainerProps> = ({
  messages,
  isLoading,
  onRetry
}) => {
  const bottomRef = useRef<HTMLDivElement>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const copyToClipboard = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const renderBoldAndLinks = (text: string) => {
    // Replace markdown links [text](url), bolding **text**, bare urls, and emails
    const parts = text.split(/(\*\*.*?\*\*|\[.*?\]\(.*?\)|https?:\/\/[^\s]+|[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/g);
    
    return parts.map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={i} className="font-semibold text-slate-900">{part.slice(2, -2)}</strong>;
      }
      
      const linkMatch = part.match(/\[(.*?)\]\((.*?)\)/);
      if (linkMatch) {
        return (
          <a
            key={i}
            href={linkMatch[2]}
            className="text-blue-600 font-medium underline underline-offset-2 hover:text-blue-800 transition-colors"
            target={linkMatch[2].startsWith('http') ? '_blank' : undefined}
            rel="noopener noreferrer"
          >
            {linkMatch[1]}
          </a>
        );
      }

      // Bare URL
      if (/^https?:\/\/[^\s]+$/.test(part)) {
        return (
          <a
            key={i}
            href={part}
            className="text-blue-600 font-medium underline underline-offset-2 hover:text-blue-800 transition-colors"
            target="_blank"
            rel="noopener noreferrer"
          >
            {part}
          </a>
        );
      }

      // Bare email
      if (/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(part)) {
        return (
          <a
            key={i}
            href={`mailto:${part}`}
            className="text-blue-600 font-semibold underline underline-offset-2 hover:text-blue-800"
          >
            {part}
          </a>
        );
      }

      return part;
    });
  };

  // Helper to render markdown-like formatting (tables, headings, bolding, lists, linebreaks, emails)
  const formatContent = (content: string) => {
    const lines = content.split('\n');
    const elements: React.ReactNode[] = [];
    let i = 0;

    while (i < lines.length) {
      const line = lines[i];

      // Empty line
      if (!line.trim()) {
        elements.push(<div key={`empty-${i}`} className="h-2" />);
        i++;
        continue;
      }

      // Horizontal separator
      if (line.trim() === '---') {
        elements.push(<hr key={`hr-${i}`} className="my-2.5 border-slate-200" />);
        i++;
        continue;
      }

      // Heading 3: ### Heading
      if (line.trim().startsWith('### ')) {
        elements.push(
          <h3 key={`h3-${i}`} className="text-sm font-bold text-slate-900 mt-2 mb-1">
            {renderBoldAndLinks(line.trim().replace(/^###\s+/, ''))}
          </h3>
        );
        i++;
        continue;
      }

      // Heading 4: #### Heading
      if (line.trim().startsWith('#### ')) {
        elements.push(
          <h4 key={`h4-${i}`} className="text-xs font-bold text-slate-800 uppercase tracking-wide mt-2 mb-1">
            {renderBoldAndLinks(line.trim().replace(/^####\s+/, ''))}
          </h4>
        );
        i++;
        continue;
      }

      // Markdown Table parsing (starts with | and has at least two |)
      if (line.trim().startsWith('|') && line.trim().endsWith('|')) {
        const tableLines: string[] = [];
        while (i < lines.length && lines[i].trim().startsWith('|') && lines[i].trim().endsWith('|')) {
          tableLines.push(lines[i].trim());
          i++;
        }

        if (tableLines.length >= 2) {
          const headerCells = tableLines[0].split('|').slice(1, -1).map(c => c.trim());
          const hasDivider = tableLines[1].includes('---');
          const dataRows = tableLines.slice(hasDivider ? 2 : 1).map(row => 
            row.split('|').slice(1, -1).map(c => c.trim())
          );

          elements.push(
            <div key={`table-${i}`} className="my-2.5 overflow-x-auto border border-slate-200 rounded-xl bg-white shadow-2xs">
              <table className="min-w-full text-xs text-left">
                <thead className="bg-slate-50 text-slate-700 font-bold border-b border-slate-200">
                  <tr>
                    {headerCells.map((th, thIdx) => (
                      <th key={thIdx} className="p-2 sm:p-2.5 whitespace-nowrap">
                        {renderBoldAndLinks(th)}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {dataRows.map((row, rowIdx) => (
                    <tr key={rowIdx} className="hover:bg-blue-50/20">
                      {row.map((td, tdIdx) => (
                        <td key={tdIdx} className="p-2 sm:p-2.5 text-slate-700">
                          {renderBoldAndLinks(td)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
          continue;
        }
      }

      // Bullet points
      if (line.trim().startsWith('•') || line.trim().startsWith('- ') || line.trim().startsWith('* ')) {
        const bulletText = line.replace(/^[\s•\-*]+/, '');
        elements.push(
          <div key={`bullet-${i}`} className="flex items-start gap-2 my-1 text-slate-700">
            <span className="text-blue-500 font-bold leading-relaxed shrink-0">•</span>
            <div className="flex-1 leading-relaxed">{renderBoldAndLinks(bulletText)}</div>
          </div>
        );
        i++;
        continue;
      }

      // Numbered list
      const numMatch = line.match(/^(\d+)\.\s*(.*)/);
      if (numMatch) {
        elements.push(
          <div key={`num-${i}`} className="flex items-start gap-2 my-1 text-slate-700">
            <span className="font-semibold text-blue-600 text-xs px-1.5 py-0.5 rounded-md bg-blue-50 border border-blue-100 shrink-0 mt-0.5">
              {numMatch[1]}
            </span>
            <div className="flex-1 leading-relaxed">{renderBoldAndLinks(numMatch[2])}</div>
          </div>
        );
        i++;
        continue;
      }

      // Standard paragraph
      elements.push(
        <p key={`p-${i}`} className="leading-relaxed my-1">
          {renderBoldAndLinks(line)}
        </p>
      );
      i++;
    }

    return elements;
  };

  return (
    <div className="px-4 py-6 sm:px-6 max-w-4xl w-full mx-auto space-y-6">
      {messages.map((message) => {
        const isUser = message.role === 'user';
        
        return (
          <div
            key={message.id}
            className={`flex items-start gap-3 animate-fade-in ${
              isUser ? 'flex-row-reverse' : 'flex-row'
            }`}
          >
            {/* Avatar */}
            <div
              className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 shadow-xs ${
                isUser
                  ? 'bg-gradient-to-tr from-indigo-600 to-purple-600 text-white'
                  : 'bg-white border border-slate-200 text-blue-600 shadow-2xs'
              }`}
            >
              {isUser ? (
                <User className="w-5 h-5" />
              ) : (
                <div className="relative">
                  <GraduationCap className="w-5 h-5 text-blue-600" />
                  <Sparkles className="w-2.5 h-2.5 text-amber-500 absolute -top-1 -right-1" />
                </div>
              )}
            </div>

            {/* Bubble Container */}
            <div className={`max-w-[88%] sm:max-w-[82%] flex flex-col ${isUser ? 'items-end' : 'items-start'}`}>
              
              {/* Sender Name & Timestamp */}
              <div className="flex items-center gap-1.5 px-1 mb-1 text-[11px] text-slate-400">
                <span className="font-medium text-slate-600">
                  {isUser ? 'You' : 'CampusConnect AI'}
                </span>
                <span>•</span>
                <span>{message.timestamp}</span>
              </div>

              {/* Message Box */}
              <div
                className={`relative px-4 py-3 rounded-2xl text-sm transition-all ${
                  isUser
                    ? 'bg-gradient-to-r from-blue-600 via-indigo-600 to-indigo-700 text-white shadow-sm shadow-indigo-500/10 rounded-tr-xs'
                    : message.isError
                    ? 'bg-rose-50 border border-rose-200 text-rose-800 rounded-tl-xs shadow-xs'
                    : 'bg-white border border-slate-200/90 text-slate-800 shadow-xs rounded-tl-xs'
                }`}
              >
                {message.isError && (
                  <div className="flex items-center gap-1.5 font-medium text-rose-700 mb-1.5">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>Communication Notice</span>
                  </div>
                )}

                <div className={isUser ? 'text-white' : 'ai-message-content text-slate-800'}>
                  {formatContent(message.content)}
                </div>

                {/* Footer bar for AI messages: Copy button & Session verification note */}
                {!isUser && (
                  <div className="mt-2.5 pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
                    <span className="text-[10px] text-slate-400 font-medium">
                      JECRC University • Session 2026–27
                    </span>
                    <div className="flex items-center gap-2">
                      {message.isError && (
                        <button
                          onClick={() => onRetry(messages[messages.indexOf(message) - 1]?.content || '')}
                          className="flex items-center gap-1 text-rose-600 hover:text-rose-700 font-medium hover:underline"
                        >
                          <RotateCcw className="w-3 h-3" />
                          <span>Retry</span>
                        </button>
                      )}
                      <button
                        onClick={() => copyToClipboard(message.id, message.content)}
                        className="flex items-center gap-1 text-slate-500 hover:text-blue-600 transition-colors p-1 rounded-md hover:bg-slate-50"
                        title="Copy to clipboard"
                      >
                        {copiedId === message.id ? (
                          <>
                            <Check className="w-3 h-3 text-emerald-600" />
                            <span className="text-[10px] text-emerald-600 font-medium">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            <span className="text-[10px]">Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      })}

      {/* Typing indicator */}
      {isLoading && (
        <div className="flex items-start gap-3 animate-fade-in">
          <div className="w-9 h-9 rounded-xl bg-white border border-slate-200 text-blue-600 flex items-center justify-center shrink-0 shadow-2xs">
            <GraduationCap className="w-5 h-5 text-blue-600" />
          </div>
          <div className="bg-white border border-slate-200/90 rounded-2xl rounded-tl-xs px-4 py-3 shadow-xs">
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-500 font-medium">CampusConnect AI is typing</span>
              <div className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-bounce" style={{ animationDelay: '0ms' }}></span>
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 animate-bounce" style={{ animationDelay: '150ms' }}></span>
                <span className="w-1.5 h-1.5 rounded-full bg-purple-600 animate-bounce" style={{ animationDelay: '300ms' }}></span>
              </div>
            </div>
          </div>
        </div>
      )}

      <div ref={bottomRef} />
    </div>
  );
};
