import { useState, useRef, useEffect } from "react";
import { Hash, Search, Users, Pin } from "lucide-react";
import { AnimatePresence } from "framer-motion";
import ChatSidebar from "./ChatSidebar";
import ChatMessage, { MessageData } from "./ChatMessage";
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
const CURRENT_USER = "revanthkode08";

const INITIAL_MESSAGES: Record<string, MessageData[]> = {
  engineering: [
    {
      id: "1", user: "alex_backend", time: "9:14 AM", avatar: "",
      content: "Pushed the new GraphQL resolvers to staging. Query complexity is down 35% with the DataLoader batching.",
      reactions: [{ emoji: "🚀", count: 4, reacted: false }],
      attachments: [{ name: "perf-report.pdf", size: "2.4 MB", type: "PDF" }],
    },
    {
      id: "2", user: "sarah_designer", time: "9:32 AM", avatar: "",
      content: "The new component library tokens are live in Figma. All spacing now follows the 4px grid strictly. Please pull the latest variables.",
      reactions: [{ emoji: "🔥", count: 3, reacted: false }, { emoji: "👍", count: 2, reacted: true }],
    },
    {
      id: "3", user: "mike_devops", time: "10:01 AM", avatar: "",
      content: "Heads up — deploying the Redis cluster upgrade in 15 minutes. Expect ~30s of cache misses during the rolling restart.",
      reactions: [{ emoji: "👀", count: 5, reacted: false }],
    },
    {
      id: "4", user: "revanthkode08", time: "10:15 AM", avatar: "",
      content: "Thanks for the heads up @mike_devops. I'll pause the batch jobs until the rollout is done. @alex_backend how's the socket.io migration going?",
      reactions: [],
      threadCount: 3,
    },
    {
      id: "5", user: "alex_backend", time: "10:24 AM", avatar: "",
      content: "Socket migration is 80% done. The reconnection logic needed a full rewrite — the old one was leaking listeners. Should have a PR up by EOD.",
      reactions: [{ emoji: "💪", count: 2, reacted: false }],
    },
    {
      id: "6", user: "lisa_pm", time: "10:45 AM", avatar: "",
      content: "Quick sync at 2pm today? I want to align on the Q2 roadmap priorities before the board meeting Thursday.",
      reactions: [{ emoji: "👍", count: 3, reacted: true }],
    },
    {
      id: "7", user: "sarah_designer", time: "11:02 AM", avatar: "",
      content: "Just uploaded the new dark mode design tokens. The contrast ratios all pass WCAG AAA now. Let me know what you think!",
      reactions: [{ emoji: "🔥", count: 3, reacted: false }, { emoji: "🚀", count: 1, reacted: false }],
      attachments: [{ name: "dark-mode-tokens.json", size: "12 KB", type: "JSON" }],
    },
  ],
  "design-crit": [
    {
      id: "d1", user: "sarah_designer", time: "8:30 AM", avatar: "",
      content: "Design review for the onboarding flow at 11am. Please have your screens ready. Focus on mobile-first this time.",
      reactions: [{ emoji: "👍", count: 2, reacted: false }],
    },
    {
      id: "d2", user: "revanthkode08", time: "9:15 AM", avatar: "",
      content: "I've iterated on the empty states. Using illustration + microcopy now instead of just text. Much warmer feeling.",
      reactions: [{ emoji: "❤️", count: 3, reacted: false }],
    },
  ],
  infrastructure: [
    {
      id: "i1", user: "mike_devops", time: "7:00 AM", avatar: "",
      content: "All systems green. Uptime at 99.97% this month. The new health check endpoints are catching issues 40% faster.",
      reactions: [{ emoji: "💚", count: 4, reacted: false }],
    },
  ],
  general: [
    {
      id: "g1", user: "lisa_pm", time: "9:00 AM", avatar: "",
      content: "Welcome to the new week everyone! Reminder: team retrospective is Wednesday at 3pm. Please add topics to the board.",
      reactions: [{ emoji: "👋", count: 5, reacted: false }],
    },
  ],
  random: [
    {
      id: "r1", user: "alex_backend", time: "12:00 PM", avatar: "",
      content: "Anyone tried the new ramen place on 5th street? Absolutely incredible tonkotsu.",
      reactions: [{ emoji: "🍜", count: 6, reacted: false }, { emoji: "🤤", count: 3, reacted: true }],
    },
  ],
};

interface ChatWorkspaceProps {
  onLogout: () => void;
}

