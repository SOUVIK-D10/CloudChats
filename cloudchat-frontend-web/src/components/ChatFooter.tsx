import React, { useState } from 'react';

interface ChatFooterProps {
  onSendMessage: (text: string) => void;
}

export const ChatFooter: React.FC<ChatFooterProps> = ({ onSendMessage }) => {
  const [inputText, setInputText] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = inputText.trim();
    if (!trimmed) return;
    onSendMessage(trimmed);
    setInputText('');
  };

  const isInputEmpty = !inputText.trim();

  return (
    <footer className="p-4 border-t border-white/10 bg-white/5 backdrop-blur-md">
      <form onSubmit={handleSubmit} className="flex gap-3 max-w-4xl mx-auto">
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Type a message..."
          className="flex-1 bg-white/10 border border-white/20 rounded-2xl px-4 py-3 text-white placeholder-gray-400 text-sm focus:outline-none focus:border-blue-500 transition"
        />
        <button
          type="submit"
          disabled={isInputEmpty}
          aria-label="Send message"
          className={`px-6 py-3 rounded-2xl font-medium text-sm transition shadow-lg ${
            isInputEmpty
              ? 'bg-blue-600/50 text-white/50 cursor-not-allowed'
              : 'bg-blue-600 hover:bg-blue-700 text-white cursor-pointer active:scale-95'
          }`}
        >
          Send
        </button>
      </form>
    </footer>
  );
};

export default ChatFooter;