import React, { useState, useEffect, useRef } from 'react';
import type { MessageDTO } from '../dtos/message.dto';

interface EditMessageModalProps {
  message: MessageDTO | null;
  onClose: () => void;
  onSave: (updatedMessage: MessageDTO) => Promise<void> | void;
}

export const EditMessageModal: React.FC<EditMessageModalProps> = ({
  message,
  onClose,
  onSave,
}) => {
  const [content, setContent] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (message) {
      setContent(message.content);
      setTimeout(() => inputRef.current?.focus(), 0);
    }
  }, [message]);

  useEffect(() => {
    if (!message) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !isSubmitting) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [message, isSubmitting, onClose]);

  if (!message) return null;

  const trimmed = content.trim();
  const isUnchanged = trimmed === message.content.trim();
  const canSubmit = Boolean(trimmed) && !isUnchanged && !isSubmitting;

  const submitEdit = async () => {
    if (!canSubmit) return;

    const updatedDTO: MessageDTO = {
      ...message,
      content: trimmed,
      isEdited: true,
    };

    setIsSubmitting(true);
    try {
      await onSave(updatedDTO);
      onClose();
    } catch (err) {
      console.error('Failed to save edited message:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void submitEdit();
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      void submitEdit();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      onClick={() => !isSubmitting && onClose()}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="edit-message-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-2xl border border-white/15 bg-gray-950/95 p-5 text-white shadow-2xl backdrop-blur-xl"
      >
        <div className="mb-3 flex items-center justify-between">
          <h3 id="edit-message-title" className="text-sm font-semibold tracking-wide text-white">
            Edit Message
          </h3>
          <button
            type="button"
            onClick={onClose}
            disabled={isSubmitting}
            aria-label="Close edit popup"
            className="rounded-lg px-2 py-1 text-xs text-gray-400 transition hover:bg-white/10 hover:text-white disabled:opacity-50 cursor-pointer"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleFormSubmit} className="flex flex-col gap-4">
          <input
            ref={inputRef}
            type="text"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            onKeyDown={handleKeyPress}
            placeholder="Type updated message..."
            className="w-full rounded-xl border border-white/20 bg-white/10 px-3.5 py-2.5 text-sm text-white placeholder-gray-400 transition focus:border-blue-500 focus:outline-none"
          />

          <div className="flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium text-gray-300 transition hover:bg-white/10 hover:text-white disabled:opacity-50 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!canSubmit}
              className={`rounded-xl px-4 py-2 text-xs font-semibold text-white shadow-md transition ${
                canSubmit
                  ? 'bg-blue-600 hover:bg-blue-700 cursor-pointer active:scale-95'
                  : 'bg-blue-600/40 text-white/50 cursor-not-allowed'
              }`}
            >
              {isSubmitting ? 'Saving...' : 'Save'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditMessageModal;