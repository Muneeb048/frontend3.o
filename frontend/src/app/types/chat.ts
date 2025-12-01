export interface Message {
  id: string;
  text: string;
  sender: "bot" | "user";
  timestamp: Date;
}

export interface ChatState {
  isOpen: boolean;
  isClosed: boolean;
  messages: Message[];
}

export interface ChatWidgetProps {
  isOpen: boolean;
  onClose: () => void;
}

// Close Confirmation Popup Component
export interface CloseConfirmPopupProps {
  isOpen: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}