const ChatWorkspace = ({ onLogout }: ChatWorkspaceProps) => {
  const [dms,setDms] = useState([
    { name: "sarah_designer", online: true },
    { name: "alex_backend", online: true },
    { name: "mike_devops", online: false },
    { name: "lisa_pm", online: true },
  ]);
  const [activeChannel, setActiveChannel] = useState("engineering");
  const [activeDm, setActiveDm] = useState<string | null>(null);
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [showThread, setShowThread] = useState(true);
  const [memberCount] = useState(12);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [currentConversation,setCurrentConversation] = useState<any>(null);

  const [dbMessages,setDbMessages] = useState<any[]>([]);
  const currentView = activeDm || activeChannel;
  const currentMessages = messages[currentView] || [];
  const [chatUser,setChatUser] = useState<any>(null);
const currentUser = JSON.parse(localStorage.getItem("user") || "{}");
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [currentMessages.length, currentView]);
  useEffect(() => {

  const loadMessages = async () => {

    if(!chatUser) return;

    try{

      const res = await API.get(`/message/dm/${chatUser._id}`);

      setDbMessages(res.data);

    }catch(err){
      console.log(err);
    }

  };

  loadMessages();

},[chatUser]);
  useEffect(() => {

    const getMessages = async () => {

      try{

        const res = await API.get(`/message/dm/${chatUser._id}`);

        setDbMessages(res.data);

      }catch(err){
        console.log(err);
      }

    };

    if(currentConversation){
      getMessages();
    }

  },[currentConversation]);

  const handleSend = async (content: string, attachments?: { name: string; size: string; type: string }[]) => {

  const now = new Date();
  const time = now.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", hour12: true });

  const newMessage: MessageData = {
    id: Date.now().toString(),
    user: CURRENT_USER,
    time,
    avatar: "",
    content,
    reactions: [],
    attachments,
  };

  if(currentConversation){

    const message = {
      receiverId: chatUser._id,
      content:content
    };

    const res = await API.post("/message/dm/send",message);

    setDbMessages((prev:any) => [...prev, res.data.data]);

  }else{

    setMessages((prev) => ({
      ...prev,
      [currentView]: [...(prev[currentView] || []), newMessage],
    }));

  }
  console.log("Sending message:", content);

};

  const handleReact = (messageId: string, emoji: string) => {
    setMessages((prev) => ({
      ...prev,
      [currentView]: (prev[currentView] || []).map((msg) => {
        if (msg.id !== messageId) return msg;
        const existing = msg.reactions.find((r) => r.emoji === emoji);
        if (existing) {
          return {
            ...msg,
            reactions: existing.reacted
              ? msg.reactions.filter((r) => r.emoji !== emoji || r.count > 1).map((r) =>
                  r.emoji === emoji ? { ...r, count: r.count - 1, reacted: false } : r
                )
              : msg.reactions.map((r) =>
                  r.emoji === emoji ? { ...r, count: r.count + 1, reacted: true } : r
                ),
          };
        }
        return { ...msg, reactions: [...msg.reactions, { emoji, count: 1, reacted: true }] };
      }),
    }));
  };

  const handleEdit = (messageId: string, content: string) => {
    setMessages((prev) => ({
      ...prev,
      [currentView]: (prev[currentView] || []).map((msg) =>
        msg.id === messageId ? { ...msg, content, isEdited: true } : msg
      ),
    }));
  };

  const handleDelete = (messageId: string) => {
    setMessages((prev) => ({
      ...prev,
      [currentView]: (prev[currentView] || []).filter((msg) => msg.id !== messageId),
    }));
  };
  const startChat = async (user: any) => {
      setChatUser(user)
      setDms((prev:any) => {

  const exists = prev.find((u:any) => u.name === user.username);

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
        currentUser={CURRENT_USER}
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

  {(chatUser ? dbMessages : currentMessages).map((msg:any) => (

    <ChatMessage
      key={msg._id || msg.id}
      message={{
        id: msg._id || msg.id,
        user: msg.sender === currentUser._id ? CURRENT_USER : chatUser?.username,
        time: msg.createdAt 
          ? new Date(msg.createdAt).toLocaleTimeString()
          : msg.time,
        avatar: "",
        content: msg.content || msg.content,
        reactions: msg.reactions || []
      }}
      onReact={handleReact}
      onEdit={handleEdit}
      onDelete={handleDelete}
      currentUser={CURRENT_USER}
    />

  ))}

</AnimatePresence>

          {currentMessages.length > 3 && (
            <div className="flex items-center gap-4 px-6 my-4">
              <div className="h-px flex-1 bg-destructive/30" />
              <span className="text-[11px] font-bold text-destructive uppercase tracking-widest">New Messages</span>
              <div className="h-px flex-1 bg-destructive/30" />
            </div>
          )}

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
