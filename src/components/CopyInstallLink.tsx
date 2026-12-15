"use client";

import { Check, Link2 } from "lucide-react";
import { useEffect, useState } from "react";

export default function CopyInstallLink({ url, zh }: { url: string; zh: boolean }) {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 1800);
    return () => window.clearTimeout(timer);
  }, [copied, url]);
  const label = copied ? (zh ? "已复制" : "Copied") : (zh ? "复制链接" : "Copy link");
  const Icon = copied ? Check : Link2;
  return <button type="button" title={label} aria-label={label} aria-live="polite"
    className="inline-flex min-h-9 whitespace-nowrap cursor-pointer border border-[var(--border)] min-w-8 items-center justify-center gap-1.5 rounded-lg px-2 text-xs font-medium text-[var(--foreground)] hover:bg-[var(--surface-hover)]"
    onClick={async event => {
      event.stopPropagation();
      try { await navigator.clipboard.writeText(url); setCopied(true); }
      catch { window.prompt(label, url); }
    }}>
    <Icon size={15} aria-hidden="true" /><span>{label}</span>
  </button>;
}
