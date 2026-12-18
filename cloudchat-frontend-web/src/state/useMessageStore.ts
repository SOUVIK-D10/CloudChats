import { create } from 'zustand';
import type { MessageDTO } from '../dtos/message.dto';
import { chatApi } from '../hooks/chatApi';

interface MessageState {
  messagesByThread: Record<number, MessageDTO[]>;
  setMessages: (threadId: number, messages: MessageDTO[]) => void;
  addMessage: (threadId: number, message: MessageDTO) => void;
  updateMessage: (threadId: number, updatedMessage: MessageDTO) => void;
  removeMessage: (threadId: number, messageId: number) => void;
  togglePinMessage: (threadId: number, messageId: number) => void;
  loadThreadHistory: (threadId: number | null) => Promise<void>;
}

export const useMessageStore = create<MessageState>((set, get) => ({
  messagesByThread: {},

  setMessages: (threadId, messages) =>
    set((state) => ({
      messagesByThread: { ...state.messagesByThread, [threadId]: messages },
    })),

  addMessage: (threadId, message) => {
    const current = get().messagesByThread[threadId] || [];
    const exists = current.some((m) => m.id === message.id);

    if (exists) {
      get().updateMessage(threadId, message);
      return;
    }

    set((state) => ({
      messagesByThread: {
        ...state.messagesByThread,
        [threadId]: [...(state.messagesByThread[threadId] || []), message],
      },
    }));
  },

  // Overrides content and sets isEdited: true when an edit arrives
  updateMessage: (threadId, updatedMessage) =>
    set((state) => {
      const current = state.messagesByThread[threadId] || [];
      const newMessages = current.map((m) =>
        m.id === updatedMessage.id
          ? { ...m, ...updatedMessage, isEdited: true }
          : m
      );
      return {
        messagesByThread: {
          ...state.messagesByThread,
          [threadId]: newMessages,
        },
      };
    }),

  removeMessage: (threadId, messageId) =>
    set((state) => {
      const current = state.messagesByThread[threadId] || [];
      return {
        messagesByThread: {
          ...state.messagesByThread,
          [threadId]: current.filter((m) => m.id !== messageId),
        },
      };
    }),

  togglePinMessage: (threadId, messageId) =>
    set((state) => {
      const current = state.messagesByThread[threadId] || [];
      const newMessages = current.map((m) =>
        m.id === messageId ? { ...m, isPinned: !m.isPinned } : m
      );
      return {
        messagesByThread: {
          ...state.messagesByThread,
          [threadId]: newMessages,
        },
      };
    }),

  loadThreadHistory: async (threadId: number | null) => {
    try {
      if (threadId === null) return;
      const heavyDTO = await chatApi.getChatById(threadId);
      get().setMessages(threadId, heavyDTO.messages || []);
    } catch (error) {
      console.error(`Failed to load history for thread ${threadId}:`, error);
    }
  },
}));