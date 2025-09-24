"use client";
import { useEffect } from "react";

type ModalProps = {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
};

export default function Modal({ open, onClose, title, children }: ModalProps) {
  useEffect(() => {
    if (!open) return;
    const onEsc = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onEsc);
    return () => document.removeEventListener("keydown", onEsc);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      aria-modal="true"
      role="dialog"
    >
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />
      <div className="relative z-[101] w-full max-w-lg transform rounded-2xl bg-white shadow-2xl transition-all animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between border-b px-6 py-4 bg-[#E93E1E] from-sky-600 to-sky-500 rounded-t-2xl">
          <h3 className="text-lg font-semibold text-white">
            {title ?? "Modal"}
          </h3>
          <button
            onClick={onClose}
            className="rounded-full p-2 text-white hover:bg-white/20 transition"
            aria-label="Fermer"
          >
            ✕
          </button>
        </div>
        <div className="max-h-[75vh] overflow-y-auto px-6 py-5 text-gray-700">
          {children}
        </div>
      </div>
    </div>
  );
}
