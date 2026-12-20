"use client";

import Link from "next/link";
import { Play, BookOpen, Layers, Braces } from "lucide-react";
import HeroDemo from "@/components/HeroDemo";
import ProductFilm from "@/components/ProductFilm";
import { useI18n } from "@/i18n/LanguageContext";

export default function Home() {
  const { lang, getLocalizedHref } = useI18n();
  const zh = lang === "zh";
  const destinations = [
    { href: "/guide", icon: BookOpen, title: zh ? "从一次划词开始" : "Start with a selection", detail: zh ? "设置触发方式，决定哪些应用和网站可以弹出工具条。" : "Choose your trigger and where the toolbar appears." },
    { href: "/extensions", icon: Layers, title: zh ? "挑选常用动作" : "Choose your actions", detail: zh ? "内置 150+ 扩展并深度兼容 PopClip 扩展、子菜单与 JS Module，覆盖翻译、AI 与开发工具。" : "Pick from 150+ built-in & PopClip-compatible extensions with submenus and JS modules for translation, AI, and dev tools." },
    { href: "/dev", icon: Braces, title: zh ? "写一个自己的扩展" : "Build an extension", detail: zh ? "把选中的文字交给脚本，让自己的工作流程也能一键启动。" : "Pass selected text to a script and run your own workflow." },
  ];
  return (
    <div className="bg-[var(--bg)] text-[var(--ink)]">
      <section className="hero-radial px-4 pb-16 pt-16 sm:px-6 sm:pb-20 sm:pt-20 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-4xl text-center">
            <p className="mb-4 text-[13px] font-semibold tracking-[0.16em] text-[var(--ink-muted)]">
              MIOCLIP FOR WINDOWS
            </p>
            <h1 className="text-balance text-[40px] font-semibold leading-[1.06] tracking-[-0.04em] text-[var(--ink)] sm:text-[56px] lg:text-[68px]">
              {lang === "zh" ? "选中文字，下一步就在手边。" : "Your next step, right beside the text."}
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-pretty text-[17px] leading-[1.55] text-[var(--ink-secondary)] sm:text-[19px]">
              {lang === "zh"
                ? "划一下，让复制、搜索、翻译与扩展操作，出现在文字旁边。"
                : "Select text to copy, search, translate, or run an extension—all right beside your cursor."}
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
              <Link
                href={getLocalizedHref("/download")}
                className="inline-flex min-h-11 items-center rounded-full bg-[var(--btn-primary-bg)] px-6 font-medium text-[var(--btn-primary-fg)] transition-colors hover:bg-[var(--btn-primary-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
              >
                {lang === "zh" ? "下载客户端" : "Download"}
              </Link>
              <Link
                href="#product-film"
                className="group inline-flex min-h-11 items-center gap-1 rounded-full px-2 text-[16px] font-medium text-[var(--accent-text)] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
              >
                <Play aria-hidden="true" className="h-4 w-4 fill-current" />
                <span>{lang === "zh" ? "观看产品影片 · 0:36" : "Watch the film · 0:36"}</span>
              </Link>
            </div>
            <p className="mt-5 text-[13px] text-[var(--ink-muted)]">
              {lang === "zh" ? "Windows · Rust + NSH 原生 · 开源" : "Windows · Native Rust + NSH · Open source"}
            </p>
          </div>
          <ProductFilm />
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
