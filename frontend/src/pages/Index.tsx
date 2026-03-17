import { useState } from "react";
import LoginPage from "@/components/chat/LoginPage";
import ChatWorkspace from "@/components/chat/ChatWorkspace";

const Index = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  if (!isLoggedIn) {
    return <LoginPage onLogin={() => setIsLoggedIn(true)} />;
  }

  return <ChatWorkspace onLogout={() => setIsLoggedIn(false)} />;
};

export default Index;
