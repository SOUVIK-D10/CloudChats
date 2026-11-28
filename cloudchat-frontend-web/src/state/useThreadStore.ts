import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { DirectMessageThreadLightDTO } from '../dtos/thread.dto';
import { chatApi } from '../hooks/chatApi';

interface ThreadState {
  activeThreadId: number;
  threads: DirectMessageThreadLightDTO[];
  isLoadingThreads: boolean;
  setActiveThreadId: (id: number) => void;
  fetchThreads: () => Promise<void>;
  connectThread: (username: string) => Promise<number>;
  addThread: (thread: DirectMessageThreadLightDTO) => void;
}

export const useThreadStore = create<ThreadState>()(
  persist(
    (set, get) => ({
      activeThreadId: 1,
      threads: [],
      isLoadingThreads: false,

      setActiveThreadId: (id) => set({ activeThreadId: id }),

      fetchThreads: async () => {
        set({ isLoadingThreads: true });
        try {
          const threads = await chatApi.getAllChats();
          set({ threads });
        } catch (error) {
          console.error('Error fetching chat threads:', error);
        } finally {
          set({ isLoadingThreads: false });
        }
      },

      connectThread: async (username: string) => {
        try {
          const threadId = await chatApi.createDirectMessageThread(username);
          await get().fetchThreads();
          return threadId;
        } catch (error) {
          console.error('Failed to connect with user:', error);
          throw error;
        }
      },

      addThread: (thread) => {
        set((state) => {
          // Prevent duplicate threads by checking if the ID already exists
          const threadExists = state.threads.some((t) => t.id === thread.id);

          if (threadExists) return state;

          return {
            threads: [thread, ...state.threads], // Adds the new thread to the top of the list
          };
        });
      },

    }),
    {
      name: 'cloudchat-thread-storage',
      partialize: (state) => ({ activeThreadId: state.activeThreadId }), // only persist activeThreadId
    }
  )
);