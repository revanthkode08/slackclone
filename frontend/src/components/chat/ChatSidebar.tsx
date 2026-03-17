import { useState } from "react";
import { Hash, Plus, Bell, ChevronDown, ChevronRight, Search, Settings, LogOut } from "lucide-react";
import { MessageSquare } from "lucide-react";

interface ChatSidebarProps {
  channels: string[];
  dms: { name: string; online: boolean }[];
  activeChannel: string;
  activeDm: string | null;
  onSelectChannel: (channel: string) => void;
  onSelectDm: (dm: string) => void;
  currentUser: string;
  onLogout: () => void;
}

const ChatSidebar = ({
  channels,
  dms,
  activeChannel,
  activeDm,
  onSelectChannel,
  onSelectDm,
  currentUser,
  onLogout,
}: ChatSidebarProps) => {
  const [channelsOpen, setChannelsOpen] = useState(true);
  const [dmsOpen, setDmsOpen] = useState(true);
  const [showUserMenu, setShowUserMenu] = useState(false);

  return (
    <aside className="w-64 bg-echo-surface-deep border-r border-echo-border-subtle flex flex-col flex-shrink-0">
      {/* Workspace Header */}
      <div className="p-4 border-b border-echo-border-subtle flex items-center justify-between">
        <div className="flex items-center gap-2 font-bold text-echo-text-primary tracking-tight">
          <div className="h-7 w-7 bg-echo-indigo rounded-lg flex items-center justify-center text-primary-foreground text-[11px] font-black">
            E
          </div>
          <span className="text-sm">Echo Workspace</span>
        </div>
        <div className="flex items-center gap-1">
          <button className="p-1.5 rounded-md hover:bg-secondary text-echo-text-muted transition-colors">
            <Search size={14} />
          </button>
          <button className="p-1.5 rounded-md hover:bg-secondary text-echo-text-muted transition-colors">
            <Bell size={14} />
          </button>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto p-2 space-y-4">
        {/* Channels */}
        <div>
          <button
            onClick={() => setChannelsOpen(!channelsOpen)}
            className="flex items-center justify-between w-full px-2 py-1 mb-1"
          >
            <span className="text-[11px] font-bold uppercase tracking-widest text-echo-text-muted flex items-center gap-1">
              {channelsOpen ? <ChevronDown size={12} /> : <ChevronRight size={12} />}
              Channels
            </span>
            <Plus
              size={14}
              className="text-echo-text-muted hover:text-echo-text-secondary cursor-pointer"
              onClick={(e) => e.stopPropagation()}
            />
          </button>
          {channelsOpen &&
            channels.map((c) => (
              <button
                key={c}
                onClick={() => onSelectChannel(c)}
                className={`w-full flex items-center gap-2 px-2 py-1.5 rounded-md text-sm transition-colors ${
                  activeChannel === c && !activeDm
                    ? "bg-echo-indigo/10 text-echo-indigo"
                    : "text-echo-text-muted hover:bg-secondary hover:text-echo-text-secondary"
                }`}
              >
                <Hash size={15} className="flex-shrink-0" />
                <span className="truncate">{c}</span>
              </button>
            ))}
        </div>

        {/* Direct Messages */}
        <div>
          <button
            onClick={() => setDmsOpen(!dmsOpen)}
            className="flex items-center justify-between w-full px-2 py-1 mb-1"
          >
            <span className="text-[11px] font-bold uppercase tracking-widest text-echo-text-muted flex items-center gap-1">
              {dmsOpen ? <ChevronDown size={12} /> : <ChevronRight size={12} />}
              Direct Messages
            </span>
            <Plus
              size={14}
              className="text-echo-text-muted hover:text-echo-text-secondary cursor-pointer"
              onClick={(e) => e.stopPropagation()}
            />
          </button>
          {dmsOpen &&
            dms.map((d) => (
              <button
                key={d.name}
                onClick={() => onSelectDm(d.name)}
                className={`w-full flex items-center gap-2 px-2 py-1.5 rounded-md text-sm transition-colors ${
                  activeDm === d.name
                    ? "bg-echo-indigo/10 text-echo-indigo"
                    : "text-echo-text-muted hover:bg-secondary hover:text-echo-text-secondary"
                }`}
              >
                <div className="relative flex-shrink-0">
                  <div className="h-2 w-2 rounded-full" style={{ backgroundColor: d.online ? "hsl(155, 70%, 50%)" : "hsl(220, 8%, 35%)" }} />
                </div>
                <span className="truncate">{d.name}</span>
              </button>
            ))}
        </div>
      </div>

      {/* User Footer */}
      <div className="relative">
        {showUserMenu && (
          <div className="absolute bottom-full left-2 right-2 mb-1 bg-echo-surface-deep border border-echo-border-medium rounded-lg shadow-xl py-1 z-20">
            <button className="w-full flex items-center gap-2 px-3 py-1.5 text-sm text-echo-text-secondary hover:bg-secondary">
              <Settings size={14} /> Settings
            </button>
            <button
              onClick={onLogout}
              className="w-full flex items-center gap-2 px-3 py-1.5 text-sm text-destructive hover:bg-destructive/10"
            >
              <LogOut size={14} /> Sign out
            </button>
          </div>
        )}
        <button
          onClick={() => setShowUserMenu(!showUserMenu)}
          className="w-full p-3 bg-background/40 flex items-center gap-3 hover:bg-secondary/50 transition-colors"
        >
          <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-primary-foreground text-xs font-bold">
            {currentUser.charAt(0).toUpperCase()}
          </div>
          <div className="flex-1 min-w-0 text-left">
            <p className="text-xs font-semibold text-echo-text-primary truncate">{currentUser}</p>
            <p className="text-[10px] text-echo-emerald flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-echo-emerald inline-block" />
              Online
            </p>
          </div>
        </button>
      </div>
    </aside>
  );
};

export default ChatSidebar;
