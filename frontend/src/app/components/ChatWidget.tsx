import { useEffect, useRef } from "react";
import ChatHeader from "./ChatHeader";
import ChatMessage from "./ChatMessage";
import ChatInput from "./ChatInput";
import ChatClosedState from "./ChatClosedState";
import { Message } from "@/app/types/chat";

interface ChatWidgetProps {
  isOpen: boolean;
  isClosed: boolean;
  messages: Message[];
  onClose: () => void;
  onMinimize: () => void;
  onSendMessage: (text: string) => void;
  onReopen: () => void;
  hasBeenReopened: boolean;
}

const ChatWidget: React.FC<ChatWidgetProps> = ({
  isOpen,
  isClosed,
  messages,
  onClose,
  onMinimize,
  onSendMessage,
  onReopen,
  hasBeenReopened,
}) => {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  if (!isOpen) return null;

  return (
    <div className="fixed top-4 bottom-4 right-8 w-[400px] max-w-[calc(100vw-2rem)] bg-white rounded-4xl shadow-2xl flex flex-col z-9999 animate-in slide-in-from-right duration-300">
      <ChatHeader
        onClose={onClose}
        onMinimize={onMinimize}
        showCloseButton={hasBeenReopened}
      />

      {isClosed && hasBeenReopened ? (
        <div className="flex-1 overflow-y-auto">
          <ChatClosedState onReopen={onReopen} />
        </div>
      ) : (
        <>
          <div className="flex-1 overflow-y-auto p-4 bg-gray-50">
            {messages.map((message) => (
              <ChatMessage key={message.id} message={message} />
            ))}
            <div ref={messagesEndRef} />
          </div>

          <ChatInput onSendMessage={onSendMessage} autoFocus={isOpen} />
        </>
      )}
    </div>
  );
};
export default ChatWidget;
