"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useI18n } from "@/i18n/LanguageContext";

export default function DevPackagesPage() {
  const { lang, getLocalizedHref } = useI18n();

  if (lang === "en") {
    return (
      <div className="space-y-8 text-[var(--secondary)] leading-relaxed text-sm sm:text-base">
        <div>
          <div className="text-xs font-bold text-[var(--accent)] uppercase tracking-wider mb-2">Developer Reference / Packages</div>
          <h1 className="text-3xl font-extrabold text-[var(--foreground)] mb-3">Extension Package Structure (.mioclipext)</h1>
          <p className="text-[var(--secondary)]">
            Directory specifications, manifest layout, and distribution packaging for MioClip extensions.
          </p>
        </div>

        <div className="space-y-4">
          <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2">Directory Layout</h2>
          <div className="p-4 rounded-xl bg-[var(--well)] border border-[var(--border)] font-mono text-xs text-[var(--foreground)]">
            <pre>{`MyExtension.mioclipext/
├── Config.yaml          # Primary manifest (Required; actions, commands, options, events)
├── main.js              # (Optional) JS module entry (UI extensions, commands, lifecycle hooks)
├── icon.png / icon.svg  # (Optional) Custom icon file
└── script.js            # (Optional) External standalone JavaScript / shell script`}</pre>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2">Single-File Distribution (.mioclipextz)</h2>
          <p className="text-xs sm:text-sm text-[var(--secondary)]">
            A <code>.mioclipextz</code> file is a standard Zip archive of a <code>.mioclipext</code> directory. Simply compress the directory and rename the extension to <code>.mioclipextz</code>. Double-click to install on both <strong>Windows</strong> (via installer) and <strong>macOS</strong> (via <code>MioClip.app</code> file association), or drag and drop directly into the Extensions Center. For declarative UI panels and Tools Bar commands, see the{" "}
            <Link href={getLocalizedHref("/dev/ui-extensions")} className="text-[var(--accent)] font-semibold hover:underline">
              UI Extensions Guide
            </Link>.
          </p>
        </div>

        <div className="pt-6 border-t border-[var(--border)] flex justify-between items-center text-xs">
          <Link href={getLocalizedHref("/dev/generator")} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--card)] border border-[var(--border)] text-[var(--secondary)] hover:text-[var(--foreground)] font-semibold transition-colors">
            <ArrowLeft size={14} />
            <span>Prev: Generator</span>
          </Link>
          <Link href={getLocalizedHref("/dev/config")} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--action)] hover:bg-[var(--action-hover)] text-[var(--action-text)] font-semibold transition-colors">
            <span>Next: Config Specification</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 text-[var(--secondary)] leading-relaxed text-sm sm:text-base">
      <div>
        <div className="text-xs font-bold text-[var(--accent)] uppercase tracking-wider mb-2">Developer Reference / Packages</div>
        <h1 className="text-3xl font-extrabold text-[var(--foreground)] mb-3">扩展包结构 (.mioclipext)</h1>
        <p className="text-[var(--secondary)]">
          MioClip 扩展的目录规范与归档打包分发标准。
        </p>
      </div>

      <div className="space-y-4">
        <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2">目录组织形式</h2>
        <div className="p-4 rounded-xl bg-[var(--well)] border border-[var(--border)] font-mono text-xs text-[var(--foreground)]">
          <pre>{`MyExtension.mioclipext/
├── Config.yaml          # 核心配置文件（必填；声明 actions、commands、options、events）
├── main.js              # （可选）JS 模块入口（UI 扩展、工具条命令、生命周期钩子）
├── icon.png / icon.svg  # （可选）自定义图标文件
└── script.js            # （可选）独立的外部 JavaScript / Shell 脚本`}</pre>
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2">单文件打包分发 (.mioclipextz)</h2>
        <p className="text-xs sm:text-sm text-[var(--secondary)]">
          <code>.mioclipextz</code> 是一个标准的 Zip 格式压缩包，只需将 <code>.mioclipext</code> 目录压缩并重命名为 <code>.mioclipextz</code> 即可。支持在 <strong>Windows</strong>（安装包）与 <strong>macOS</strong>（<code>MioClip.app</code> 文件关联）上双击一键安装，也可直接拖入客户端扩展中心。如需开发声明式 UI 浮窗与快捷工具条命令，请参阅{" "}
          <Link href={getLocalizedHref("/dev/ui-extensions")} className="text-[var(--accent)] font-semibold hover:underline">
            UI 扩展开发专题
          </Link>。
        </p>
      </div>

      <div className="pt-6 border-t border-[var(--border)] flex justify-between items-center text-xs">
        <Link href={getLocalizedHref("/dev/generator")} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--card)] border border-[var(--border)] text-[var(--secondary)] hover:text-[var(--foreground)] font-semibold transition-colors">
          <ArrowLeft size={14} />
          <span>上一页：在线生成器</span>
        </Link>
        <Link href={getLocalizedHref("/dev/config")} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--action)] hover:bg-[var(--action-hover)] text-[var(--action-text)] font-semibold transition-colors">
          <span>下一步：Config 规范</span>
          <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  );
}
