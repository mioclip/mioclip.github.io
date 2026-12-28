"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useI18n } from "@/i18n/LanguageContext";

export default function DevVariablesPage() {
  const { lang, getLocalizedHref } = useI18n();

  if (lang === "en") {
    return (
      <div className="space-y-8 text-[var(--secondary)] leading-relaxed text-sm sm:text-base">
        <div>
          <div className="text-xs font-bold text-[var(--accent)] uppercase tracking-wider mb-2">Developer Reference / Variables</div>
          <h1 className="text-3xl font-extrabold text-[var(--foreground)] mb-3">Variables & Placeholders</h1>
          <p className="text-[var(--secondary)]">
            MioClip provides standard template placeholders and environment variables for URL templates and scripts.
          </p>
        </div>

        <div className="space-y-6">
          <div className="p-5 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-3">
            <h3 className="font-bold text-[var(--foreground)] text-base text-[var(--accent)]">URL Template Placeholders</h3>
            <ul className="space-y-2 text-xs sm:text-sm text-[var(--secondary)]">
              <li>
                <code>***</code>, <code>{`{query}`}</code>, or <code>{`{mioclip text}`}</code> / <code>{`{mioclip query}`}</code>: Currently selected text (automatically trimmed and URL percent-encoded).
              </li>
              <li>
                <code>{`{url}`}</code>, <code>{`{mioclip url}`}</code>, or <code>{`{mioclip raw text}`}</code>: Raw selected text / URL without URL percent-encoding (ideal for combining with <code>requirements: [url]</code>).
              </li>
              <li>
                <code>{`{mioclip option <id>}`}</code> (or <code>{`{popclip option <id>}`}</code>): Injects the user&apos;s configured value for option <code>&lt;id&gt;</code> verbatim.
              </li>
            </ul>
          </div>

          <div className="p-5 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-3">
            <h3 className="font-bold text-[var(--foreground)] text-base text-purple-400">Shell Script Environment Variables (PowerShell / POSIX sh)</h3>
            <ul className="space-y-2 text-xs sm:text-sm text-[var(--secondary)]">
              <li>
                <code>MIOCLIP_TEXT</code> (<code>$env:MIOCLIP_TEXT</code> on PowerShell, <code>$MIOCLIP_TEXT</code> on macOS/Linux): Raw selected text.
              </li>
              <li>
                <code>MIOCLIP_OPTION_&lt;ID&gt;</code>: Option value configured by the user (e.g., <code>MIOCLIP_OPTION_TARGET_LANG</code>).
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-[var(--border)] flex justify-between items-center text-xs">
          <Link href={getLocalizedHref("/dev/ui-extensions")} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--card)] border border-[var(--border)] text-[var(--secondary)] hover:text-[var(--foreground)] font-semibold transition-colors">
            <ArrowLeft size={14} />
            <span>Prev: UI Extensions</span>
          </Link>
          <Link href={getLocalizedHref("/dev/migration")} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--action)] hover:bg-[var(--action-hover)] text-[var(--action-text)] font-semibold transition-colors">
            <span>Next: PopClip Migration</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 text-[var(--secondary)] leading-relaxed text-sm sm:text-base">
      <div>
        <div className="text-xs font-bold text-[var(--accent)] uppercase tracking-wider mb-2">Developer Reference / Variables</div>
        <h1 className="text-3xl font-extrabold text-[var(--foreground)] mb-3">占位符与环境变量规范</h1>
        <p className="text-[var(--secondary)]">
          MioClip 在执行 URL 打开与脚本时，提供了统一的参数注入与模板占位符机制。
        </p>
      </div>

      <div className="space-y-6">
        <div className="p-5 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-3">
          <h3 className="font-bold text-[var(--foreground)] text-base text-[var(--accent)]">URL 模板占位符</h3>
          <ul className="space-y-2 text-xs sm:text-sm text-[var(--secondary)]">
            <li>
              <code>***</code>、<code>{`{query}`}</code> 或 <code>{`{mioclip text}`}</code> / <code>{`{mioclip query}`}</code>：选中的文本内容（自动去除首尾空白并进行标准 URL Percent-Encoding 编码）。
            </li>
            <li>
              <code>{`{url}`}</code>、<code>{`{mioclip url}`}</code> 或 <code>{`{mioclip raw text}`}</code>：选中的原始文本或链接（保持原始字符<b>不进行百分号转义</b>，推荐配合 <code>requirements: [url]</code> 使用）。
            </li>
            <li>
              <code>{`{mioclip option <id>}`}</code>（兼容 <code>{`{popclip option <id>}`}</code>）：原样插入用户在设置界面中针对该选项配置的当前值。
            </li>
          </ul>
        </div>

        <div className="p-5 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-3">
          <h3 className="font-bold text-[var(--foreground)] text-base text-purple-400">Shell 脚本环境变量（PowerShell / POSIX sh）</h3>
          <ul className="space-y-2 text-xs sm:text-sm text-[var(--secondary)]">
            <li>
              <code>MIOCLIP_TEXT</code>（PowerShell 中为 <code>$env:MIOCLIP_TEXT</code>，macOS/Linux 中为 <code>$MIOCLIP_TEXT</code>）：用户选中的原始文本。
            </li>
            <li>
              <code>MIOCLIP_OPTION_&lt;ID&gt;</code>：用户配置的选项值（如 <code>MIOCLIP_OPTION_TARGET_LANG</code>）。
            </li>
          </ul>
        </div>
      </div>

      <div className="pt-6 border-t border-[var(--border)] flex justify-between items-center text-xs">
        <Link href={getLocalizedHref("/dev/ui-extensions")} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--card)] border border-[var(--border)] text-[var(--secondary)] hover:text-[var(--foreground)] font-semibold transition-colors">
          <ArrowLeft size={14} />
          <span>上一页：UI 扩展开发</span>
        </Link>
        <Link href={getLocalizedHref("/dev/migration")} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--action)] hover:bg-[var(--action-hover)] text-[var(--action-text)] font-semibold transition-colors">
          <span>下一步：PopClip 迁移指南</span>
          <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  );
}
