"use client";

import React from "react";
import Link from "next/link";
import { useI18n } from "@/i18n/LanguageContext";

export default function Footer() {
  const { lang, getLocalizedHref } = useI18n();

  return (
    <footer className="border-t border-[var(--border)] bg-[var(--surface-well)]">
      <div className="mx-auto max-w-6xl px-4 py-12 text-[12.5px] text-[var(--ink-muted)] sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-[var(--ink)]">
              <img
                src="/mioclip-icon.png"
                alt="MioClip"
                className="h-5 w-5 rounded-[5px] object-cover"
              />
              <span className="font-semibold tracking-tight">MioClip</span>
              <span className="text-[var(--ink-muted)]">· GPL-3.0</span>
            </div>
            <p className="max-w-lg leading-relaxed text-[var(--ink-muted)]">{lang === "zh" ? "对标 macOS PopClip 的 Windows 原生划词工具条。" : "The native PopClip-style selection toolbar for Windows."}</p>
          </div>

          <nav className="flex flex-wrap items-center gap-x-4 gap-y-2.5 text-[var(--ink-secondary)] sm:gap-x-6">
            {[["/guide", "指南", "Guide"], ["/extensions", "扩展市场", "Extensions"], ["/dev", "开发文档", "Developer docs"], ["/download", "下载", "Download"]].map(([href, zh, en]) => (
              <Link key={href} href={getLocalizedHref(href)} className="transition-colors hover:text-[var(--ink)]">{lang === "zh" ? zh : en}</Link>
            ))}
            <a
              href="https://qm.qq.com/q/7HQbCOH2mY"
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-[var(--ink)]"
            >
              {lang === "zh" ? "QQ 交流群" : "QQ Group"}
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
