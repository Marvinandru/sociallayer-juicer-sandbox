"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

interface CopyButtonProps {
  text: string;
  label?: string;
  className?: string;
  dark?: boolean;
}

export function CopyButton({
  text,
  label = "Copy",
  className = "",
  dark = true,
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback for restricted clipboard contexts
      const textarea = document.createElement("textarea");
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-all cursor-pointer ${
        dark
          ? "bg-slate-800/90 text-slate-200 hover:bg-slate-700 border border-slate-700"
          : "bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200"
      } ${className}`}
      title={`Copy ${label}`}
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 text-emerald-400" />
          <span className={dark ? "text-emerald-300" : "text-emerald-700"}>
            Copied
          </span>
        </>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5 opacity-80" />
          <span>{label}</span>
        </>
      )}
    </button>
  );
}
