"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, Zap, Code, Globe, Terminal, Keyboard, Cpu, Sparkles, CheckCircle2 } from "lucide-react";
import { useI18n } from "@/i18n/LanguageContext";

export default function DevJsApiPage() {
  const { lang, getLocalizedHref } = useI18n();

  if (lang === "en") {
    return (
      <div className="space-y-12 text-[var(--secondary)] leading-relaxed text-sm sm:text-base">
        {/* Header */}
        <div>
          <div className="text-xs font-bold text-[var(--secondary)] uppercase tracking-wider mb-2">Developer Reference / JavaScript Runtime</div>
          <h1 className="text-3xl font-extrabold text-[var(--foreground)] mb-3">JavaScript API Reference Manual</h1>
          <p className="text-[var(--secondary)]">
            MioClip features a high-performance QuickJS engine statically embedded with Rust (fully supporting modern ES2020 syntax). This manual documents all global host objects, built-in functions, configuration parameters, and real-world code examples.
          </p>
        </div>

        {/* Runtime Features Badge */}
        <div className="p-4 rounded-xl bg-[var(--well)] border border-[var(--border)] text-xs sm:text-sm text-[var(--secondary)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2 font-bold text-[var(--secondary)]">
            <Zap size={18} />
            <span>QuickJS Performance: Sub-millisecond cold start · Zero external dependencies · Native cross-platform</span>
          </div>
          <span className="text-[11px] px-2.5 py-1 rounded-full bg-[var(--doc-highlight-soft)] text-[var(--doc-highlight)] font-mono font-semibold">
            ES2020 Full Standard
          </span>
        </div>

        {/* 1. Global Host Objects */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2 flex items-center gap-2">
            <Code className="text-[var(--accent)]" size={20} />
            <span>1. Global Host Objects</span>
          </h2>
          <p className="text-xs sm:text-sm text-[var(--secondary)]">
            When executing JavaScript actions, MioClip automatically injects global namespaces, supporting both <code className="text-[var(--doc-highlight)] font-bold">mioclip</code> and <code className="text-[var(--accent)] font-bold">popclip</code> as bidirectional equivalent aliases:
          </p>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-[var(--border)] text-[var(--secondary)]">
                  <th className="py-2.5 px-3">Property / Method</th>
                  <th className="py-2.5 px-3">Type</th>
                  <th className="py-2.5 px-3">Description</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)] text-[var(--secondary)]">
                <tr>
                  <td className="py-3 px-3 font-mono text-[var(--doc-highlight)] font-bold">mioclip.input</td>
                  <td className="py-3 px-3 font-mono text-[var(--secondary)]">Object</td>
                  <td className="py-3 px-3">Object containing the currently selected text and regex extractions.</td>
                </tr>
                <tr>
                  <td className="py-3 px-3 font-mono text-[var(--doc-highlight)] font-bold">mioclip.options</td>
                  <td className="py-3 px-3 font-mono text-[var(--secondary)]">Object</td>
                  <td className="py-3 px-3">Key-value dictionary of user preferences configured for this extension (<code>number</code>/<code>integer</code>/<code>range</code> passed as JS <code>number</code>; <code>list</code> stored as JSON string).</td>
                </tr>
                <tr>
                  <td className="py-3 px-3 font-mono text-[var(--doc-highlight)] font-bold">mioclip.item</td>
                  <td className="py-3 px-3 font-mono text-[var(--secondary)]">Object | null</td>
                  <td className="py-3 px-3">Clicked list item object with normalized native field types for actions expanded via <code>from option</code>.</td>
                </tr>
                <tr>
                  <td className="py-3 px-3 font-mono text-[var(--doc-highlight)] font-bold">mioclip.copy(text) / copyText(text)</td>
                  <td className="py-3 px-3 font-mono text-[var(--ink-secondary)]">Function</td>
                  <td className="py-3 px-3">Writes the specified string to the system clipboard.</td>
                </tr>
                <tr>
                  <td className="py-3 px-3 font-mono text-[var(--doc-highlight)] font-bold">mioclip.paste(text?) / pasteText(text?)</td>
                  <td className="py-3 px-3 font-mono text-[var(--ink-secondary)]">Function</td>
                  <td className="py-3 px-3">Simulates <code>Ctrl+V</code> (Windows/Linux) or <code>⌘V</code> (macOS) to paste into current focus (or writes text first if provided).</td>
                </tr>
                <tr>
                  <td className="py-3 px-3 font-mono text-[var(--doc-highlight)] font-bold">mioclip.readClipboard()</td>
                  <td className="py-3 px-3 font-mono text-[var(--ink-secondary)]">Function</td>
                  <td className="py-3 px-3">Reads and returns current plain text from the system clipboard.</td>
                </tr>
                <tr>
                  <td className="py-3 px-3 font-mono text-[var(--doc-highlight)] font-bold">mioclip.openUrl(url)</td>
                  <td className="py-3 px-3 font-mono text-[var(--ink-secondary)]">Function</td>
                  <td className="py-3 px-3">Opens the specified URL in the default system browser.</td>
                </tr>
                <tr>
                  <td className="py-3 px-3 font-mono text-[var(--doc-highlight)] font-bold">mioclip.openPath(path, opts?)</td>
                  <td className="py-3 px-3 font-mono text-[var(--ink-secondary)]">Function</td>
                  <td className="py-3 px-3"><strong>v0.4.0+</strong> — Opens a local file with its default app; pass <code>&#123; reveal: true &#125;</code> to open a folder or highlight a file in Explorer/Finder.</td>
                </tr>
                <tr>
                  <td className="py-3 px-3 font-mono text-[var(--doc-highlight)] font-bold">mioclip.showImage(src, opts?)</td>
                  <td className="py-3 px-3 font-mono text-[var(--ink-secondary)]">Function</td>
                  <td className="py-3 px-3"><strong>v0.4.0+/v0.6.0</strong> — Displays an inline <code>&lt;svg&gt;</code>, <code>data:image/...</code> (PNG/JPEG/WebP/GIF), or local image file (≤ 4096×4096) in a native preview bubble with 1-click copy (preserves GIF animation). <code>opts</code>: <code>&#123; caption?, width?, height?, window? &#125;</code>.</td>
                </tr>
                <tr>
                  <td className="py-3 px-3 font-mono text-[var(--doc-highlight)] font-bold">mioclip.showText(text, opts?)</td>
                  <td className="py-3 px-3 font-mono text-[var(--ink-secondary)]">Function</td>
                  <td className="py-3 px-3"><strong>v0.5.0+/v0.6.0</strong> — Renders lightweight Markdown with scrolling in a floating bubble, centered large card (<code>style: &quot;large&quot;</code>), or preview (<code>preview: true</code>). Pass unified <code>window: &#123; movable?, resizable?, closeOnBlur?, alwaysOnTop?, rememberPosition?, showCopy?, showPin?, showSettings? &#125;</code>.</td>
                </tr>
                <tr>
                  <td className="py-3 px-3 font-mono text-[var(--doc-highlight)] font-bold">mioclip.showDiff(original, modified, opts?)</td>
                  <td className="py-3 px-3 font-mono text-[var(--ink-secondary)]">Function</td>
                  <td className="py-3 px-3"><strong>v0.9.0+</strong> — Native Inline / Split / Result Diff bubble with streaming <code>patchUI</code> updates, Copy Result, and Paste Replace. Omit <code>opts.mode</code> to inherit the user&apos;s last Inline/Split view for the current app session.</td>
                </tr>
                <tr>
                  <td className="py-3 px-3 font-mono text-[var(--doc-highlight)] font-bold">mioclip.showUI / patchUI / toast / pushUI / popUI / closeUI / notifyUI</td>
                  <td className="py-3 px-3 font-mono text-[var(--ink-secondary)]">Function</td>
                  <td className="py-3 px-3"><strong>v0.6.0+/v0.9.0</strong> — Declarative UI Engine (21 primitives incl. <code>diff</code>, <code>slider</code>, <code>contextMenu</code>, <code>on.fileDrop</code>, doc <code>on.paste</code>, 16 atomic <code>UiOp</code>s, <code>ViewStack</code>, <code>setUIState</code>, <code>hostNotify</code>). Standalone <code>toast(msg, &quot;loading&quot;)</code> reuses the native floating pill when no UI card is open. See the dedicated <Link href={getLocalizedHref("/dev/ui-extensions")} className="underline text-[var(--accent)]">UI Extensions Guide</Link>.</td>
                </tr>
                <tr>
                  <td className="py-3 px-3 font-mono text-[var(--doc-highlight)] font-bold">mioclip.dialog.&#123;openFile, openFolder, saveFile&#125;</td>
                  <td className="py-3 px-3 font-mono text-[var(--ink-secondary)]">Async</td>
                  <td className="py-3 px-3"><strong>v0.6.0+</strong> — Native cross-platform file/folder pickers returning a <code>Promise</code> (single-flight guard, pauses timeout up to 30 min, disabled in <code>populate</code>/<code>populateCommand</code>).</td>
                </tr>
                <tr>
                  <td className="py-3 px-3 font-mono text-[var(--doc-highlight)] font-bold">mioclip.download / downloadAll / fetchAll</td>
                  <td className="py-3 px-3 font-mono text-[var(--ink-secondary)]">Async / Sync</td>
                  <td className="py-3 px-3"><strong>v0.6.0+/v0.7.0</strong> — Async binary downloads (<strong>v0.7.0+</strong>: ≤ 64 MiB, <code>useMirror</code>, <code>threads</code> 1..8, throttled <code>onProgress</code> 150ms, plus <code>mioclip.net.resolveMirrorUrls</code>; <code>downloadAll</code> ≤ 32 tasks) and parallel HTTP <code>fetchAll</code> (≤ 16 requests, 2 MiB each).</td>
                </tr>
                <tr>
                  <td className="py-3 px-3 font-mono text-[var(--doc-highlight)] font-bold">mioclip.clipboard.&#123;readImage, writeImage, readFiles, writeFiles&#125; / triggerActions</td>
                  <td className="py-3 px-3 font-mono text-[var(--ink-secondary)]">Function</td>
                  <td className="py-3 px-3"><strong>v0.6.0+/v0.7.0</strong> — <code>writeImage(path)</code> copies a local image to clipboard; <code>readImage()</code> saves the clipboard image as a deduplicated PNG in <code>&lt;cacheDir&gt;/clipboard/</code>; <strong>v0.7.0+</strong> <code>readFiles()</code>/<code>writeFiles(paths)</code> handle file lists (<code>CF_HDROP</code> / <code>public.file-url</code>); <code>triggerActions(text)</code> opens the selection bar.</td>
                </tr>
                <tr>
                  <td className="py-3 px-3 font-mono text-[var(--doc-highlight)] font-bold">mioclip.extensions.&#123;list, invoke, call&#125;</td>
                  <td className="py-3 px-3 font-mono text-[var(--ink-secondary)]">Sync / Async</td>
                  <td className="py-3 px-3"><strong>v0.7.0+</strong> — Capability discovery &amp; loose-coupled cross-extension invocation. <code>list(&#123; provides? &#125;)</code> returns enabled extensions (incl. <code>version</code> &amp; <code>provides</code>); <code>invoke(id, &#123; service, payload &#125;)</code> opens target UI/bubble; <code>await call(id, &#123; service, payload, timeout? &#125;)</code> returns <code>&#123; ok, data?, reason?, error? &#125;</code>.</td>
                </tr>
                <tr>
                  <td className="py-3 px-3 font-mono text-[var(--doc-highlight)] font-bold">mioclip.screen.captureRegion / ocr.recognize</td>
                  <td className="py-3 px-3 font-mono text-[var(--ink-secondary)]">Async</td>
                  <td className="py-3 px-3"><strong>v0.7.0+</strong> — Interactive region screenshot capture (returns <code>&#123; path, width, height, bytes &#125; | null</code>) and native offline OS OCR (Windows WinRT w/ dark-mode inversion / macOS 13+ Apple Vision, returning <code>&#123; text, lines, language &#125;</code>).</td>
                </tr>
                <tr>
                  <td className="py-3 px-3 font-mono text-[var(--doc-highlight)] font-bold">mioclip.audio.&#123;play, playBase64, speak, stop, isPlaying&#125;</td>
                  <td className="py-3 px-3 font-mono text-[var(--ink-secondary)]">Function</td>
                  <td className="py-3 px-3"><strong>v0.7.0+</strong> — Cross-platform audio playback &amp; OS TTS: local files (never deleted), <code>http(s)</code> URLs, base64/data-URI clips (≤ 16 MiB), and offline OS <code>speak(text, &#123; lang? &#125;)</code>.</td>
                </tr>
                <tr>
                  <td className="py-3 px-3 font-mono text-[var(--doc-highlight)] font-bold">mioclip.net.wsConnect(url, opts?)</td>
                  <td className="py-3 px-3 font-mono text-[var(--ink-secondary)]">Async</td>
                  <td className="py-3 px-3"><strong>v0.7.0+</strong> — Native WebSocket client (<code>ws://</code> / <code>wss://</code> via <code>tungstenite</code> + <code>rustls</code> platform verifier) returning <code>&#123; id, closed, send, sendBase64, recv, close &#125;</code> (auto Ping/Pong, ≤ 8 conns, ≤ 16 MiB/msg, auto cleanup on exit).</td>
                </tr>
                <tr>
                  <td className="py-3 px-3 font-mono text-[var(--doc-highlight)] font-bold">mioclip.text.segment / pinyinFilter</td>
                  <td className="py-3 px-3 font-mono text-[var(--ink-secondary)]">Function</td>
                  <td className="py-3 px-3"><strong>v0.7.0+/v0.8.0</strong> — OS-native text segmentation (<code>WordsSegmenter</code> / <code>CFStringTokenizer</code> / grapheme splitter, <code>isWordLike</code>) plus <strong>v0.8.0+</strong> <code>pinyinFilter(items, query)</code> returning matching indices for Simplified/Traditional Chinese pinyin &amp; initials.</td>
                </tr>
                <tr>
                  <td className="py-3 px-3 font-mono text-[var(--doc-highlight)] font-bold">mioclip.image.&#123;info, process, scanCodes&#125;</td>
                  <td className="py-3 px-3 font-mono text-[var(--secondary)]">Object</td>
                  <td className="py-3 px-3"><strong>v0.8.0+</strong> — Local image metadata/transform (crop, rotate, flip, resize, grayscale, PNG/JPEG/WebP/GIF) and pure-Rust offline QR &amp; 1D barcode scanner (<code>QR_CODE</code>, <code>CODE_128</code>, <code>EAN_13</code>, <code>EAN_8</code>, <code>UPC_A</code>, <code>CODE_39</code>; alpha-on-white, inverted, 90° rotation).</td>
                </tr>
                <tr>
                  <td className="py-3 px-3 font-mono text-[var(--doc-highlight)] font-bold">mioclip.archive / mioclip.crypto</td>
                  <td className="py-3 px-3 font-mono text-[var(--secondary)]">Object</td>
                  <td className="py-3 px-3"><strong>v0.7.0+/v0.8.0</strong> — Native ZIP <code>archive.&#123;zip, unzip, list&#125;</code> and <code>crypto.&#123;hash, hashFile, hmac, uuid, randomBytes&#125;</code> (<code>md5</code>/<code>sha1</code>/<code>sha256</code>/<code>sha512</code>; <strong>v0.8.0+</strong> streaming <code>hashFile(algoOrAlgos, path, enc?)</code> uses 256 KiB RAM, ≤ 8 GiB, 60s cap, single-pass array support).</td>
                </tr>
                <tr>
                  <td className="py-3 px-3 font-mono text-[var(--doc-highlight)] font-bold">mioclip.notify(titleOrOpts, body?)</td>
                  <td className="py-3 px-3 font-mono text-[var(--ink-secondary)]">Function</td>
                  <td className="py-3 px-3"><strong>v0.6.0+</strong> — Non-blocking cross-platform OS notification (alias <code>popclip.notify</code>; max 5 per 5s; title ≤ 128, body ≤ 512; WinRT Toast / macOS <code>osascript</code> / Linux <code>notify-send</code>).</td>
                </tr>
                <tr>
                  <td className="py-3 px-3 font-mono text-[var(--doc-highlight)] font-bold">mioclip.context</td>
                  <td className="py-3 px-3 font-mono text-[var(--secondary)]">Object</td>
                  <td className="py-3 px-3"><code>&#123; appName, appIdentifier, process, platform, language, theme, appVersion, extensionDir, dataDir, cacheDir, homeDir, desktopDir, downloadsDir, tempDir, canPaste, canCut, hasFormatting &#125;</code> (<strong>v0.8.0+</strong> adds reactive <code>theme</code> &amp; OS dirs). Lazy <code>dataDir</code> / <code>cacheDir</code> have 200 MiB quotas each.</td>
                </tr>
                <tr>
                  <td className="py-3 px-3 font-mono text-[var(--doc-highlight)] font-bold">mioclip.fs</td>
                  <td className="py-3 px-3 font-mono text-[var(--secondary)]">Object</td>
                  <td className="py-3 px-3"><strong>v0.4.0+/v0.6.0/v0.7.0/v0.8.0</strong> — Cross-platform file helpers (text ≤ 4 MiB, Base64 binary ≤ 8 MiB, atomic writes, <code>~</code>/env expansion): <code>exists</code>, <code>readText</code>, <code>writeText</code>, <code>appendText</code>, <code>readBase64</code>, <code>writeBase64</code>, <code>remove</code> (confined to <code>dataDir</code>/<code>cacheDir</code>), <code>stat</code>, <code>copyFile</code>, plus <strong>v0.8.0+</strong> recursive <code>readDir(path, opts?)</code>, <code>mkdir</code>, <code>rename</code>, and Recycle Bin <code>trash</code>.</td>
                </tr>
                <tr>
                  <td className="py-3 px-3 font-mono text-[var(--doc-highlight)] font-bold">mioclip.storage / .sync / .secret</td>
                  <td className="py-3 px-3 font-mono text-[var(--secondary)]">Object</td>
                  <td className="py-3 px-3"><strong>v0.4.0+/v0.6.0</strong> — Three isolated KV stores (≤ 256 keys / 256 KiB): local <code>storage</code> (TTL), cloud-synced <code>storage.sync</code>, and OS-encrypted <code>storage.secret</code>. All provide <code>get(k?)</code>, <code>set</code>, <code>remove</code>, <code>clear</code>, <code>keys</code>.</td>
                </tr>
                <tr>
                  <td className="py-3 px-3 font-mono text-[var(--doc-highlight)] font-bold">mioclip.showSuccess(msg?)</td>
                  <td className="py-3 px-3 font-mono text-[var(--ink-secondary)]">Function</td>
                  <td className="py-3 px-3">Displays a confirmation capsule (with an optional custom message).</td>
                </tr>
                <tr>
                  <td className="py-3 px-3 font-mono text-[var(--doc-highlight)] font-bold">mioclip.showFailure(msg?)</td>
                  <td className="py-3 px-3 font-mono text-[var(--ink-secondary)]">Function</td>
                  <td className="py-3 px-3">Bare call shows a red &quot;Failed&quot; pill; passing a message displays a red error bubble without touching the clipboard.</td>
                </tr>
                <tr>
                  <td className="py-3 px-3 font-mono text-[var(--doc-highlight)] font-bold">mioclip.showSettings()</td>
                  <td className="py-3 px-3 font-mono text-[var(--ink-secondary)]">Function</td>
                  <td className="py-3 px-3">Opens this extension&apos;s settings dialog inside MioClip.</td>
                </tr>
                <tr>
                  <td className="py-3 px-3 font-mono text-[var(--doc-highlight)] font-bold">mioclip.openHtml(html)</td>
                  <td className="py-3 px-3 font-mono text-[var(--ink-secondary)]">Function</td>
                  <td className="py-3 px-3">Writes a self-contained HTML preview (≤ 512 KB, auto-pruned temp folder) and opens it in the default browser.</td>
                </tr>
                <tr>
                  <td className="py-3 px-3 font-mono text-[var(--doc-highlight)] font-bold">mioclip.input.html / markdown</td>
                  <td className="py-3 px-3 font-mono text-[var(--secondary)]">string</td>
                  <td className="py-3 px-3">Rich <code>CF_HTML</code> capture and Markdown conversion (incl. GFM tables) when <code>capture html: true</code>.</td>
                </tr>
                <tr>
                  <td className="py-3 px-3 font-mono text-[var(--doc-highlight)] font-bold">XMLHttpRequest</td>
                  <td className="py-3 px-3 font-mono text-[var(--secondary)]">Class</td>
                  <td className="py-3 px-3">Global XHR compatibility shim backed by <code>mioclip.fetch</code>; clicking the toolbar spinner cancels running scripts cooperatively.</td>
                </tr>
                <tr>
                  <td className="py-3 px-3 font-mono text-[var(--doc-highlight)] font-bold">mioclip.pressKey(combo)</td>
                  <td className="py-3 px-3 font-mono text-[var(--ink-secondary)]">Function</td>
                  <td className="py-3 px-3">Simulates hardware keyboard shortcuts (e.g. <code>&quot;ctrl c&quot;</code>).</td>
                </tr>
                <tr>
                  <td className="py-3 px-3 font-mono text-[var(--doc-highlight)] font-bold">mioclip.run(cmd, args?, opts?)</td>
                  <td className="py-3 px-3 font-mono text-[var(--ink-secondary)]">Function</td>
                  <td className="py-3 px-3">Synchronously runs a local executable CLI tool and returns <code>&#123; stdout, stderr, code &#125;</code>.</td>
                </tr>
                <tr>
                  <td className="py-3 px-3 font-mono text-[var(--doc-highlight)] font-bold">mioclip.spawn(cmd, args?, opts?)</td>
                  <td className="py-3 px-3 font-mono text-[var(--ink-secondary)]">Function</td>
                  <td className="py-3 px-3">Detaches and launches a desktop GUI app or CLI tool without blocking, returning <code>&#123; ok, pid, error &#125;</code> (Windows foreground handoff; macOS auto-wraps <code>.app</code> via <code>open -a</code>).</td>
                </tr>
                <tr>
                  <td className="py-3 px-3 font-mono text-[var(--doc-highlight)] font-bold">mioclip.fetch(url, opts)</td>
                  <td className="py-3 px-3 font-mono text-[var(--ink-secondary)]">Function</td>
                  <td className="py-3 px-3">Performs async HTTP/HTTPS requests with custom timeout, body, and <strong>v0.4.0+</strong> streaming <code>onChunk</code> callback support.</td>
                </tr>
                <tr>
                  <td className="py-3 px-3 font-mono text-[var(--doc-highlight)] font-bold">mioclip.process</td>
                  <td className="py-3 px-3 font-mono text-[var(--secondary)]">string</td>
                  <td className="py-3 px-3">Process name of the active foreground window (e.g. <code>&quot;chrome.exe&quot;</code>).</td>
                </tr>
                <tr>
                  <td className="py-3 px-3 font-mono text-[var(--doc-highlight)] font-bold">mioclip.actionIdentifier</td>
                  <td className="py-3 px-3 font-mono text-[var(--secondary)]">string</td>
                  <td className="py-3 px-3">Identifier of the specific action clicked.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* 2. mioclip.input */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2 flex items-center gap-2">
            <Sparkles className="text-[var(--secondary)]" size={20} />
            <span>2. Selection Input (mioclip.input)</span>
          </h2>
          <div className="p-5 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-3">
            <ul className="space-y-2 text-xs sm:text-sm">
              <li><code className="text-[var(--doc-highlight)] font-mono font-bold">mioclip.input.text</code>: Currently selected text (or regex-matched substring if regex is specified).</li>
              <li><code className="text-[var(--doc-highlight)] font-mono font-bold">mioclip.input.matched</code>: Equivalent alias for <code>text</code>.</li>
              <li><code className="text-[var(--doc-highlight)] font-mono font-bold">mioclip.input.fullText</code>: Full raw selected string before regex extraction.</li>
            </ul>
            <div className="p-3.5 rounded-lg bg-[var(--well)] font-mono text-xs text-[var(--doc-highlight)]">
              <pre>{`// Example: Get selected text and convert to uppercase
const text = mioclip.input.text;
return text.toUpperCase();`}</pre>
            </div>
          </div>
        </div>

        {/* 3. mioclip.options & mioclip.item */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2 flex items-center gap-2">
            <Cpu className="text-purple-400" size={20} />
            <span>3. Extension Parameters &amp; Dynamic List Item (mioclip.options / mioclip.item)</span>
          </h2>
          <p className="text-xs sm:text-sm text-[var(--secondary)]">
            User preferences declared in <code>options</code> are populated in <code>mioclip.options</code> (<code>boolean</code> as native booleans, <code>number</code>/<code>integer</code>/<code>range</code> as native JS numbers, <code>list</code> as a JSON array string). For actions using <code>from option</code>, the clicked item is also injected directly as <code>mioclip.item</code> with normalized native field types:
          </p>
          <div className="p-5 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-3">
            <div className="p-3.5 rounded-lg bg-[var(--well)] font-mono text-xs text-purple-200">
              <pre>{`// Read configured options (number/boolean/string)
const port = mioclip.options.port || 50020;
const delay = mioclip.options.delay_ms ?? 300;

// In a \`from option\` action, read the clicked list item directly
const tpl = String((mioclip.item && mioclip.item.content) || "");
return tpl.replace("{{date}}", new Date().toISOString().slice(0, 10));`}</pre>
            </div>
          </div>
        </div>

        {/* 4. mioclip.pressKey */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2 flex items-center gap-2">
            <Keyboard className="text-[var(--ink-secondary)]" size={20} />
            <span>4. Keyboard Simulation (mioclip.pressKey)</span>
          </h2>
          <p className="text-xs sm:text-sm text-[var(--secondary)]">
            Dispatches hardware-level keystrokes to the focused window. Returns <code>true</code> on success.
          </p>

          <div className="p-5 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-4">
            <div className="font-mono text-xs text-[var(--ink-secondary)]">
              <strong>Signature:</strong> <code>mioclip.pressKey(combo: string): boolean</code>
            </div>

            <div className="space-y-2">
              <h4 className="font-bold text-[var(--foreground)] text-xs uppercase tracking-wider">Supported Key Combos:</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono">
                <div className="p-2.5 rounded bg-[var(--well)] border border-[var(--border)] text-[var(--foreground)]">
                  <span className="text-[var(--ink-secondary)]">&quot;ctrl c&quot;</span> <span className="text-[var(--secondary)]">// Copy</span>
                </div>
                <div className="p-2.5 rounded bg-[var(--well)] border border-[var(--border)] text-[var(--foreground)]">
                  <span className="text-[var(--ink-secondary)]">&quot;ctrl v&quot;</span> <span className="text-[var(--secondary)]">// Paste</span>
                </div>
                <div className="p-2.5 rounded bg-[var(--well)] border border-[var(--border)] text-[var(--foreground)]">
                  <span className="text-[var(--ink-secondary)]">&quot;ctrl shift f&quot;</span> <span className="text-[var(--secondary)]">// Global Search</span>
                </div>
                <div className="p-2.5 rounded bg-[var(--well)] border border-[var(--border)] text-[var(--foreground)]">
                  <span className="text-[var(--ink-secondary)]">&quot;alt f4&quot;</span> <span className="text-[var(--secondary)]">// Close Window</span>
                </div>
                <div className="p-2.5 rounded bg-[var(--well)] border border-[var(--border)] text-[var(--foreground)]">
                  <span className="text-[var(--ink-secondary)]">&quot;enter&quot; / &quot;escape&quot;</span> <span className="text-[var(--secondary)]">// Enter / Esc</span>
                </div>
                <div className="p-2.5 rounded bg-[var(--well)] border border-[var(--border)] text-[var(--foreground)]">
                  <span className="text-[var(--ink-secondary)]">&quot;wait 50&quot;</span> <span className="text-[var(--secondary)]">// 50ms pause</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 5. mioclip.run & mioclip.spawn */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2 flex items-center gap-2">
            <Terminal className="text-[var(--secondary)]" size={20} />
            <span>5. Native Commands &amp; Detached App Launch (mioclip.run / mioclip.spawn)</span>
          </h2>
          <p className="text-xs sm:text-sm text-[var(--secondary)]">
            Use <code>mioclip.run</code> when you need to wait for a CLI command and capture <code>stdout</code>/<code>stderr</code>. Use <code>mioclip.spawn</code> when launching desktop GUI apps or background tools so the script finishes immediately and grants Windows foreground focus (<code>AllowSetForegroundWindow(ASFW_ANY)</code>) on the very first click.
          </p>

          <div className="p-5 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-4">
            <div className="font-mono text-xs text-[var(--doc-highlight)]">
              <strong>mioclip.run:</strong> <code>mioclip.run(command: string, args?: string[], options?: &#123; showWindow?: boolean, hideWindow?: boolean, stdin?: string &#125;): &#123; stdout: string, stderr: string, code: number &#125;</code>
            </div>

            <div className="p-3.5 rounded-lg bg-[var(--well)] font-mono text-xs text-[var(--doc-highlight)]">
              <pre>{`// Example: Run git status and capture output (console hidden by default on Windows)
const res = mioclip.run("git", ["status", "--short"], { showWindow: false });
if (res.code !== 0) {
  return "Git error: " + res.stderr;
}
return res.stdout.trim() || "Working tree clean";`}</pre>
            </div>

            <div className="font-mono text-xs text-[var(--doc-highlight)] pt-2 border-t border-[var(--border)]">
              <strong>mioclip.spawn:</strong> <code>mioclip.spawn(command: string, args?: string[], options?: &#123; showWindow?: boolean, hideWindow?: boolean, stdin?: string &#125;): &#123; ok: boolean, pid: number, error: string &#125;</code>
            </div>

            <div className="p-3.5 rounded-lg bg-[var(--well)] font-mono text-xs text-[var(--doc-highlight)]">
              <pre>{`// Example: Launch a single-instance desktop translator with foreground handoff
const exe = (mioclip.options.exe_path || "").trim();
const proc = mioclip.spawn(exe, ["--action", "selection-text", mioclip.input.text]);
if (!proc.ok) {
  mioclip.showFailure(\`Launch failed: \${proc.error}\`);
}`}</pre>
            </div>
          </div>
        </div>

        {/* 6. mioclip.fetch */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2 flex items-center gap-2">
            <Globe className="text-[var(--accent)]" size={20} />
            <span>6. HTTP Network Requests (mioclip.fetch)</span>
          </h2>
          <p className="text-xs sm:text-sm text-[var(--secondary)]">
            Perform async HTTP/HTTPS requests to local daemon APIs (e.g. STranslate on port 50020, Pot Desktop on port 60828) or remote web endpoints.
          </p>

          <div className="p-5 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-4">
            <div className="font-mono text-xs text-[var(--accent)]">
              <strong>Signature:</strong>
              <pre className="mt-1 p-2.5 rounded bg-[var(--well)] text-[var(--accent)]">{`mioclip.fetch(url: string, options?: {
  method?: "GET" | "POST" | "PUT" | "DELETE" | "HEAD",
  headers?: Record<string, string>,
  body?: string,
  responseType?: "text" | "base64", // v0.7.0+ binary response encoded as base64 (<= 16 MiB)
  bodyFile?: string,    // v0.6.0+ stream raw file bytes directly from disk (<= 20 MiB)
  multipart?: Array<    // v0.6.0+ RFC 7578 multipart/form-data streamed from disk (<= 20 MiB)
    | { name: string; value: string }
    | { name: string; filePath: string; filename?: string; contentType?: string }
  >,
  timeout?: number,     // Connect + headers timeout in ms (default: 15000, max: 60000)
  idleTimeout?: number, // v0.5.0+ per-chunk silence timeout for streams (default: 10000, max: 45000)
  onChunk?: (chunk: string) => boolean | void  // v0.4.0+ SSE streaming; return false to abort
}): {
  status: number,
  statusText: string,
  ok: boolean,
  data: string,
  text(): string,
  json(): any
}`}</pre>
            </div>

            <div className="p-3.5 rounded-lg bg-[var(--well)] font-mono text-xs text-[var(--accent)] space-y-3">
              <div>
                <span className="text-[var(--secondary)]">// Example A: Call Pot Desktop Local API</span>
                <pre>{`const text = mioclip.input.text.trim();
const port = mioclip.options.port || "60828";
const res = await mioclip.fetch(\`http://127.0.0.1:\${port}/api/translate\`, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ text }),
  timeout: 5000
});
if (res.ok) {
  return res.json().result || "No translation";
}`}</pre>
              </div>
              <div>
                <span className="text-[var(--secondary)]">// Example B: v0.4.0+ Streaming AI (onChunk + preview bubble)</span>
                <pre>{`let buf = "", acc = "";
await mioclip.fetch(\`\${baseUrl}/chat/completions\`, {
  method: "POST",
  headers: { "Content-Type": "application/json", Authorization: \`Bearer \${apiKey}\` },
  body: JSON.stringify({ model, stream: true, messages }),
  timeout: 60000,
  onChunk: (chunk) => {
    buf += chunk;
    const lines = buf.split(/\\r?\\n/);
    buf = lines.pop() || "";
    for (const line of lines) {
      if (!line.startsWith("data:")) continue;
      const p = line.slice(5).trim();
      if (!p || p === "[DONE]") continue;
      const d = JSON.parse(p)?.choices?.[0]?.delta?.content;
      if (d) { acc += d; mioclip.showText(acc, { preview: true }); }
    }
  }
});`}</pre>
              </div>
              <div>
                <span className="text-[var(--secondary)]">// Example C: v0.4.0+ Native image preview &amp; local path opener</span>
                <pre>{`mioclip.showImage("<svg viewBox='0 0 100 100'>...</svg>", { caption: "QR", width: 260 });
mioclip.openPath(mioclip.input.text, { reveal: true });`}</pre>
              </div>
              <div>
                <span className="text-[var(--secondary)]">// Example D: v0.6.0+ Clipboard image → disk-streamed multipart upload → OS notification</span>
                <pre>{`const img = mioclip.clipboard.readImage();
if (img) {
  await mioclip.fetch("https://api.example.com/upload", {
    method: "POST",
    multipart: [
      { name: "source", value: "mioclip" },
      { name: "file", filePath: img.path, filename: "clip.png", contentType: "image/png" }
    ]
  });
  mioclip.notify("Upload complete", \`\${img.width}x\${img.height}\`);
}`}</pre>
              </div>
              <div>
                <span className="text-[var(--secondary)]">// Example E: v0.7.0+ Cross-extension call, base64 TTS audio &amp; WebSocket client</span>
                <pre>{`const translators = mioclip.extensions.list({ provides: "translate.text" });
if (translators.length) {
  const tr = await mioclip.extensions.call(translators[0].id, {
    service: "translate.text", payload: { text: mioclip.input.text, to: "zh-CN" }
  });
  if (tr.ok) mioclip.showText(String(tr.data.text || tr.data));
}

const audioRes = await mioclip.fetch("https://api.openai.com/v1/audio/speech", {
  method: "POST", responseType: "base64",
  headers: { "Content-Type": "application/json", Authorization: \`Bearer \${apiKey}\` },
  body: JSON.stringify({ model: "gpt-4o-mini-tts", voice: "alloy", input: "Hello MioClip" })
});
if (audioRes.ok) mioclip.audio.playBase64(audioRes.text(), "mp3");

const ws = await mioclip.net.wsConnect("wss://example.com/stream", { headers: { Origin: "https://example.com" } });
ws.send("ping");
const msg = await ws.recv(5000);
ws.close();`}</pre>
              </div>
            </div>
          </div>
        </div>

        {/* 7. Sleep & Built-in Globals */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2 flex items-center gap-2">
            <CheckCircle2 className="text-[var(--secondary)]" size={20} />
            <span>7. Standard Built-in JavaScript Globals</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1.5">
              <div className="font-bold text-[var(--foreground)] flex items-center gap-1.5">
                <span className="text-[var(--secondary)]">●</span> JSON Parsing
              </div>
              <code className="text-[var(--secondary)] font-mono block">JSON.parse(str)</code>
              <code className="text-[var(--secondary)] font-mono block">JSON.stringify(obj, null, 2)</code>
            </div>

            <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1.5">
              <div className="font-bold text-[var(--foreground)] flex items-center gap-1.5">
                <span className="text-[var(--accent)]">●</span> Regular Expressions (RegExp)
              </div>
              <code className="text-[var(--secondary)] font-mono block">/^[a-z0-9_-]+$/i.test(text)</code>
              <code className="text-[var(--secondary)] font-mono block">text.replace(/pattern/g, fn)</code>
            </div>

            <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1.5">
              <div className="font-bold text-[var(--foreground)] flex items-center gap-1.5">
                <span className="text-[var(--ink-secondary)]">●</span> URL Encoding & Base64
              </div>
              <code className="text-[var(--secondary)] font-mono block">encodeURIComponent(text)</code>
              <code className="text-[var(--secondary)] font-mono block">btoa(str) / atob(str)</code>
            </div>

            <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1.5">
              <div className="font-bold text-[var(--foreground)] flex items-center gap-1.5">
                <span className="text-amber-400">●</span> Sleep &amp; Console
              </div>
              <code className="text-[var(--secondary)] font-mono block">mioclip.sleep(ms) / await sleep(ms)</code>
              <code className="text-[var(--secondary)] font-mono block">console.log(val)</code>
            </div>
          </div>
        </div>

        {/* Bottom Nav */}
        <div className="pt-6 border-t border-[var(--border)] flex justify-between items-center text-xs">
          <Link href={getLocalizedHref("/dev/actions")} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--card)] border border-[var(--border)] text-[var(--secondary)] hover:text-[var(--foreground)] font-semibold transition-colors">
            <ArrowLeft size={14} />
            <span>Prev: Actions</span>
          </Link>
          <Link href={getLocalizedHref("/dev/ui-extensions")} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--action)] hover:bg-[var(--action-hover)] text-[var(--action-text)] font-semibold transition-colors">
            <span>Next: UI Extensions</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-12 text-[var(--secondary)] leading-relaxed text-sm sm:text-base">
      {/* Header */}
      <div>
        <div className="text-xs font-bold text-[var(--secondary)] uppercase tracking-wider mb-2">Developer Reference / JavaScript Runtime</div>
        <h1 className="text-3xl font-extrabold text-[var(--foreground)] mb-3">JavaScript 脚本 API 参考手册</h1>
        <p className="text-[var(--secondary)]">
          MioClip 内置基于 Rust 静态编译的高性能 QuickJS 引擎（完全支持 ES2020 现代语法规范）。本文档详细列出所有全局宿主对象、内置函数、配置参数以及完整实战示例。
        </p>
      </div>

      {/* Runtime Features Badge */}
      <div className="p-4 rounded-xl bg-[var(--well)] border border-[var(--border)] text-xs sm:text-sm text-[var(--secondary)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2 font-bold text-[var(--secondary)]">
          <Zap size={18} />
          <span>QuickJS 极速运行时特性：微秒级冷启动 · 零外部依赖 · 跨平台通用</span>
        </div>
        <span className="text-[11px] px-2.5 py-1 rounded-full bg-[var(--doc-highlight-soft)] text-[var(--doc-highlight)] font-mono font-semibold">
          ES2020 Full Standard
        </span>
      </div>

      {/* 1. Global Host Objects */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2 flex items-center gap-2">
          <Code className="text-[var(--accent)]" size={20} />
          <span>1. 全局宿主对象 (Global Objects)</span>
        </h2>
        <p className="text-xs sm:text-sm text-[var(--secondary)]">
          MioClip 在执行 JavaScript 脚本时会自动注入全局命名空间，支持 <code className="text-[var(--doc-highlight)] font-bold">mioclip</code> 与 <code className="text-[var(--accent)] font-bold">popclip</code> 两个完全等价的全局对象（双向别名完全兼容）：
        </p>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-[var(--border)] text-[var(--secondary)]">
                <th className="py-2.5 px-3">属性 / 方法</th>
                <th className="py-2.5 px-3">类型</th>
                <th className="py-2.5 px-3">描述</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)] text-[var(--secondary)]">
              <tr>
                <td className="py-3 px-3 font-mono text-[var(--doc-highlight)] font-bold">mioclip.input</td>
                <td className="py-3 px-3 font-mono text-[var(--secondary)]">Object</td>
                <td className="py-3 px-3">包含当前用户划词/选区文本的对象。</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-mono text-[var(--doc-highlight)] font-bold">mioclip.options</td>
                <td className="py-3 px-3 font-mono text-[var(--secondary)]">Object</td>
                <td className="py-3 px-3">获取用户在设置页面配置的扩展参数键值对（<code>number</code>/<code>integer</code>/<code>range</code> 为原生 JS <code>number</code>；<code>list</code> 为 JSON 数组字符串）。</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-mono text-[var(--doc-highlight)] font-bold">mioclip.item</td>
                <td className="py-3 px-3 font-mono text-[var(--secondary)]">Object | null</td>
                <td className="py-3 px-3">通过 <code>from option</code> 展开的动态按钮在点击时注入当前条目对象（字段已按 schema 归一化为原生类型）。</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-mono text-[var(--doc-highlight)] font-bold">mioclip.copy(text) / copyText(text)</td>
                <td className="py-3 px-3 font-mono text-[var(--ink-secondary)]">Function</td>
                <td className="py-3 px-3">将指定文本写入系统剪贴板。</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-mono text-[var(--doc-highlight)] font-bold">mioclip.paste(text?) / pasteText(text?)</td>
                <td className="py-3 px-3 font-mono text-[var(--ink-secondary)]">Function</td>
                <td className="py-3 px-3">写入剪贴板并模拟 <code>Ctrl+V</code>（Win/Linux）或 <code>⌘V</code>（macOS）粘贴到当前光标处（不传参使用系统现有内容）。</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-mono text-[var(--doc-highlight)] font-bold">mioclip.readClipboard()</td>
                <td className="py-3 px-3 font-mono text-[var(--ink-secondary)]">Function</td>
                <td className="py-3 px-3">读取当前系统剪贴板中的纯文本内容。</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-mono text-[var(--doc-highlight)] font-bold">mioclip.openUrl(url)</td>
                <td className="py-3 px-3 font-mono text-[var(--ink-secondary)]">Function</td>
                <td className="py-3 px-3">使用系统默认浏览器打开指定 URL。</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-mono text-[var(--doc-highlight)] font-bold">mioclip.openPath(path, opts?)</td>
                <td className="py-3 px-3 font-mono text-[var(--ink-secondary)]">Function</td>
                <td className="py-3 px-3"><strong>v0.4.0+</strong> — 用默认应用打开本地文件；传入 <code>&#123; reveal: true &#125;</code> 时打开目录或在资源管理器/访达中定位文件。</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-mono text-[var(--doc-highlight)] font-bold">mioclip.showImage(src, opts?)</td>
                <td className="py-3 px-3 font-mono text-[var(--ink-secondary)]">Function</td>
                <td className="py-3 px-3"><strong>v0.4.0+/v0.6.0</strong> — 在原生气泡中预览内联 <code>&lt;svg&gt;</code>、<code>data:image/...</code>（PNG/JPEG/WebP/GIF）或本地图片路径（≤ 4096×4096），支持一键复制（保留 GIF 动图）。<code>opts</code>: <code>&#123; caption?, width?, height?, window? &#125;</code>。</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-mono text-[var(--doc-highlight)] font-bold">mioclip.showText(text, opts?)</td>
                <td className="py-3 px-3 font-mono text-[var(--ink-secondary)]">Function</td>
                <td className="py-3 px-3"><strong>v0.5.0+/v0.6.0</strong> — 在工具条旁展示结果气泡（自动支持轻量 Markdown 与长内容滚动）、大字卡片（<code>style: &quot;large&quot;</code>）或预览（<code>preview: true</code>）。统一窗口参数：<code>window: &#123; movable?, resizable?, closeOnBlur?, alwaysOnTop?, rememberPosition?, showCopy?, showPin?, showSettings? &#125;</code>。</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-mono text-[var(--doc-highlight)] font-bold">mioclip.showDiff(original, modified, opts?)</td>
                <td className="py-3 px-3 font-mono text-[var(--ink-secondary)]">Function</td>
                <td className="py-3 px-3"><strong>v0.9.0+</strong> — 弹出原生行内 / 分栏 / 结果 Diff 对比气泡，支持流式 <code>patchUI</code> 更新、复制结果与粘贴替换；省略 <code>opts.mode</code> 时自动沿用本次运行期用户上次选择的行内/分栏视图。</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-mono text-[var(--doc-highlight)] font-bold">mioclip.showUI / patchUI / toast / pushUI / popUI / closeUI / notifyUI</td>
                <td className="py-3 px-3 font-mono text-[var(--ink-secondary)]">Function</td>
                <td className="py-3 px-3"><strong>v0.6.0+/v0.9.0</strong> — 声明式 UI 引擎（21 个原语，含 <code>diff</code>、<code>slider</code>、<code>contextMenu</code>、<code>on.fileDrop</code>、文档级 <code>on.paste</code>、16 种原子 <code>UiOp</code>、<code>ViewStack</code>、<code>setUIState</code>、<code>hostNotify</code>）；无打开窗口时独立 <code>toast(msg, &quot;loading&quot;)</code> 自动复用原生悬浮状态胶囊。详见 <Link href={getLocalizedHref("/dev/ui-extensions")} className="underline text-[var(--accent)]">UI 扩展开发专题</Link>。</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-mono text-[var(--doc-highlight)] font-bold">mioclip.dialog.&#123;openFile, openFolder, saveFile&#125;</td>
                <td className="py-3 px-3 font-mono text-[var(--ink-secondary)]">Async</td>
                <td className="py-3 px-3"><strong>v0.6.0+</strong> — 跨平台原生文件/文件夹选择对话框，返回 <code>Promise</code>（单飞锁、暂停超时至 30 分钟、<code>populate</code>/<code>populateCommand</code> 中禁用）。</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-mono text-[var(--doc-highlight)] font-bold">mioclip.download / downloadAll / fetchAll</td>
                <td className="py-3 px-3 font-mono text-[var(--ink-secondary)]">Async / Sync</td>
                <td className="py-3 px-3"><strong>v0.6.0+/v0.7.0</strong> — 异步二进制下载（<strong>v0.7.0+</strong>：上限 64 MiB、<code>useMirror</code> 镜像回退、<code>threads</code> 1..8 并发分片、<code>onProgress</code> 150ms 节流及 <code>mioclip.net.resolveMirrorUrls</code>；<code>downloadAll</code> 最多 32 任务）及并发 HTTP <code>fetchAll</code>（≤ 16 路，每路 2 MiB）。</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-mono text-[var(--doc-highlight)] font-bold">mioclip.clipboard.&#123;readImage, writeImage, readFiles, writeFiles&#125; / triggerActions</td>
                <td className="py-3 px-3 font-mono text-[var(--ink-secondary)]">Function</td>
                <td className="py-3 px-3"><strong>v0.6.0+/v0.7.0</strong> — <code>writeImage(path)</code> 将本地图片写入剪贴板；<code>readImage()</code> 将剪贴板图片按 SHA-256 去重存至 <code>&lt;cacheDir&gt;/clipboard/</code>；<strong>v0.7.0+</strong> <code>readFiles()</code>/<code>writeFiles(paths)</code> 支持文件列表（<code>CF_HDROP</code> / <code>public.file-url</code>）；<code>triggerActions(text)</code> 唤出划词动作条。</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-mono text-[var(--doc-highlight)] font-bold">mioclip.extensions.&#123;list, invoke, call&#125;</td>
                <td className="py-3 px-3 font-mono text-[var(--ink-secondary)]">Sync / Async</td>
                <td className="py-3 px-3"><strong>v0.7.0+</strong> — 跨扩展能力发现与松耦合调用：<code>list(&#123; provides? &#125;)</code> 返回已启用扩展（含 <code>version</code> 与 <code>provides</code>）；<code>invoke(id, &#123; service, payload &#125;)</code> 打开对方界面/气泡；<code>await call(id, &#123; service, payload, timeout? &#125;)</code> 返回 <code>&#123; ok, data?, reason?, error? &#125;</code>。</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-mono text-[var(--doc-highlight)] font-bold">mioclip.screen.captureRegion / ocr.recognize</td>
                <td className="py-3 px-3 font-mono text-[var(--ink-secondary)]">Async</td>
                <td className="py-3 px-3"><strong>v0.7.0+</strong> — 跨平台交互式区域截图（返回 <code>&#123; path, width, height, bytes &#125; | null</code>）与原生离线系统 OCR（Windows WinRT 含暗色背景反色预处理 / macOS 13+ Apple Vision，返回 <code>&#123; text, lines, language &#125;</code>）。</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-mono text-[var(--doc-highlight)] font-bold">mioclip.audio.&#123;play, playBase64, speak, stop, isPlaying&#125;</td>
                <td className="py-3 px-3 font-mono text-[var(--ink-secondary)]">Function</td>
                <td className="py-3 px-3"><strong>v0.7.0+</strong> — 跨平台音频播放与系统 TTS：支持本地音频文件（不删除原文件）、<code>http(s)</code> 链接、base64/data-URI（上限 16 MiB）及离线系统 <code>speak(text, &#123; lang? &#125;)</code>。</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-mono text-[var(--doc-highlight)] font-bold">mioclip.net.wsConnect(url, opts?)</td>
                <td className="py-3 px-3 font-mono text-[var(--ink-secondary)]">Async</td>
                <td className="py-3 px-3"><strong>v0.7.0+</strong> — 原生 WebSocket 客户端（<code>ws://</code> / <code>wss://</code>，复用 <code>tungstenite</code> + <code>rustls</code> 系统证书校验），返回 <code>&#123; id, closed, send, sendBase64, recv, close &#125;</code>（自动 Ping/Pong、≤ 8 连接、≤ 16 MiB/消息、退出自动清理）。</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-mono text-[var(--doc-highlight)] font-bold">mioclip.text.segment / pinyinFilter</td>
                <td className="py-3 px-3 font-mono text-[var(--ink-secondary)]">Function</td>
                <td className="py-3 px-3"><strong>v0.7.0+/v0.8.0</strong> — OS 原生文本分词（<code>WordsSegmenter</code> / <code>CFStringTokenizer</code> / 字素簇切分，返回 <code>isWordLike</code>），以及 <strong>v0.8.0+</strong> <code>pinyinFilter(items, query)</code> 简繁中文全拼/首字母匹配返回命中下标。</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-mono text-[var(--doc-highlight)] font-bold">mioclip.image.&#123;info, process, scanCodes&#125;</td>
                <td className="py-3 px-3 font-mono text-[var(--secondary)]">Object</td>
                <td className="py-3 px-3"><strong>v0.8.0+</strong> — 本地图像元信息/处理（裁剪、旋转、翻转、缩放、灰度与 PNG/JPEG/WebP/GIF）及纯 Rust 离线二维码/一维条码识别（<code>QR_CODE</code>、<code>CODE_128</code>、<code>EAN_13</code>、<code>EAN_8</code>、<code>UPC_A</code>、<code>CODE_39</code>，支持透明底白合成、反白与 90° 旋转）。</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-mono text-[var(--doc-highlight)] font-bold">mioclip.archive / mioclip.crypto</td>
                <td className="py-3 px-3 font-mono text-[var(--secondary)]">Object</td>
                <td className="py-3 px-3"><strong>v0.7.0+/v0.8.0</strong> — 原生 ZIP <code>archive.&#123;zip, unzip, list&#125;</code> 与 <code>crypto.&#123;hash, hashFile, hmac, uuid, randomBytes&#125;</code>（<code>md5</code>/<code>sha1</code>/<code>sha256</code>/<code>sha512</code>；<strong>v0.8.0+</strong> 流式 <code>hashFile(algoOrAlgos, path, enc?)</code> 固定 256 KiB 内存、≤ 8 GiB、60s 超时且支持数组单遍多算法）。</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-mono text-[var(--doc-highlight)] font-bold">mioclip.context</td>
                <td className="py-3 px-3 font-mono text-[var(--secondary)]">Object</td>
                <td className="py-3 px-3"><code>&#123; appName, appIdentifier, process, platform, language, theme, appVersion, extensionDir, dataDir, cacheDir, homeDir, desktopDir, downloadsDir, tempDir, canPaste, canCut, hasFormatting &#125;</code>（<strong>v0.8.0+</strong> 新增响应式 <code>theme</code> 与常用系统目录）；<code>dataDir</code> / <code>cacheDir</code> 按需懒创建并各限额 200 MiB。</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-mono text-[var(--doc-highlight)] font-bold">mioclip.notify(titleOrOpts, body?)</td>
                <td className="py-3 px-3 font-mono text-[var(--ink-secondary)]">Function</td>
                <td className="py-3 px-3"><strong>v0.6.0+</strong> — 非阻塞跨平台系统通知（别名 <code>popclip.notify</code>，5 秒最多 5 条防刷屏限流，<code>title ≤ 128</code>、<code>body ≤ 512</code>；Windows WinRT Toast / macOS <code>osascript</code> / Linux <code>notify-send</code>）。</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-mono text-[var(--doc-highlight)] font-bold">mioclip.fs</td>
                <td className="py-3 px-3 font-mono text-[var(--secondary)]">Object</td>
                <td className="py-3 px-3"><strong>v0.4.0+/v0.6.0/v0.7.0/v0.8.0</strong> — 跨平台文件 API（文本 ≤ 4 MiB、Base64 二进制 ≤ 8 MiB、原子写入、支持 <code>~</code> 与环境变量展开）：<code>exists</code>、<code>readText</code>、<code>writeText</code>、<code>appendText</code>、<code>readBase64</code>、<code>writeBase64</code>、<code>remove</code>（仅限 <code>dataDir</code>/<code>cacheDir</code>）、<code>stat</code>、<code>copyFile</code>，以及 <strong>v0.8.0+</strong> 递归 <code>readDir(path, opts?)</code>、<code>mkdir</code>、<code>rename</code> 与回收站 <code>trash</code>。</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-mono text-[var(--doc-highlight)] font-bold">mioclip.storage / .sync / .secret</td>
                <td className="py-3 px-3 font-mono text-[var(--secondary)]">Object</td>
                <td className="py-3 px-3"><strong>v0.4.0+/v0.6.0</strong> — 三套隔离 KV 存储（各 ≤ 256 键 / 256 KiB）：本机 <code>storage</code>（支持 TTL）、云同步 <code>storage.sync</code> 与系统加密 <code>storage.secret</code>；均提供 <code>get(k?)</code>、<code>set</code>、<code>remove</code>、<code>clear</code>、<code>keys</code>。</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-mono text-[var(--doc-highlight)] font-bold">mioclip.showSuccess(msg?)</td>
                <td className="py-3 px-3 font-mono text-[var(--ink-secondary)]">Function</td>
                <td className="py-3 px-3">展示确认胶囊提示（可传入自定义文本）。</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-mono text-[var(--doc-highlight)] font-bold">mioclip.showFailure(msg?)</td>
                <td className="py-3 px-3 font-mono text-[var(--ink-secondary)]">Function</td>
                <td className="py-3 px-3">无参调用显示红色「操作失败」胶囊；传入消息时显示错误气泡且不覆盖剪贴板。</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-mono text-[var(--doc-highlight)] font-bold">mioclip.showSettings()</td>
                <td className="py-3 px-3 font-mono text-[var(--ink-secondary)]">Function</td>
                <td className="py-3 px-3">直接打开当前扩展的设置弹窗。</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-mono text-[var(--doc-highlight)] font-bold">mioclip.openHtml(html)</td>
                <td className="py-3 px-3 font-mono text-[var(--ink-secondary)]">Function</td>
                <td className="py-3 px-3">将离线自包含 HTML（≤ 512 KB，临时目录自动清理）写入本地并在默认浏览器中打开预览。</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-mono text-[var(--doc-highlight)] font-bold">mioclip.input.html / markdown</td>
                <td className="py-3 px-3 font-mono text-[var(--secondary)]">string</td>
                <td className="py-3 px-3">开启 <code>capture html: true</code> 时注入富文本 HTML 与转换后的 Markdown（支持 GFM 表格）。</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-mono text-[var(--doc-highlight)] font-bold">XMLHttpRequest</td>
                <td className="py-3 px-3 font-mono text-[var(--secondary)]">Class</td>
                <td className="py-3 px-3">基于 <code>mioclip.fetch</code> 的全局兼容垫片；点击工具条加载图标可协作式取消运行中的脚本。</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-mono text-[var(--doc-highlight)] font-bold">mioclip.pressKey(combo)</td>
                <td className="py-3 px-3 font-mono text-[var(--ink-secondary)]">Function</td>
                <td className="py-3 px-3">底层硬件级模拟键盘按键输入（如 <code>&quot;ctrl c&quot;</code>）。</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-mono text-[var(--doc-highlight)] font-bold">mioclip.run(cmd, args?, opts?)</td>
                <td className="py-3 px-3 font-mono text-[var(--ink-secondary)]">Function</td>
                <td className="py-3 px-3">跨平台同步执行本地命令行工具并捕获 <code>&#123; stdout, stderr, code &#125;</code>。</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-mono text-[var(--doc-highlight)] font-bold">mioclip.spawn(cmd, args?, opts?)</td>
                <td className="py-3 px-3 font-mono text-[var(--ink-secondary)]">Function</td>
                <td className="py-3 px-3">非阻塞分离拉起桌面应用或进程，返回 <code>&#123; ok, pid, error &#125;</code>（Windows 自动前台交接；macOS 自动用 <code>open -a</code> 启动 <code>.app</code>）。</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-mono text-[var(--doc-highlight)] font-bold">mioclip.fetch(url, opts)</td>
                <td className="py-3 px-3 font-mono text-[var(--ink-secondary)]">Function</td>
                <td className="py-3 px-3">HTTP/HTTPS 网络与本地接口请求（支持 <code>await</code>、超时与 <strong>v0.4.0+</strong> 流式 <code>onChunk</code> 回调）。</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-mono text-[var(--doc-highlight)] font-bold">mioclip.process</td>
                <td className="py-3 px-3 font-mono text-[var(--secondary)]">string</td>
                <td className="py-3 px-3">当前触发划词的前台应用进程名（如 <code>&quot;chrome.exe&quot;</code>）。</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-mono text-[var(--doc-highlight)] font-bold">mioclip.actionIdentifier</td>
                <td className="py-3 px-3 font-mono text-[var(--secondary)]">string</td>
                <td className="py-3 px-3">当前被点击执行动作的唯一标识符。</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* 2. mioclip.input */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2 flex items-center gap-2">
          <Sparkles className="text-[var(--secondary)]" size={20} />
          <span>2. 输入文本对象 (mioclip.input)</span>
        </h2>
        <div className="p-5 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-3">
          <ul className="space-y-2 text-xs sm:text-sm">
            <li><code className="text-[var(--doc-highlight)] font-mono font-bold">mioclip.input.text</code>：用户当前选中的文本内容（<strong>最常用</strong>，如果动作定义了正则或匹配要求，该字段为匹配后的提取文本）。</li>
            <li><code className="text-[var(--doc-highlight)] font-mono font-bold">mioclip.input.matched</code>：等同于 <code>text</code>。</li>
            <li><code className="text-[var(--doc-highlight)] font-mono font-bold">mioclip.input.fullText</code>：用户在界面中划选的完整原始字符串（包含正则提取前的前后文）。</li>
          </ul>
          <div className="p-3.5 rounded-lg bg-[var(--well)] font-mono text-xs text-[var(--doc-highlight)]">
            <pre>{`// 示例：获取选中文本并转换为大写
const text = mioclip.input.text;
return text.toUpperCase();`}</pre>
          </div>
        </div>
      </div>

      {/* 3. mioclip.options & mioclip.item */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2 flex items-center gap-2">
          <Cpu className="text-purple-400" size={20} />
          <span>3. 扩展设置参数与动态列表项 (mioclip.options / mioclip.item)</span>
        </h2>
        <p className="text-xs sm:text-sm text-[var(--secondary)]">
          当扩展在 <code>Config.yaml</code> 中定义了 <code>options</code> 列表时，配置值会自动注入 <code>mioclip.options</code>（<code>boolean</code> 为原生布尔值，<code>number</code>/<code>integer</code>/<code>range</code> 为原生 JS <code>number</code>，<code>list</code> 为 JSON 数组字符串）。对于使用 <code>from option</code> 展开的动态动作，被点击的列表条目还会直接注入 <code>mioclip.item</code>：
        </p>
        <div className="p-5 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-3">
          <div className="p-3.5 rounded-lg bg-[var(--well)] font-mono text-xs text-purple-200">
            <pre>{`// 读取设置中的数值与端口
const port = mioclip.options.port || 50020;
const delay = mioclip.options.delay_ms ?? 300;

// 在 \`from option\` 动作中直接读取被点击的列表项
const tpl = String((mioclip.item && mioclip.item.content) || "");
return tpl.replace("{{date}}", new Date().toISOString().slice(0, 10));`}</pre>
          </div>
        </div>
      </div>

      {/* 4. mioclip.pressKey */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2 flex items-center gap-2">
          <Keyboard className="text-[var(--ink-secondary)]" size={20} />
          <span>4. 键盘按键模拟 (mioclip.pressKey)</span>
        </h2>
        <p className="text-xs sm:text-sm text-[var(--secondary)]">
          向当前系统焦点窗口发送原生硬件级按键输入。返回 <code>true</code> 表示发送成功。
        </p>

        <div className="p-5 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-4">
          <div className="font-mono text-xs text-[var(--ink-secondary)]">
            <strong>函数签名：</strong> <code>mioclip.pressKey(combo: string): boolean</code>
          </div>

          <div className="space-y-2">
            <h4 className="font-bold text-[var(--foreground)] text-xs uppercase tracking-wider">支持的按键语法示例：</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono">
              <div className="p-2.5 rounded bg-[var(--well)] border border-[var(--border)] text-[var(--foreground)]">
                <span className="text-[var(--ink-secondary)]">&quot;ctrl c&quot;</span> <span className="text-[var(--secondary)]">// 复制</span>
              </div>
              <div className="p-2.5 rounded bg-[var(--well)] border border-[var(--border)] text-[var(--foreground)]">
                <span className="text-[var(--ink-secondary)]">&quot;ctrl v&quot;</span> <span className="text-[var(--secondary)]">// 粘贴</span>
              </div>
              <div className="p-2.5 rounded bg-[var(--well)] border border-[var(--border)] text-[var(--foreground)]">
                <span className="text-[var(--ink-secondary)]">&quot;ctrl shift f&quot;</span> <span className="text-[var(--secondary)]">// 全局查找</span>
              </div>
              <div className="p-2.5 rounded bg-[var(--well)] border border-[var(--border)] text-[var(--foreground)]">
                <span className="text-[var(--ink-secondary)]">&quot;alt f4&quot;</span> <span className="text-[var(--secondary)]">// 关闭窗口</span>
              </div>
              <div className="p-2.5 rounded bg-[var(--well)] border border-[var(--border)] text-[var(--foreground)]">
                <span className="text-[var(--ink-secondary)]">&quot;enter&quot; / &quot;escape&quot;</span> <span className="text-[var(--secondary)]">// 回车 / 退出</span>
              </div>
              <div className="p-2.5 rounded bg-[var(--well)] border border-[var(--border)] text-[var(--foreground)]">
                <span className="text-[var(--ink-secondary)]">&quot;wait 50&quot;</span> <span className="text-[var(--secondary)]">// 延时 50ms</span>
              </div>
            </div>
          </div>

          <div className="p-3.5 rounded-lg bg-[var(--well)] font-mono text-xs text-[var(--ink-secondary)]">
            <pre>{`// 示例：复制选中文本并触发快捷键
mioclip.pressKey("ctrl c");`}</pre>
          </div>
        </div>
      </div>

      {/* 5. mioclip.run & mioclip.spawn */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2 flex items-center gap-2">
          <Terminal className="text-[var(--secondary)]" size={20} />
          <span>5. 执行本地命令与非阻塞拉起应用 (mioclip.run / mioclip.spawn)</span>
        </h2>
        <p className="text-xs sm:text-sm text-[var(--secondary)]">
          需要等待命令退出并读取 <code>stdout</code>/<code>stderr</code> 时使用 <code>mioclip.run</code>；如果是拉起桌面 GUI 工具或后台程序，优先使用 <code>mioclip.spawn</code>——不会阻塞扩展线程，且在 Windows 上会自动执行 <code>AllowSetForegroundWindow(ASFW_ANY)</code> 前台交接，确保单实例应用首次点击即可顺畅弹出窗口。
        </p>

        <div className="p-5 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-4">
          <div className="font-mono text-xs text-[var(--doc-highlight)]">
            <strong>mioclip.run 签名：</strong> <code>mioclip.run(command: string, args?: string[], options?: &#123; showWindow?: boolean, hideWindow?: boolean, stdin?: string &#125;): &#123; stdout: string, stderr: string, code: number &#125;</code>
          </div>

          <div className="p-3.5 rounded-lg bg-[var(--well)] font-mono text-xs text-[var(--doc-highlight)]">
            <pre>{`// 示例：调用本地 git 命令行工具并捕获输出（Windows 默认隐藏控制台黑框）
const res = mioclip.run("git", ["status", "--short"], { showWindow: false });
if (res.code !== 0) {
  return "Git 错误: " + res.stderr;
}
return res.stdout.trim() || "工作区干净";`}</pre>
          </div>

          <div className="font-mono text-xs text-[var(--doc-highlight)] pt-2 border-t border-[var(--border)]">
            <strong>mioclip.spawn 签名：</strong> <code>mioclip.spawn(command: string, args?: string[], options?: &#123; showWindow?: boolean, hideWindow?: boolean, stdin?: string &#125;): &#123; ok: boolean, pid: number, error: string &#125;</code>
          </div>

          <div className="p-3.5 rounded-lg bg-[var(--well)] font-mono text-xs text-[var(--doc-highlight)]">
            <pre>{`// 示例：非阻塞拉起桌面翻译器并自动完成 Windows 前台权限交接
const exe = (mioclip.options.exe_path || "").trim();
const proc = mioclip.spawn(exe, ["--action", "selection-text", mioclip.input.text]);
if (!proc.ok) {
  mioclip.showFailure(\`启动失败: \${proc.error}\`);
}`}</pre>
          </div>
        </div>
      </div>

      {/* 6. mioclip.fetch */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2 flex items-center gap-2">
          <Globe className="text-[var(--accent)]" size={20} />
          <span>6. 发送 HTTP 网络请求 (mioclip.fetch)</span>
        </h2>
        <p className="text-xs sm:text-sm text-[var(--secondary)]">
          用于请求本地守护工具提供的 Local HTTP API（如 STranslate 的 <code>50020</code> 端口、Pot Desktop 的 <code>60828</code> 端口）或远程 Web API。
        </p>

        <div className="p-5 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-4">
          <div className="font-mono text-xs text-[var(--accent)]">
            <strong>函数签名：</strong>
            <pre className="mt-1 p-2.5 rounded bg-[var(--well)] text-[var(--accent)]">{`mioclip.fetch(url: string, options?: {
  method?: "GET" | "POST" | "PUT" | "DELETE" | "HEAD",
  headers?: Record<string, string>,
  body?: string,
  responseType?: "text" | "base64", // v0.7.0+ 以 base64 返回二进制响应 (上限 16 MiB)
  bodyFile?: string,    // v0.6.0+ 直接从磁盘流式上传原始文件字节 (上限 20 MiB)
  multipart?: Array<    // v0.6.0+ Rust 侧编码 RFC 7578 multipart/form-data 直传 (上限 20 MiB)
    | { name: string; value: string }
    | { name: string; filePath: string; filename?: string; contentType?: string }
  >,
  timeout?: number,     // 建连与响应头超时毫秒数 (默认 15000，上限 60000)
  idleTimeout?: number, // v0.5.0+ 流式分片无数据静默超时 (默认 10000，上限 45000)
  onChunk?: (chunk: string) => boolean | void  // v0.4.0+ 流式回调；返回 false 可中断流
}): {
  status: number,     // HTTP 状态码 (200, 404, 500 等)
  statusText: string, // 状态文本 (如 "OK")
  ok: boolean,        // 是否在 200-299 成功区间
  data: string,       // 原始响应文本
  text(): string,     // 获取响应文本
  json(): any         // 自动解析为 JSON 对象
}`}</pre>
          </div>

          <h4 className="font-bold text-[var(--foreground)] text-xs uppercase tracking-wider">实战代码示例：</h4>
          <div className="p-3.5 rounded-lg bg-[var(--well)] font-mono text-xs text-[var(--accent)] space-y-3">
            <div>
              <span className="text-[var(--secondary)]">// 示例 A: 调用 STranslate 划词翻译 (GET, 3 秒超时)</span>
              <pre>{`const text = mioclip.input.text.trim();
const port = mioclip.options.port || "50020";
const res = mioclip.fetch(\`http://127.0.0.1:\${port}/text?content=\${encodeURIComponent(text)}\`, {
  timeout: 3000 // 自定义 3 秒超时
});
return res.ok ? res.text() : "翻译接口未响应";`}</pre>
            </div>

            <div>
              <span className="text-[var(--secondary)]">// 示例 B: 调用 Pot Desktop 翻译 (POST JSON)</span>
              <pre>{`const text = mioclip.input.text.trim();
const port = mioclip.options.port || "60828";
const res = mioclip.fetch(\`http://127.0.0.1:\${port}/api/translate\`, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ text: text }),
  timeout: 5000
});
if (res.ok) {
  const data = res.json();
  return data.result || "无翻译结果";
}`}</pre>
            </div>

            <div>
              <span className="text-[var(--secondary)]">// 示例 C: v0.4.0+ AI 流式输出 (onChunk + 实时刷新气泡)</span>
              <pre>{`let buf = "", acc = "";
await mioclip.fetch(\`\${baseUrl}/chat/completions\`, {
  method: "POST",
  headers: { "Content-Type": "application/json", Authorization: \`Bearer \${apiKey}\` },
  body: JSON.stringify({ model, stream: true, messages }),
  timeout: 60000,
  onChunk: (chunk) => {
    buf += chunk;
    const lines = buf.split(/\\r?\\n/);
    buf = lines.pop() || "";
    for (const line of lines) {
      if (!line.startsWith("data:")) continue;
      const p = line.slice(5).trim();
      if (!p || p === "[DONE]") continue;
      const d = JSON.parse(p)?.choices?.[0]?.delta?.content;
      if (d) { acc += d; mioclip.showText(acc, { preview: true }); }
    }
  }
});`}</pre>
            </div>

            <div>
              <span className="text-[var(--secondary)]">// 示例 D: v0.4.0+ 原生图片气泡与本地路径打开</span>
              <pre>{`mioclip.showImage("<svg viewBox='0 0 100 100'>...</svg>", { caption: "QR", width: 260 });
mioclip.openPath(mioclip.input.text, { reveal: true });`}</pre>
            </div>

            <div>
              <span className="text-[var(--secondary)]">// 示例 E: v0.6.0+ 剪贴板读图 → 磁盘直传 multipart → 系统通知</span>
              <pre>{`const img = mioclip.clipboard.readImage();
if (img) {
  await mioclip.fetch("https://api.example.com/upload", {
    method: "POST",
    multipart: [
      { name: "source", value: "mioclip" },
      { name: "file", filePath: img.path, filename: "clip.png", contentType: "image/png" }
    ]
  });
  mioclip.notify("上传完成", \`\${img.width}×\${img.height}\`);
}`}</pre>
            </div>

            <div>
              <span className="text-[var(--secondary)]">// 示例 F: v0.7.0+ 跨扩展调用、base64 语音播放与原生 WebSocket</span>
              <pre>{`const translators = mioclip.extensions.list({ provides: "translate.text" });
if (translators.length) {
  const tr = await mioclip.extensions.call(translators[0].id, {
    service: "translate.text", payload: { text: mioclip.input.text, to: "zh-CN" }
  });
  if (tr.ok) mioclip.showText(String(tr.data.text || tr.data));
}

const audioRes = await mioclip.fetch("https://api.openai.com/v1/audio/speech", {
  method: "POST", responseType: "base64",
  headers: { "Content-Type": "application/json", Authorization: \`Bearer \${apiKey}\` },
  body: JSON.stringify({ model: "gpt-4o-mini-tts", voice: "alloy", input: "你好 MioClip" })
});
if (audioRes.ok) mioclip.audio.playBase64(audioRes.text(), "mp3");

const ws = await mioclip.net.wsConnect("wss://example.com/stream", { headers: { Origin: "https://example.com" } });
ws.send("ping");
const msg = await ws.recv(5000);
ws.close();`}</pre>
            </div>
          </div>
        </div>
      </div>

      {/* Sleep / Wait Function */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2 flex items-center gap-2">
          <Zap className="text-amber-400" size={20} />
          <span>7. 延时等待 (sleep / wait)</span>
        </h2>
        <p className="text-xs sm:text-sm text-[var(--secondary)]">
          用于在连续模拟按键或等待第三方应用窗口就绪时进行毫秒级延时。为内置全局函数，直接调用即可。
        </p>
        <div className="p-5 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-3">
          <div className="font-mono text-xs text-amber-300">
            <strong>函数签名：</strong> <code>await sleep(ms: number): Promise&lt;void&gt;</code>（同步别名：<code>mioclip.sleep(ms)</code> / <code>mioclip.wait(ms)</code>，支持协作式取消；v0.3.0+ 已修复连续调用相对当前时刻计时）
          </div>
          <div className="p-3.5 rounded-lg bg-[var(--well)] font-mono text-xs text-amber-200">
            <pre>{`// 示例：先按下复制，等待 50 毫秒后再触发粘贴
mioclip.pressKey("ctrl c");
await sleep(50); // 直接裸调，无需 mioclip. 前缀
mioclip.pressKey("ctrl v");`}</pre>
          </div>
        </div>
      </div>

      {/* Clipboard Operations */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2 flex items-center gap-2">
          <Code className="text-[var(--ink-secondary)]" size={20} />
          <span>8. 剪贴板三大操作函数 (readClipboard / copy / paste)</span>
        </h2>
        <p className="text-xs sm:text-sm text-[var(--secondary)]">
          极简设计，仅需 3 个函数即可覆盖所有剪贴板读取、写入与模拟粘贴场景：
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-2">
            <div className="font-bold text-[var(--secondary)]">1. 读取剪贴板</div>
            <code className="text-[var(--secondary)] font-mono block">mioclip.readClipboard()</code>
            <p className="text-[var(--secondary)] text-[11px]">读取并返回当前系统剪贴板中的纯文本。</p>
          </div>

          <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-2">
            <div className="font-bold text-[var(--accent)]">2. 写入剪贴板</div>
            <code className="text-[var(--secondary)] font-mono block">mioclip.copy(text)</code>
            <p className="text-[var(--secondary)] text-[11px]">将指定文本写入系统剪贴板（返回布尔值）。</p>
          </div>

          <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-2">
            <div className="font-bold text-[var(--ink-secondary)]">3. 模拟粘贴到光标处</div>
            <code className="text-[var(--secondary)] font-mono block">mioclip.paste(text?)</code>
            <p className="text-[var(--secondary)] text-[11px]">模拟按下 Ctrl+V 快捷键将文本粘贴至焦点输入框。</p>
          </div>
        </div>

        <div className="p-5 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-3">
          <h4 className="font-bold text-[var(--foreground)] text-xs uppercase tracking-wider">实战代码示例：</h4>
          <div className="p-3.5 rounded-lg bg-[var(--well)] font-mono text-xs text-[var(--ink-secondary)] space-y-2">
            <div className="text-[var(--secondary)]">// 示例 1: 读取当前剪贴板并在前后加工后写回</div>
            <pre>{`const current = mioclip.readClipboard();
mioclip.copy("【备份】" + current);`}</pre>

            <div className="text-[var(--secondary)] mt-2">// 示例 2: 处理选中文本后直接粘贴到光标处</div>
            <pre>{`const processed = mioclip.input.text.trim().toLowerCase();
mioclip.paste(processed);`}</pre>
          </div>
        </div>
      </div>

      {/* 9. Built-in Standard Libraries */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2 flex items-center gap-2">
          <CheckCircle2 className="text-[var(--secondary)]" size={20} />
          <span>9. 标准内置 JavaScript 核心库支持</span>
        </h2>
        <p className="text-xs sm:text-sm text-[var(--secondary)]">
          内置引擎完整支持 ES2020 现代 JavaScript 标准库，您可以直接调用以下所有标准工具：
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1.5">
            <div className="font-bold text-[var(--foreground)] flex items-center gap-1.5">
              <span className="text-[var(--secondary)]">●</span> JSON 解析与序列化
            </div>
            <code className="text-[var(--secondary)] font-mono block">JSON.parse(str)</code>
            <code className="text-[var(--secondary)] font-mono block">JSON.stringify(obj, null, 2)</code>
          </div>

          <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1.5">
            <div className="font-bold text-[var(--foreground)] flex items-center gap-1.5">
              <span className="text-[var(--accent)]">●</span> 正则表达式 (RegExp)
            </div>
            <code className="text-[var(--secondary)] font-mono block">/^[a-z0-9_-]+$/i.test(text)</code>
            <code className="text-[var(--secondary)] font-mono block">text.replace(/pattern/g, fn)</code>
          </div>

          <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1.5">
            <div className="font-bold text-[var(--foreground)] flex items-center gap-1.5">
              <span className="text-[var(--ink-secondary)]">●</span> URL 编解码与 Base64
            </div>
            <code className="text-[var(--secondary)] font-mono block">encodeURIComponent(text)</code>
            <code className="text-[var(--secondary)] font-mono block">btoa(str) / atob(str)</code>
          </div>

          <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1.5">
            <div className="font-bold text-[var(--foreground)] flex items-center gap-1.5">
              <span className="text-amber-400">●</span> 异步延时与控制台
            </div>
            <code className="text-[var(--secondary)] font-mono block">await sleep(ms) / wait(ms)</code>
            <code className="text-[var(--secondary)] font-mono block">console.log(val)</code>
          </div>
        </div>
      </div>

      {/* Bottom Nav */}
      <div className="pt-6 border-t border-[var(--border)] flex justify-between items-center text-xs">
        <Link href={getLocalizedHref("/dev/actions")} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--card)] border border-[var(--border)] text-[var(--secondary)] hover:text-[var(--foreground)] font-semibold transition-colors">
          <ArrowLeft size={14} />
          <span>上一页：动作类型与脚本</span>
        </Link>
        <Link href={getLocalizedHref("/dev/ui-extensions")} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--action)] hover:bg-[var(--action-hover)] text-[var(--action-text)] font-semibold transition-colors">
          <span>下一步：UI 扩展开发</span>
          <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  );
}
