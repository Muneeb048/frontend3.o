"use client";
interface ChatClosedStateProps {
  onReopen: () => void;
}

const ChatClosedState: React.FC<ChatClosedStateProps> = ({ onReopen }) => {
  return (
    <div className="flex flex-col items-center justify-center p-6 space-y-6">
      <div className="bg-gray-200 px-5 py-3 rounded-2xl text-gray-900 max-w-xs">
        <p className="text-sm">Hi, I'm here to help you 🛡️</p>
      </div>

      <p className="text-gray-500 text-sm">You have closed the chat.</p>

      <button
        onClick={onReopen}
        className="w-full mt-52 bg-black text-white py-3 px-6 rounded-md font-medium hover:bg-gray-800 transition-colors"
      >
        Let's chat
      </button>

      <div className="flex items-center gap-2 text-xs text-gray-500">
        <span>Powered by</span>
        <div className="flex items-center gap-1">
          <div className="w-4 h-4 bg-orange-500 rounded-sm"></div>
          <span className="font-semibold text-gray-700">LiveChat</span>
        </div>
      </div>
    </div>
  );
};
export default ChatClosedState;
