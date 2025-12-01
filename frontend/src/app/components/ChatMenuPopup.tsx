import { Mail, Volume2 } from "lucide-react";

interface ChatMenuPopupProps {
  isOpen: boolean;
  onClose: () => void;
  soundsEnabled: boolean;
  onToggleSounds: () => void;
}

const ChatMenuPopup: React.FC<ChatMenuPopupProps> = ({
  isOpen,
  onClose,
  soundsEnabled,
  onToggleSounds,
}) => {
  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 z-40" onClick={onClose} />

      <div className="absolute top-14 left-4 bg-white rounded-2xl shadow-xl border border-gray-200 w-64 z-50 overflow-hidden">
        <button
          className="w-full flex items-center gap-3 px-5 py-4 hover:bg-gray-700 hover:text-white transition-colors text-left group"
          onClick={() => {
            console.log("Send transcript clicked");
            onClose();
          }}
        >
          <div className="p-2 bg-gray-700 rounded-lg group-hover:bg-gray-600">
            <Mail className="w-5 h-5 text-white" />
          </div>
          <span className="font-medium text-gray-900 group-hover:text-white">
            Send transcript
          </span>
        </button>

        <div className="h-px bg-gray-200" />

        <div className="flex items-center justify-between px-5 py-4 hover:bg-gray-50 transition-colors">
          <div className="flex items-center gap-3">
            <Volume2 className="w-5 h-5 text-gray-700" />
            <span className="font-medium text-gray-900">Sounds</span>
          </div>

          <button
            onClick={onToggleSounds}
            className={`relative w-12 h-6 rounded-full transition-colors ${
              soundsEnabled ? "bg-green-500" : "bg-gray-300"
            }`}
          >
            <div
              className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${
                soundsEnabled ? "translate-x-6" : "translate-x-0"
              }`}
            />
          </button>
        </div>
      </div>
    </>
  );
};

export default ChatMenuPopup;
