"use client";
import CopyInstallLink from './CopyInstallLink';

import { ExtensionItem, getExtensionPackageName } from "@/data/extensions";
import { FEATURED_EXTENSION_ID_SET } from "@/data/featuredExtensions";
import { Settings, PackagePlus, Star, User, ArrowUpRight, Wrench } from "lucide-react";
import { useI18n } from "@/i18n/LanguageContext";
import ExtensionIcon from "@/components/ExtensionIcon";

interface Props {
  extension: ExtensionItem;
  onOpenModal: (ext: ExtensionItem, autoTriggerInstall?: boolean) => void;
}

export default function DirectoryEntry({ extension, onOpenModal }: Props) {
  const { lang } = useI18n();
  const pkgName = getExtensionPackageName(extension.id);
  const packageUrl = extension.downloadUrl || `https://mioclip.github.io/downloads/extensions/${pkgName}.mioclipextz`;
  const schemeInstallUrl = `mioclip://install-extension?url=${encodeURIComponent(packageUrl)}&id=${encodeURIComponent(extension.id)}&name=${encodeURIComponent(extension.name)}`;

  const handleInstallClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      window.open(schemeInstallUrl, "_blank");
    } catch (_) {}
    onOpenModal(extension, true);
  };

  const displayName = lang === "en" ? (extension.nameEn || extension.name) : (extension.nameZh || extension.name);
  const displayDesc = lang === "en" ? (extension.description || extension.descriptionZh) : (extension.descriptionZh || extension.description);
  const isFeatured = FEATURED_EXTENSION_ID_SET.has(extension.id);

  const getTypeBadge = (type: string) => {
    switch (type) {
      case "js":
        return { label: "JS", bg: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" };
      case "url":
        return { label: "URL", bg: "bg-[var(--card-hover)] text-[var(--accent)] border-[var(--border)]" };
      case "powershell":
        return { label: "PS", bg: "bg-amber-500/10 text-amber-400 border-amber-500/20" };
      case "keys":
        return { label: "Keys", bg: "bg-purple-500/10 text-purple-400 border-purple-500/20" };
      default:
        return { label: type.toUpperCase(), bg: "bg-[var(--card-hover)] text-[var(--secondary)] border-slate-700" };
    }
  };

  const typeBadge = getTypeBadge(extension.type);

  return (
    <div className="flex flex-wrap items-center gap-3 sm:gap-4 py-2.5 px-3 rounded-xl hover:bg-[var(--well)] border border-transparent hover:border-[var(--border)] transition-colors group">
      {/* Extension Icon */}
      <div
        onClick={() => onOpenModal(extension, false)}
        className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[var(--well)] border border-[var(--border)] flex items-center justify-center font-bold text-[var(--accent)] group-hover:border-[var(--border)] transition-colors flex-shrink-0 cursor-pointer shadow-sm"
      >
        <ExtensionIcon icon={extension.icon} name={extension.name} className="w-5 h-5" size={20} />
      </div>

      {/* Main Column: Name + Description */}
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={() => onOpenModal(extension, false)}
            className="font-bold text-[var(--foreground)] text-sm sm:text-base hover:text-[var(--accent)] text-left transition-colors cursor-pointer"
          >
            {displayName}
          </button>
          {isFeatured && (
            <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-amber-500/12 text-amber-700 dark:text-amber-400 border border-amber-500/30 inline-flex items-center gap-0.5">
              <Star size={10} className="fill-current" aria-hidden="true" />
              <span>{lang === "zh" ? "作者精选" : "Editor's Pick"}</span>
            </span>
          )}
          {extension.hasCommands && (
            <span
              title={lang === "zh" ? "支持通过快捷工具条触发" : "Available in the Quick Tools Bar"}
              className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-sky-500/12 text-sky-700 dark:text-sky-300 border border-sky-500/30 inline-flex items-center gap-0.5"
            >
              <Wrench size={10} aria-hidden="true" />
              <span>{lang === "zh" ? "工具条" : "Tools"}</span>
            </span>
          )}
          <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded border ${typeBadge.bg}`}>
            {typeBadge.label}
          </span>
          {extension.hasOptions && (
            <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-[var(--card-hover)] text-[var(--accent)] border border-[var(--border)] flex items-center gap-0.5">
              <Settings size={10} />
              <span>{lang === "zh" ? "选项" : "Options"}</span>
            </span>
          )}
          {extension.external && (
            extension.repoUrl ? (
              <a
                href={extension.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                title={lang === "zh" ? "由第三方外部仓库维护，点击查看源码仓库" : "Maintained in an external repository"}
                className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-violet-500/10 text-violet-700 dark:text-violet-300 border border-violet-500/25 hover:bg-violet-500/20 hover:border-violet-500/45 transition-colors inline-flex items-center gap-0.5"
              >
                <span>{lang === "zh" ? "外部仓库" : "External Repo"}</span>
                <ArrowUpRight size={10} aria-hidden="true" />
              </a>
            ) : (
              <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-violet-500/10 text-violet-700 dark:text-violet-300 border border-violet-500/25">
                {lang === "zh" ? "外部仓库" : "External Repo"}
              </span>
            )
          )}
          {extension.author && (
            extension.authorUrl ? (
              <a
                href={extension.authorUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                title={lang === "zh" ? `查看作者 ${extension.author} 的主页` : `Visit ${extension.author}'s profile`}
                className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-sky-500/10 text-sky-700 dark:text-sky-400 border border-sky-500/25 hover:bg-sky-500/20 hover:border-sky-500/45 transition-colors inline-flex items-center gap-0.5"
              >
                <User size={10} aria-hidden="true" />
                <span>by {extension.author}</span>
                <ArrowUpRight size={10} aria-hidden="true" />
              </a>
            ) : (
              <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-sky-500/10 text-sky-700 dark:text-sky-400 border border-sky-500/25 inline-flex items-center gap-0.5">
                <User size={10} aria-hidden="true" />
                <span>by {extension.author}</span>
              </span>
            )
          )}
        </div>
        <p className="text-xs sm:text-sm text-[var(--secondary)] line-clamp-1 mt-0.5 leading-relaxed">
          {displayDesc}
        </p>
      </div>

      {/* Quick Install Action Button */}
      <div className="flex w-full sm:w-auto shrink-0 justify-end items-center gap-2">
        <CopyInstallLink url={packageUrl} zh={lang === 'zh'} />
        <button
          onClick={handleInstallClick}
          aria-label={lang === "zh" ? "一键安装" : "Install"}
          title={lang === "zh" ? "一键呼起 MioClip 客户端安装" : "One-click install into MioClip"}
          className="inline-flex min-h-9 items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--card-hover)] hover:bg-[var(--surface-subtle)] text-[var(--foreground)] text-xs font-semibold transition-all shadow-sm active:scale-95"
        >
          <PackagePlus size={15} strokeWidth={1.75} aria-hidden="true" />
          <span className="whitespace-nowrap">{lang === "zh" ? "一键安装" : "Install"}</span>
        </button>
      </div>
    </div>
  );
}
