import { useState, useRef, useEffect } from "react";
import { Hash, Search, Users, Pin } from "lucide-react";
import { AnimatePresence } from "framer-motion";
import ChatSidebar from "./ChatSidebar";
import ChatMessage from "./ChatMessage";
import ChatInput from "./ChatInput";
import ThreadPanel from "./ThreadPanel";
import UserSearch from "./UserSearch";
import API from "@/api/api";

const CHANNELS = ["engineering", "design-crit", "infrastructure", "general", "random"];
// const DMS = [
//   { name: "sarah_designer", online: true },
//   { name: "alex_backend", online: true },
//   { name: "mike_devops", online: false },
//   { name: "lisa_pm", online: true },
// ];



interface ChatWorkspaceProps {
  onLogout: () => void;
}

const ChatWorkspace = ({ onLogout }: ChatWorkspaceProps) => {
  const [dms, setDms] = useState([
    { name: "sarah_designer", online: true },
    { name: "alex_backend", online: true },
    { name: "mike_devops", online: false },
    { name: "lisa_pm", online: true },
  ]);
  const [activeChannel, setActiveChannel] = useState("engineering");
  const [activeDm, setActiveDm] = useState<string | null>(null);
  const [showThread, setShowThread] = useState(true);
  const [memberCount] = useState(12);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [currentConversation, setCurrentConversation] = useState<any>(null);

  const [dbMessages, setDbMessages] = useState<any[]>([]);
  const currentView = activeDm || activeChannel;
  const [chatUser, setChatUser] = useState<any>(null);
  const [currentUser, setCurrentUser] = useState<any>(JSON.parse(localStorage.getItem("user") || "{}"));
  const currentUsername = currentUser?.username || "Guest";

  useEffect(() => {
    const fetchMe = async () => {
      try {
        const res = await API.get("/user/me");
        setCurrentUser(res.data);
        localStorage.setItem("user", JSON.stringify(res.data));
      } catch (err) {
        console.log("Failed to fetch current user", err);
      }
    };
    fetchMe();
  }, []);
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [dbMessages.length, currentView]);
  useEffect(() => {
    const loadMessages = async () => {
      try {
        if (activeDm && chatUser) {
          const res = await API.get(`/message/dm/${chatUser._id}`);
          setDbMessages(res.data);
        } else if (!activeDm) {
          const res = await API.get(`/message/channel/${activeChannel}`);
          setDbMessages(res.data);
        }
      } catch (err: any) {
        console.log("Error loading messages:", err?.response?.data || err);
      }
    };

    loadMessages();
  }, [chatUser, activeChannel, activeDm]);


  const handleSend = async (content: string, attachments?: { name: string; size: string; type: string }[]) => {

    const now = new Date();
    const time = now.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", hour12: true });

    const newMessage: any = {
      id: Date.now().toString(),
      user: currentUsername,
      time,
      avatar: "",
      content,
      reactions: [],
      attachments,
    };

    if (currentConversation && chatUser) {
      const message = {
        receiverId: chatUser._id,
        content: content
      };
      console.log("Sending DM message:", message);
      const res = await API.post("/message/dm/send", message);
      setDbMessages((prev: any) => [...prev, res.data.data]);
    } else {
      const message = {
        channelId: activeChannel,
        content: content
      };
      console.log("Sending channel message:", message);
      try {
        const res = await API.post("/message/send", message);
        setDbMessages((prev: any) => [...prev, res.data.data]);
      } catch (err) {
        console.log("Failed to send channel message", err);
        // Fallback 

      }
    }
    console.log("Sending message:", content);

  };

  const handleReact = (messageId: string, emoji: string) => {

  };

  const handleEdit = (messageId: string, content: string) => {

  };

  const handleDelete = (messageId: string) => {
    setDbMessages((prev: any) => prev.filter((msg: any) => msg._id !== messageId));
  };
  const startChat = async (user: any) => {
    setChatUser(user)
    setDms((prev: any) => {

      const exists = prev.find((u: any) => u.name === user.username);

      if (exists) return prev;

      return [
        ...prev,
        {
          name: user.username,   // ✅ must match sidebar
          online: true
        }
      ];

    });
    try {

      const res = await API.post("/conversation", {
        senderId: currentUser._id,
        receiverId: user._id
      });

      console.log("Conversation:", res.data);

      setCurrentConversation(res.data);

    } catch (err) {
      console.log(err);
    }

  };

  return (
    <div className="flex h-svh bg-echo-surface text-foreground font-sans">
      <UserSearch onSelectUser={startChat} />
      <ChatSidebar
        channels={CHANNELS}
        dms={dms}
        activeChannel={activeChannel}
        activeDm={activeDm}
        onSelectChannel={(c) => { setActiveChannel(c); setActiveDm(null); }}
        onSelectDm={(d) => setActiveDm(d)}
        currentUser={currentUsername}
        onLogout={onLogout}
      />

      {/* Main Chat */}
      <main className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="h-12 border-b border-echo-border-subtle flex items-center justify-between px-5 bg-echo-surface/80 backdrop-blur-md flex-shrink-0">
          <div className="flex items-center gap-2">
            <Hash size={18} className="text-echo-text-muted" />
            <h2 className="font-semibold text-echo-text-primary text-sm">{currentView}</h2>
            <span className="text-echo-text-timestamp text-xs ml-1 hidden sm:inline">
              {activeDm ? "Direct message" : `${memberCount} members`}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative hidden md:block">
              <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-echo-text-timestamp" />
              <input
                className="bg-secondary border border-echo-border-subtle rounded-md pl-8 pr-3 py-1.5 text-xs w-52 focus:outline-none focus:border-echo-indigo/50 text-echo-text-secondary placeholder:text-echo-text-timestamp transition-colors"
                placeholder="Search messages..."
              />
            </div>
            <button className="p-1.5 rounded hover:bg-secondary text-echo-text-muted transition-colors">
              <Pin size={15} />
            </button>
            <button className="p-1.5 rounded hover:bg-secondary text-echo-text-muted transition-colors">
              <Users size={15} />
            </button>
          </div>
        </header>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto py-4">
          {/* Date separator */}
          <div className="flex items-center gap-4 px-6 mb-4">
            <div className="h-px flex-1 bg-echo-border-subtle" />
            <span className="text-[11px] font-semibold text-echo-text-muted uppercase tracking-wider">Today</span>
            <div className="h-px flex-1 bg-echo-border-subtle" />
          </div>

          <AnimatePresence>

            {/* Display DB messages */}
            {dbMessages.map((msg: any) => (

              <ChatMessage
                key={msg._id || msg.id}
                message={{
                  id: msg._id || msg.id,
                  user: msg.sender?.username || msg.sender || (msg.sender === currentUser._id ? currentUsername : chatUser?.username) || msg.user,
                  time: msg.createdAt
                    ? new Date(msg.createdAt).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })
                    : msg.time,
                  avatar: "",
                  content: msg.content || msg.content,
                  reactions: msg.reactions || []
                }}
                onReact={handleReact}
                onEdit={handleEdit}
                onDelete={handleDelete}
                currentUser={currentUsername}
              />

            ))}

          </AnimatePresence>

          <div ref={messagesEndRef} />

        </div>

        {/* Input */}
        <ChatInput channelName={currentView} isDm={!!activeDm} onSend={handleSend} />
      </main>

      {/* Thread Panel */}
      {showThread && <ThreadPanel onClose={() => setShowThread(false)} />}
    </div>
  );
};

export default ChatWorkspace;
