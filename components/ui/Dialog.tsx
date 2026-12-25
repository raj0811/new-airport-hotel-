"use client";
import { useEffect, useRef } from "react";

/** Native modal dialog: focus trap, Escape and inert background come from the browser. */
export function Dialog({ open, onClose, className, label, children }: { open: boolean; onClose: () => void; className: string; label: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current!;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  return (
    <dialog ref={ref} aria-label={label} className={`sheet ${className}`} data-lenis-prevent onClose={onClose} onClick={(e) => e.target === e.currentTarget && onClose()}>
      {open && children}
    </dialog>
  );
}
