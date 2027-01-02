"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useI18n } from "@/i18n/LanguageContext";

export default function GuideInstallationPage() {
  const { lang, getLocalizedHref } = useI18n();

  if (lang === "en") {
    return (
      <div className="space-y-8 text-[var(--secondary)] leading-relaxed text-sm sm:text-base">
        <div>
          <div className="text-xs font-bold text-[var(--accent)] uppercase tracking-wider mb-2">User Guide / Installation</div>
          <h1 className="text-3xl font-extrabold text-[var(--foreground)] mb-3">Welcome & Installation Guide</h1>
          <p className="text-[var(--secondary)]">
            MioClip is a native text selection action and clipboard tool built for Windows 10/11 and macOS 13.0+. This guide walks you through setup and initial configuration.
          </p>
        </div>

        <div className="p-4 rounded-xl bg-[var(--card-hover)] border border-[var(--border)] text-xs sm:text-sm text-[var(--accent)] space-y-1.5">
          <strong>Supported Environment:</strong>
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>Windows:</strong> Windows 10 (1809+) / Windows 11 (64-bit).</li>
            <li><strong>macOS:</strong> macOS 13.0+ (Apple Silicon arm64); requires Accessibility permission (System Settings → Privacy &amp; Security → Accessibility).</li>
          </ul>
        </div>

        <div className="space-y-4">
          <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2">Download Packages</h2>
          <p>Choose the edition that best fits your preference:</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
            <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-2">
              <h3 className="font-bold text-[var(--foreground)] text-sm">Option 1: Windows Setup (setup.exe) — Recommended</h3>
              <p className="text-xs text-[var(--secondary)]">Standard Inno Setup installer with auto-start, Start Menu entry, <code>mioclip://</code> one-click web install protocol registration, and <code>.mioclipextz</code> / <code>.miocliprules</code> file associations.</p>
              <Link href={getLocalizedHref("/download")} className="inline-flex items-center gap-1 text-xs text-[var(--accent)] hover:text-[var(--accent)] font-semibold pt-1">
                Download setup.exe <ArrowRight size={12} />
              </Link>
            </div>

            <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-2">
              <h3 className="font-bold text-[var(--foreground)] text-sm">Option 2: No-Installer Zip (.zip)</h3>
              <p className="text-xs text-[var(--secondary)]">Extract and run with zero installation and no registry changes (keep <code>MioClip.exe</code> alongside <code>nsh/</code>). Note: does not register <code>mioclip://</code> web one-click install (use in-app Online URL Install for extensions).</p>
              <Link href={getLocalizedHref("/download")} className="inline-flex items-center gap-1 text-xs text-[var(--accent)] hover:text-[var(--accent)] font-semibold pt-1">
                Download .zip <ArrowRight size={12} />
              </Link>
            </div>

            <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-2 sm:col-span-2">
              <h3 className="font-bold text-[var(--foreground)] text-sm">Option 3: macOS Disk Image (.dmg)</h3>
              <p className="text-xs text-[var(--secondary)]">For macOS 13.0 (Ventura)+ on Apple Silicon (arm64). Drag <code>MioClip.app</code> into <strong>Applications</strong>. Registers <code>mioclip://</code> and <code>.mioclipextz</code> / <code>.miocliprules</code> associations.</p>
              <Link href={getLocalizedHref("/download")} className="inline-flex items-center gap-1 text-xs text-[var(--accent)] hover:text-[var(--accent)] font-semibold pt-1">
                Download .dmg <ArrowRight size={12} />
              </Link>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2">First Launch</h2>
          <ol className="list-decimal pl-5 space-y-3">
            <li>Run <code>MioClip.exe</code> (Windows) or open <code>MioClip.app</code> (macOS). On Windows, the app minimizes to the <strong>System Tray</strong>; on macOS, it lives in the menu bar.</li>
            <li>On first launch, follow the interactive <strong>Onboarding Wizard</strong> (with macOS Accessibility guidance and a 30-second virtual sandbox for selection, hold/double-click paste, and the Tools Bar). Replay it anytime under <strong>Settings → General → Onboarding Guide</strong> or <strong>About → Start Guide</strong>.</li>
            <li>Select any text in your browser, editor, or app with your mouse. The MioClip action bar will appear above your cursor.</li>
            <li>Right-click the tray/menu bar icon to access <strong>Preferences</strong> or quit the application.</li>
          </ol>
        </div>

        <div className="pt-6 border-t border-[var(--border)] flex justify-between items-center text-xs">
          <span />
          <Link href={getLocalizedHref("/guide/basics")} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--action)] hover:bg-[var(--action-hover)] text-[var(--action-text)] font-semibold transition-colors">
            <span>Next: Basics & Triggers</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 text-[var(--secondary)] leading-relaxed text-sm sm:text-base">
      <div>
        <div className="text-xs font-bold text-[var(--accent)] uppercase tracking-wider mb-2">User Guide / Installation</div>
        <h1 className="text-3xl font-extrabold text-[var(--foreground)] mb-3">欢迎与安装指南</h1>
        <p className="text-[var(--secondary)]">
          MioClip 是一款专为 Windows 10/11 与 macOS 13.0+ 设计的原生划词动作工具。本文将引导您完成安装与初始化配置。
        </p>
      </div>

      <div className="p-4 rounded-xl bg-[var(--card-hover)] border border-[var(--border)] text-xs sm:text-sm text-[var(--accent)] space-y-1.5">
        <strong>系统支持环境：</strong>
        <ul className="list-disc pl-5 space-y-1">
          <li><strong>Windows：</strong>Windows 10（1809 及以上）/ Windows 11（64 位）。</li>
          <li><strong>macOS：</strong>macOS 13.0 及以上（Apple Silicon arm64），首次运行需开启「辅助功能」权限（系统设置 → 隐私与安全性 → 辅助功能）。</li>
        </ul>
      </div>

      <div className="space-y-4">
        <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2">获取安装包</h2>
        <p>您可以根据个人偏好选择对应平台的安装包：</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
          <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-2">
            <h3 className="font-bold text-[var(--foreground)] text-sm">方式一：Windows 安装包 (setup.exe) —— 推荐</h3>
            <p className="text-xs text-[var(--secondary)]">标准 Inno Setup 安装程序，自动注册开机自启、开始菜单、<code>mioclip://</code> 一键在线安装协议与 <code>.mioclipextz</code> / <code>.miocliprules</code> 文件关联。</p>
            <Link href={getLocalizedHref("/download")} className="inline-flex items-center gap-1 text-xs text-[var(--accent)] hover:text-[var(--accent)] font-semibold pt-1">
              前往下载 setup.exe <ArrowRight size={12} />
            </Link>
          </div>

          <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-2">
            <h3 className="font-bold text-[var(--foreground)] text-sm">方式二：免安装压缩包 (.zip)</h3>
            <p className="text-xs text-[var(--secondary)]">解压至任意目录即可直接运行（保持 <code>MioClip.exe</code> 与同级 <code>nsh/</code> 目录完整），不写入注册表。注意：不注册 <code>mioclip://</code> 协议，不支持网页一键安装（请在客户端内使用「通过链接安装」）。</p>
            <Link href={getLocalizedHref("/download")} className="inline-flex items-center gap-1 text-xs text-[var(--accent)] hover:text-[var(--accent)] font-semibold pt-1">
              前往下载 .zip <ArrowRight size={12} />
            </Link>
          </div>

          <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-2 sm:col-span-2">
            <h3 className="font-bold text-[var(--foreground)] text-sm">方式三：macOS 磁盘镜像 (.dmg)</h3>
            <p className="text-xs text-[var(--secondary)]">适用于 macOS 13.0（Ventura）及以上的 Apple Silicon（arm64）设备，将 <code>MioClip.app</code> 拖入「应用程序」即可使用，并注册 <code>mioclip://</code> 与 <code>.mioclipextz</code> / <code>.miocliprules</code> 文件关联。</p>
            <Link href={getLocalizedHref("/download")} className="inline-flex items-center gap-1 text-xs text-[var(--accent)] hover:text-[var(--accent)] font-semibold pt-1">
              前往下载 .dmg <ArrowRight size={12} />
            </Link>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2">首次启动</h2>
        <ol className="list-decimal pl-5 space-y-3">
          <li>Windows 运行 <code>MioClip.exe</code> 后常驻于右下角<strong>系统托盘</strong>；macOS 打开 <code>MioClip.app</code> 后常驻于顶部菜单栏。</li>
          <li>首次启动会弹出交互式<strong>新手引导</strong>，引导 macOS 辅助功能授权并在虚拟沙盒中体验划词、长按/双击粘贴与快捷工具条；日后可在「常规设置 → 新手引导」或「关于 → 开始引导」随时重开。</li>
          <li>在任意文本框、浏览器或文档编辑器中用鼠标划选一段文本，MioClip 动作栏将立即在鼠标上方浮现。</li>
          <li>右键点击托盘 / 菜单栏图标，可选择「偏好设置」或「退出程序」。</li>
        </ol>
      </div>

      <div className="pt-6 border-t border-[var(--border)] flex justify-between items-center text-xs">
        <span />
        <Link href={getLocalizedHref("/guide/basics")} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--action)] hover:bg-[var(--action-hover)] text-[var(--action-text)] font-semibold transition-colors">
          <span>下一步：基础与触发机制</span>
          <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  );
}
