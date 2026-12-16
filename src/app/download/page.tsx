"use client";

import { Download, Package, Terminal, Check, Copy } from "lucide-react";
import { useState } from "react";
import { useI18n } from "@/i18n/LanguageContext";

export default function DownloadPage() {
  const [copied, setCopied] = useState(false);
  const { t, lang } = useI18n();

  const copyWinget = () => {
    navigator.clipboard.writeText("winget install MioClip.MioClip");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto space-y-12">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <span className="text-xs font-bold text-[var(--accent)] uppercase tracking-wider">Download Packages</span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[var(--foreground)]">{t("download.title")}</h1>
        <p className="text-[var(--secondary)] text-sm sm:text-base">
          {t("download.subtitle")}
        </p>
      </div>

      {/* Main Download Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Installer Card */}
        <div className="bg-[var(--card)] border-2 border-[var(--border)] rounded-2xl p-7 flex flex-col justify-between relative shadow-2xl">
          <span className="absolute -top-3 right-6 px-2.5 py-0.5 rounded-full bg-[var(--action)] text-[var(--action-text)] text-[11px] font-bold tracking-wide">
            {lang === "zh" ? "推荐安装" : "Recommended"}
          </span>
          <div>
            <div className="w-12 h-12 rounded-xl bg-[var(--card-hover)] text-[var(--accent)] flex items-center justify-center mb-4">
              <Download size={24} />
            </div>
            <h3 className="text-xl font-bold text-[var(--foreground)] mb-2">{t("download.installerTitle")}</h3>
            <p className="text-sm text-[var(--secondary)] leading-relaxed mb-6">
              {t("download.installerDesc")}
            </p>
          </div>
          <a
            href="https://github.com/mioclip/mioclip/releases/latest"
            target="_blank"
            rel="noreferrer"
            className="w-full py-3 px-4 rounded-xl bg-[var(--action)] hover:bg-[var(--action-hover)] text-[var(--action-text)] font-semibold text-sm flex items-center justify-center gap-2 shadow-lg  transition-all"
          >
            <Download size={16} />
            <span>{lang === "zh" ? "下载 64 位安装包 (.exe)" : "Download 64-bit Installer (.exe)"}</span>
          </a>
        </div>

        {/* Portable Card */}
        <div className="bg-[var(--card)] border border-[var(--border)] rounded-2xl p-7 flex flex-col justify-between shadow-xl">
          <div>
            <div className="w-12 h-12 rounded-xl bg-[var(--well)] text-[var(--secondary)] flex items-center justify-center mb-4">
              <Package size={24} />
            </div>
            <h3 className="text-xl font-bold text-[var(--foreground)] mb-2">{t("download.portableTitle")}</h3>
            <p className="text-sm text-[var(--secondary)] leading-relaxed mb-6">
              {t("download.portableDesc")}
            </p>
          </div>
          <a
            href="https://github.com/mioclip/mioclip/releases/latest"
            target="_blank"
            rel="noreferrer"
            className="w-full py-3 px-4 rounded-xl bg-[var(--well)] border border-[var(--border)] hover:bg-[var(--card-hover)] text-[var(--foreground)] hover:text-[var(--foreground)] font-semibold text-sm flex items-center justify-center gap-2 transition-all"
          >
            <Download size={16} />
            <span>{lang === "zh" ? "下载便携版 (.zip)" : "Download Portable Zip"}</span>
          </a>
        </div>
      </div>

      {/* Winget Package Command */}
      <div className="bg-[var(--card)] border border-[var(--border)] rounded-2xl p-6 sm:p-7 space-y-3">
        <div className="flex items-center gap-2 text-[var(--foreground)] font-bold text-base">
          <Terminal size={18} className="text-[var(--accent)]" />
          <h3>{lang === "zh" ? "通过包管理器一行命令安装" : "Install via Package Manager"}</h3>
        </div>
        <p className="text-xs sm:text-sm text-[var(--secondary)]">
          {lang === "zh" ? "在 PowerShell 中执行以下命令快速安装或无缝更新：" : "Run this command in PowerShell to install or update:"}
        </p>
        <div className="flex items-center justify-between p-3.5 rounded-xl bg-[var(--well)] border border-[var(--border)] font-mono text-xs sm:text-sm text-[var(--accent)]">
          <code>winget install MioClip.MioClip</code>
          <button
            onClick={copyWinget}
            className="p-1.5 rounded-lg bg-[var(--card)] hover:bg-[var(--card-hover)] text-[var(--secondary)] hover:text-[var(--foreground)] transition-colors"
            title="Copy command"
          >
            {copied ? <Check size={14} className="text-green-400" /> : <Copy size={14} />}
          </button>
        </div>
      </div>

      {/* System Requirements */}
      <div className="bg-[var(--card)] border border-[var(--border)] rounded-2xl p-6 sm:p-7 space-y-4">
        <h3 className="font-bold text-[var(--foreground)] text-base">{t("download.sysReqTitle")}</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm border-collapse">
            <tbody className="divide-y divide-[var(--border)]">
              <tr>
                <td className="py-2.5 font-semibold text-[var(--secondary)] w-36">{lang === "zh" ? "操作系统" : "OS"}</td>
                <td className="py-2.5 text-[var(--foreground)]">Windows 11 / Windows 10 (64-bit, 1809+)</td>
              </tr>
              <tr>
                <td className="py-2.5 font-semibold text-[var(--secondary)]">{lang === "zh" ? "硬件架构" : "Architecture"}</td>
                <td className="py-2.5 text-[var(--foreground)]">x86_64 / x64, ARM64</td>
              </tr>
              <tr>
                <td className="py-2.5 font-semibold text-[var(--secondary)]">{lang === "zh" ? "内存与磁盘" : "Footprint"}</td>
                <td className="py-2.5 text-[var(--foreground)]">{lang === "zh" ? "极低常驻内存，原生轻量编译（0% 空闲 CPU）" : "Ultra-low resident memory, native lightweight binary (0% idle CPU)"}</td>
              </tr>
              <tr>
                <td className="py-2.5 font-semibold text-[var(--secondary)]">{lang === "zh" ? "开源协议" : "License"}</td>
                <td className="py-2.5 text-[var(--foreground)]">GPL-3.0 License</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
