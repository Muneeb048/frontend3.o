import { Message } from "@/app/types/chat";

interface ChatMessageProps {
  message: Message;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isBotMessage = message.sender === "bot";

  return (
    <div
      className={`flex ${isBotMessage ? "justify-start" : "justify-end"} mb-4`}
    >
      <div
        className={`max-w-[80%] px-5 py-3 rounded-2xl ${
          isBotMessage ? "bg-gray-200 text-gray-900" : "bg-black text-white"
        }`}
      >
        <p className="text-sm leading-relaxed">{message.text}</p>
      </div>
    </div>
  );
};
export default ChatMessage;
