"use client";

import { Download, Package, Laptop } from "lucide-react";
import { useI18n } from "@/i18n/LanguageContext";

export default function DownloadPage() {
  const { t, lang } = useI18n();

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
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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

        {/* No-Installer Zip Card */}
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
            <span>{lang === "zh" ? "下载免安装版 (.zip)" : "Download No-Installer Zip (.zip)"}</span>
          </a>
        </div>

        {/* macOS Card */}
        <div className="bg-[var(--card)] border border-[var(--border)] rounded-2xl p-7 flex flex-col justify-between shadow-xl">
          <div>
            <div className="w-12 h-12 rounded-xl bg-[var(--well)] text-[var(--secondary)] flex items-center justify-center mb-4">
              <Laptop size={24} />
            </div>
            <h3 className="text-xl font-bold text-[var(--foreground)] mb-2">{t("download.macosTitle")}</h3>
            <p className="text-sm text-[var(--secondary)] leading-relaxed mb-6">
              {t("download.macosDesc")}
            </p>
          </div>
          <a
            href="https://github.com/mioclip/mioclip/releases/latest"
            target="_blank"
            rel="noreferrer"
            className="w-full py-3 px-4 rounded-xl bg-[var(--well)] border border-[var(--border)] hover:bg-[var(--card-hover)] text-[var(--foreground)] hover:text-[var(--foreground)] font-semibold text-sm flex items-center justify-center gap-2 transition-all"
          >
            <Download size={16} />
            <span>{lang === "zh" ? "下载 macOS 镜像 (.dmg)" : "Download macOS DMG (.dmg)"}</span>
          </a>
        </div>
      </div>

      {/* System Requirements */}
      <div className="bg-[var(--card)] border border-[var(--border)] rounded-2xl p-6 sm:p-7 space-y-4">
        <h3 className="font-bold text-[var(--foreground)] text-base">{t("download.sysReqTitle")}</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm border-collapse">
            <tbody className="divide-y divide-[var(--border)]">
              <tr>
                <td className="py-2.5 font-semibold text-[var(--secondary)] w-36">Windows</td>
                <td className="py-2.5 text-[var(--foreground)]">Windows 10 (1809+) / Windows 11 (64-bit)</td>
              </tr>
              <tr>
                <td className="py-2.5 font-semibold text-[var(--secondary)]">macOS</td>
                <td className="py-2.5 text-[var(--foreground)]">
                  {lang === "zh"
                    ? "macOS 13.0+（Apple Silicon arm64），首次运行需开启「辅助功能」权限"
                    : "macOS 13.0+ (Apple Silicon arm64); Accessibility permission required"}
                </td>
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
