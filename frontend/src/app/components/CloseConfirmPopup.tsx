import { X } from "lucide-react";

interface CloseConfirmPopupProps {
  isOpen: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

const CloseConfirmPopup: React.FC<CloseConfirmPopupProps> = ({
  isOpen,
  onConfirm,
  onCancel,
}) => {
  if (!isOpen) return null;

  return (
    <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center mt-34 z-60 animate-in fade-in duration-200 rounded-2xl">
      <div className="bg-white rounded-xl w-[75%] max-w-[280px] p-4 shadow-2xl animate-in zoom-in-95 duration-200">
        <div className="flex justify-end -mt-1 -mr-1 mb-1">
          <button
            onClick={onCancel}
            className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex justify-center mb-3">
          <div className="w-14 h-14 bg-gray-200 rounded-full flex items-center justify-center">
            <svg
              className="w-7 h-7 text-gray-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
              />
            </svg>
          </div>
        </div>

        <h2 className="text-center text-base font-medium text-gray-900 mb-4 leading-snug px-2">
          Do you really want to close the chat?
        </h2>

        <button
          onClick={onConfirm}
          className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-2.5 rounded-lg transition-colors text-sm"
        >
          Close the chat
        </button>
      </div>
    </div>
  );
};

export default CloseConfirmPopup;
