import React from 'react';

interface ViewToggleProps {
  isClassic: boolean;
  onToggle: () => void;
}

export const ViewToggle: React.FC<ViewToggleProps> = ({ isClassic, onToggle }) => {
  return (
    <button
      onClick={onToggle}
      className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-medium text-white backdrop-blur-md border border-white/15 transition flex items-center gap-2 shadow-sm"
    >
      <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
      <span>{isClassic ? 'Vertical (Classic)' : 'Horizontal (Stream)'} Mode</span>
    </button>
  );
};

export default ViewToggle;