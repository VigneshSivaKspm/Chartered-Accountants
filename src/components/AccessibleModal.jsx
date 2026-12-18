import React, { useEffect, useRef } from 'react';
import { X } from 'lucide-react';

export function AccessibleModal({
  isOpen,
  onClose,
  title,
  eyebrow,
  children,
}) {
  const closeButtonRef = useRef(null);
  const previousFocusRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;

    previousFocusRef.current = document.activeElement;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const timer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 30);

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
      if (previousFocusRef.current && typeof previousFocusRef.current.focus === 'function') {
        previousFocusRef.current.focus();
      }
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-deep-navy/75 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-[12px] bg-ivory border border-ledger-border shadow-2xl p-6 sm:p-8 md:p-10 thin-scrollbar">
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-ledger-border">
          <div>
            {eyebrow && (
              <p className="type-label text-bronze mb-2">{eyebrow}</p>
            )}
            <h3
              id="modal-title"
              className="type-service text-midnight"
            >
              {title}
            </h3>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close panel"
            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-[6px] border border-ledger-border bg-white text-midnight hover:border-midnight transition-colors shrink-0"
          >
            <X size={20} strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>
        <div className="pt-6">{children}</div>
      </div>
    </div>
  );
}
