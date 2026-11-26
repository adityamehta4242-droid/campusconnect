import type { Message, ChatResponse } from '../types';

export async function sendChatMessage(
  messages: Message[],
  userKey?: string,
  userProvider?: string
): Promise<ChatResponse> {
  const payload = {
    messages: messages.map(m => ({
      role: m.role,
      content: m.content
    })),
    userKey: userKey?.trim() || undefined,
    userProvider: userProvider || undefined
  };

  try {
    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    });

    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      throw new Error(errData.error || `Server responded with status ${res.status}`);
    }

    const data = await res.json();
    return {
      message: data.message || 'No response returned from assistant.',
      provider: data.provider,
      model: data.model
    };
  } catch (error: any) {
    console.error('API Error in sendChatMessage:', error);
    throw error;
  }
}

export async function getApiStatus(): Promise<{
  status: string;
  assistant: string;
  institution: string;
  hasEnvKey: boolean;
  activeProvider: string;
}> {
  try {
    const res = await fetch('/api/status');
    if (!res.ok) throw new Error('Status check failed');
    return await res.json();
  } catch {
    return {
      status: 'offline',
      assistant: 'CampusConnect AI',
      institution: 'JECRC University, Jaipur',
      hasEnvKey: false,
      activeProvider: 'Local Lovable Engine'
    };
  }
}
