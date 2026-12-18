import { useState, useRef, useEffect } from 'react';
import type { MessageDTO } from '../dtos/message.dto';

interface PopupMenuProps {
  message: MessageDTO;
  onEdit?: (message: MessageDTO) => void;
  onDuplicate?: (message: MessageDTO) => void;
  onDelete?: (message: MessageDTO) => void;
  onPinToggle?: (message:MessageDTO) => void
}

function PopupMenu({ message, onEdit, onDuplicate, onDelete, onPinToggle }: PopupMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && event.target instanceof Node && !menuRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (action: 'edit' | 'duplicate' | 'delete' | 'pin-toggle') => {
    setIsOpen(false);
    if (action === 'edit') onEdit?.(message);
    if (action === 'duplicate') onDuplicate?.(message);
    if (action === 'delete') onDelete?.(message);
    if (action === 'pin-toggle') onPinToggle?.(message);
  };

  return (
    <div className="relative inline-block text-left" ref={menuRef}>
      <button
        type="button"
        aria-expanded={isOpen}
        aria-label="Message actions"
        onClick={() => setIsOpen((prev) => !prev)}
        className="inline-flex h-6 w-6 items-center justify-center rounded-lg text-xs text-gray-300 transition hover:bg-white/15 hover:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
      >
        ⋮
      </button>

      {isOpen && (
        <ul
          role="menu"
          className="absolute right-0 z-30 mt-1.5 w-36 overflow-hidden rounded-xl border border-white/15 bg-gray-950/95 py-1 text-xs text-gray-200 shadow-2xl backdrop-blur-xl"
        >
            <li role="none">
            <button
              type="button"
              role="menuitem"
              onClick={() => handleSelect('pin-toggle')}
              className="flex w-full items-center px-3 py-1.5 text-left transition hover:bg-white/10 hover:text-white cursor-pointer"
            >
              {message.isPinned? 'Unpin':'Pin'}
            </button>
        </li>
          <li role="none">
            <button
              type="button"
              role="menuitem"
              onClick={() => handleSelect('edit')}
              className="flex w-full items-center px-3 py-1.5 text-left transition hover:bg-white/10 hover:text-white cursor-pointer"
            >
              Edit
            </button>
          </li>
          <li role="none">
            <button
              type="button"
              role="menuitem"
              onClick={() => handleSelect('duplicate')}
              className="flex w-full items-center px-3 py-1.5 text-left transition hover:bg-white/10 hover:text-white cursor-pointer"
            >
              Copy text
            </button>
          </li>
          <li role="none" className="my-1 border-t border-white/10" />
          <li role="none">
            <button
              type="button"
              role="menuitem"
              onClick={() => handleSelect('delete')}
              className="flex w-full items-center px-3 py-1.5 text-left font-medium text-red-400 transition hover:bg-red-500/15 hover:text-red-300 cursor-pointer"
            >
              Delete
            </button>
          </li>
        </ul>
      )}
    </div>
  );
}

export default PopupMenu;