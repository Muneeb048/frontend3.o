"use client";

import { MessageCircle } from "lucide-react";
import ChatWidget from "./ChatWidget";
import { useChat } from "@/app/hooks/useChat";

export default function FloatingChatButton() {
  const {
    isOpen,
    isClosed,
    messages,
    toggleChat,
    closeChat,
    sendMessage,
    reopenChat,
    minimizeChat,
    hasBeenReopened,
    showButton,
  } = useChat();

  return (
    <>
      <ChatWidget
        isOpen={isOpen}
        isClosed={isClosed}
        messages={messages}
        onClose={closeChat}
        onMinimize={minimizeChat}
        onSendMessage={sendMessage}
        onReopen={reopenChat}
        hasBeenReopened={hasBeenReopened}
      />

      {showButton && (
        <button
          onClick={toggleChat}
          className="fixed bottom-8 right-8 w-16 h-16 bg-black rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all hover:scale-110 z-50"
        >
          <MessageCircle className="w-7 h-7 text-white" />
        </button>
      )}
    </>
  );
}
