"use client";

import ExtensionGenerator from "@/components/ExtensionGenerator";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useI18n } from "@/i18n/LanguageContext";

export default function DevGeneratorPage() {
  const { lang, getLocalizedHref } = useI18n();

  return (
    <div className="space-y-8 text-[var(--secondary)] leading-relaxed text-sm sm:text-base">
      <div>
        <div className="text-xs font-bold text-[var(--accent)] uppercase tracking-wider mb-2">Developer Reference / Tool</div>
        <h1 className="text-3xl font-extrabold text-[var(--foreground)] mb-3">
          {lang === "en" ? "Live Extension Generator" : "在线扩展生成器 (Live Tool)"}
        </h1>
        <p className="text-[var(--secondary)]">
          {lang === "en"
            ? "Visually configure and generate compliant MioClip Config.yaml extension manifests in real time."
            : "通过下方可视化表单快速配置并实时生成符合 MioClip 原生规范的 Config.yaml。"}
        </p>
      </div>

      <ExtensionGenerator />

      <div className="pt-6 border-t border-[var(--border)] flex justify-between items-center text-xs">
        <Link href={getLocalizedHref("/dev")} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--card)] border border-[var(--border)] text-[var(--secondary)] hover:text-[var(--foreground)] font-semibold transition-colors">
          <ArrowLeft size={14} />
          <span>{lang === "en" ? "Prev: Overview" : "上一页：开发概述"}</span>
        </Link>
        <Link href={getLocalizedHref("/dev/packages")} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--action)] hover:bg-[var(--action-hover)] text-[var(--action-text)] font-semibold transition-colors">
          <span>{lang === "en" ? "Next: Package Structure" : "下一步：扩展包结构"}</span>
          <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  );
}
