"use client";
import CopyInstallLink from './CopyInstallLink';

import { ExtensionItem, getExtensionPackageName } from "@/data/extensions";
import { Eye, Settings, PackagePlus } from "lucide-react";
import { useI18n } from "@/i18n/LanguageContext";
import ExtensionIcon from "@/components/ExtensionIcon";

interface Props {
  extension: ExtensionItem;
  onOpenModal: (ext: ExtensionItem, autoTriggerInstall?: boolean) => void;
}

export default function ExtensionCard({ extension, onOpenModal }: Props) {
  const { lang, t } = useI18n();
  const pkgName = getExtensionPackageName(extension.id);
  const packageUrl = extension.downloadUrl || `https://mioclip.github.io/downloads/extensions/${pkgName}.mioclipextz`;
  const schemeInstallUrl = `mioclip://install-extension?url=${encodeURIComponent(packageUrl)}&id=${encodeURIComponent(extension.id)}&name=${encodeURIComponent(extension.name)}`;

  const handleInstallClick = (e: React.MouseEvent) => {
    e.preventDefault();
    try {
      window.open(schemeInstallUrl, "_blank");
    } catch (_) {}
    onOpenModal(extension, true);
  };

  const getCategoryLabel = (cat: string) => {
    if (lang === "en") {
      switch (cat) {
        case "translation": return "Translation";
        case "search_ai": return "Search & AI";
        case "text_tools": return "Productivity";
        case "developer": return "Developer";
        case "shopping": return "Utilities";
        default: return "General";
      }
    }
    switch (cat) {
      case "translation": return "翻译词典";
      case "search_ai": return "搜索与AI";
      case "text_tools": return "文本处理";
      case "developer": return "开发工具";
      case "shopping": return "电商媒体";
      default: return "通用";
    }
  };

  const getTypeLabel = (type: string) => {
    if (lang === "en") {
      switch (type) {
        case "js": return "JavaScript";
        case "url": return "URL Action";
        case "powershell": return "PowerShell";
        case "keys": return "Key Combo";
        default: return type.toUpperCase();
      }
    }
    switch (type) {
      case "js": return "JavaScript";
      case "url": return "URL 模板";
      case "powershell": return "PowerShell";
      case "keys": return "快捷键";
      default: return type.toUpperCase();
    }
  };

  return (
    <div className="bg-[var(--card)] border border-[var(--border)] hover:border-[var(--border)] rounded-xl p-5 flex flex-col justify-between transition-all hover:-translate-y-1 hover:shadow-xl group">
      <div>
        {/* Header */}
        <div className="flex items-start gap-3.5 mb-3">
          <div className="w-11 h-11 rounded-lg bg-[var(--well)] border border-[var(--border)] flex items-center justify-center font-bold text-base text-[var(--accent)] group-hover:border-[var(--border)] transition-colors flex-shrink-0">
            <ExtensionIcon icon={extension.icon} name={extension.name} className="w-6 h-6" size={24} />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="font-bold text-[var(--foreground)] text-base leading-snug truncate">
              {lang === "en" ? (extension.nameEn || extension.name) : (extension.nameZh || extension.name)}
            </h3>
            <p className="text-xs text-[var(--secondary)] font-mono truncate">{extension.id}</p>
          </div>
        </div>

        {/* Description */}
        <p className="text-sm text-[var(--secondary)] leading-relaxed mb-4 line-clamp-2">
          {lang === "en" ? (extension.description || extension.descriptionZh) : (extension.descriptionZh || extension.description)}
        </p>
      </div>

      <div>
        {/* Tags */}
        <div className="flex items-center gap-2 mb-4 flex-wrap">
          <span className="text-xs px-2 py-0.5 rounded bg-[var(--well)] text-[var(--secondary)] border border-[var(--border)]">
            {getCategoryLabel(extension.category)}
          </span>
          <span className={`text-xs px-2 py-0.5 rounded border font-medium ${
            extension.type === "js"
              ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
              : extension.type === "url"
              ? "bg-[var(--card-hover)] text-[var(--accent)] border-[var(--border)]"
              : extension.type === "powershell"
              ? "bg-amber-500/10 text-amber-400 border-amber-500/20"
              : "bg-[var(--well)] text-[var(--secondary)] border-[var(--border)]"
          }`}>
            {getTypeLabel(extension.type)}
          </span>
          {extension.hasOptions && (
            <span className="text-xs px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center gap-1">
              <Settings size={11} /> {lang === "zh" ? "选项配置" : "Options"}
            </span>
          )}
          {extension.external && (
            <span className="text-xs px-2 py-0.5 rounded bg-violet-500/10 text-violet-700 dark:text-violet-300 border border-violet-500/25">
              {lang === "zh" ? "外部仓库" : "External"}
            </span>
          )}
        </div>

        {/* Actions */}
        <div className="pt-3 border-t border-[var(--border)] flex items-center gap-2">
          <CopyInstallLink url={packageUrl} zh={lang === 'zh'} />
          <button
            onClick={handleInstallClick}
            title={lang === "zh" ? "一键打开安装引导并唤起客户端" : "One-click install into MioClip"}
            className="flex-1 py-1.5 px-3 rounded-lg bg-[var(--action)] hover:bg-[var(--action-hover)] text-[var(--action-text)] text-xs font-semibold flex items-center justify-center gap-1.5 transition-all shadow-md  active:scale-95"
          >
            <PackagePlus size={15} strokeWidth={1.75} aria-hidden="true" />
            <span>{t("extensions.installBtn")}</span>
          </button>



          <button
            onClick={() => onOpenModal(extension, false)}
            title={lang === "zh" ? "查看扩展详情与源码" : "View details and source"}
            className="py-1.5 px-2.5 rounded-lg bg-[var(--well)] border border-[var(--border)] hover:border-slate-400 text-[var(--secondary)] hover:text-[var(--foreground)] text-xs font-semibold flex items-center justify-center gap-1 transition-colors"
          >
            <Eye size={13} />
            <span>{lang === "zh" ? "详情" : "Details"}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
