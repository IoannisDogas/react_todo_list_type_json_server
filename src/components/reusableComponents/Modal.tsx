
import { useEffect, useState, type ReactNode } from "react";
import style from "./Modal.module.css";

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
    <div className={style.modalOverlay}>
      <div
        className={style.modalContainer}>
        <h2 id={style.modalTitle}>{title}</h2>

        <div className={style.modalContent}>
          {children}
        </div>

        <div className={style.modalButtons}>
          <button className={style.modalCancel}
            type="button"
            onClick={onCancel}
            disabled={isSubmitting}
          >
            {cancelText}
          </button>

          <button
            className={confirmText==='Delete'?style.modalDelete:style.modalConfirm}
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
