import { useState, useRef, useEffect, useCallback } from "react";
import { Send, Plus, Smile, AtSign, Paperclip, Bold, Italic, Code, List, X, Image } from "lucide-react";

interface ChatInputProps {
  channelName: string;
  isDm?: boolean;
  onSend: (content: string, attachments?: { name: string; size: string; type: string }[]) => void;
}

const EMOJI_LIST = ["😀", "😂", "🔥", "🚀", "👍", "❤️", "👀", "🎉", "💯", "✅", "⚡", "🙌", "💪", "🤔", "👏", "😎", "🍜", "☕", "🎯", "💡"];

const ChatInput = ({ channelName, isDm = false, onSend }: ChatInputProps) => {
  const [content, setContent] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [showMentionPicker, setShowMentionPicker] = useState(false);
  const [pendingFiles, setPendingFiles] = useState<{ name: string; size: string; type: string }[]>([]);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const insertAtCursor = useCallback((before: string, after: string) => {
    const ta = textareaRef.current;
    if (!ta) return;
    const start = ta.selectionStart;
    const end = ta.selectionEnd;
    const selected = content.substring(start, end);
    const newContent = content.substring(0, start) + before + selected + after + content.substring(end);
    setContent(newContent);
    setTimeout(() => {
      ta.focus();
      const cursorPos = selected ? start + before.length + selected.length + after.length : start + before.length;
      ta.setSelectionRange(cursorPos, cursorPos);
    }, 0);
  }, [content]);

  const handleFormat = (type: "bold" | "italic" | "code" | "list") => {
    switch (type) {
      case "bold": insertAtCursor("**", "**"); break;
      case "italic": insertAtCursor("_", "_"); break;
      case "code": insertAtCursor("`", "`"); break;
      case "list": insertAtCursor("\n- ", ""); break;
    }
  };

  const handleEmojiSelect = (emoji: string) => {
    setContent((prev) => prev + emoji);
    setShowEmojiPicker(false);
    textareaRef.current?.focus();
  };

  const handleMentionSelect = (user: string) => {
    setContent((prev) => prev + `@${user} `);
    setShowMentionPicker(false);
    textareaRef.current?.focus();
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;
    const newFiles = Array.from(files).map((f) => ({
      name: f.name,
      size: f.size < 1024 * 1024 ? `${(f.size / 1024).toFixed(1)} KB` : `${(f.size / (1024 * 1024)).toFixed(1)} MB`,
      type: f.name.split(".").pop()?.toUpperCase() || "FILE",
    }));
    setPendingFiles((prev) => [...prev, ...newFiles]);
    e.target.value = "";
  };

  const removePendingFile = (index: number) => {
    setPendingFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSend = () => {
    if (content.trim() || pendingFiles.length > 0) {
      onSend(content.trim(), pendingFiles.length > 0 ? pendingFiles : undefined);
      setContent("");
      setPendingFiles([]);
      if (textareaRef.current) {
        textareaRef.current.style.height = "auto";
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = Math.min(textareaRef.current.scrollHeight, 150) + "px";
    }
  }, [content]);

  // Close pickers on click outside
  useEffect(() => {
    const handleClick = () => {
      setShowEmojiPicker(false);
      setShowMentionPicker(false);
    };
    if (showEmojiPicker || showMentionPicker) {
      document.addEventListener("click", handleClick);
      return () => document.removeEventListener("click", handleClick);
    }
  }, [showEmojiPicker, showMentionPicker]);

  const USERS = ["sarah_designer", "alex_backend", "mike_devops", "lisa_pm", "revanthkode08"];
  const placeholder = isDm ? `Message ${channelName}` : `Message #${channelName}`;

  return (
    <div className="px-5 pb-5 pt-1">
      <div
        className={`bg-secondary border rounded-xl transition-colors ${
          isFocused ? "border-echo-indigo/50" : "border-echo-border-medium"
        }`}
      >
        {/* Formatting bar */}
        <div className="flex items-center gap-0.5 px-3 pt-2 text-echo-text-timestamp">
          <button onClick={() => handleFormat("bold")} title="Bold" className="p-1 hover:bg-background hover:text-echo-text-secondary rounded transition-colors"><Bold size={14} /></button>
          <button onClick={() => handleFormat("italic")} title="Italic" className="p-1 hover:bg-background hover:text-echo-text-secondary rounded transition-colors"><Italic size={14} /></button>
          <button onClick={() => handleFormat("code")} title="Code" className="p-1 hover:bg-background hover:text-echo-text-secondary rounded transition-colors"><Code size={14} /></button>
          <button onClick={() => handleFormat("list")} title="List" className="p-1 hover:bg-background hover:text-echo-text-secondary rounded transition-colors"><List size={14} /></button>
        </div>

        {/* Pending file attachments */}
        {pendingFiles.length > 0 && (
          <div className="flex flex-wrap gap-2 px-4 pt-2">
            {pendingFiles.map((file, i) => (
              <div key={i} className="flex items-center gap-2 bg-background border border-echo-border-subtle rounded-lg px-2.5 py-1.5 text-xs">
                <div className="h-6 w-6 rounded bg-echo-indigo/20 flex items-center justify-center text-echo-indigo text-[9px] font-bold">
                  {file.type}
                </div>
                <span className="text-echo-text-secondary">{file.name}</span>
                <span className="text-echo-text-timestamp">{file.size}</span>
                <button onClick={() => removePendingFile(i)} className="text-echo-text-muted hover:text-destructive ml-1">
                  <X size={12} />
                </button>
              </div>
            ))}
          </div>
        )}

        <textarea
          ref={textareaRef}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          onKeyDown={handleKeyDown}
          className="w-full bg-transparent px-4 py-2 text-sm text-echo-text-primary focus:outline-none resize-none placeholder:text-echo-text-timestamp"
          placeholder={placeholder}
          rows={1}
        />
        <div className="flex items-center justify-between px-3 pb-2">
          <div className="flex items-center gap-0.5 text-echo-text-muted relative">
            <button
              onClick={() => fileInputRef.current?.click()}
              title="Upload file"
              className="p-1.5 hover:bg-background hover:text-echo-text-secondary rounded transition-colors"
            >
              <Plus size={16} />
            </button>
            <input
              ref={fileInputRef}
              type="file"
              multiple
              className="hidden"
              onChange={handleFileSelect}
            />
            <div className="w-px h-4 bg-echo-border-subtle mx-0.5" />

            {/* Emoji picker */}
            <div className="relative">
              <button
                onClick={(e) => { e.stopPropagation(); setShowEmojiPicker(!showEmojiPicker); setShowMentionPicker(false); }}
                title="Emoji"
                className={`p-1.5 rounded transition-colors ${showEmojiPicker ? "bg-background text-echo-text-secondary" : "hover:bg-background hover:text-echo-text-secondary"}`}
              >
                <Smile size={16} />
              </button>
              {showEmojiPicker && (
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="absolute bottom-full left-0 mb-2 bg-echo-surface-deep border border-echo-border-medium rounded-lg shadow-xl p-2 grid grid-cols-5 gap-1 w-52 z-30"
                >
                  {EMOJI_LIST.map((emoji) => (
                    <button
                      key={emoji}
                      onClick={() => handleEmojiSelect(emoji)}
                      className="p-1.5 hover:bg-secondary rounded text-lg transition-colors"
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Mention picker */}
            <div className="relative">
              <button
                onClick={(e) => { e.stopPropagation(); setShowMentionPicker(!showMentionPicker); setShowEmojiPicker(false); }}
                title="Mention someone"
                className={`p-1.5 rounded transition-colors ${showMentionPicker ? "bg-background text-echo-text-secondary" : "hover:bg-background hover:text-echo-text-secondary"}`}
              >
                <AtSign size={16} />
              </button>
              {showMentionPicker && (
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="absolute bottom-full left-0 mb-2 bg-echo-surface-deep border border-echo-border-medium rounded-lg shadow-xl py-1 w-48 z-30"
                >
                  <div className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-echo-text-timestamp">
                    Team Members
                  </div>
                  {USERS.map((user) => (
                    <button
                      key={user}
                      onClick={() => handleMentionSelect(user)}
                      className="w-full text-left px-3 py-1.5 text-sm text-echo-text-secondary hover:bg-secondary transition-colors flex items-center gap-2"
                    >
                      <div className="h-5 w-5 rounded bg-echo-indigo/30 flex items-center justify-center text-[9px] font-bold text-echo-indigo">
                        {user.charAt(0).toUpperCase()}
                      </div>
                      {user}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              onClick={() => fileInputRef.current?.click()}
              title="Attach file"
              className="p-1.5 hover:bg-background hover:text-echo-text-secondary rounded transition-colors"
            >
              <Paperclip size={16} />
            </button>
          </div>
          <button
            onClick={handleSend}
            disabled={!content.trim() && pendingFiles.length === 0}
            className={`p-2 rounded-lg transition-all ${
              content.trim() || pendingFiles.length > 0
                ? "bg-echo-indigo text-primary-foreground hover:bg-echo-indigo-glow shadow-lg shadow-echo-indigo/20"
                : "bg-secondary text-echo-text-timestamp cursor-not-allowed"
            }`}
          >
            <Send size={14} />
          </button>
        </div>
      </div>
      <p className="text-[10px] text-echo-text-timestamp mt-1.5 ml-1">
        <kbd className="px-1 py-0.5 bg-secondary rounded text-[9px] font-mono">Enter</kbd> to send · <kbd className="px-1 py-0.5 bg-secondary rounded text-[9px] font-mono">Shift+Enter</kbd> for new line
      </p>
    </div>
  );
};

export default ChatInput;
