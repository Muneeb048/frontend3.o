import React from "react";
import { X, Minus, MoreHorizontal } from "lucide-react";
import ChatMenuPopup from "./ChatMenuPopup";
import CloseConfirmPopup from "./CloseConfirmPopup";

interface ChatHeaderProps {
  onClose: () => void;
  onMinimize: () => void;
  showCloseButton: boolean;
}

const ChatHeader: React.FC<ChatHeaderProps> = ({
  onClose,
  onMinimize,
  showCloseButton,
}) => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const [soundsEnabled, setSoundsEnabled] = React.useState(true);
  const [showClosePopup, setShowClosePopup] = React.useState(false);

  const handleCloseClick = () => {
    setShowClosePopup(true);
  };

  const handleConfirmClose = () => {
    setShowClosePopup(false);
    onClose();
  };

  const handleCancelClose = () => {
    setShowClosePopup(false);
  };

  return (
    <div className="relative">
      <div className="bg-white border-b border-gray-200 p-4 flex items-center justify-between rounded-t-4xl ">
        {/* Options Button */}
        <button
          className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <MoreHorizontal className="w-5 h-5 text-black" />
          <span className="sr-only">Options</span>
        </button>

        {/* Menu Popup */}
        <ChatMenuPopup
          isOpen={isMenuOpen}
          onClose={() => setIsMenuOpen(false)}
          soundsEnabled={soundsEnabled}
          onToggleSounds={() => setSoundsEnabled(!soundsEnabled)}
        />

        {/* Team Info */}
        <div className="flex items-center gap-3 bg-white px-4 py-2 rounded-full shadow-sm border border-gray-200">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 via-blue-500 to-yellow-400 flex items-center justify-center relative">
            <div className="absolute inset-1 bg-white rounded-full flex items-center justify-center">
              <span className="text-purple-600 font-bold text-lg">B</span>
            </div>
            <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white"></div>
          </div>
          <span className="font-semibold text-gray-900">BrandBucket Team</span>
        </div>

        {/* Control Buttons */}
        <div className="flex items-center gap-1">
          <button
            onClick={onMinimize}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <Minus className="text-black w-5 h-5" />
            <span className="sr-only">Minimize</span>
          </button>
          {showCloseButton && (
            <button
              onClick={handleCloseClick}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X className="text-black w-5 h-5" />
              <span className="sr-only">Close</span>
            </button>
          )}
        </div>
      </div>

      {/* Close Confirmation Popup */}
      <CloseConfirmPopup
        isOpen={showClosePopup}
        onConfirm={handleConfirmClose}
        onCancel={handleCancelClose}
      />
    </div>
  );
};
export default ChatHeader;
