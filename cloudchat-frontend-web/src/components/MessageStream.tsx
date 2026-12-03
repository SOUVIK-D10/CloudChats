import React, { useEffect, useRef } from 'react';
import { MyMessage, TheirMessage } from './Message';
import type { MessageDTO } from '../dtos/message.dto';

interface MessageStreamProps {
  messages: MessageDTO[];
  isLoading: boolean;
  isClassic: boolean;
  currentUsername?: string;
}

export const MessageStream: React.FC<MessageStreamProps> = ({
  messages,
  isLoading,
  isClassic,
  currentUsername,
}) => {
  const bottomRef = useRef<HTMLDivElement>(null);
  const horizontalContainerRef = useRef<HTMLDivElement>(null);

  // Auto-scroll logic for both modes
  useEffect(() => {
    if (isClassic) {
      bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    } else if (horizontalContainerRef.current) {
      horizontalContainerRef.current.scrollTo({
        left: horizontalContainerRef.current.scrollWidth,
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
      <div className="flex-1 px-6 py-4 overflow-y-auto flex flex-col gap-4">
        {messages.map((msg) => {
          const isOwn = msg.sender_username === 'You' || msg.sender_username === currentUsername;
          return isOwn ? (
            <MyMessage key={msg.id} message={msg} />
          ) : (
            <TheirMessage key={msg.id} message={msg} />
          );
        })}
        <div ref={bottomRef} />
      </div>
    );
  }

  // Horizontal Timeline Stream (with auto-scroll container ref)
  return (
    <div
      ref={horizontalContainerRef}
      className="flex-1 px-8 overflow-x-auto overflow-y-hidden flex items-center gap-6"
    >
      {messages.map((msg) => {
        const isOwn = msg.sender_username === 'You' || msg.sender_username === currentUsername;
        return isOwn ? (
          <MyMessage key={msg.id} message={msg} />
        ) : (
          <TheirMessage key={msg.id} message={msg} />
        );
      })}
    </div>
  );
};

export default MessageStream;