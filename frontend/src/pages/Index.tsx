import { useState, useEffect } from "react";
import LoginPage from "@/components/chat/LoginPage";
import ChatWorkspace from "@/components/chat/ChatWorkspace";

const Index = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    // Check if the auth token cookie exists
    const hasToken = document.cookie.split(';').some((item) => item.trim().startsWith('token='));
    if (hasToken) {
      setIsLoggedIn(true);
    }
  }, []);

  if (!isLoggedIn) {
    return <LoginPage onLogin={() => setIsLoggedIn(true)} />;
  }

  return <ChatWorkspace onLogout={() => setIsLoggedIn(false)} />;
};

export default Index;
