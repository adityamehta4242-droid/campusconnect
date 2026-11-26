import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { WelcomeHero } from './components/WelcomeHero';
import { ChatContainer } from './components/ChatContainer';
import { ChatInput } from './components/ChatInput';
import { CampusInfoModal } from './components/CampusInfoModal';
import { AISettingsModal } from './components/AISettingsModal';
import { ClearChatModal } from './components/ClearChatModal';
import type { Message } from './types';
import { sendChatMessage, getApiStatus } from './services/api';

export function App() {
  const [messages, setMessages] = useState<Message[]>(() => {
    try {
      const saved = sessionStorage.getItem('campusconnect_chat_history');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isLoading, setIsLoading] = useState(false);
  const [isCampusInfoOpen, setIsCampusInfoOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isClearModalOpen, setIsClearModalOpen] = useState(false);
  
  const [userApiKey, setUserApiKey] = useState(() => {
    return sessionStorage.getItem('campusconnect_user_api_key') || '';
  });
  const [userProvider, setUserProvider] = useState(() => {
    return sessionStorage.getItem('campusconnect_user_provider') || 'lovable';
  });
  
  const [activeProvider, setActiveProvider] = useState('Lovable AI Engine');

  // Check backend API status on mount
  useEffect(() => {
    getApiStatus().then(status => {
      setActiveProvider(status.activeProvider);
    });
  }, []);

  // Save conversation history to sessionStorage
  useEffect(() => {
    try {
      sessionStorage.setItem('campusconnect_chat_history', JSON.stringify(messages));
    } catch (e) {
      console.warn('Failed to cache chat history', e);
    }
  }, [messages]);

  const handleSendMessage = async (text: string) => {
    if (!text.trim() || isLoading) return;

    const userMessage: Message = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: text.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setIsLoading(true);

    try {
      const response = await sendChatMessage(newMessages, userApiKey, userProvider);
      
      const assistantMessage: Message = {
        id: `ai-${Date.now()}`,
        role: 'assistant',
        content: response.message,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages([...newMessages, assistantMessage]);
      if (response.provider) {
        setActiveProvider(response.provider);
      }
    } catch (error: any) {
      console.error('Failed to get AI response:', error);
      const errorMessage: Message = {
        id: `ai-err-${Date.now()}`,
        role: 'assistant',
        content: `I encountered an issue communicating with the AI service (${error.message || 'Network error'}). Please try again or reach out directly to JECRC University admissions at admissions@jecrcu.edu.in or call toll-free at 1800-120-5616.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isError: true
      };
      setMessages([...newMessages, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearChat = () => {
    setMessages([]);
    try {
      sessionStorage.removeItem('campusconnect_chat_history');
    } catch {}
  };

  const handleSaveApiKey = (key: string, provider: string) => {
    setUserApiKey(key);
    setUserProvider(provider);
    try {
      sessionStorage.setItem('campusconnect_user_api_key', key);
      sessionStorage.setItem('campusconnect_user_provider', provider);
    } catch {}
  };

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50/20 to-indigo-50/30 text-slate-900">
      
      {/* Top Navigation */}
      <Navbar
        onClearChat={() => setIsClearModalOpen(true)}
        onOpenCampusInfo={() => setIsCampusInfoOpen(true)}
        onOpenSettings={() => setIsSettingsOpen(true)}
        hasMessages={messages.length > 0}
        providerName={activeProvider}
      />

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-h-0 max-w-7xl w-full mx-auto">
        <div className="flex-1 overflow-y-auto">
          {messages.length === 0 ? (
            <div className="min-h-full flex items-center justify-center py-4">
              <WelcomeHero
                onSelectQuestion={handleSendMessage}
                onOpenCampusInfo={() => setIsCampusInfoOpen(true)}
              />
            </div>
          ) : (
            <ChatContainer
              messages={messages}
              isLoading={isLoading}
              onRetry={(text) => handleSendMessage(text)}
            />
          )}
        </div>

        {/* Input Bar pinned to bottom */}
        <ChatInput
          onSendMessage={handleSendMessage}
          isLoading={isLoading}
          hasMessages={messages.length > 0}
        />
      </main>

      {/* Modals */}
      <CampusInfoModal
        isOpen={isCampusInfoOpen}
        onClose={() => setIsCampusInfoOpen(false)}
        onAskQuestion={handleSendMessage}
      />

      <AISettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        userApiKey={userApiKey}
        onSaveApiKey={handleSaveApiKey}
        activeProvider={activeProvider}
      />

      <ClearChatModal
        isOpen={isClearModalOpen}
        onClose={() => setIsClearModalOpen(false)}
        onConfirm={handleClearChat}
      />
    </div>
  );
}

export default App;
