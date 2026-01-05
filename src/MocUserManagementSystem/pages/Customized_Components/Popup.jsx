import React from "react";

const Popup = ({ 
  isOpen, 
  onClose, 
  title = "Popup", 
  children, 
  footer, 
  size = "md", // sm, md, lg
  className = "" 
}) => {
  if (!isOpen) return null;

  const sizeClasses = {
    sm: "max-w-sm",
    md: "max-w-md",
    lg: "max-w-lg",
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className={`bg-zinc-900 text-white rounded-xl p-6 ${sizeClasses[size]} w-full ${className}`}>
        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">{title}</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition"
          >
            &#10005;
          </button>
        </div>

        {/* Body */}
        <div className="mb-4">{children}</div>

        {/* Footer (optional) */}
        {footer && <div className="flex justify-end gap-2">{footer}</div>}
      </div>
    </div>
  );
};

export default Popup;
