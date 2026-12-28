"use client";

import Link from "next/link";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { useI18n } from "@/i18n/LanguageContext";

export default function GuideActionsPage() {
  const { lang, getLocalizedHref } = useI18n();

  const actions = lang === "en"
    ? [
        { title: "Open Link", desc: "Automatically lights up when selection is a valid URL, opening in default browser." },
        { title: "Search", desc: "Search selected text with your chosen engine (Bing, Google, Baidu, or DuckDuckGo)." },
        { title: "Cut", desc: "Cut selected text to clipboard and remove from input (requires editable area)." },
        { title: "Copy", desc: "Copy selected text to the system clipboard." },
        { title: "Paste", desc: "Paste current clipboard content to replace selection (or at caret on hold)." },
        { title: "Uppercase", desc: "Convert selected text to UPPERCASE and paste back in place." },
        { title: "Lowercase", desc: "Convert selected text to lowercase and paste back in place." },
      ]
    : [
        { title: "打开链接 (Open Link)", desc: "当选区为合法 HTTP/HTTPS 链接时自动亮起，使用系统默认浏览器打开。" },
        { title: "搜索 (Search)", desc: "使用自选搜索引擎（Bing / Google / 百度 / DuckDuckGo）搜索选中文本。" },
        { title: "剪切 (Cut)", desc: "剪切选中文本到剪贴板并从源文本区域移除（需目标输入框可编辑）。" },
        { title: "复制 (Copy)", desc: "将选中的文本复制到系统剪贴板。" },
        { title: "粘贴 (Paste)", desc: "将剪贴板当前内容直接粘贴替换选区（长按空白输入框亦可呼出）。" },
        { title: "大写 (Uppercase)", desc: "将选中文本转换为全大写并原地替换粘贴。" },
        { title: "小写 (Lowercase)", desc: "将选中文本转换为全小写并原地替换粘贴。" },
      ];

  return (
    <div className="space-y-8 text-[var(--secondary)] leading-relaxed text-sm sm:text-base">
      <div>
        <div className="text-xs font-bold text-[var(--accent)] uppercase tracking-wider mb-2">
          {lang === "en" ? "User Guide / Built-in Actions" : "User Guide / Built-in Actions"}
        </div>
        <h1 className="text-3xl font-extrabold text-[var(--foreground)] mb-3">
          {lang === "en" ? "Built-in Quick Actions" : "内置快捷动作"}
        </h1>
        <p className="text-[var(--secondary)]">
          {lang === "en"
            ? "MioClip comes with core clipboard and text manipulation tools built-in, working immediately out of the box."
            : "MioClip 原生内置了常用的剪贴板基础操作，无需额外安装扩展即可开箱即用。"}
        </p>
      </div>

      <div className="space-y-4">
        <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2">
          {lang === "en" ? "Standard Action Catalog" : "基础内置动作列表"}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {actions.map((act, i) => (
            <div key={i} className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1">
              <h3 className="font-bold text-[var(--foreground)] text-sm text-[var(--accent)]">{act.title}</h3>
              <p className="text-xs text-[var(--secondary)] leading-relaxed">{act.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="pt-6 border-t border-[var(--border)] flex justify-between items-center text-xs">
        <Link href={getLocalizedHref("/guide/tools-bar")} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--card)] border border-[var(--border)] text-[var(--secondary)] hover:text-[var(--foreground)] font-semibold transition-colors">
          <ArrowLeft size={14} />
          <span>{lang === "en" ? "Prev: Tools Bar" : "上一页：快捷工具条"}</span>
        </Link>
        <Link href={getLocalizedHref("/guide/extensions")} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--action)] hover:bg-[var(--action-hover)] text-[var(--action-text)] font-semibold transition-colors">
          <span>{lang === "en" ? "Next: Extensions" : "下一步：扩展管理"}</span>
          <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  );
}
