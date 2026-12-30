"use client";

import Link from "next/link";
import { Play, BookOpen, Layers, Braces, Sparkles } from "lucide-react";
import HeroDemo from "@/components/HeroDemo";
import ProductFilm from "@/components/ProductFilm";
import { useI18n } from "@/i18n/LanguageContext";

export default function Home() {
  const { lang, getLocalizedHref } = useI18n();
  const zh = lang === "zh";
  const destinations = [
    { href: "/guide", icon: BookOpen, title: zh ? "从划词与工具条开始" : "Start with triggers & tools", detail: zh ? "配置划词自动弹出、长按/双击粘贴与中键快捷工具条，按应用与网站精细控制。" : "Configure selection popups, hold/double-click paste, and the middle-hold Quick Tools Bar." },
    { href: "/extensions", icon: Layers, title: zh ? "挑选划词与工具条扩展" : "Pick actions & tools", detail: zh ? "内置 139+ 官方扩展并深度兼容 PopClip，覆盖翻译、AI、开发工具与快捷工具条效率插件。" : "Browse 139+ official & PopClip-compatible extensions for translation, AI, dev workflows, and the Tools Bar." },
    { href: "/dev/ui-extensions", icon: Sparkles, title: zh ? "打造原生 UI 效率扩展" : "Build native UI extensions", detail: zh ? "用声明式 JS 构建可置顶浮窗、动态子菜单与事件驱动的跨平台原生小工具。" : "Create floating panels, dynamic submenus, and event-driven productivity tools with declarative JS." },
    { href: "/dev", icon: Braces, title: zh ? "编写脚本与自定义工作流" : "Script your own workflow", detail: zh ? "把选中文字或快捷命令交给 JS / Shell / URL，几行配置即可沉淀自己的效率动作。" : "Wire selected text or zero-selection commands to JS, shell, or URLs in minutes." },
  ];
  return (
    <div className="bg-[var(--bg)] text-[var(--ink)]">
      <section className="hero-radial px-4 pb-16 pt-16 sm:px-6 sm:pb-20 sm:pt-20 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-4xl text-center">
            <p className="mb-4 text-[13px] font-semibold tracking-[0.16em] text-[var(--ink-muted)]">
              MIOCLIP FOR WINDOWS &amp; MACOS
            </p>
            <h1 className="text-balance text-[40px] font-semibold leading-[1.06] tracking-[-0.04em] text-[var(--ink)] sm:text-[56px] lg:text-[68px]">
              {lang === "zh" ? "划词与效率工具，一切就在手边。" : "Selection actions & quick tools, right at your cursor."}
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-pretty text-[17px] leading-[1.55] text-[var(--ink-secondary)] sm:text-[19px]">
              {lang === "zh"
                ? "划一下，让复制、翻译、AI 与脚本出现在文字旁边；按住中键或快捷键，随时呼出剪贴板、快捷启动与原生 UI 小工具。"
                : "Select text to copy, translate, run AI or scripts—or hold the middle button anywhere to summon quick launchers, snippets, and native UI tools."}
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
              {lang === "zh" ? "Windows & macOS · Rust + NSH 原生 · 开源" : "Windows & macOS · Native Rust + NSH · Open source"}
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
              {lang === "zh" ? "划词动作 & 快捷工具条" : "Selection & Quick Tools"}
            </p>
            <h2 className="mt-2.5 text-balance text-[32px] font-semibold leading-[1.1] tracking-[-0.028em] text-[var(--ink)] sm:text-[44px]">
              {lang === "zh" ? "从划词到常用效率工具，按习惯定制。" : "Selection bar and quick tools, made yours."}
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
