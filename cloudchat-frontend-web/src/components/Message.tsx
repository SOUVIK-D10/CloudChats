import React from 'react';
import type { MessageDTO } from '../dtos/message.dto';
import { useSettingsStore } from '../state/useSettingsStore';
import PopupMenu from './PopUpMenuMessage';

interface MessageProps {
  message: MessageDTO;
  onEditMessage?: (message: MessageDTO) => void;
  onDeleteMessage?: (message: MessageDTO) => void;
  onPinToggle?: (message: MessageDTO) => void;
}

export const MyMessage: React.FC<MessageProps> = ({
  message,
  onEditMessage,
  onDeleteMessage,
  onPinToggle,
}) => {
  const isClassicLayout = useSettingsStore((state) => state.isClassicLayout);
  const isRead = Boolean(message.isRead); // swap to message.is_read if your DTO uses snake_case

  const formattedTime = new Date(message.timestamp).toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });

  const handleEdit = (msg: MessageDTO) => {
    onEditMessage?.(msg);
  };

  const handleCopy = (msg: MessageDTO) => {
    navigator.clipboard?.writeText(msg.content).catch(() => {});
  };

  const handleDelete = (msg: MessageDTO) => {
    onDeleteMessage?.(msg);
  };

  const handlePinToggle = (msg: MessageDTO) => {
    onPinToggle?.(msg);
  };

  if (isClassicLayout) {
    return (
      <div className="group flex flex-col items-end w-full px-4">
        <div className="flex items-center gap-1.5 max-w-[65%]">
          <div className="opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity">
            <PopupMenu
              message={message}
              onEdit={handleEdit}
              onDuplicate={handleCopy}
              onDelete={handleDelete}
              onPinToggle={handlePinToggle}
            />
          </div>

          <div
            className={`px-4 py-3 rounded-2xl shadow-md text-sm backdrop-blur-md relative break-words rounded-br-none transition-colors ${
              isRead
                ? 'bg-blue-600 text-white'
                : 'bg-blue-600/85 border border-sky-300/40 text-white'
            }`}
          >
            <p
              className="leading-relaxed cursor-pointer"
              onDoubleClick={() => handleEdit(message)}
            >
              {message.content}
            </p>
            <div className="text-[9px] mt-1 flex items-center gap-1.5 opacity-80 justify-end text-blue-100">
              {message.isEdited && <span>edited</span>}
              <span>{formattedTime}</span>
              <span
                className={isRead ? 'text-sky-200 font-semibold' : 'text-blue-200/70'}
                title={isRead ? 'Read' : 'Sent'}
              >
                {isRead ? '✓✓' : '✓'}
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Short messages get a vertical boost up to 32px, tapering off as length increases
  const MAX_BUFF = 32;
  const floatUpBuff = Math.max(0, MAX_BUFF - message.content.length * 0.4);

  return (
    <div
      className="group flex flex-col items-end justify-end h-full min-w-[220px] max-w-xs py-6 flex-shrink-0 transition-all duration-300"
      style={{ transform: `translateY(-${floatUpBuff}px)` }}
    >
      <div className="flex items-center gap-2 mb-2 px-1">
        <span className="text-[10px] text-gray-400">{formattedTime}</span>
        {message.isEdited && <span className="text-[10px] text-gray-500">edited</span>}
        <span
          className={`text-[10px] ${isRead ? 'text-sky-400 font-semibold' : 'text-gray-500'}`}
          title={isRead ? 'Read' : 'Sent'}
        >
          {isRead ? '✓✓' : '✓'}
        </span>
        <span className="text-xs text-blue-400 font-medium">You</span>
        <PopupMenu
          message={message}
          onEdit={handleEdit}
          onDuplicate={handleCopy}
          onDelete={handleDelete}
          onPinToggle={handlePinToggle}
        />
      </div>

      {/* Dialog Box with Extended Corner Tail */}
      <div
        onDoubleClick={() => handleEdit(message)}
        className={`px-5 py-3 rounded-2xl rounded-br-none backdrop-blur-md shadow-xl text-sm relative cursor-pointer transition-colors
                      after:content-[''] after:absolute after:-bottom-3 after:right-0 after:w-0 after:h-0
                      after:border-l-[12px] after:border-l-transparent
                      after:border-t-[12px] ${
                        isRead
                          ? 'bg-blue-600/90 border border-blue-400/40 text-white after:border-t-blue-600/90'
                          : 'bg-blue-600/75 border border-sky-300/45 text-white after:border-t-blue-600/75'
                      }`}
      >
        <p className="break-words leading-relaxed">{message.content}</p>
      </div>
    </div>
  );
};

export const TheirMessage: React.FC<MessageProps> = ({ message }) => {
  const isClassicLayout = useSettingsStore((state) => state.isClassicLayout);

  const formattedTime = new Date(message.timestamp).toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });

  if (isClassicLayout) {
    const isSystem = message.sender_username === 'System';

    return (
      <div className={`flex flex-col ${isSystem ? 'items-center' : 'items-start'} w-full px-4`}>
        {!isSystem && (
          <span className="text-[10px] text-gray-400 mb-1 px-1 font-medium">
            {message.sender_username}
          </span>
        )}
        <div
          className={`px-4 py-3 rounded-2xl shadow-md text-sm backdrop-blur-md relative max-w-[65%] break-words ${
            isSystem
              ? 'bg-white/5 border border-white/10 text-gray-400 mx-auto text-center'
              : 'bg-white/10 border border-white/15 text-gray-200 rounded-tl-none'
          }`}
        >
          <p className="leading-relaxed">{message.content}</p>
          <div className="text-[9px] mt-1 flex items-center gap-1 opacity-70 justify-start text-gray-400">
            <span>{formattedTime}</span>
          </div>
        </div>
      </div>
    );
  }

  // Short incoming messages get pushed downward by up to 32px, tapering off for longer text
  const MAX_BUFF = 32;
  const floatDownBuff = Math.max(0, MAX_BUFF - message.content.length * 0.4);

  return (
    <div
      className="flex flex-col items-start justify-start h-full min-w-[220px] max-w-xs py-6 flex-shrink-0 transition-all duration-300"
      style={{ transform: `translateY(${floatDownBuff}px)` }}
    >
      {/* Dialog Box with Extended Top-Left Corner Tail */}
      <div
        className="bg-white/10 border border-white/20 text-gray-200 px-5 py-3 rounded-2xl rounded-tl-none backdrop-blur-md shadow-xl text-sm relative mb-2
                      after:content-[''] after:absolute after:-top-3 after:left-0 after:w-0 after:h-0 
                      after:border-r-[12px] after:border-r-transparent 
                      after:border-b-[12px] after:border-b-white/10"
      >
        <p className="break-words leading-relaxed">{message.content}</p>
      </div>

      <div className="flex items-center gap-2 px-1">
        <span className="text-xs text-gray-300 font-medium">{message.sender_username}</span>
        <span className="text-[10px] text-gray-500">{formattedTime}</span>
      </div>
    </div>
  );
};