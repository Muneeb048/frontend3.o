import { useState, FormEvent } from "react";
import { Send } from "lucide-react";

interface ChatInputProps {
  onSendMessage: (message: string) => void;
  autoFocus?: boolean;
}

const ChatInput: React.FC<ChatInputProps> = ({
  onSendMessage,
  autoFocus = false,
}) => {
  const [message, setMessage] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (message.trim()) {
      onSendMessage(message);
      setMessage("");
    }
  };

  return (
    <div className="border-t border-gray-200 p-4 bg-white rounded-b-2xl">
      <form onSubmit={handleSubmit} className="flex items-center gap-2">
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type your message..."
          autoFocus={autoFocus}
          className="flex-1 px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent text-sm"
        />
        <button
          type="submit"
          disabled={!message.trim()}
          className="p-2 bg-black text-white rounded-full hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Send className="w-5 h-5" />
          <span className="sr-only">Send</span>
        </button>
      </form>

      {/* Powered By */}
      <div className="flex items-center justify-center gap-2 text-xs text-gray-500 mt-3">
        <span>Powered by</span>
        <div className="flex items-center gap-1">
          <div className="w-4 h-4 bg-orange-500 rounded-sm"></div>
          <span className="font-semibold text-gray-700">LiveChat</span>
        </div>
      </div>
    </div>
  );
};
export default ChatInput;
