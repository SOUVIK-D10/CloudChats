import React, { useState, useEffect } from 'react';
import { useAuthStore } from '../state/useAuthStore';
import { useSettingsStore } from '../state/useSettingsStore';
import { useThreadStore } from '../state/useThreadStore';
import { wsService } from '../hooks/websocketService';

interface VerticalRailProps {
  activeThreadId: number | null;
  onSelectThread: (threadId: number) => void;
  isOpen?: boolean;
  onClose?: () => void;
}

export const SettingsSection: React.FC = () => {
  const { isClassicLayout, toggleLayout } = useSettingsStore();

  return (
    <div className="p-4 bg-white/5 border border-white/10 rounded-2xl flex flex-col gap-3 backdrop-blur-md">
      <h3 className="text-xs font-semibold text-gray-300 uppercase tracking-wider">
        Layout Preferences
      </h3>

      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-white">Classic Vertical View</p>
          <p className="text-[10px] text-gray-400 leading-tight">
            Switch between WhatsApp vertical stream and Horizontal data flow
          </p>
        </div>

        <button
          onClick={toggleLayout}
          type="button"
          aria-label="Toggle Layout Mode"
          className={`w-12 h-6 flex items-center rounded-full p-1 transition-colors duration-300 flex-shrink-0 ${
            isClassicLayout ? 'bg-blue-600' : 'bg-gray-700'
          }`}
        >
          <div
            className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-300 ${
              isClassicLayout ? 'translate-x-6' : 'translate-x-0'
            }`}
          />
        </button>
      </div>
    </div>
  );
};

export const VerticalRail: React.FC<VerticalRailProps> = ({ 
  activeThreadId, 
  onSelectThread, 
  isOpen = false, 
  onClose 
}) => {
  const { logout, user, username } = useAuthStore();
  const [activeTab, setActiveTab] = useState<'dm' | 'groups' | 'channels'>('dm');
  const [showSettings, setShowSettings] = useState(false);
  
  // Connect button & input state for adding new contacts
  const [showConnectInput, setShowConnectInput] = useState(false);
  const [targetUsername, setTargetUsername] = useState('');
  const [isConnecting, setIsConnecting] = useState(false);

  const { threads, fetchThreads, isLoadingThreads, connectThread } = useThreadStore();

  useEffect(() => {
    fetchThreads();
  }, [fetchThreads]);

  useEffect(()=>{
    if(username) wsService.subscribeForNewThreads();
  },[username]);

  const handleConnectSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!targetUsername.trim() || isConnecting) return;

    setIsConnecting(true);
    try {
      const threadId = await connectThread(targetUsername.trim());
      onSelectThread(threadId); // Open the newly connected thread immediately
      setTargetUsername('');
      setShowConnectInput(false);
    } catch (error) {
      alert('Could not connect with user. Check the username.');
    } finally {
      setIsConnecting(false);
    }
  };

  return (
    <>
      {isOpen && (
        <div 
          onClick={onClose}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-30 md:hidden transition-opacity"
        />
      )}

      <aside className={`
        fixed md:relative inset-y-0 left-0 z-40 
        w-72 h-screen bg-gray-950/90 md:bg-black/40 backdrop-blur-2xl 
        border-r md:border-r md:border-l border-white/10 
        flex flex-col justify-between shadow-2xl transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
        
        {/* Top Header */}
        <div className="p-5 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white font-bold shadow-lg shadow-blue-600/30">
              CC
            </div>
            <div>
              <h1 className="text-white font-bold text-sm tracking-wide">CloudChats</h1>
              <p className="text-[10px] text-gray-400 font-mono">Secure Node v1.0</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="md:hidden text-gray-400 hover:text-white p-1 text-sm"
          >
            ✕
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="px-4 py-3 border-b border-white/10 flex gap-1 bg-white/[0.02]">
          <button
            onClick={() => { setActiveTab('dm'); setShowSettings(false); }}
            className={`flex-1 py-1.5 rounded-lg text-xs font-semibold transition ${
              activeTab === 'dm' && !showSettings ? 'bg-blue-600 text-white shadow-md' : 'text-gray-400 hover:text-white hover:bg-white/5'
            }`}
          >
            DMs
          </button>
          <button
            onClick={() => { setActiveTab('groups'); setShowSettings(false); }}
            className={`flex-1 py-1.5 rounded-lg text-xs font-semibold transition ${
              activeTab === 'groups' && !showSettings ? 'bg-blue-600 text-white shadow-md' : 'text-gray-400 hover:text-white hover:bg-white/5'
            }`}
          >
            Groups
          </button>
          <button
            onClick={() => { setActiveTab('channels'); setShowSettings(false); }}
            className={`flex-1 py-1.5 rounded-lg text-xs font-semibold transition ${
              activeTab === 'channels' && !showSettings ? 'bg-blue-600 text-white shadow-md' : 'text-gray-400 hover:text-white hover:bg-white/5'
            }`}
          >
            Channels
          </button>
        </div>

        {/* Dynamic List / Settings View */}
        <div className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-2">
          {showSettings ? (
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between px-1 mb-1">
                <span className="text-[10px] uppercase tracking-wider text-gray-400 font-bold">Preferences</span>
                <button 
                  onClick={() => setShowSettings(false)}
                  className="text-xs text-gray-400 hover:text-white"
                >
                  ✕ Back
                </button>
              </div>
              <SettingsSection />
            </div>
          ) : (
            <>
              {activeTab === 'dm' && (
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between px-2 mb-1">
                    <span className="text-[10px] uppercase tracking-wider text-gray-500 font-bold">Direct Messages</span>
                    {/* [+] Button to connect with new users */}
                    <button
                      onClick={() => setShowConnectInput(!showConnectInput)}
                      title="Connect with user"
                      className="w-5 h-5 rounded-md bg-blue-600/20 hover:bg-blue-600/40 text-blue-400 flex items-center justify-center text-xs font-bold transition border border-blue-500/30"
                    >
                      {showConnectInput ? '✕' : '+'}
                    </button>
                  </div>

                  {/* Inline Connect Form */}
                  {showConnectInput && (
                    <form onSubmit={handleConnectSubmit} className="p-2 mb-2 bg-white/5 border border-white/10 rounded-xl flex flex-col gap-2">
                      <input
                        type="text"
                        placeholder="Enter username..."
                        value={targetUsername}
                        onChange={(e) => setTargetUsername(e.target.value)}
                        className="bg-white/10 border border-white/20 rounded-lg px-3 py-1.5 text-xs text-white placeholder-gray-400 focus:outline-none focus:border-blue-500"
                        autoFocus
                      />
                      <button
                        type="submit"
                        disabled={isConnecting || !targetUsername.trim()}
                        className="w-full py-1.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white rounded-lg text-xs font-semibold transition shadow-md"
                      >
                        {isConnecting ? 'Connecting...' : 'Start Conversation'}
                      </button>
                    </form>
                  )}

                  {isLoadingThreads ? (
                    <div className="text-xs text-gray-500 px-2 py-4">Loading chats...</div>
                  ) : threads.length === 0 ? (
                    <div className="text-xs text-gray-500 px-2 py-4">No active conversations. Click [+] to connect.</div>
                  ) : (
                    threads.map((thread) => (
                      <button
                        key={thread.id}
                        onClick={() => { onSelectThread(thread.id); onClose?.(); }}
                        className={`w-full px-3 py-2.5 rounded-xl flex items-center justify-between text-xs font-medium transition ${
                          activeThreadId === thread.id
                            ? 'bg-blue-600/20 border border-blue-500/40 text-white shadow-lg'
                            : 'text-gray-300 hover:bg-white/5 hover:text-white border border-transparent'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className="relative">
                            <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center font-bold text-gray-300 text-xs">
                              {thread.name?.[0]?.toUpperCase() || 'U'}
                            </div>
                            <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2 border-gray-950 bg-green-500" />
                          </div>
                          <div className="text-left">
                            <p className="text-white font-medium">{thread.name}</p>
                            <p className="text-[10px] text-gray-400">Direct Message</p>
                          </div>
                        </div>
                      </button>
                    ))
                  )}
                </div>
              )}

              {activeTab === 'groups' && (
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between px-2 mb-1">
                    <span className="text-[10px] uppercase tracking-wider text-gray-500 font-bold">Squads & Groups</span>
                    <button title="Create group" className="w-5 h-5 rounded-md bg-purple-500/20 text-purple-300 flex items-center justify-center text-xs font-bold border border-purple-500/30">+</button>
                  </div>
                  <div className="text-xs text-gray-500 px-2 py-4">No groups joined.</div>
                </div>
              )}

              {activeTab === 'channels' && (
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between px-2 mb-1">
                    <span className="text-[10px] uppercase tracking-wider text-gray-500 font-bold">Broadcast Channels</span>
                    <button title="Create channel" className="w-5 h-5 rounded-md bg-emerald-500/20 text-emerald-300 flex items-center justify-center text-xs font-bold border border-emerald-500/30">+</button>
                  </div>
                  <div className="text-xs text-gray-500 px-2 py-4">No channels joined.</div>
                </div>
              )}
            </>
          )}
        </div>

        {/* Bottom User Profile Section */}
        <div className="p-4 border-t border-white/10 bg-black/20 flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white font-bold text-xs shadow-md">
                { username || user?.username?.[0]?.toUpperCase() || 'CC'}
              </div>
              <div className="overflow-hidden">
                <p className="text-xs font-semibold text-white truncate">{username  || user?.username || 'Operator'}</p>
                <p className="text-[10px] text-emerald-400 font-mono">● Online</p>
              </div>
            </div>
          </div>

          <div className="flex gap-2 pt-1">
            <button 
              onClick={() => setShowSettings(!showSettings)}
              className={`flex-1 py-2 px-3 rounded-xl text-xs font-medium transition border flex items-center justify-center gap-1.5 ${
                showSettings 
                  ? 'bg-blue-600/30 border-blue-500 text-white' 
                  : 'bg-white/5 hover:bg-white/10 text-gray-300 border-white/10'
              }`}
            >
              ⚙️ Settings
            </button>
            <button 
              onClick={logout}
              className="py-2 px-3 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-400 text-xs font-medium transition border border-red-500/20 flex items-center justify-center gap-1.5"
            >
              🚪
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};

export default VerticalRail;