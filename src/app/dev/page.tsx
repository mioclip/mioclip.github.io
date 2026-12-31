"use client";

import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { useI18n } from "@/i18n/LanguageContext";

export default function DevOverviewPage() {
  const { lang, getLocalizedHref } = useI18n();

  if (lang === "en") {
    return (
      <div className="space-y-8 text-[var(--secondary)] leading-relaxed text-sm sm:text-base">
        <div>
          <div className="text-xs font-bold text-[var(--accent)] uppercase tracking-wider mb-2">Developer Reference / Overview</div>
          <h1 className="text-3xl font-extrabold text-[var(--foreground)] mb-3">MioClip Extension Development</h1>
          <p className="text-[var(--secondary)]">
            MioClip adopts a clean, declarative extension model. You can build complete, high-performance Windows &amp; macOS text selection and Tools Bar extensions using YAML, JavaScript, or shell scripts in minutes.
          </p>
        </div>

        <div className="p-5 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-3">
          <h3 className="text-base font-bold text-[var(--foreground)] flex items-center gap-2">
            <Sparkles className="text-[var(--accent)]" size={18} />
            <span>Core Design Philosophy</span>
          </h3>
          <ul className="list-disc pl-5 space-y-2 text-xs sm:text-sm text-[var(--secondary)]">
            <li><strong>Declarative Simplicity</strong>: No build steps or bundlers required — create a single <code>Config.yaml</code> to run immediately.</li>
            <li><strong>Lightweight QuickJS &amp; Declarative UI Engine (v0.6.0–v0.9.0)</strong>: Built-in async JavaScript execution plus 21 pure-Rust native UI primitives (incl. <code>diff</code> / <code>mioclip.showDiff</code>, <code>slider</code>, searchable <code>combobox</code>, <code>contextMenu</code>, <code>fileDrop</code>, doc <code>on.paste</code>, auto-grow multiline <code>input</code>, standalone loading pill toast), Tools Bar commands, cross-extension <code>provides</code>/<code>services</code>, region capture, OS OCR &amp; offline QR/barcode scanning, <code>image.process</code>, <code>text.segment</code>/<code>pinyinFilter</code>, <code>archive</code>/<code>crypto.hashFile</code> (8 GiB), custom settings UI, and event VMs without Node.js or WebView2 bloat.</li>
            <li><strong>Configurable Options</strong>: Declaratively add checkboxes, segmented selectors, text inputs, and secret keys in the UI.</li>
            <li><strong>PopClip Converter & Migration</strong>: Dedicated online migration tools to upgrade legacy PopClip packages into modern MioClip extensions.</li>
          </ul>
        </div>

        {/* AI Skill Callout */}
        <div className="p-5 rounded-2xl bg-gradient-to-br from-[var(--card-hover)] to-[var(--card)] border border-[var(--border)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--accent)] uppercase tracking-wider">
              <span>Official AI Skills Available</span>
            </div>
            <h4 className="text-base font-bold text-[var(--foreground)]">Develop Extensions &amp; Rule Packs with AI Assistants</h4>
            <p className="text-xs text-[var(--secondary)]">
              Load our official Extension Skill (<code>mioclip-extensions</code>) and Rules Skill (<code>mioclip-rules</code>) into Cursor, Claude, ChatGPT, Antigravity, or Cline to generate extensions and capture rule manifests in seconds.
            </p>
          </div>
          <Link
            href={getLocalizedHref("/dev/ai-skill")}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--action)] hover:bg-[var(--action-hover)] text-[var(--action-text)] font-semibold text-xs transition-colors shrink-0"
          >
            <span>Explore AI Skill</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        {/* UI Extensions Callout */}
        <div className="p-5 rounded-2xl bg-[var(--card)] border border-[var(--border)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--accent)] uppercase tracking-wider">
              <span>New in v0.6.0</span>
            </div>
            <h4 className="text-base font-bold text-[var(--foreground)]">Build Native UI Extensions &amp; Tools Bar Commands</h4>
            <p className="text-xs text-[var(--secondary)]">
              Create resizable interactive panels (21 primitives incl. <code>diff</code>, <code>slider</code>, <code>contextMenu</code>, <code>fileDrop</code>, doc <code>on.paste</code>), dynamic Tools Bar submenus via <code>populateCommand</code>, custom <code>settings ui</code> panels, and live clipboard event VMs.
            </p>
          </div>
          <Link
            href={getLocalizedHref("/dev/ui-extensions")}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--card-hover)] hover:bg-[var(--well)] text-[var(--foreground)] border border-[var(--border)] font-semibold text-xs transition-colors shrink-0"
          >
            <span>UI Extensions Guide</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        {/* Rule Subscription Callout */}
        <div className="p-5 rounded-2xl bg-[var(--card)] border border-[var(--border)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--accent)] uppercase tracking-wider">
              <span>mioclip.rules/v1</span>
            </div>
            <h4 className="text-base font-bold text-[var(--foreground)]">Author Capture Rule Subscriptions</h4>
            <p className="text-xs text-[var(--secondary)]">
              Create subscribable JSON manifests for website exclusions, per-app modes, custom copy/paste shortcuts, trigger filters, and borderless titlebar safe zones.
            </p>
          </div>
          <Link
            href={getLocalizedHref("/dev/rules")}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--card-hover)] hover:bg-[var(--well)] text-[var(--foreground)] border border-[var(--border)] font-semibold text-xs transition-colors shrink-0"
          >
            <span>Rule Subscription Spec</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        {/* Submit & Publish Callout */}
        <div className="p-5 rounded-2xl bg-[var(--card)] border border-[var(--border)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--accent)] uppercase tracking-wider">
              <span>External Registry PR</span>
            </div>
            <h4 className="text-base font-bold text-[var(--foreground)]">Publish from Your Own Repository</h4>
            <p className="text-xs text-[var(--secondary)]">
              Keep extension code and releases in your own GitHub repo and submit only a small verified manifest PR (pinned tag URL + SHA-256) to list in the official store.
            </p>
          </div>
          <Link
            href={getLocalizedHref("/dev/submit")}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--card-hover)] hover:bg-[var(--well)] text-[var(--foreground)] border border-[var(--border)] font-semibold text-xs transition-colors shrink-0"
          >
            <span>Submit &amp; Publish Guide</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        <div className="space-y-4">
          <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2">Quick Example: Bing Search Extension</h2>
          <p className="text-xs sm:text-sm text-[var(--secondary)]">
            Save this in <code>%LOCALAPPDATA%\com.unifan.mioclip\extensions\MySearch.mioclipext\Config.yaml</code>:
          </p>
          <div className="p-4 rounded-xl bg-[var(--well)] border border-[var(--border)] font-mono text-xs text-[var(--accent)]">
            <pre>{`name: Bing Search
identifier: com.mioclip.extension.bing
icon: iconify:simple-icons:microsoftbing
actions:
  - title: Bing
    url: https://www.bing.com/search?q=***
    requirements: [text]`}</pre>
          </div>
        </div>

        <div className="pt-6 border-t border-[var(--border)] flex justify-between items-center text-xs">
          <span />
          <Link href={getLocalizedHref("/dev/generator")} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--action)] hover:bg-[var(--action-hover)] text-[var(--action-text)] font-semibold transition-colors">
            <span>Next: Live Extension Generator</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 text-[var(--secondary)] leading-relaxed text-sm sm:text-base">
      <div>
        <div className="text-xs font-bold text-[var(--accent)] uppercase tracking-wider mb-2">Developer Reference / Overview</div>
        <h1 className="text-3xl font-extrabold text-[var(--foreground)] mb-3">MioClip 扩展开发概述</h1>
        <p className="text-[var(--secondary)]">
          MioClip 采用简洁直观的声明式扩展模型。开发者可以使用 YAML、JSON 或脚本，在几分钟内构建出功能完备的 Windows &amp; macOS 划词与工具条扩展。
        </p>
      </div>

      <div className="p-5 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-3">
        <h3 className="text-base font-bold text-[var(--foreground)] flex items-center gap-2">
          <Sparkles className="text-[var(--accent)]" size={18} />
          <span>核心设计哲学</span>
        </h3>
        <ul className="list-disc pl-5 space-y-2 text-xs sm:text-sm text-[var(--secondary)]">
          <li><strong>极简声明式配置</strong>：无需复杂的编译过程，编写一个 <code>Config.yaml</code> 文件即可立即生效。</li>
          <li><strong>内置异步 QuickJS 与 声明式 UI 引擎（v0.6.0–v0.9.0）</strong>：零 Node.js / WebView2 依赖，提供异步 <code>fetch</code>（含 <code>responseType: &quot;base64&quot;</code>）/<code>download</code>/<code>dialog</code>、原生 <code>wsConnect</code> WebSocket、<code>mioclip.audio</code>、<code>provides</code>/<code>services</code> 跨扩展调用、截图 OCR 与离线扫码、<code>image.process</code>、<code>text.segment</code>/<code>pinyinFilter</code>、<code>archive</code>/<code>crypto.hashFile</code>（8 GiB 单遍多算法）、21 个原生 UI 原语（含 <code>diff</code> / <code>mioclip.showDiff</code>、<code>slider</code>、<code>combobox</code>、<code>contextMenu</code>、<code>fileDrop</code>、文档级 <code>on.paste</code>、自适应多行 <code>input</code>、独立加载胶囊）、Tools Bar 命令、自定义设置页与后台事件 VM。</li>
          <li><strong>参数化选项 (Options)</strong>：支持为扩展声明开关、单选分段、输入框与凭据选项。</li>
          <li><strong>在线转换与迁移工具</strong>：提供专用的 PopClip 在线转换器，一键重构历史扩展资产。</li>
        </ul>
      </div>

      {/* AI Skill Callout */}
      <div className="p-5 rounded-2xl bg-gradient-to-br from-[var(--card-hover)] to-[var(--card)] border border-[var(--border)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--accent)] uppercase tracking-wider">
            <span>官方 AI Skill 支持（扩展 + 规则库）</span>
          </div>
          <h4 className="text-base font-bold text-[var(--foreground)]">让 AI 助手直接帮你开发扩展与订阅规则库</h4>
          <p className="text-xs text-[var(--secondary)]">
            同时提供扩展开发 Skill（<code>mioclip-extensions</code>）与规则库开发 Skill（<code>mioclip-rules</code>），导入 Cursor、Claude、ChatGPT、Antigravity 或 Cline 即可用自然语言生成扩展与 <code>mioclip.rules/v1</code> 适配清单！
          </p>
        </div>
        <Link
          href={getLocalizedHref("/dev/ai-skill")}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--action)] hover:bg-[var(--action-hover)] text-[var(--action-text)] font-semibold text-xs transition-colors shrink-0"
        >
          <span>查看 AI Skill 指南</span>
          <ArrowRight size={14} />
        </Link>
      </div>

      {/* UI Extensions Callout */}
      <div className="p-5 rounded-2xl bg-[var(--card)] border border-[var(--border)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--accent)] uppercase tracking-wider">
            <span>v0.6.0 新特性</span>
          </div>
          <h4 className="text-base font-bold text-[var(--foreground)]">开发声明式 UI 扩展与 Tools Bar 命令</h4>
          <p className="text-xs text-[var(--secondary)]">
            使用 20 个纯 Rust 原生原语构建可缩放交互面板（含 <code>slider</code>、<code>contextMenu</code>、<code>fileDrop</code> 与文档级 <code>on.paste</code>），结合 <code>populateCommand</code> 动态子菜单、<code>settings ui</code> 自定义设置页与 <code>notifyUI</code> 实时推送。
          </p>
        </div>
        <Link
          href={getLocalizedHref("/dev/ui-extensions")}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--card-hover)] hover:bg-[var(--well)] text-[var(--foreground)] border border-[var(--border)] font-semibold text-xs transition-colors shrink-0"
        >
          <span>查看 UI 扩展专题</span>
          <ArrowRight size={14} />
        </Link>
      </div>

      {/* Rule Subscription Callout */}
      <div className="p-5 rounded-2xl bg-[var(--card)] border border-[var(--border)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--accent)] uppercase tracking-wider">
            <span>mioclip.rules/v1</span>
          </div>
          <h4 className="text-base font-bold text-[var(--foreground)]">编写可订阅的取词策略与深度适配规则集</h4>
          <p className="text-xs text-[var(--secondary)]">
            使用标准 JSON 声明网页屏蔽、应用策略、终端专用复制/粘贴快捷键、手势屏蔽与无边框标题栏防误触，并通过 <code>mioclip://subscribe-rules</code> 分发给所有用户。
          </p>
        </div>
        <Link
          href={getLocalizedHref("/dev/rules")}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--card-hover)] hover:bg-[var(--well)] text-[var(--foreground)] border border-[var(--border)] font-semibold text-xs transition-colors shrink-0"
        >
          <span>查看订阅规则集规范</span>
          <ArrowRight size={14} />
        </Link>
      </div>

      {/* Submit & Publish Callout */}
      <div className="p-5 rounded-2xl bg-[var(--card)] border border-[var(--border)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--accent)] uppercase tracking-wider">
            <span>外部仓库清单 PR</span>
          </div>
          <h4 className="text-base font-bold text-[var(--foreground)]">不交源码也能把扩展上架到官方商店</h4>
          <p className="text-xs text-[var(--secondary)]">
            将扩展源码与 Release 保留在自己的 GitHub 仓库，每次发版仅需提交十几行的清单 PR（锁定 tag 下载直链 + SHA-256），自动校验通过后即可同步至官网与商店。
          </p>
        </div>
        <Link
          href={getLocalizedHref("/dev/submit")}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--card-hover)] hover:bg-[var(--well)] text-[var(--foreground)] border border-[var(--border)] font-semibold text-xs transition-colors shrink-0"
        >
          <span>查看上架与发布指南</span>
          <ArrowRight size={14} />
        </Link>
      </div>

      <div className="space-y-4">
        <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2">快速构建一个搜索扩展</h2>
        <p className="text-xs sm:text-sm text-[var(--secondary)]">
          在 <code>%LOCALAPPDATA%\com.unifan.mioclip\extensions\MySearch.mioclipext\Config.yaml</code> 中写入：
        </p>
        <div className="p-4 rounded-xl bg-[var(--well)] border border-[var(--border)] font-mono text-xs text-[var(--accent)]">
          <pre>{`name: 必应搜索
identifier: com.mioclip.extension.bing
icon: iconify:simple-icons:microsoftbing
actions:
  - title: 必应
    url: https://www.bing.com/search?q=***
    requirements: [text]`}</pre>
        </div>
      </div>

      <div className="pt-6 border-t border-[var(--border)] flex justify-between items-center text-xs">
        <span />
        <Link href={getLocalizedHref("/dev/generator")} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--action)] hover:bg-[var(--action-hover)] text-[var(--action-text)] font-semibold transition-colors">
          <span>下一步：在线扩展生成器</span>
          <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  );
}
