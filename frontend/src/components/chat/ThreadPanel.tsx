import { MessageSquare, X } from "lucide-react";

interface ThreadPanelProps {
  onClose: () => void;
}

const ThreadPanel = ({ onClose }: ThreadPanelProps) => {
  return (
    <aside className="w-80 border-l border-echo-border-subtle bg-echo-surface-deep hidden xl:flex flex-col flex-shrink-0">
      <div className="h-14 border-b border-echo-border-subtle flex items-center justify-between px-4">
        <span className="font-semibold text-echo-text-primary text-sm">Thread</span>
        <button
          onClick={onClose}
          className="p-1 rounded hover:bg-secondary text-echo-text-muted transition-colors"
        >
          <X size={16} />
        </button>
      </div>
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center space-y-3 px-6">
          <div className="h-12 w-12 bg-secondary rounded-full mx-auto flex items-center justify-center">
            <MessageSquare size={20} className="text-echo-text-timestamp" />
          </div>
          <p className="text-sm font-medium text-echo-text-muted">
            Select a message to view replies
          </p>
          <p className="text-xs text-echo-text-timestamp">
            Click the reply icon on any message to start a thread
          </p>
        </div>
      </div>
    </aside>
  );
};

export default ThreadPanel;
