"use client";
import { useFormStatus } from "react-dom";

export default function SubmitButton({ children, className = "ad-btn", confirmText, disabled }) {
  const { pending } = useFormStatus();
  return (
    <button className={className} disabled={pending || disabled}
      onClick={(e) => confirmText && !window.confirm(confirmText) && e.preventDefault()}>
      {pending ? "Saving…" : children}
    </button>
  );
}
