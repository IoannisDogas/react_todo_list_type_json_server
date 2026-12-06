
import { useEffect, useState, type ReactNode } from "react";
import "./Modal.css";

interface ModalProps {
  title: string;
  children: ReactNode;
  confirmText?: string;
  cancelText?: string;
  onConfirm: () => Promise<boolean>;
  onCancel: () => void;
}

const Modal = ({
  title,
  children,
  confirmText = "Confirm",
  cancelText = "Cancel",
  onConfirm,
  onCancel,
}: ModalProps) => {
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !isSubmitting) {
        onCancel();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onCancel, isSubmitting]);

  const handleConfirm = async () => {
    if (isSubmitting) return;

    setIsSubmitting(true);

   try {
  const success = await onConfirm();

  if (success) {
    onCancel();
  }
} catch (error) {
  console.error("Action failed:", error);
} finally {
  setIsSubmitting(false);
}
  };

  return (
    <div className="modal-overlay">
      <div
        className="modal-container"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        <h2 id="modal-title">{title}</h2>

        <div className="modal-content">
          {children}
        </div>

        <div className="modal-buttons">
          <button
            className="modal-cancel"
            type="button"
            onClick={onCancel}
            disabled={isSubmitting}
          >
            {cancelText}
          </button>

          <button
            className={confirmText==='Delete'?'modal-delete':'modal-confirm'}
            type="button"
            onClick={handleConfirm}
            disabled={isSubmitting}
          >
            {isSubmitting ? "Processing..." : confirmText}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Modal;
