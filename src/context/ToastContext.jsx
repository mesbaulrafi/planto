import React, { createContext, useContext, useState, useCallback } from "react";
import { IoCheckmarkCircle, IoInformationCircle, IoAlertCircle, IoClose } from "react-icons/io5";

const ToastContext = createContext(null);

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback(
    (message, type = "success") => {
      const id = Date.now() + Math.random();
      setToasts((prev) => [...prev, { id, message, type }]);
      setTimeout(() => {
        removeToast(id);
      }, 3000);
    },
    [removeToast]
  );

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}

      {/* Toast Stack */}
      <div
        className="fixed bottom-5 right-5 z-[60] flex flex-col gap-3 max-w-sm w-[calc(100%-2.5rem)] pointer-events-none"
        aria-live="polite"
      >
        {toasts.map((toast) => {
          const Icon =
            toast.type === "error"
              ? IoAlertCircle
              : toast.type === "info"
              ? IoInformationCircle
              : IoCheckmarkCircle;

          const accent =
            toast.type === "error"
              ? "border-red-400/40 text-red-200"
              : toast.type === "info"
              ? "border-sky-400/40 text-sky-200"
              : "border-emerald-400/40 text-emerald-200";

          return (
            <div
              key={toast.id}
              className={`pointer-events-auto flex items-center justify-between gap-3 px-4 py-3.5 rounded-2xl border bg-[#131b11]/95 backdrop-blur-xl shadow-2xl text-sm font-medium transition-all ${accent}`}
            >
              <div className="flex items-center gap-2.5">
                <Icon className="text-xl shrink-0" />
                <span className="text-white">{toast.message}</span>
              </div>
              <button
                type="button"
                onClick={() => removeToast(toast.id)}
                aria-label="Dismiss notification"
                className="text-white/60 hover:text-white p-1 cursor-pointer"
              >
                <IoClose className="text-lg" />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
};

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used within a ToastProvider");
  }
  return context;
};
