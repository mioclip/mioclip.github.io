"use client";

import Link from "next/link";
import { ChevronRight, BookOpen, Layers, Braces } from "lucide-react";
import HeroDemo from "@/components/HeroDemo";
import { useI18n } from "@/i18n/LanguageContext";

export default function Home() {
  const { lang, getLocalizedHref } = useI18n();
  const zh = lang === "zh";
  const destinations = [
    { href: "/guide", icon: BookOpen, title: zh ? "从一次划词开始" : "Start with a selection", detail: zh ? "设置触发方式，决定哪些应用和网站可以弹出工具条。" : "Choose your trigger and where the toolbar appears." },
    { href: "/extensions", icon: Layers, title: zh ? "挑选常用动作" : "Choose your actions", detail: zh ? "内置 95+ 扩展并兼容 PopClip 扩展语法，覆盖翻译、搜索与文本处理。" : "Pick from 95+ built-in & PopClip-compatible extensions for translation, search, and text tools." },
    { href: "/dev", icon: Braces, title: zh ? "写一个自己的扩展" : "Build an extension", detail: zh ? "把选中的文字交给脚本，让自己的工作流程也能一键启动。" : "Pass selected text to a script and run your own workflow." },
  ];
  return (
    <div className="bg-[var(--bg)] text-[var(--ink)]">
      {/* 1. Apple Editorial Hero & Cinema Window Stage */}
      <section className="hero-radial mx-auto max-w-6xl px-4 pb-24 pt-20 sm:px-6 sm:pb-32 sm:pt-28 lg:px-8">
        <div className="mx-auto max-w-4xl text-center"
        >
          <p className="mb-4 text-[13px] font-semibold tracking-wide text-[var(--accent-text)]">
            {lang === "zh"
              ? "对标 macOS PopClip · Windows 原生体验"
              : "The PopClip Experience · Built Natively for Windows"}
          </p>
          <h1 className="text-balance text-[38px] font-semibold leading-[1.06] tracking-[-0.035em] text-[var(--ink)] sm:text-[56px] lg:text-[68px]">
            {lang === "zh" ? "选中文字，常用操作就在手边。" : "Your tools, right beside the text."}
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-pretty text-[17px] leading-[1.48] text-[var(--ink-secondary)] sm:text-[21px]">
            {lang === "zh"
              ? "把 macOS PopClip 的顺滑划词工作流原生带到 Windows：选中文字即刻弹出轻量工具条，复制、搜索、翻译或一键运行扩展。"
              : "Bring macOS PopClip's fluid workflow natively to Windows: select any text to copy, search, translate, or trigger compatible extensions right beside your cursor."}
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-6">
            <Link href={getLocalizedHref("/download")} className="inline-flex min-h-11 items-center rounded-full bg-[var(--btn-primary-bg)] px-6 font-medium text-[var(--btn-primary-fg)] hover:bg-[var(--btn-primary-hover)]">
              {lang === "zh" ? "下载客户端" : "Download"}
            </Link>
            <Link
              href={getLocalizedHref("/extensions")}
              className="group inline-flex items-center gap-1 rounded-full px-2 py-1.5 text-[16px] font-medium text-[var(--accent-text)] transition-colors hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
            >
              <span>{lang === "zh" ? "浏览扩展" : "Extensions"}</span>
              <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          <p className="mt-7 text-[13px] text-[var(--ink-muted)]">
            {lang === "zh"
              ? "Windows · Rust + NSH 原生（无 Electron / WebView） · 兼容 PopClip 扩展 · GPL-3.0 开源"
              : "Windows · Native Rust + NSH (Zero Electron / WebView) · PopClip-Compatible Extensions · GPL-3.0 open source"}
          </p>
        </div>

        {/* Floating Cinema Window Showcase (single clean frame, no nested borders) */}
        <div className="mx-auto mt-16 max-w-5xl sm:mt-20"
        >
          <div className="overflow-hidden rounded-[20px] shadow-[var(--stage-shadow)]">
            <img
              src={lang === "zh" ? "/images/banner-zh.webp" : "/images/banner-en.webp"}
              alt={lang === "zh" ? "MioClip 高性能原生桌面概览海报" : "MioClip native Windows workbench overview poster"}
              className="block w-full object-cover dark:hidden"
            />
            <img
              src={lang === "zh" ? "/images/banner-zh-dark.webp" : "/images/banner-en-dark.webp"}
              alt={lang === "zh" ? "MioClip 高性能原生桌面概览海报（深色模式）" : "MioClip native Windows workbench overview poster (Dark mode)"}
              className="hidden w-full object-cover dark:block"
            />
          </div>
        </div>
      </section>

      {/* 2. Apple Bento Selection toolbar Grid */}
      <section className="py-24 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-[13px] font-semibold tracking-wide text-[var(--ink-muted)]">
              {lang === "zh" ? "划词工具条" : "Selection toolbar"}
            </p>
            <h2 className="mt-2.5 text-balance text-[32px] font-semibold leading-[1.1] tracking-[-0.028em] text-[var(--ink)] sm:text-[44px]">
              {lang === "zh" ? "从划词开始，按习惯定制。" : "Make the toolbar yours."}
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="rounded-[28px] bg-[var(--surface-well)] p-5 sm:p-10 lg:col-span-7"><HeroDemo /></div>
            <div className="flex flex-col justify-center gap-6 rounded-[28px] bg-[var(--surface-well)] p-8 sm:p-10 lg:col-span-5">
              {destinations.map(({ icon: Icon, href, title, detail }) => (
                <Link key={href} href={getLocalizedHref(href)} className="group flex items-start gap-4">
                  <Icon size={20} className="mt-1 shrink-0" />
                  <div><h3 className="font-semibold group-hover:underline">{title}</h3><p className="mt-1 text-sm leading-relaxed text-[var(--ink-secondary)]">{detail}</p></div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
