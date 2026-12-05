"use client";
import { useFormStatus } from "react-dom";

export function Submit({ children, confirm, danger }: { children: React.ReactNode; confirm?: string; danger?: boolean }) {
  const { pending } = useFormStatus();
  return (
    <button className={danger ? "abtn danger" : "abtn"} disabled={pending}
      onClick={(e) => { if (confirm && !window.confirm(confirm)) e.preventDefault(); }}>
      {pending ? "Please wait…" : children}
    </button>
  );
}
