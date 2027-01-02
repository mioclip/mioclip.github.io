"use client";
import CopyInstallLink from './CopyInstallLink';

import { ExtensionItem, getExtensionPackageName } from "@/data/extensions";
import { X, Copy, Check, Download, PackagePlus, ArrowRight, ExternalLink, User, Wrench } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useI18n } from "@/i18n/LanguageContext";
import ExtensionIcon from "@/components/ExtensionIcon";

interface Props {
  extension: ExtensionItem | null;
  autoTriggerInstall?: boolean;
  onClose: () => void;
}

export default function ExtensionModal({ extension, autoTriggerInstall, onClose }: Props) {
  const [copied, setCopied] = useState(false);
  const [schemeInvoked, setSchemeInvoked] = useState(false);
  const backdropMouseDownRef = useRef(false);
  const { lang, getLocalizedHref } = useI18n();
  const zh = lang === "zh";

  useEffect(() => {
    if (extension && autoTriggerInstall) {
      setSchemeInvoked(true);
    } else {
      setSchemeInvoked(false);
    }
  }, [extension, autoTriggerInstall]);

  useEffect(() => {
    if (!extension) return;

    const html = document.documentElement;
    const body = document.body;
    const prevHtmlOverflow = html.style.overflow;
    const prevBodyOverflow = body.style.overflow;
    const prevBodyPaddingRight = body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - html.clientWidth;

    html.style.overflow = "hidden";
    body.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      body.style.paddingRight = `${scrollbarWidth}px`;
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      html.style.overflow = prevHtmlOverflow;
      body.style.overflow = prevBodyOverflow;
      body.style.paddingRight = prevBodyPaddingRight;
    };
  }, [extension, onClose]);

  if (!extension) return null;

  const pkgName = getExtensionPackageName(extension.id);
  const packageUrl = extension.downloadUrl || `https://mioclip.github.io/downloads/extensions/${pkgName}.mioclipextz`;
  const schemeInstallUrl = `mioclip://install-extension?url=${encodeURIComponent(packageUrl)}&id=${encodeURIComponent(extension.id)}&name=${encodeURIComponent(extension.name)}`;
  const snippetContent = `# mioclip\n${extension.configYaml}`;
  const schemeDataUrl = `mioclip://install-extension?name=${encodeURIComponent(extension.name)}&data=${encodeURIComponent(snippetContent)}`;
  const downloadUrl = extension.downloadUrl || `/downloads/extensions/${pkgName}.mioclipextz`;
  const isExternal = Boolean(extension.external || extension.downloadUrl);

  const handleCopy = () => {
    navigator.clipboard.writeText(snippetContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const triggerScheme = () => {
    setSchemeInvoked(true);
    try {
      window.open(schemeInstallUrl, "_blank");
    } catch (_) {}
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      onMouseDown={(e) => {
        backdropMouseDownRef.current = e.target === e.currentTarget;
      }}
      onClick={(e) => {
        if (backdropMouseDownRef.current && e.target === e.currentTarget) {
          onClose();
        }
        backdropMouseDownRef.current = false;
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm overscroll-contain animate-in fade-in duration-200"
    >
      <div className="w-full max-w-2xl bg-[var(--card)] border border-[var(--border)] rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-5 border-b border-[var(--border)] flex items-center justify-between bg-[var(--well)]">
          <div className="flex min-w-0 items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[var(--card)] border border-[var(--border)] flex items-center justify-center font-bold text-[var(--accent)] flex-shrink-0">
              <ExtensionIcon icon={extension.icon} name={extension.name} className="w-5 h-5" size={20} />
            </div>
            <div>
              <h3 className="font-bold text-[var(--foreground)] text-lg">
                {lang === "en" ? (extension.nameEn || extension.name) : (extension.nameZh || extension.name)}
                {extension.version && <span className="ml-2 text-xs font-normal text-[var(--secondary)]">v{extension.version}</span>}
                {extension.hasCommands && (
                  <span
                    title={lang === "zh" ? "支持通过快捷工具条触发" : "Available in the Quick Tools Bar"}
                    className="ml-2 align-middle text-[10px] font-semibold px-1.5 py-0.5 rounded bg-sky-500/12 text-sky-700 dark:text-sky-300 border border-sky-500/30 inline-flex items-center gap-0.5"
                  >
                    <Wrench size={10} aria-hidden="true" />
                    <span>{lang === "zh" ? "快捷工具条" : "Tools Bar"}</span>
                  </span>
                )}
                {extension.external && (
                  <span
                    title={lang === "zh" ? "由社区外部仓库托管并经清单校验收录" : "Hosted in an external repo and verified via manifest PR"}
                    className="ml-2 align-middle text-[10px] font-semibold px-1.5 py-0.5 rounded bg-violet-500/12 text-violet-700 dark:text-violet-300 border border-violet-500/30 inline-flex items-center gap-0.5"
                  >
                    <span>{lang === "zh" ? "外部仓库" : "External Repo"}</span>
                  </span>
                )}
              </h3>
              <p className="break-all text-xs text-[var(--secondary)] font-mono">{extension.id}</p>
              {(extension.author || extension.repoUrl) && (
                <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[var(--secondary)]">
                  {extension.author && (
                    <span className="inline-flex items-center gap-1">
                      <span>{lang === "zh" ? "社区贡献：" : "Contributed by "}</span>
                      {extension.authorUrl ? (
                        <a
                          href={extension.authorUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-medium text-sky-700 dark:text-sky-400 hover:underline"
                        >
                          <User size={12} aria-hidden="true" />
                          <span>{extension.author}</span>
                          <ExternalLink size={11} aria-hidden="true" />
                        </a>
                      ) : (
                        <span className="inline-flex items-center gap-1 font-medium text-[var(--foreground)]">
                          <User size={12} aria-hidden="true" />
                          <span>{extension.author}</span>
                        </span>
                      )}
                    </span>
                  )}
                  {extension.repoUrl && (
                    <a
                      href={extension.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-violet-700 dark:text-violet-300 hover:underline"
                    >
                      <span>{lang === "zh" ? "源码仓库" : "Source Repo"}</span>
                      <ExternalLink size={11} aria-hidden="true" />
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label={zh ? "关闭" : "Close"}
            className="shrink-0 w-8 h-8 rounded-lg flex items-center justify-center text-[var(--secondary)] hover:text-[var(--foreground)] hover:bg-white/10 transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <div className="p-4 sm:p-6 overflow-y-auto overscroll-contain space-y-6 text-sm text-[var(--secondary)]">
          {/* Active Invocation Banner if triggered */}
          {schemeInvoked && (
            <div className="p-4 rounded-xl bg-[var(--card-hover)] border border-[var(--border)] text-xs sm:text-sm text-[var(--accent)] space-y-2 animate-in fade-in duration-300">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 font-bold text-[var(--foreground)]">
                  <PackagePlus size={15} strokeWidth={1.75} aria-hidden="true" />
                  <span>{lang === "zh" ? "正在尝试呼起 MioClip 客户端安装..." : "Attempting to launch MioClip client..."}</span>
                </div>
                <button
                  onClick={triggerScheme}
                  className="px-2.5 py-1 rounded bg-[var(--action)] hover:bg-[var(--action-hover)] text-[var(--action-text)] font-semibold text-xs transition-colors flex items-center gap-1"
                >
                  <ExternalLink size={12} />
                  <span>{lang === "zh" ? "重新呼起" : "Re-trigger"}</span>
                </button>
              </div>
              <p className="text-xs text-[var(--secondary)] leading-relaxed">
                {lang === "zh" ? (
                  <>
                    若您的浏览器弹出授权提示，请点击「打开 MioClip」。若您的电脑尚未安装 MioClip，可{" "}
                    <Link href={getLocalizedHref("/download")} className="text-[var(--accent)] underline hover:text-[var(--accent)]">下载客户端</Link>
                    {" "}。免安装版请使用下方方案 2。
                  </>
                ) : (
                  <>
                    If prompted by your browser, click &quot;Open MioClip&quot;. If MioClip is not yet installed on your PC, you can{" "}
                    <Link href={getLocalizedHref("/download")} className="text-[var(--accent)] underline hover:text-[var(--accent)]">Download Client</Link>
                    {" "}. For the no-installer zip edition, use option 2 below.
                  </>
                )}
              </p>
            </div>
          )}

          <div>
            <span className="text-xs font-semibold text-[var(--secondary)] uppercase tracking-wider block mb-1">
              {lang === "zh" ? "功能描述" : "Description"}
            </span>
            <p className="text-[var(--secondary)]">
              {lang === "en" ? (extension.description || extension.descriptionZh) : (extension.descriptionZh || extension.description)}
            </p>
          </div>

          {/* Installation Methods */}
          <div className="space-y-3">
            <span className="text-xs font-semibold text-[var(--secondary)] uppercase tracking-wider block">
              {lang === "zh" ? "安装与更新方式" : "Installation Methods"}
            </span>

            <ol className="divide-y divide-[var(--border)] rounded-xl border border-[var(--border)]">
              {[
                {
                  title: zh ? "方案 1 · 一键安装" : "Option 1 · One-click install",
                  badge: zh ? "安装版推荐" : "Recommended for installed MioClip",
                  hint: zh ? "点击后，在浏览器提示中选择「打开 MioClip」。" : "When your browser prompts you, choose Open MioClip.",
                  action: <a href={schemeInstallUrl} onClick={() => setSchemeInvoked(true)} className="inline-flex min-h-9 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-[var(--action)] px-3 text-xs font-semibold text-[var(--action-text)] hover:bg-[var(--action-hover)]">
                    <PackagePlus size={15} aria-hidden="true" />{zh ? "一键安装" : "Install"}
                  </a>,
                },
                {
                  title: zh ? "方案 2 · 从链接安装" : "Option 2 · Install from link",
                  badge: zh ? "免安装版推荐" : "Recommended for no-installer zip",
                  hint: zh ? "在 MioClip 的「扩展中心 → 安装扩展 → 从链接安装」粘贴链接，确认安装。" : "In MioClip, choose Extensions → Install extension → Install from link, paste the link and confirm.",
                  action: <CopyInstallLink url={packageUrl} zh={zh} />,
                },
                {
                  title: zh ? "方案 3 · 下载离线包" : "Option 3 · Offline package",
                  badge: zh ? "不推荐" : "Not recommended",
                  hint: zh ? "下载后将文件拖入扩展中心。离线安装不记录更新来源，后续需手动下载新版本。" : "Drag the downloaded file into Extensions. Offline installs require manual updates.",
                  action: isExternal ? (
                    <a
                      href={downloadUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-9 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-[var(--border)] px-2 text-xs font-medium text-[var(--foreground)] hover:bg-[var(--surface-hover)]"
                    >
                      <Download size={15} aria-hidden="true" />{zh ? "下载离线包" : "Download"}
                    </a>
                  ) : (
                    <a href={downloadUrl} download={`${pkgName}.mioclipextz`} className="inline-flex min-h-9 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-[var(--border)] px-2 text-xs font-medium text-[var(--foreground)] hover:bg-[var(--surface-hover)]">
                      <Download size={15} aria-hidden="true" />{zh ? "下载离线包" : "Download"}
                    </a>
                  ),
                },
              ].map(({ title, badge, hint, action }, index) => (
                <li key={title} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 p-3 sm:gap-5 sm:p-4">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <strong className="text-[var(--foreground)]">{title}</strong>
                      <span className={`rounded-md px-2 py-0.5 text-xs font-medium ${index === 2 ? "bg-[var(--well)] text-[var(--secondary)]" : "bg-[var(--doc-highlight-soft)] text-[var(--doc-highlight)]"}`}>{badge}</span>
                    </div>
                    <p className="text-xs leading-relaxed">{hint}</p>
                  </div>
                  <div className="flex justify-end sm:[&>*]:w-28">{action}</div>
                </li>
              ))}
            </ol>
          </div>

          {/* Snippet Viewer */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs font-semibold text-[var(--secondary)] uppercase tracking-wider">
                {lang === "zh" ? "扩展配置代码" : "Extension configuration"}
              </span>
              <div className="flex items-center gap-3">
                <a
                  href={schemeDataUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-amber-400 hover:text-amber-300 flex items-center gap-1 font-medium"
                >
                  <PackagePlus size={15} strokeWidth={1.75} aria-hidden="true" />
                  <span>{lang === "zh" ? "载入 Snippet" : "Load Snippet"}</span>
                  <ExternalLink size={11} />
                </a>
                <button
                  onClick={handleCopy}
                  className="text-xs text-[var(--accent)] hover:text-[var(--accent)] flex items-center gap-1 font-medium"
                >
                  {copied ? <Check size={12} className="text-green-400" /> : <Copy size={12} />}
                  <span>{copied ? (lang === "zh" ? "已复制" : "Copied") : (lang === "zh" ? "复制代码" : "Copy Code")}</span>
                </button>
              </div>
            </div>
            <div className="p-4 rounded-xl bg-[var(--well)] border border-[var(--border)] overflow-x-auto font-mono text-xs text-[var(--foreground)] leading-relaxed select-all">
              <pre>{snippetContent}</pre>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-[var(--border)] bg-[var(--well)] flex items-center justify-between gap-3">
          <Link
            href={getLocalizedHref("/download")}
            className="text-xs text-[var(--accent)] hover:text-[var(--accent)] flex items-center gap-1 font-medium"
          >
            <span>{lang === "zh" ? "还没有 MioClip 客户端？立即下载" : "Need MioClip client? Download now"}</span>
            <ArrowRight size={13} />
          </Link>
          <div className="flex items-center flex-wrap gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-lg bg-[var(--card)] border border-[var(--border)] hover:bg-[var(--card-hover)] text-[var(--secondary)] font-medium text-xs sm:text-sm transition-colors"
            >
              {lang === "zh" ? "关闭" : "Close"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
