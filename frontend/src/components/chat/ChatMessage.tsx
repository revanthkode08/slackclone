import { useState } from "react";
import { motion } from "framer-motion";
import { Smile, Reply, MoreVertical, Pencil, Trash2, Pin } from "lucide-react";

export interface Reaction {
  emoji: string;
  count: number;
  reacted: boolean;
}

export interface MessageData {
  id: string;
  user: string;
  time: string;
  content: string;
  reactions: Reaction[];
  avatar: string;
  isEdited?: boolean;
  threadCount?: number;
  attachments?: { name: string; size: string; type: string }[];
}

interface ChatMessageProps {
  message: MessageData;
  onReact: (messageId: string, emoji: string) => void;
  onEdit: (messageId: string, content: string) => void;
  onDelete: (messageId: string) => void;
  currentUser: string;
}

const AVATAR_GRADIENTS: Record<string, string> = {
  sarah_designer: "from-pink-500 to-rose-600",
  alex_backend: "from-cyan-500 to-blue-600",
  revanthkode08: "from-indigo-500 to-purple-600",
  mike_devops: "from-amber-500 to-orange-600",
  lisa_pm: "from-emerald-500 to-teal-600",
  default: "from-violet-500 to-fuchsia-600",
};

const ChatMessage = ({ message, onReact, onEdit, onDelete, currentUser }: ChatMessageProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editContent, setEditContent] = useState(message.content);
  const [showActions, setShowActions] = useState(false);
  const [showMore, setShowMore] = useState(false);

  const gradient = AVATAR_GRADIENTS[message.user] || AVATAR_GRADIENTS.default;
  const isOwn = message.user === currentUser;

  const handleSaveEdit = () => {
    if (editContent.trim()) {
      onEdit(message.id, editContent);
      setIsEditing(false);
    }
  };

  const quickReactions = ["👍", "🔥", "🚀", "👀", "❤️"];

  return (
    <motion.div
      initial={{ opacity: 0, y: 5 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.15 }}
      className="group relative flex gap-3 px-6 py-1.5 hover:bg-echo-surface-hover transition-colors"
      onMouseEnter={() => setShowActions(true)}
      onMouseLeave={() => { setShowActions(false); setShowMore(false); }}
    >
      <div className={`h-9 w-9 rounded-lg bg-gradient-to-br ${gradient} flex-shrink-0 mt-0.5 flex items-center justify-center text-primary-foreground text-xs font-bold`}>
        {message.user.charAt(0).toUpperCase()}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-baseline gap-2">
          <span className="font-semibold text-echo-text-primary text-[15px]">
            {message.user}
          </span>
          <span className="text-[11px] text-echo-text-timestamp font-mono">
            {message.time}
          </span>
          {message.isEdited && (
            <span className="text-[10px] text-echo-text-timestamp">(edited)</span>
          )}
        </div>

        {isEditing ? (
          <div className="mt-1 space-y-2">
            <textarea
              value={editContent}
              onChange={(e) => setEditContent(e.target.value)}
              className="w-full bg-secondary border border-echo-border-medium rounded-lg px-3 py-2 text-sm text-echo-text-primary focus:outline-none focus:ring-1 focus:ring-echo-indigo/50 resize-none"
              rows={2}
              autoFocus
            />
            <div className="flex gap-2">
              <button
                onClick={handleSaveEdit}
                className="px-3 py-1 text-xs font-medium bg-echo-indigo text-primary-foreground rounded-md hover:bg-echo-indigo-glow transition-colors"
              >
                Save
              </button>
              <button
                onClick={() => { setIsEditing(false); setEditContent(message.content); }}
                className="px-3 py-1 text-xs font-medium text-echo-text-muted hover:text-echo-text-secondary transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <p className="text-echo-text-secondary leading-relaxed text-[15px]">{message.content}</p>
        )}

        {/* Attachments */}
        {message.attachments && message.attachments.length > 0 && (
          <div className="mt-2 space-y-1">
            {message.attachments.map((att, i) => (
              <div key={i} className="inline-flex items-center gap-2 bg-secondary border border-echo-border-subtle rounded-lg px-3 py-2 text-sm">
                <div className="h-8 w-8 rounded bg-echo-indigo/20 flex items-center justify-center text-echo-indigo text-[10px] font-bold uppercase">
                  {att.type}
                </div>
                <div>
                  <p className="text-echo-text-primary text-xs font-medium">{att.name}</p>
                  <p className="text-echo-text-timestamp text-[10px]">{att.size}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Reactions */}
        {message.reactions.length > 0 && (
          <div className="flex gap-1 mt-2 flex-wrap">
            {message.reactions.map((r, i) => (
              <button
                key={i}
                onClick={() => onReact(message.id, r.emoji)}
                className={`px-2 py-0.5 rounded-full text-xs transition-colors ${
                  r.reacted
                    ? "bg-echo-indigo/20 border border-echo-indigo/40 text-echo-indigo"
                    : "bg-secondary border border-echo-border-subtle text-echo-text-muted hover:border-echo-border-medium"
                }`}
              >
                {r.emoji} {r.count}
              </button>
            ))}
          </div>
        )}

        {/* Thread indicator */}
        {message.threadCount && message.threadCount > 0 && (
          <button className="mt-1.5 flex items-center gap-1 text-echo-indigo text-xs font-medium hover:underline">
            <Reply size={12} />
            {message.threadCount} {message.threadCount === 1 ? "reply" : "replies"}
          </button>
        )}
      </div>

      {/* Hover Actions */}
      {showActions && !isEditing && (
        <div className="absolute right-6 -top-3 flex items-center bg-echo-surface-deep border border-echo-border-medium rounded-lg shadow-xl overflow-hidden z-10">
          {quickReactions.map((emoji) => (
            <button
              key={emoji}
              onClick={() => onReact(message.id, emoji)}
              className="p-1.5 hover:bg-secondary text-sm transition-colors"
            >
              {emoji}
            </button>
          ))}
          <div className="w-px h-5 bg-echo-border-subtle" />
          <button className="p-2 hover:bg-secondary text-echo-text-muted">
            <Reply size={14} />
          </button>
          {isOwn && (
            <>
              <button
                onClick={() => setIsEditing(true)}
                className="p-2 hover:bg-secondary text-echo-text-muted"
              >
                <Pencil size={14} />
              </button>
              <button
                onClick={() => onDelete(message.id)}
                className="p-2 hover:bg-destructive/20 text-echo-text-muted hover:text-destructive"
              >
                <Trash2 size={14} />
              </button>
            </>
          )}
          <div className="relative">
            <button
              onClick={() => setShowMore(!showMore)}
              className="p-2 hover:bg-secondary text-echo-text-muted"
            >
              <MoreVertical size={14} />
            </button>
            {showMore && (
              <div className="absolute right-0 top-full mt-1 bg-echo-surface-deep border border-echo-border-medium rounded-lg shadow-xl py-1 w-40 z-20">
                <button className="w-full flex items-center gap-2 px-3 py-1.5 text-sm text-echo-text-secondary hover:bg-secondary">
                  <Pin size={13} /> Pin message
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default ChatMessage;
