"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Bot, Check, Copy, ExternalLink, Sparkles, Terminal, Wrench } from "lucide-react";
import { useI18n } from "@/i18n/LanguageContext";

export default function DevAiSkillPage() {
  const { lang, getLocalizedHref } = useI18n();
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [copiedPrompt, setCopiedPrompt] = useState<number | null>(null);

  const rawSkillUrl = "https://raw.githubusercontent.com/mioclip/mioclip-extensions/main/skills/mioclip-extension-developer/SKILL.md";
  const rawRulesSkillUrl = "https://raw.githubusercontent.com/mioclip/mioclip-rules/main/skills/mioclip-rules-developer/SKILL.md";
  const extSkillCmd = "npx skills add mioclip/mioclip-extensions";
  const rulesSkillCmd = "npx skills add mioclip/mioclip-rules";

  const copyToClipboard = (text: string, type: string | number) => {
    navigator.clipboard.writeText(text);
    if (typeof type === "string") {
      setCopiedKey(type);
      setTimeout(() => setCopiedKey(null), 2000);
    } else {
      setCopiedPrompt(type);
      setTimeout(() => setCopiedPrompt(null), 2000);
    }
  };

  const samplePrompts = [
    {
      title: lang === "en" ? "AI Text Polish (DeepSeek / OpenAI)" : "AI 文本润色 (DeepSeek / OpenAI)",
      prompt: lang === "en"
        ? "Create a MioClip extension using JavaScript and DeepSeek API: when text is selected, call the API to polish the text and paste the result. Support configuring the API Key in MioClip settings options."
        : "帮我写一个 MioClip 扩展：选中文本后调用 DeepSeek API 进行文案润色，处理完后直接粘贴替换，并在 MioClip 设置里支持配置 API Key。"
    },
    {
      title: lang === "en" ? "GitHub Commit Quick Opener" : "GitHub Commit 跳转与提取",
      prompt: lang === "en"
        ? "Create a MioClip URL extension using an anchored regex (^\\s*([0-9a-fA-F]{7,40})\\s*$) that triggers only when the entire selection is a 7-40 character git commit hash, opening https://github.com/my-org/my-repo/commit/{text} in the browser."
        : "帮我写一个 MioClip 扩展：使用带 ^...$ 锚定的正则（^\\s*([0-9a-fA-F]{7,40})\\s*$）仅在整段选区为 7-40 位 Git Commit Hash 时显示（避免长文本误触发），点击后在默认浏览器打开对应 GitHub 提交页面。"
    },
    {
      title: lang === "en" ? "Snake Case & Camel Case Converter" : "代码命名风格转换器 (snake_case)",
      prompt: lang === "en"
        ? "Create a MioClip JavaScript snippet extension that converts the selected text to snake_case and replaces the selection directly."
        : "帮我写一个 MioClip JavaScript 扩展 Snippet：将选中文本转换为下划线命名法（snake_case），执行后自动粘贴替换所选文本。"
    },
    {
      title: lang === "en" ? "Custom Capture Rule Subscription Pack (mioclip.rules/v1)" : "制作专属取词适配订阅规则集 (mioclip.rules/v1)",
      prompt: lang === "en"
        ? "Create a mioclip.rules/v1 JSON subscription manifest that silences remote desktop apps, switches PuTTY/MobaXterm to Ctrl+Insert / Shift+Insert with autoCopyMs, disables Hold gestures in Figma Desktop, and excludes figma.com except docs.figma.com."
        : "帮我生成一份 mioclip.rules/v1 订阅规则集 JSON：静默远控软件、把 Xshell/MobaXterm 适配为 Ctrl+Insert / Shift+Insert 并开启划词自动复制、在 Figma 客户端里仅禁用长按手势、并在浏览器中屏蔽 figma.com 但放行 docs.figma.com。"
    },
    {
      title: lang === "en" ? "Desktop App CLI Integration (Path Auto-Detection + spawn)" : "本地桌面软件 CLI 联动 (路径自动检测 + spawn)",
      prompt: lang === "en"
        ? "Create a cross-platform (Windows & macOS) MioClip extension that invokes my local translator/tool CLI with selected text. Declare platform-scoped type: path options (Windows detect + macOS /Applications/*.app) and launch it non-blockingly with mioclip.spawn."
        : "帮我写一个跨平台（Windows & macOS）MioClip 扩展：选中文字后通过命令行调用本地翻译/工具软件。请使用按平台区分的 type: path 选项（Windows 配置 detect，macOS 指向 /Applications/*.app），并用 mioclip.spawn 非阻塞拉起程序。"
    },
    {
      title: lang === "en" ? "Dynamic List & Variable Picker (type: list + from option)" : "动态列表与变量插入菜单 (type: list + from option)",
      prompt: lang === "en"
        ? "Create a MioClip extension using type: list with fields including type: icon (fallback field: content) and multiline string with grouped tokens ({{date}}, {{time}}, {{clipboard:trim}}). Expand items into toolbar buttons using from option and render them on click via mioclip.item."
        : "帮我写一个 MioClip 动态片段扩展：使用 type: list 定义子字段（含 type: icon 与 fallback field、多行 string 与分组 tokens 变量菜单），通过 from option 把每条启用项展开为工具条按钮，并在点击时通过 mioclip.item 实时替换变量后粘贴。"
    },
    {
      title: lang === "en" ? "Toggleable Submenu with Iconify Icons (v0.3.0+)" : "可折叠子菜单与 Iconify 在线图标 (v0.3.0+)",
      prompt: lang === "en"
        ? "Create a MioClip extension (mioclip version: 0.3.0) with iconify:<prefix>:<name> icons, a boolean collapse_menu option bound via submenu option, auto unwrap: true, a separator, and 3 text-wrapping actions (Bold, Inline Code, Quote)."
        : "帮我写一个 MioClip 扩展（mioclip version: 0.3.0）：使用 iconify:<prefix>:<name> 在线图标、添加 collapse_menu 布尔选项并通过 submenu option 切换折叠/平铺、启用 auto unwrap: true，并在子菜单中放入分隔线和加粗/行内代码/引用 3 个文本包裹动作。"
    },
    {
      title: lang === "en" ? "Local Path Opener & Native Image Bubble (v0.4.0+)" : "本地路径打开与原生图片气泡 (v0.4.0+)",
      prompt: lang === "en"
        ? "Create a MioClip extension (mioclip version: 0.4.0) with three actions: open directories (requirements: [folder], mioclip.openPath(p, { reveal: true })), reveal files (requirements: [file], openPath with reveal: true), and preview selected image paths (requirements: [file], regex matching png/jpg/webp/gif/svg, mioclip.showImage)."
        : "帮我写一个 MioClip 扩展（mioclip version: 0.4.0）：包含 3 个动作——识别本地目录并打开（requirements: [folder] + mioclip.openPath(..., { reveal: true })）、识别本地文件并定位（requirements: [file]）、以及选中图片文件路径时用 mioclip.showImage 在原生气泡预览。"
    },
    {
      title: lang === "en" ? "Streaming AI Assistant with SSE onChunk (v0.4.0+)" : "AI 实时流式输出扩展 (onChunk, v0.4.0+)",
      prompt: lang === "en"
        ? "Create a MioClip extension (mioclip version: 0.4.0) that sends selected text to an OpenAI-compatible API with stream: true, parses SSE lines inside mioclip.fetch(..., { onChunk }), and updates the floating bubble live via mioclip.showText(acc, { preview: true })."
        : "帮我写一个 MioClip 扩展（mioclip version: 0.4.0）：调用 OpenAI 兼容接口（stream: true），通过 mioclip.fetch 的 onChunk 回调逐行解析 SSE 响应，并用 mioclip.showText(acc, { preview: true }) 实时流式刷新气泡内容。"
    },
    {
      title: lang === "en" ? "Markdown Bubble, Detach/Pin & Local Cache (v0.5.0+)" : "Markdown 置顶浮窗与本地缓存 (v0.5.0+)",
      prompt: lang === "en"
        ? "Create a MioClip extension (mioclip version: 0.5.0) that caches API results in mioclip.storage (ttl: 3600), streams with idleTimeout: 10000, displays formatted Markdown in a pinned floating window via mioclip.showText(md, { preview: true, pinned: true }), and logs errors with console.warn for the Diagnostic Log viewer."
        : "帮我写一个 MioClip 扩展（mioclip version: 0.5.0）：使用 mioclip.storage（ttl: 3600）缓存结果，流式请求设置 idleTimeout: 10000，用 mioclip.showText(md, { preview: true, pinned: true }) 在独立置顶 Markdown 浮窗展示结果，并通过 console.warn 输出错误供诊断日志查看器排查。"
    },
    {
      title: lang === "en" ? "UI Extension + Tools Bar Command & Dynamic Submenu (v0.6.0+)" : "UI 扩展与 Tools Bar 动态子菜单 (v0.6.0+)",
      prompt: lang === "en"
        ? "Create a MioClip v0.6.0 UI extension (mioclip version: 0.6.0) with a Tools Bar command (`commands: [{ id: 'open', mode: 'panel' }]`), `exports.populateCommand` returning items with `appicon:<path>` for apps and `showTitle: true` for folders, a resizable `mioclip.showUI` panel using `scroll` (`filterBy`, `keyboardNav`) + `menu`, `await mioclip.dialog.openFile/openFolder` pickers, and atomic `mioclip.patchUI(ops[])`."
        : "帮我写一个 MioClip v0.6.0 UI 扩展（mioclip version: 0.6.0）：声明 Tools Bar 命令（commands: [{ id: 'open', mode: 'panel' }]），用 populateCommand 返回带 appicon:<path> 应用图标和 showTitle: true 文件夹的动态子菜单；打开可缩放的 showUI 面板（含 filterBy + keyboardNav 滚动列表与 menu 菜单），使用 await mioclip.dialog.openFile/openFolder 添加条目，并用原子 patchUI(ops[]) 局部刷新。"
    },
    {
      title: lang === "en" ? "Cross-Extension TTS / OCR Service Extension (v0.7.0+)" : "跨扩展能力服务与语音/OCR 扩展 (v0.7.0+)",
      prompt: lang === "en"
        ? "Create a MioClip v0.7.0 extension (mioclip version: 0.7.0) that declares `provides: [tts.speak]`, exports `services['tts.speak']`, fetches or streams synthesized audio via `mioclip.fetch({ responseType: 'base64' })` or `await mioclip.net.wsConnect('wss://...')`, plays it with `mioclip.audio.playBase64(b64, 'mp3')` (falling back to `mioclip.audio.speak`), and uses searchable `ui.combobox` in `settingsUI`."
        : "帮我写一个 MioClip v0.7.0 扩展（mioclip version: 0.7.0）：声明 `provides: [tts.speak]` 并导出 `services['tts.speak']`，使用 `mioclip.fetch({ responseType: 'base64' })` 或 `await mioclip.net.wsConnect('wss://...')` 获取音频并调用 `mioclip.audio.playBase64(b64, 'mp3')` 播放（失败回退 `mioclip.audio.speak`），在 `settingsUI` 中使用可搜索的 `ui.combobox` 选择音色。"
    },
    {
      title: lang === "en" ? "Drag-and-Drop File Tool & Offline QR Scanner (v0.8.0+)" : "拖入文件工具与离线扫码扩展 (v0.8.0+)",
      prompt: lang === "en"
        ? "Create a MioClip v0.8.0 extension (mioclip version: 0.8.0) with `window: { closeOnBlur: false, alwaysOnTop: true }`, `on: { fileDrop, paste }`, recursive `mioclip.fs.readDir`, single-pass multi-algo `mioclip.crypto.hashFile(['sha256', 'md5'], path)` (up to 8 GiB), `mioclip.image.scanCodes` / `process`, a `ui.slider` control, and `mioclip.context.theme`."
        : "帮我写一个 MioClip v0.8.0 扩展（mioclip version: 0.8.0）：设置 `window: { closeOnBlur: false, alwaysOnTop: true }`，支持 `on.fileDrop` 拖入文件/文件夹与 `on.paste` 粘贴，使用递归 `mioclip.fs.readDir`、单遍多算法流式 `mioclip.crypto.hashFile(['sha256', 'md5'], path)`（上限 8 GiB）、`mioclip.image.scanCodes` / `process`、`ui.slider` 滑块及 `mioclip.context.theme`。"
    }
  ];

  if (lang === "en") {
    return (
      <div className="space-y-8 text-[var(--secondary)] leading-relaxed text-sm sm:text-base">
        <div>
          <div className="text-xs font-bold text-[var(--accent)] uppercase tracking-wider mb-2">Developer Reference / AI Skill</div>
          <h1 className="text-3xl font-extrabold text-[var(--foreground)] mb-3 flex items-center gap-3">
            <Bot className="text-[var(--accent)]" size={32} />
            <span>AI Developer Skills (Extensions &amp; Rules)</span>
          </h1>
          <p className="text-[var(--secondary)]">
            Supercharge your AI assistants (Cursor, Claude, ChatGPT, Antigravity, Cline, Copilot) with two official MioClip skills: one for authoring <code>.mioclipext</code> extensions and one dedicated to building <code>mioclip.rules/v1</code> rule packs.
          </p>
        </div>

        {/* Skill URL Cards */}
        <div className="grid gap-4">
          <div className="p-5 rounded-2xl bg-gradient-to-br from-[var(--card-hover)] to-[var(--card)] border border-[var(--border)] space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="text-xs font-semibold text-[var(--accent)] uppercase">Extension Developer Skill</div>
                <div className="text-base font-bold text-[var(--foreground)]">skills/mioclip-extension-developer/SKILL.md (Progressive Disclosure + references/)</div>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href="https://github.com/mioclip/mioclip-extensions/blob/main/skills/mioclip-extension-developer/SKILL.md"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--well)] hover:bg-[var(--well)] border border-[var(--border)] text-xs text-[var(--secondary)] transition-colors"
                >
                  <span>View on GitHub</span>
                  <ExternalLink size={12} />
                </a>
                <button
                  onClick={() => copyToClipboard(rawSkillUrl, "ext")}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[var(--action)] hover:bg-[var(--action-hover)] text-xs font-semibold text-[var(--action-text)] transition-colors"
                >
                  {copiedKey === "ext" ? <Check size={14} /> : <Copy size={14} />}
                  <span>{copiedKey === "ext" ? "Copied URL!" : "Copy Skill URL"}</span>
                </button>
              </div>
            </div>
            <div className="p-2.5 rounded-lg bg-[var(--well)] border border-[var(--border)] font-mono text-xs text-[var(--accent)] break-all select-all">
              {rawSkillUrl}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-lg bg-[var(--well)] border border-[var(--border)] text-xs">
              <div className="flex items-center gap-2 font-mono text-[var(--foreground)]">
                <Terminal size={13} className="text-[var(--accent)] shrink-0" />
                <span className="select-all">{extSkillCmd}</span>
              </div>
              <button
                onClick={() => copyToClipboard(extSkillCmd, "ext-cmd")}
                className="inline-flex items-center gap-1 text-xs text-[var(--secondary)] hover:text-[var(--foreground)]"
              >
                {copiedKey === "ext-cmd" ? <Check size={12} /> : <Copy size={12} />}
                <span>{copiedKey === "ext-cmd" ? "Copied CLI" : "Copy CLI"}</span>
              </button>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-gradient-to-br from-[var(--card-hover)] to-[var(--card)] border border-[var(--border)] space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="text-xs font-semibold text-[var(--accent)] uppercase">Rule Subscription Skill (mioclip.rules/v1)</div>
                <div className="text-base font-bold text-[var(--foreground)]">skills/mioclip-rules-developer/SKILL.md (Progressive Disclosure + references/)</div>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href="https://github.com/mioclip/mioclip-rules/blob/main/skills/mioclip-rules-developer/SKILL.md"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--well)] hover:bg-[var(--well)] border border-[var(--border)] text-xs text-[var(--secondary)] transition-colors"
                >
                  <span>View on GitHub</span>
                  <ExternalLink size={12} />
                </a>
                <button
                  onClick={() => copyToClipboard(rawRulesSkillUrl, "rules")}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[var(--action)] hover:bg-[var(--action-hover)] text-xs font-semibold text-[var(--action-text)] transition-colors"
                >
                  {copiedKey === "rules" ? <Check size={14} /> : <Copy size={14} />}
                  <span>{copiedKey === "rules" ? "Copied URL!" : "Copy Rules Skill URL"}</span>
                </button>
              </div>
            </div>
            <div className="p-2.5 rounded-lg bg-[var(--well)] border border-[var(--border)] font-mono text-xs text-[var(--accent)] break-all select-all">
              {rawRulesSkillUrl}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-lg bg-[var(--well)] border border-[var(--border)] text-xs">
              <div className="flex items-center gap-2 font-mono text-[var(--foreground)]">
                <Terminal size={13} className="text-[var(--accent)] shrink-0" />
                <span className="select-all">{rulesSkillCmd}</span>
              </div>
              <button
                onClick={() => copyToClipboard(rulesSkillCmd, "rules-cmd")}
                className="inline-flex items-center gap-1 text-xs text-[var(--secondary)] hover:text-[var(--foreground)]"
              >
                {copiedKey === "rules-cmd" ? <Check size={12} /> : <Copy size={12} />}
                <span>{copiedKey === "rules-cmd" ? "Copied CLI" : "Copy CLI"}</span>
              </button>
            </div>
            <div className="text-xs">
              <Link href={getLocalizedHref("/dev/rules")} className="text-[var(--accent)] font-semibold hover:underline">
                Read the full mioclip.rules/v1 Authoring Specification →
              </Link>
            </div>
          </div>
        </div>

        {/* Setup Instructions */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2 flex items-center gap-2">
            <Wrench className="text-[var(--accent)]" size={20} />
            <span>How to Load the Skill in Your AI Tool</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-2">
              <div className="text-sm font-bold text-[var(--foreground)] flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[var(--action)]" />
                <span>Cursor / Windsurf / Copilot</span>
              </div>
              <p className="text-xs text-[var(--secondary)]">
                Add <code>SKILL.md</code> to your project root or paste its content into <code>.cursorrules</code>. You can also mention <code>@SKILL.md</code> directly in Composer chat.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-2">
              <div className="text-sm font-bold text-[var(--foreground)] flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-purple-400" />
                <span>Claude / ChatGPT / Claude Code</span>
              </div>
              <p className="text-xs text-[var(--secondary)]">
                Upload <code>SKILL.md</code> to Project Knowledge in Claude, add to Custom Instructions in ChatGPT, or pass via <code>claude --skill</code>.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-2">
              <div className="text-sm font-bold text-[var(--foreground)] flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[var(--doc-highlight)]" />
                <span>Antigravity / Cline / Roo Code</span>
              </div>
              <p className="text-xs text-[var(--secondary)]">
                Place the skill in your local <code>.skills/</code> directory or prompt the assistant with the raw URL to automatically activate the MioClip developer persona.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-2">
              <div className="text-sm font-bold text-[var(--foreground)] flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-amber-400" />
                <span>Instant Installation in MioClip</span>
              </div>
              <p className="text-xs text-[var(--secondary)]">
                Once the AI outputs a <code># mioclip</code> snippet, copy the text and highlight it on screen. MioClip will automatically show the &ldquo;Install Extension&rdquo; action bar!
              </p>
            </div>
          </div>
        </div>

        {/* Sample Prompts */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2 flex items-center gap-2">
            <Sparkles className="text-[var(--accent)]" size={20} />
            <span>Ready-to-Use Prompts for AI</span>
          </h2>

          <div className="space-y-3">
            {samplePrompts.map((item, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-[var(--well)] border border-[var(--border)] space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[var(--accent)]">{item.title}</span>
                  <button
                    onClick={() => copyToClipboard(item.prompt, idx)}
                    className="inline-flex items-center gap-1 text-xs text-[var(--secondary)] hover:text-[var(--foreground)] transition-colors"
                  >
                    {copiedPrompt === idx ? <Check size={12} className="text-[var(--secondary)]" /> : <Copy size={12} />}
                    <span>{copiedPrompt === idx ? "Copied" : "Copy Prompt"}</span>
                  </button>
                </div>
                <p className="text-xs text-[var(--secondary)] italic font-mono bg-[var(--card)] p-2.5 rounded-lg border border-[var(--border)]/60">
                  &ldquo;{item.prompt}&rdquo;
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Nav */}
        <div className="pt-6 border-t border-[var(--border)] flex justify-between items-center text-xs">
          <Link href={getLocalizedHref("/dev/migration")} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--card)] border border-[var(--border)] text-[var(--secondary)] hover:text-[var(--foreground)] font-semibold transition-colors">
            <ArrowLeft size={14} />
            <span>Prev: PopClip Converter Tool</span>
          </Link>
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
        <div className="text-xs font-bold text-[var(--accent)] uppercase tracking-wider mb-2">开发者参考 / AI 辅助开发</div>
        <h1 className="text-3xl font-extrabold text-[var(--foreground)] mb-3 flex items-center gap-3">
          <Bot className="text-[var(--accent)]" size={32} />
          <span>AI Skill 助手指南（扩展 / 规则库）</span>
        </h1>
        <p className="text-[var(--secondary)]">
          官方同时提供<strong>扩展开发 Skill</strong>与<strong>规则库开发 Skill</strong>。将对应 <code>SKILL.md</code> 或通过 CLI 安装到 Cursor、Claude、ChatGPT、Antigravity、Cline 等工具后，即可一句话生成扩展或 <code>mioclip.rules/v1</code> 适配规则集！
        </p>
      </div>

      {/* Skill URL Cards */}
      <div className="grid gap-4">
        <div className="p-5 rounded-2xl bg-gradient-to-br from-[var(--card-hover)] to-[var(--card)] border border-[var(--border)] space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="text-xs font-semibold text-[var(--accent)] uppercase">官方扩展开发 Skill</div>
              <div className="text-base font-bold text-[var(--foreground)]">skills/mioclip-extension-developer/SKILL.md（渐进式披露 + references/）</div>
            </div>
            <div className="flex items-center gap-2">
              <a
                href="https://github.com/mioclip/mioclip-extensions/blob/main/skills/mioclip-extension-developer/SKILL.md"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--well)] hover:bg-[var(--well)] border border-[var(--border)] text-xs text-[var(--secondary)] transition-colors"
              >
                <span>在 GitHub 查看</span>
                <ExternalLink size={12} />
              </a>
              <button
                onClick={() => copyToClipboard(rawSkillUrl, "ext")}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[var(--action)] hover:bg-[var(--action-hover)] text-xs font-semibold text-[var(--action-text)] transition-colors"
              >
                {copiedKey === "ext" ? <Check size={14} /> : <Copy size={14} />}
                <span>{copiedKey === "ext" ? "已复制链接！" : "复制扩展 Skill 链接"}</span>
              </button>
            </div>
          </div>
          <div className="p-2.5 rounded-lg bg-[var(--well)] border border-[var(--border)] font-mono text-xs text-[var(--accent)] break-all select-all">
            {rawSkillUrl}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-lg bg-[var(--well)] border border-[var(--border)] text-xs">
            <div className="flex items-center gap-2 font-mono text-[var(--foreground)]">
              <Terminal size={13} className="text-[var(--accent)] shrink-0" />
              <span className="select-all">{extSkillCmd}</span>
            </div>
            <button
              onClick={() => copyToClipboard(extSkillCmd, "ext-cmd-zh")}
              className="inline-flex items-center gap-1 text-xs text-[var(--secondary)] hover:text-[var(--foreground)]"
            >
              {copiedKey === "ext-cmd-zh" ? <Check size={12} /> : <Copy size={12} />}
              <span>{copiedKey === "ext-cmd-zh" ? "已复制命令" : "复制安装命令"}</span>
            </button>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-gradient-to-br from-[var(--card-hover)] to-[var(--card)] border border-[var(--border)] space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="text-xs font-semibold text-[var(--accent)] uppercase">订阅规则集专属 Skill (`mioclip.rules/v1`)</div>
              <div className="text-base font-bold text-[var(--foreground)]">skills/mioclip-rules-developer/SKILL.md（渐进式披露 + references/）</div>
            </div>
            <div className="flex items-center gap-2">
              <a
                href="https://github.com/mioclip/mioclip-rules/blob/main/skills/mioclip-rules-developer/SKILL.md"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--well)] hover:bg-[var(--well)] border border-[var(--border)] text-xs text-[var(--secondary)] transition-colors"
              >
                <span>在 GitHub 查看</span>
                <ExternalLink size={12} />
              </a>
              <button
                onClick={() => copyToClipboard(rawRulesSkillUrl, "rules")}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[var(--action)] hover:bg-[var(--action-hover)] text-xs font-semibold text-[var(--action-text)] transition-colors"
              >
                {copiedKey === "rules" ? <Check size={14} /> : <Copy size={14} />}
                <span>{copiedKey === "rules" ? "已复制链接！" : "复制规则 Skill 链接"}</span>
              </button>
            </div>
          </div>
          <div className="p-2.5 rounded-lg bg-[var(--well)] border border-[var(--border)] font-mono text-xs text-[var(--accent)] break-all select-all">
            {rawRulesSkillUrl}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-lg bg-[var(--well)] border border-[var(--border)] text-xs">
            <div className="flex items-center gap-2 font-mono text-[var(--foreground)]">
              <Terminal size={13} className="text-[var(--accent)] shrink-0" />
              <span className="select-all">{rulesSkillCmd}</span>
            </div>
            <button
              onClick={() => copyToClipboard(rulesSkillCmd, "rules-cmd-zh")}
              className="inline-flex items-center gap-1 text-xs text-[var(--secondary)] hover:text-[var(--foreground)]"
            >
              {copiedKey === "rules-cmd-zh" ? <Check size={12} /> : <Copy size={12} />}
              <span>{copiedKey === "rules-cmd-zh" ? "已复制命令" : "复制安装命令"}</span>
            </button>
          </div>
          <div className="text-xs">
            <Link href={getLocalizedHref("/dev/rules")} className="text-[var(--accent)] font-semibold hover:underline">
              阅读完整的 `mioclip.rules/v1` 订阅规则集制作文档 →
            </Link>
          </div>
        </div>
      </div>

      {/* Setup Instructions */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2 flex items-center gap-2">
          <Wrench className="text-[var(--accent)]" size={20} />
          <span>如何在各大 AI 工具中加载该 Skill？</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-2">
            <div className="text-sm font-bold text-[var(--foreground)] flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[var(--action)]" />
              <span>Cursor / Windsurf / Copilot</span>
            </div>
            <p className="text-xs text-[var(--secondary)]">
              将 <code>SKILL.md</code> 放入项目根目录，或在 <code>.cursorrules</code> 中引用该规范。在 Composer 对话中输入 <code>@SKILL.md</code> 即可激活扩展生成能力。
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-2">
            <div className="text-sm font-bold text-[var(--foreground)] flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-purple-400" />
              <span>Claude / ChatGPT / Claude Code</span>
            </div>
            <p className="text-xs text-[var(--secondary)]">
              在 Claude Projects 中上传 <code>SKILL.md</code> 作为项目知识库，或在 ChatGPT 自定义指令中贴入，AI 即可精准遵循 MioClip API 规范。
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-2">
            <div className="text-sm font-bold text-[var(--foreground)] flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[var(--doc-highlight)]" />
              <span>Antigravity / Cline / Roo Code</span>
            </div>
            <p className="text-xs text-[var(--secondary)]">
              将文件放入 <code>.skills/</code> 目录，或向 Agent 发送上述 Raw URL，Agent 会自动学习并执行扩展创建与验证。
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-2">
            <div className="text-sm font-bold text-[var(--foreground)] flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-400" />
              <span>MioClip 一键复制安装</span>
            </div>
            <p className="text-xs text-[var(--secondary)]">
              AI 输出 <code># mioclip</code> 代码段后，直接在屏幕上选中该 YAML 文本，MioClip 会自动识别并弹出「安装扩展」气泡，点击即可瞬间安装生效！
            </p>
          </div>
        </div>
      </div>

      {/* Sample Prompts */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2 flex items-center gap-2">
          <Sparkles className="text-[var(--accent)]" size={20} />
          <span>可以直接发给 AI 的常用 Prompt 范例</span>
        </h2>

        <div className="space-y-3">
          {samplePrompts.map((item, idx) => (
            <div key={idx} className="p-4 rounded-xl bg-[var(--well)] border border-[var(--border)] space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[var(--accent)]">{item.title}</span>
                <button
                  onClick={() => copyToClipboard(item.prompt, idx)}
                  className="inline-flex items-center gap-1 text-xs text-[var(--secondary)] hover:text-[var(--foreground)] transition-colors"
                >
                  {copiedPrompt === idx ? <Check size={12} className="text-[var(--secondary)]" /> : <Copy size={12} />}
                  <span>{copiedPrompt === idx ? "已复制" : "复制 Prompt"}</span>
                </button>
              </div>
              <p className="text-xs text-[var(--secondary)] italic font-mono bg-[var(--card)] p-2.5 rounded-lg border border-[var(--border)]/60">
                &ldquo;{item.prompt}&rdquo;
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Nav */}
      <div className="pt-6 border-t border-[var(--border)] flex justify-between items-center text-xs">
        <Link href={getLocalizedHref("/dev/migration")} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--card)] border border-[var(--border)] text-[var(--secondary)] hover:text-[var(--foreground)] font-semibold transition-colors">
          <ArrowLeft size={14} />
          <span>上一页: PopClip 扩展转换器</span>
        </Link>
        <Link href={getLocalizedHref("/dev/generator")} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--action)] hover:bg-[var(--action-hover)] text-[var(--action-text)] font-semibold transition-colors">
          <span>下一页: 在线扩展生成器</span>
          <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  );
}
