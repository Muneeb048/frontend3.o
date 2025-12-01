import { useState } from "react";
import { Message } from "@/app/types/chat";

export const useChat = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isClosed, setIsClosed] = useState(true); // Start as closed
  const [hasBeenReopened, setHasBeenReopened] = useState(true); // Set to true so close button always shows
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: "Hi, I'm here to help you 🛡️",
      sender: "bot",
      timestamp: new Date(),
    },
    {
      id: "2",
      text: "Click on a topic or type a question below.",
      sender: "bot",
      timestamp: new Date(),
    },
  ]);

  const toggleChat = () => {
    setIsOpen(!isOpen);
  };

  const reopenChat = () => {
    // When "Let's chat" is clicked
    setIsClosed(false);
    setHasBeenReopened(true);
  };

  const closeChat = () => {
    // When X is clicked and confirmed
    setIsClosed(true);
  };

  const minimizeChat = () => {
    setIsOpen(false);
  };

  const sendMessage = (text: string) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      text,
      sender: "user",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, newMessage]);

    // Simulate bot response
    setTimeout(() => {
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: "Thanks for your message! Our team will respond shortly.",
        sender: "bot",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botMessage]);
    }, 1000);
  };

  return {
    isOpen,
    isClosed,
    messages,
    toggleChat,
    closeChat,
    sendMessage,
    reopenChat,
    minimizeChat,
    hasBeenReopened,
    showButton: !isOpen, // Add this to control button visibility
  };
};
