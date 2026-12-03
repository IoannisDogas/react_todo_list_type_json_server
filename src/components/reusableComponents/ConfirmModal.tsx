import './ConfirmModal.css';
import { useEffect } from 'react';

interface ConfirmModalProps {
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  onConfirm: () => void;
  onCancel: () => void;
}

const ConfirmModal = ({
  title,
  message,
  confirmText = "Confirm",
  cancelText = "Cancel",
  onConfirm,
  onCancel,
}: ConfirmModalProps) => {

    useEffect(() => {
  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key === "Escape") {
      onCancel();
    }
  };

  window.addEventListener("keydown", handleKeyDown);

  return () => {
    window.removeEventListener("keydown", handleKeyDown);
  };
}, [onCancel]);

  return (
    <div className="modal-overlay">
      <div className="confirm-modal">
        <h2 id="modal-title">{title}</h2>

        <p id="modal-message">{message}</p>

        <div className="modal-buttons">
          <button className="modal-cancel" onClick={onCancel}>
            {cancelText}
          </button>

          <button className="modal-confirm" onClick={onConfirm}>
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmModal;