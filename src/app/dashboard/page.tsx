"use client";

import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import ViewRouter from "@/components/ViewRouter";
import ChatPanel from "@/components/ChatPanel";

export default function DashboardPage() {
  const { user } = useAuth();
  const [activeView, setActiveView] = useState("Perfil");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);

  if (!user) {
    return (
      <div className="flex flex-1 items-center justify-center min-h-screen bg-[#f5f5f8]">
        <div className="w-8 h-8 rounded-full border-2 border-[#b8b5e0] border-t-transparent animate-spin" />
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col bg-[#f5f5f8]">
      <Header onMenuClick={() => setSidebarOpen(true)} onChatToggle={() => setChatOpen(true)} />
      <div className="flex flex-1 min-h-0">
        <Sidebar
          activeView={activeView}
          onViewChange={setActiveView}
          isMobileOpen={sidebarOpen}
          onMobileClose={() => setSidebarOpen(false)}
        />
        <ViewRouter activeView={activeView} />
        <ChatPanel
          isMobileOpen={chatOpen}
          onMobileClose={() => setChatOpen(false)}
        />
      </div>
    </div>
  );
}
