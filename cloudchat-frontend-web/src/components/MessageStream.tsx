import React, { useEffect, useRef } from 'react';
import { MyMessage, TheirMessage } from './Message';
import type { MessageDTO } from '../dtos/message.dto';
import { chatApi } from '../hooks/chatApi';

interface MessageStreamProps {
  messages: MessageDTO[];
  isLoading: boolean;
  isClassic: boolean;
  currentUsername?: string;
  handleEdit?: (msg: MessageDTO) => void;
}

export const MessageStream: React.FC<MessageStreamProps> = ({
  messages,
  isLoading,
  isClassic,
  currentUsername,
  handleEdit,
}) => {
  const bottomRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const observerRef = useRef<IntersectionObserver | null>(null);
  const nodeToIdRef = useRef(new Map());
  const pendingIdsRef = useRef<Set<number>>(new Set());
  const inFlightIdsRef = useRef<Set<number>>(new Set());
  const markedIdsRef = useRef<Set<number>>(new Set());
  const flushTimerRef = useRef<number | null>(null);

  const activeThreadId = messages[0]?.threadId;

  const flushReadQueue = async () => {
    const threadIdAtFlush = activeThreadId;
    if (!threadIdAtFlush || document.visibilityState !== 'visible') return;
    if (pendingIdsRef.current.size === 0) return;

    const batch = Array.from(pendingIdsRef.current).filter(
      (id) => !inFlightIdsRef.current.has(id) && !markedIdsRef.current.has(id)
    );
    pendingIdsRef.current.clear();

    if (batch.length === 0) return;

    const batchSet = new Set(batch);
    batch.forEach((id) => inFlightIdsRef.current.add(id));

    try {
      await chatApi.markMessagesRead(threadIdAtFlush, batch);
      batch.forEach((id) => markedIdsRef.current.add(id));

      nodeToIdRef.current.forEach((id, el) => {
        if (batchSet.has(id)) {
          observerRef.current?.unobserve(el);
          nodeToIdRef.current.delete(el);
        }
      });
    } catch (err) {
      console.error('Failed to mark messages read:', err);
    } finally {
      batch.forEach((id) => inFlightIdsRef.current.delete(id));
    }
  };

  const scheduleFlush = () => {
    if (flushTimerRef.current !== null) {
      window.clearTimeout(flushTimerRef.current);
    }
    flushTimerRef.current = window.setTimeout(() => {
      flushTimerRef.current = null;
      void flushReadQueue();
    }, 400);
  };

  // Reset local tracking when switching threads
  useEffect(() => {
    if (flushTimerRef.current !== null) {
      window.clearTimeout(flushTimerRef.current);
      flushTimerRef.current = null;
    }
    pendingIdsRef.current.clear();
    inFlightIdsRef.current.clear();
    markedIdsRef.current.clear();
    nodeToIdRef.current.clear();
  }, [activeThreadId]);

  // Set up IntersectionObserver scoped to whichever scroll container is active
  useEffect(() => {
    const rootEl = scrollContainerRef.current;
    if (!rootEl || isLoading || messages.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        let queued = false;
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const msgId = nodeToIdRef.current.get(entry.target);
          if (
            msgId == null ||
            inFlightIdsRef.current.has(msgId) ||
            markedIdsRef.current.has(msgId)
          ) {
            continue;
          }
          pendingIdsRef.current.add(msgId);
          queued = true;
        }
        if (queued) scheduleFlush();
      },
      {
        root: rootEl,
        threshold: 0.6,
      }
    );

    observerRef.current = observer;
    nodeToIdRef.current.forEach((_id, el) => observer.observe(el));

    return () => {
      observer.disconnect();
      observerRef.current = null;
      if (flushTimerRef.current !== null) {
        window.clearTimeout(flushTimerRef.current);
        flushTimerRef.current = null;
      }
    };
  }, [isClassic, activeThreadId, isLoading, messages.length]);

  const registerUnreadRef =
    (msgId: number, isRead?: boolean) => (el: HTMLDivElement | null) => {
      const map = nodeToIdRef.current;
      const observer = observerRef.current;

      map.forEach((existingId, existingEl) => {
        if (existingId === msgId && existingEl !== el) {
          observer?.unobserve(existingEl);
          map.delete(existingEl);
        }
      });

      if (!el || isRead || markedIdsRef.current.has(msgId)) return;
      map.set(el, msgId);
      observer?.observe(el);
    };

  // Auto-scroll logic for both modes
  useEffect(() => {
    if (isClassic) {
      bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    } else if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({
        left: scrollContainerRef.current.scrollWidth,
        behavior: 'smooth',
      });
    }
  }, [messages, isClassic]);

  if (isLoading) {
    return (
      <div className="flex-1 flex items-center justify-center text-gray-500 text-sm">
        Loading conversation...
      </div>
    );
  }

  if (messages.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center text-gray-500 text-sm">
        No messages yet. Start the conversation below.
      </div>
    );
  }

  // Classic (WhatsApp-style Vertical Stream)
  if (isClassic) {
    return (
      <div
        ref={scrollContainerRef}
        className="flex-1 px-6 py-4 overflow-y-auto flex flex-col gap-4"
      >
        {messages.map((msg) => {
          const isOwn =
            msg.sender_username === 'You' || msg.sender_username === currentUsername;
          const isRead = Boolean(msg.isRead);

          return isOwn ? (
            <MyMessage
              key={msg.id}
              message={msg}
              onPinToggle={() => chatApi.togglePin(msg.threadId, msg.id)}
              onEditMessage={handleEdit}
            />
          ) : (
            <div key={msg.id} ref={registerUnreadRef(msg.id, isRead)} className="w-full">
              <TheirMessage message={msg} />
            </div>
          );
        })}
        <div ref={bottomRef} />
      </div>
    );
  }

  // Horizontal Timeline Stream
  return (
    <div
      ref={scrollContainerRef}
      className="flex-1 px-8 overflow-x-auto overflow-y-hidden flex items-center gap-6"
    >
      {messages.map((msg) => {
        const isOwn =
          msg.sender_username === 'You' || msg.sender_username === currentUsername;
        const isRead = Boolean(msg.isRead);

        return isOwn ? (
          <MyMessage
            key={msg.id}
            message={msg}
            onPinToggle={() => chatApi.togglePin(msg.threadId, msg.id)}
            onEditMessage={handleEdit}
          />
        ) : (
          <div
            key={msg.id}
            ref={registerUnreadRef(msg.id, isRead)}
            className="h-full flex-shrink-0 flex items-center"
          >
            <TheirMessage message={msg} />
          </div>
        );
      })}
    </div>
  );
};

export default MessageStream;