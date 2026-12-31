"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, Zap, Globe } from "lucide-react";
import { useI18n } from "@/i18n/LanguageContext";

export default function DevConfigPage() {
  const { lang, getLocalizedHref } = useI18n();

  if (lang === "en") {
    return (
      <div className="space-y-8 text-[var(--secondary)] leading-relaxed text-sm sm:text-base">
        <div>
          <div className="text-xs font-bold text-[var(--accent)] uppercase tracking-wider mb-2">Developer Reference / Config</div>
          <h1 className="text-3xl font-extrabold text-[var(--foreground)] mb-3">Config.yaml Manifest Specification</h1>
          <p className="text-[var(--secondary)]">
            <code>Config.yaml</code> is the core metadata file of a MioClip extension, defining its name, icon, options, and actions.
          </p>
        </div>

        <div className="space-y-4">
          <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2">Core Field Reference</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-[var(--border)] text-[var(--secondary)]">
                  <th className="py-2.5 px-3">Field</th>
                  <th className="py-2.5 px-3">Type</th>
                  <th className="py-2.5 px-3">Description</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)] text-[var(--secondary)]">
                <tr>
                  <td className="py-3 px-3 font-mono text-[var(--accent)]">name</td>
                  <td className="py-3 px-3">String / Map</td>
                  <td className="py-3 px-3">Display name of the extension (Required). Supports multilingual key-value mappings.</td>
                </tr>
                <tr>
                  <td className="py-3 px-3 font-mono text-[var(--accent)]">identifier</td>
                  <td className="py-3 px-3">String</td>
                  <td className="py-3 px-3">Unique reverse-DNS identifier, e.g. <code>com.mioclip.extension.my-ext</code>.</td>
                </tr>
                <tr>
                  <td className="py-3 px-3 font-mono text-[var(--accent)]">icon</td>
                  <td className="py-3 px-3">String</td>
                  <td className="py-3 px-3">Icon declaration. Recommended: <code>iconify:&lt;prefix&gt;:&lt;name&gt;</code> (e.g. <code>iconify:lucide:sparkles</code>, <code>iconify:simple-icons:deepl</code>; fetched directly from Iconify with local disk caching in v0.3.0+), 90+ built-in offline Lucide icon names, inline <code>&lt;svg&gt;</code> (≤ 4 KB, ≤ 128 primitives, <code>currentColor</code> recommended), or <code>text</code> / <code>text:&lt;label&gt;</code>.</td>
                </tr>
                <tr>
                  <td className="py-3 px-3 font-mono text-[var(--accent)]">description</td>
                  <td className="py-3 px-3">String / Map</td>
                  <td className="py-3 px-3">Brief description of the extension. Supports multilingual key-value mappings.</td>
                </tr>
                <tr>
                  <td className="py-3 px-3 font-mono text-[var(--accent)]">options</td>
                  <td className="py-3 px-3">Array</td>
                  <td className="py-3 px-3">List of user-configurable settings rendered in preferences.</td>
                </tr>
                <tr>
                  <td className="py-3 px-3 font-mono text-[var(--accent)]">platforms</td>
                  <td className="py-3 px-3">Array</td>
                  <td className="py-3 px-3">
                    Target operating systems: <code>[windows, macos, linux]</code> (defaults to all).<br />
                    <strong>WebDAV Sync Friendly</strong>: Installs safely across all synced devices, silently disabling actions on unsupported OS without throwing blocking errors.
                  </td>
                </tr>
                <tr>
                  <td className="py-3 px-3 font-mono text-[var(--accent)]">actions</td>
                  <td className="py-3 px-3">Array / Object</td>
                  <td className="py-3 px-3">Defines one or multiple selection actions. See Action Fields Reference below.</td>
                </tr>
                <tr>
                  <td className="py-3 px-3 font-mono text-[var(--accent)]">author</td>
                  <td className="py-3 px-3">String / Object</td>
                  <td className="py-3 px-3">Community contributor attribution shown on the official Extensions Store, e.g. <code>&#123; name: &quot;YourName&quot;, url: &quot;https://github.com/YourName&quot; &#125;</code>.</td>
                </tr>
                <tr>
                  <td className="py-3 px-3 font-mono text-[var(--accent)]">mioclip version</td>
                  <td className="py-3 px-3">String</td>
                  <td className="py-3 px-3">Minimum required MioClip SemVer (<code>&quot;0.2.0&quot;</code>–<code>&quot;0.7.0&quot;</code> for earlier features; <code>&quot;0.8.0&quot;</code> for <code>image.&#123;info, process, scanCodes&#125;</code>, <code>fs.&#123;mkdir, rename, trash&#125;</code> &amp; recursive <code>readDir</code>, streaming multi-algo <code>crypto.hashFile</code> 8 GiB/60s, <code>text.pinyinFilter</code>, <code>context.&#123;theme, homeDir, desktopDir, downloadsDir, tempDir&#125;</code>, <code>legacyOptions</code>, <code>ui.slider</code>, <code>contextMenu</code>, <code>on.fileDrop</code>, doc <code>on.paste</code>, and command <code>defaultEnabled</code>; <code>&quot;0.9.0&quot;</code> for <code>mioclip.showDiff</code>, <code>ui.diff</code>, auto-grow multiline <code>input</code> with <code>Enter</code> submit, and standalone loading pill toast). Incompatible installs show an upgrade prompt dialog. (<code>popclip version</code> is ignored.)</td>
                </tr>
                <tr>
                  <td className="py-3 px-3 font-mono text-[var(--accent)]">provides</td>
                  <td className="py-3 px-3">Array</td>
                  <td className="py-3 px-3"><strong>v0.7.0+</strong> — Standardized capability declarations (e.g. <code>[translate.text]</code>, <code>[ocr.image]</code>, <code>[text.edit]</code>, <code>[ai.ask]</code>, <code>[tts.speak]</code>) paired with <code>exports.services[capability]</code> or <code>onService</code> for loose-coupled <code>mioclip.extensions.list/invoke/call</code> discovery and invocation.</td>
                </tr>
                <tr>
                  <td className="py-3 px-3 font-mono text-[var(--accent)]">commands / settings ui</td>
                  <td className="py-3 px-3">Array / Bool</td>
                  <td className="py-3 px-3"><strong>v0.6.0+</strong> — <code>commands</code> declares zero-selection Tools Bar commands (<code>&#123; id, title?, mode?: &quot;panel&quot; | &quot;silent&quot;, icon?, defaultEnabled?: boolean &#125;</code>; <code>defaultEnabled: false</code> starts disabled until enabled in Settings; exporting <code>populateCommand</code> enables dynamic submenus automatically). <code>settings ui: true</code> renders custom Settings UI via <code>settingsUI</code> / <code>onSettingsAction</code>. See <Link href={getLocalizedHref("/dev/ui-extensions")} className="underline text-[var(--accent)]">UI Extensions</Link>.</td>
                </tr>
                <tr>
                  <td className="py-3 px-3 font-mono text-[var(--accent)]">events / entitlements</td>
                  <td className="py-3 px-3">Array</td>
                  <td className="py-3 px-3"><strong>v0.6.0+/v0.7.0</strong> — Subscribes a persistent 16 MiB background VM (e.g. <code>events: [clipboard.change]</code> with <code>entitlements: [clipboard]</code>, zero-idle-CPU <code>timer.minute</code>, or <strong>v0.7.0+</strong> <code>extension.installed</code> for first-run onboarding) using <code>onStart</code> / <code>onEvent</code> / <code>onStop</code>.</td>
                </tr>
                <tr>
                  <td className="py-3 px-3 font-mono text-[var(--accent)]">position mode / lock position mode</td>
                  <td className="py-3 px-3">String / Bool</td>
                  <td className="py-3 px-3"><strong>v0.6.0+</strong> — Default window position mode (<code>&quot;cursor&quot;</code> | <code>&quot;remember&quot;</code> | <code>&quot;perScreen&quot;</code>) and optional lock against user overrides.</td>
                </tr>
                <tr>
                  <td className="py-3 px-3 font-mono text-[var(--accent)]">submenu</td>
                  <td className="py-3 px-3">Array</td>
                  <td className="py-3 px-3">Declares a top-level static submenu (cascading horizontal hover dropdowns up to 4 levels deep; supports <code>&#123; separator: true &#125;</code>).</td>
                </tr>
                <tr>
                  <td className="py-3 px-3 font-mono text-[var(--accent)]">submenu option / auto unwrap</td>
                  <td className="py-3 px-3">String / Bool</td>
                  <td className="py-3 px-3"><code>submenu option</code> binds a boolean option to toggle collapsed vs flat toolbar layout; <code>auto unwrap</code> (default <code>true</code>) unwraps single-match submenus.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Action Fields Reference Table */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2">Action Fields Reference (<code>actions[]</code>)</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-[var(--border)] text-[var(--secondary)]">
                  <th className="py-2.5 px-3">Field</th>
                  <th className="py-2.5 px-3">Type</th>
                  <th className="py-2.5 px-3">Description</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)] text-[var(--secondary)]">
                <tr>
                  <td className="py-3 px-3 font-mono text-[var(--accent)]">title</td>
                  <td className="py-3 px-3">String / Map</td>
                  <td className="py-3 px-3">Action display label / tooltip. Supports multilingual mappings.</td>
                </tr>
                <tr>
                  <td className="py-3 px-3 font-mono text-[var(--accent)]">icon</td>
                  <td className="py-3 px-3">String</td>
                  <td className="py-3 px-3">
                    Icon identifier: <code>iconify:&lt;prefix&gt;:&lt;name&gt;</code> (v0.3.0+, cached locally), inline <code>&lt;svg&gt;</code> (≤ 4 KB), <code>preserve-color svg:...</code>, local <code>file:&lt;rel&gt;.svg</code>, geometric <code>square [filled]</code> / <code>circle [filled]</code> / <code>monospaced</code>, built-in Lucide icons, or <code>text:AI</code>. Option descriptions also render clickable Markdown/bare URLs.
                  </td>
                </tr>
                <tr>
                  <td className="py-3 px-3 font-mono text-[var(--doc-highlight)] font-bold">requirements</td>
                  <td className="py-3 px-3">Array / String</td>
                  <td className="py-3 px-3">
                    Activation rules & text narrowing filters. Defaults to <code>[text]</code> (or <code>[paste]</code> for paste commands). See Requirements section below.
                  </td>
                </tr>
                <tr>
                  <td className="py-3 px-3 font-mono text-[var(--accent)]">regex</td>
                  <td className="py-3 px-3">String</td>
                  <td className="py-3 px-3">Regular expression filter (<strong>substring match by default</strong>). Action appears only if narrowed text matches, and narrows <code>mioclip.input.text</code> to group 1 or the full match. Anchor with <code>^...$</code> (e.g. <code>^\s*...\s*$</code>) for whole-selection triggers.</td>
                </tr>
                <tr>
                  <td className="py-3 px-3 font-mono text-[var(--accent)]">required apps</td>
                  <td className="py-3 px-3">Array</td>
                  <td className="py-3 px-3">Show action only in specific processes (e.g. <code>[code.exe, devenv.exe]</code>).</td>
                </tr>
                <tr>
                  <td className="py-3 px-3 font-mono text-[var(--accent)]">excluded apps</td>
                  <td className="py-3 px-3">Array</td>
                  <td className="py-3 px-3">Hide action in specific processes.</td>
                </tr>
                <tr>
                  <td className="py-3 px-3 font-mono text-[var(--accent)]">before / after</td>
                  <td className="py-3 px-3">String</td>
                  <td className="py-3 px-3">
                    Pipeline steps: <code>copy-selection</code>, <code>paste-result</code>, <code>copy-result</code>, <code>show-result</code>, <code>preview-result</code>.
                  </td>
                </tr>
                <tr>
                  <td className="py-3 px-3 font-mono text-[var(--accent)]">stay visible</td>
                  <td className="py-3 px-3">Boolean</td>
                  <td className="py-3 px-3">If <code>true</code>, keeps popup bar visible after executing action.</td>
                </tr>
                <tr>
                  <td className="py-3 px-3 font-mono text-[var(--accent)]">restore pasteboard</td>
                  <td className="py-3 px-3">Boolean</td>
                  <td className="py-3 px-3">If <code>true</code> (default), preserves and restores original user clipboard contents.</td>
                </tr>
                <tr>
                  <td className="py-3 px-3 font-mono text-[var(--accent)]">from option</td>
                  <td className="py-3 px-3">String</td>
                  <td className="py-3 px-3">Expands a <code>type: list</code> option into dynamic toolbar buttons, injecting the clicked object as <code>mioclip.item</code> (supports <code>icon field</code> and <code>title field</code>).</td>
                </tr>
                <tr>
                  <td className="py-3 px-3 font-mono text-[var(--accent)]">module / capture html</td>
                  <td className="py-3 px-3">String / Bool</td>
                  <td className="py-3 px-3"><code>module: main.js</code> runs PopClip-standard JS Modules with dynamic submenus; <code>capture html: true</code> injects <code>mioclip.input.html</code> and GFM-table Markdown.</td>
                </tr>
                <tr>
                  <td className="py-3 px-3 font-mono text-[var(--accent)]">submenu</td>
                  <td className="py-3 px-3">Array</td>
                  <td className="py-3 px-3">Opens cascading horizontal hover dropdowns (max depth 4; empty submenus auto-hide; supports <code>&#123; separator: true &#125;</code>).</td>
                </tr>
                <tr>
                  <td className="py-3 px-3 font-mono text-[var(--doc-highlight)]">javascript / url / command</td>
                  <td className="py-3 px-3">String</td>
                  <td className="py-3 px-3">Action execution payload (JavaScript code, URL template, built-in command, or key combo).</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Requirements Specification Section */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2 flex items-center gap-2">
            <Zap size={16} aria-hidden="true" className="text-[var(--secondary)]" />
            <span>Activation Requirements & Narrowing (<code>requirements</code>)</span>
          </h2>
          <p className="text-xs sm:text-sm text-[var(--secondary)]">
            <code>requirements</code> defines when an action should appear and how the input text is automatically narrowed/extracted before reaching your code. PopClip and MioClip are 100% compatible with the following specification:
          </p>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-[var(--border)] text-[var(--secondary)]">
                  <th className="py-2.5 px-3">Requirement</th>
                  <th className="py-2.5 px-3">Trigger Condition</th>
                  <th className="py-2.5 px-3">Input Text Narrowing (<code>mioclip.input.text</code>)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)] text-[var(--secondary)]">
                <tr>
                  <td className="py-3 px-3 font-mono text-[var(--doc-highlight)] font-bold">text</td>
                  <td className="py-3 px-3"><strong>Default</strong>. Matches when non-empty text is selected on screen. <em>Hidden during empty selection / long-press.</em></td>
                  <td className="py-3 px-3">Entire trimmed selected text.</td>
                </tr>
                <tr>
                  <td className="py-3 px-3 font-mono text-[var(--doc-highlight)] font-bold">paste</td>
                  <td className="py-3 px-3">Matches during <strong>Long-Press / Caret focus / Empty selection</strong> when clipboard is pasteable.</td>
                  <td className="py-3 px-3">Empty string / clipboard context.</td>
                </tr>
                <tr>
                  <td className="py-3 px-3 font-mono text-[var(--accent)]">url / httpurl</td>
                  <td className="py-3 px-3">Selected text contains at least one valid web URL.</td>
                  <td className="py-3 px-3"><strong>Narrowed</strong>: Automatically extracts the URL and prefixes <code>http://</code> if missing.</td>
                </tr>
                <tr>
                  <td className="py-3 px-3 font-mono text-[var(--accent)]">isurl</td>
                  <td className="py-3 px-3">The entire selection is strictly a valid URL without surrounding words.</td>
                  <td className="py-3 px-3">The URL string.</td>
                </tr>
                <tr>
                  <td className="py-3 px-3 font-mono text-[var(--accent)]">email</td>
                  <td className="py-3 px-3">Selected text contains an email address.</td>
                  <td className="py-3 px-3"><strong>Narrowed</strong>: Automatically extracts the email address.</td>
                </tr>
                <tr>
                  <td className="py-3 px-3 font-mono text-[var(--accent)]">path</td>
                  <td className="py-3 px-3">Selected text matches an existing local file or directory path (supports <code>~</code> home expansion and <strong>v0.7.0+</strong> line/column suffix stripping such as <code>:47</code>, <code>:47-53</code>, <code>:47:12</code>, <code>#L47-L53</code>, <code>(47,12)</code>).</td>
                  <td className="py-3 px-3"><strong>Narrowed</strong>: Resolved expanded path.</td>
                </tr>
                <tr>
                  <td className="py-3 px-3 font-mono text-[var(--accent)]">file</td>
                  <td className="py-3 px-3"><strong>v0.4.0+</strong> — Matches an existing local regular file only (excludes directories; <strong>v0.7.0+</strong> strips line/column suffixes).</td>
                  <td className="py-3 px-3"><strong>Narrowed</strong>: Resolved expanded file path.</td>
                </tr>
                <tr>
                  <td className="py-3 px-3 font-mono text-[var(--accent)]">folder</td>
                  <td className="py-3 px-3"><strong>v0.4.0+</strong> — Matches an existing local directory only (excludes files).</td>
                  <td className="py-3 px-3"><strong>Narrowed</strong>: Resolved expanded folder path.</td>
                </tr>
                <tr>
                  <td className="py-3 px-3 font-mono text-[var(--accent)]">option-&lt;id&gt;=&lt;val&gt;</td>
                  <td className="py-3 px-3">Matches only if user preference option <code>&lt;id&gt;</code> equals <code>&lt;val&gt;</code> (e.g. <code>option-enable_pro=1</code>).</td>
                  <td className="py-3 px-3">Unchanged.</td>
                </tr>
                <tr>
                  <td className="py-3 px-3 font-mono text-amber-400">!&lt;requirement&gt;</td>
                  <td className="py-3 px-3">Negates the requirement (e.g. <code>!url</code> matches only when text does NOT contain a URL).</td>
                  <td className="py-3 px-3">Unchanged.</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="p-3.5 rounded-xl bg-[var(--well)] border border-[var(--border)] text-xs text-[var(--secondary)]">
            <strong className="text-[var(--foreground)]">Regex anchoring tip:</strong> <code>regex</code> matches substrings by default. If you want an action to appear <em>only</em> when the entire selection matches (for example, a standalone commit hash or repo slug rather than a long paragraph or file list), anchor your pattern with <code>^...$</code> (e.g. <code>^\s*([0-9a-fA-F]&#123;7,40&#125;)\s*$</code>).
          </div>
        </div>

        {/* Multilingual Localization Section */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2 flex items-center gap-2">
            <Globe className="text-[var(--secondary)]" size={20} />
            <span>Multilingual Localization (i18n in Config.yaml)</span>
          </h2>
          <p className="text-xs sm:text-sm text-[var(--secondary)]">
            Both <strong>PopClip</strong> and <strong>MioClip</strong> natively support multilingual dictionary maps for <code>name</code>, <code>description</code>, <code>title</code>, and <code>options[].label</code>. The client automatically selects the best matching language based on the user&apos;s system/app language (with fallback to <code>en</code>):
          </p>

          <div className="p-4 rounded-xl bg-[var(--well)] border border-[var(--border)] font-mono text-xs text-[var(--accent)]">
            <pre>{`# Multilingual Extension Example
name:
  en: Case Converter
  zh-CN: 大小写转换
  zh-Hans: 大小写转换
  zh-Hant: 大小寫轉換
  ja: ケース変換

description:
  en: Convert selected text between UPPER, lower, camelCase, snake_case.
  zh-CN: 选中文本在各种大小写与命名风格之间快速转换。

identifier: com.mioclip.extension.case-converter
icon: Aa

options:
  - identifier: target_format
    label:
      en: Default Format
      zh-CN: 默认转换格式
    type: multiple
    values: [upper, lower, camel, snake]
    value labels:
      - Upper (大写)
      - Lower (小写)
      - camelCase (小驼峰)
      - snake_case (下划线)
    default value: upper

actions:
  - title:
      en: Convert to UPPER
      zh-CN: 转换为大写
    javascript: return mioclip.input.text.toUpperCase();
    requirements: [text]
    after: paste-result`}</pre>
          </div>
        </div>

        <div className="pt-6 border-t border-[var(--border)] flex justify-between items-center text-xs">
          <Link href={getLocalizedHref("/dev/packages")} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--card)] border border-[var(--border)] text-[var(--secondary)] hover:text-[var(--foreground)] font-semibold transition-colors">
            <ArrowLeft size={14} />
            <span>Prev: Packages</span>
          </Link>
          <Link href={getLocalizedHref("/dev/options")} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--action)] hover:bg-[var(--action-hover)] text-[var(--action-text)] font-semibold transition-colors">
            <span>Next: Options Specification</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 text-[var(--secondary)] leading-relaxed text-sm sm:text-base">
      <div>
        <div className="text-xs font-bold text-[var(--accent)] uppercase tracking-wider mb-2">Developer Reference / Config</div>
        <h1 className="text-3xl font-extrabold text-[var(--foreground)] mb-3">Config.yaml 配置文件规范</h1>
        <p className="text-[var(--secondary)]">
          <code>Config.yaml</code> 是 MioClip 扩展的核心元数据文件，定义了扩展名、图标、选项与动作。
        </p>
      </div>

      <div className="space-y-4">
        <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2">核心字段参考表</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-[var(--border)] text-[var(--secondary)]">
                <th className="py-2.5 px-3">字段名</th>
                <th className="py-2.5 px-3">类型</th>
                <th className="py-2.5 px-3">说明</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)] text-[var(--secondary)]">
              <tr>
                <td className="py-3 px-3 font-mono text-[var(--accent)]">name</td>
                <td className="py-3 px-3">String / Map</td>
                <td className="py-3 px-3">扩展显示名称（必填）。支持多语言键值对 Map。</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-mono text-[var(--accent)]">identifier</td>
                <td className="py-3 px-3">String</td>
                <td className="py-3 px-3">全局唯一反向域名标识符，例如 <code>com.mioclip.extension.my-ext</code>。</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-mono text-[var(--accent)]">icon</td>
                <td className="py-3 px-3">String</td>
                <td className="py-3 px-3">图标声明。推荐优先使用 <code>iconify:&lt;图标集&gt;:&lt;名称&gt;</code>（如 <code>iconify:lucide:sparkles</code>、<code>iconify:simple-icons:deepl</code>，v0.3.0+ 自动直连拉取并本地磁盘缓存，大幅精简配置体积），也支持 90+ 内置离线 Lucide 图标名、内联 <code>&lt;svg&gt;</code>（≤ 4 KB、≤ 128 图元，建议 <code>currentColor</code> 自适应明暗主题），以及 <code>text</code> / <code>text:&lt;短文本&gt;</code>。</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-mono text-[var(--accent)]">description</td>
                <td className="py-3 px-3">String / Map</td>
                <td className="py-3 px-3">扩展的简要功能描述。支持多语言键值对 Map。</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-mono text-[var(--accent)]">options</td>
                <td className="py-3 px-3">Array</td>
                <td className="py-3 px-3">在设置界面中可供用户调整的参数列表。</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-mono text-[var(--accent)]">platforms</td>
                <td className="py-3 px-3">Array</td>
                <td className="py-3 px-3">
                  支持的操作系统平台：<code>[windows, macos, linux]</code>（默认全部支持）。<br />
                  <strong>WebDAV 同步友好</strong>：跨设备同步时所有系统均允许正常安装，但在非目标系统上自动静默禁用动作，不产生阻断性错误。
                </td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-mono text-[var(--accent)]">actions</td>
                <td className="py-3 px-3">Array / Object</td>
                <td className="py-3 px-3">定义一个或多个具体的划词动作。详见下方动作字段参考表。</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-mono text-[var(--accent)]">author</td>
                <td className="py-3 px-3">String / Object</td>
                <td className="py-3 px-3">社区作者署名，在官网扩展中心显示可点击标签，如 <code>&#123; name: &quot;YourName&quot;, url: &quot;https://github.com/YourName&quot; &#125;</code>。</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-mono text-[var(--accent)]">mioclip version</td>
                <td className="py-3 px-3">String</td>
                <td className="py-3 px-3">最低 MioClip 版本要求（<code>&quot;0.2.0&quot;</code>–<code>&quot;0.7.0&quot;</code> 对应早期能力；<code>&quot;0.8.0&quot;</code> 用于 <code>image.&#123;info, process, scanCodes&#125;</code>、<code>fs.&#123;mkdir, rename, trash&#125;</code> 与递归 <code>readDir</code>、单遍多算法流式 <code>crypto.hashFile</code>（8 GiB/60s）、<code>text.pinyinFilter</code>、<code>context.&#123;theme, homeDir, desktopDir, downloadsDir, tempDir&#125;</code>、<code>legacyOptions</code>、<code>ui.slider</code>、<code>contextMenu</code>、<code>on.fileDrop</code>、文档级 <code>on.paste</code> 与命令 <code>defaultEnabled</code>；<code>&quot;0.9.0&quot;</code> 用于 <code>mioclip.showDiff</code>、<code>ui.diff</code>、自适应多行 <code>input</code>（<code>Enter</code> 提交）与独立加载胶囊），低于要求时弹出升级提示框（自动忽略 <code>popclip version</code>）。</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-mono text-[var(--accent)]">provides</td>
                <td className="py-3 px-3">Array</td>
                <td className="py-3 px-3"><strong>v0.7.0+</strong> — 标准化能力声明列表（如 <code>[translate.text]</code>、<code>[ocr.image]</code>、<code>[text.edit]</code>、<code>[ai.ask]</code>、<code>[tts.speak]</code>），配合 <code>exports.services[capability]</code> 或 <code>onService</code> 供其他扩展通过 <code>mioclip.extensions.list/invoke/call</code> 发现与调用。</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-mono text-[var(--accent)]">commands / settings ui</td>
                <td className="py-3 px-3">Array / Bool</td>
                <td className="py-3 px-3"><strong>v0.6.0+</strong> — <code>commands</code> 声明无需划词的 Tools Bar 命令（<code>&#123; id, title?, mode?: &quot;panel&quot; | &quot;silent&quot;, icon?, defaultEnabled?: boolean &#125;</code>；<code>defaultEnabled: false</code> 安装后默认关闭，需用户在设置中开启；导出 <code>populateCommand</code> 即自动启用动态子菜单）。<code>settings ui: true</code> 通过 <code>settingsUI</code> / <code>onSettingsAction</code> 渲染自定义设置页。详见 <Link href={getLocalizedHref("/dev/ui-extensions")} className="underline text-[var(--accent)]">UI 扩展专题</Link>。</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-mono text-[var(--accent)]">events / entitlements</td>
                <td className="py-3 px-3">Array</td>
                <td className="py-3 px-3"><strong>v0.6.0+/v0.7.0</strong> — 启用常驻 16 MiB 后台事件 VM（如 <code>events: [clipboard.change]</code> 配合 <code>entitlements: [clipboard]</code>、零空闲 CPU 的 <code>timer.minute</code>，或 <strong>v0.7.0+</strong> <code>extension.installed</code> 首次安装引导），导出 <code>onStart</code> / <code>onEvent</code> / <code>onStop</code>。</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-mono text-[var(--accent)]">position mode / lock position mode</td>
                <td className="py-3 px-3">String / Bool</td>
                <td className="py-3 px-3"><strong>v0.6.0+</strong> — 设置默认弹窗定位模式（<code>&quot;cursor&quot;</code> | <code>&quot;remember&quot;</code> | <code>&quot;perScreen&quot;</code>）以及是否锁定禁止用户覆盖。</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-mono text-[var(--accent)]">submenu</td>
                <td className="py-3 px-3">Array</td>
                <td className="py-3 px-3">声明顶层静态子菜单（横向悬停逐层展开，最多支持 4 层嵌套，支持 <code>&#123; separator: true &#125;</code> 分隔线）。</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-mono text-[var(--accent)]">submenu option / auto unwrap</td>
                <td className="py-3 px-3">String / Bool</td>
                <td className="py-3 px-3"><code>submenu option</code> 绑定布尔选项切换折叠/平铺；<code>auto unwrap</code>（默认 <code>true</code>）在仅匹配 1 项时自动直出为普通按钮。</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Action Fields Reference Table */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2">动作字段详细参考 (<code>actions[]</code>)</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-[var(--border)] text-[var(--secondary)]">
                <th className="py-2.5 px-3">字段名</th>
                <th className="py-2.5 px-3">类型</th>
                <th className="py-2.5 px-3">说明</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)] text-[var(--secondary)]">
              <tr>
                <td className="py-3 px-3 font-mono text-[var(--accent)]">title</td>
                <td className="py-3 px-3">String / Map</td>
                <td className="py-3 px-3">动作按钮名称 / Tooltip 悬停提示。支持多语言字典映射。</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-mono text-[var(--accent)]">icon</td>
                <td className="py-3 px-3">String</td>
                <td className="py-3 px-3">
                  动作图标：<code>iconify:&lt;图标集&gt;:&lt;名称&gt;</code>（v0.3.0+ 本地缓存）、内联 <code>&lt;svg&gt;</code>（≤ 4 KB）、<code>preserve-color svg:...</code>、本地 <code>file:&lt;rel&gt;.svg</code>、<code>square [filled]</code> / <code>circle [filled]</code> / <code>monospaced</code> 几何文字图标、内置 Lucide 图标名或 <code>text:译</code>。选项描述支持渲染可点击 Markdown/裸链接。
                </td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-mono text-[var(--doc-highlight)] font-bold">requirements</td>
                <td className="py-3 px-3">Array / String</td>
                <td className="py-3 px-3">
                  显示门禁与文本收窄规则。缺省默认为 <code>[text]</code>（若 command 为 paste 则默认为 <code>[paste]</code>）。详见下方规范。
                </td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-mono text-[var(--accent)]">regex</td>
                <td className="py-3 px-3">String</td>
                <td className="py-3 px-3">正则表达式匹配过滤（<strong>默认按子串匹配</strong>）。命中时才显示动作，并将 <code>mioclip.input.text</code> 收窄为第 1 个捕获组或完整匹配；若需仅在整段选区完全匹配时触发，请加 <code>^...$</code> 锚定。</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-mono text-[var(--accent)]">required apps</td>
                <td className="py-3 px-3">Array</td>
                <td className="py-3 px-3">仅在指定的进程中显示该动作（如 <code>[code.exe, devenv.exe]</code>）。</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-mono text-[var(--accent)]">excluded apps</td>
                <td className="py-3 px-3">Array</td>
                <td className="py-3 px-3">在指定的进程中隐藏该动作。</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-mono text-[var(--accent)]">before / after</td>
                <td className="py-3 px-3">String</td>
                <td className="py-3 px-3">
                  执行管道步骤：<code>copy-selection</code>、<code>paste-result</code>、<code>copy-result</code>、<code>show-result</code>、<code>preview-result</code>。
                </td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-mono text-[var(--accent)]">stay visible</td>
                <td className="py-3 px-3">Boolean</td>
                <td className="py-3 px-3">执行后是否保持弹出条不自动隐藏。</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-mono text-[var(--accent)]">restore pasteboard</td>
                <td className="py-3 px-3">Boolean</td>
                <td className="py-3 px-3">执行后是否还原用户原有的剪贴板内容（默认 true）。</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-mono text-[var(--accent)]">from option</td>
                <td className="py-3 px-3">String</td>
                <td className="py-3 px-3">将 <code>type: list</code> 列表配置中的每个条目展开为工具条上的独立按钮，并在点击时向脚本注入 <code>mioclip.item</code>（可配合 <code>icon field</code>、<code>title field</code>）。</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-mono text-[var(--accent)]">module / capture html</td>
                <td className="py-3 px-3">String / Bool</td>
                <td className="py-3 px-3"><code>module: main.js</code> 支持 PopClip 标准 JS Module 动态子菜单；<code>capture html: true</code> 注入富文本 HTML 与支持 GFM 表格的 Markdown。</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-mono text-[var(--accent)]">submenu</td>
                <td className="py-3 px-3">Array</td>
                <td className="py-3 px-3">横向悬停逐层展开子菜单（最多 4 层，空子菜单自动隐藏，移到空白处保持展开，支持 <code>&#123; separator: true &#125;</code>）。</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-mono text-[var(--doc-highlight)]">javascript / url / command</td>
                <td className="py-3 px-3">String</td>
                <td className="py-3 px-3">动作的实际实现体（JavaScript 脚本、URL 模板、内置命令或快捷键）。</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Requirements Specification Section */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2 flex items-center gap-2">
          <Zap size={16} aria-hidden="true" className="text-[var(--secondary)]" />
          <span>匹配门禁与文本收窄规范 (<code>requirements</code>)</span>
        </h2>
        <p className="text-xs sm:text-sm text-[var(--secondary)]">
          <code>requirements</code> 决定了动作在何时弹出，并在传递给扩展代码前自动对选中文本进行提取与收窄。PopClip 与 MioClip 100% 遵循此标准：
        </p>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-[var(--border)] text-[var(--secondary)]">
                <th className="py-2.5 px-3">规则值</th>
                <th className="py-2.5 px-3">触发与显示条件</th>
                <th className="py-2.5 px-3">文本收窄效果 (<code>mioclip.input.text</code>)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)] text-[var(--secondary)]">
              <tr>
                <td className="py-3 px-3 font-mono text-[var(--doc-highlight)] font-bold">text</td>
                <td className="py-3 px-3"><strong>默认值</strong>。屏幕上有选中文本时才显示。<em>在长按/未选中文本时自动隐藏。</em></td>
                <td className="py-3 px-3">完整的选区文本（自动两端去除空白）。</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-mono text-[var(--doc-highlight)] font-bold">paste</td>
                <td className="py-3 px-3">在<strong>输入框长按 / 光标停留 / 未选中文本</strong>时显示，用于快速粘贴。</td>
                <td className="py-3 px-3">空字符串 / 剪贴板环境。</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-mono text-[var(--accent)]">url / httpurl</td>
                <td className="py-3 px-3">选中文本中包含至少一个合法的网络 URL。</td>
                <td className="py-3 px-3"><strong>自动收窄</strong>：提取出其中的有效网址，并自动补全 <code>http://</code>。</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-mono text-[var(--accent)]">isurl</td>
                <td className="py-3 px-3">选中的全部文本必须严格是一个合法网址（前后不能有多余汉字/英文）。</td>
                <td className="py-3 px-3">该网址。</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-mono text-[var(--accent)]">email</td>
                <td className="py-3 px-3">选中文本中包含有效的电子邮件地址。</td>
                <td className="py-3 px-3"><strong>自动收窄</strong>：提取出其中的邮箱地址。</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-mono text-[var(--accent)]">path</td>
                <td className="py-3 px-3">选中文本必须是本机实际存在的文件或文件夹路径（支持 <code>~</code> 主目录展开，<strong>v0.7.0+</strong> 自动剥离 <code>:47</code>、<code>:47-53</code>、<code>:47:12</code>、<code>#L47-L53</code>、<code>(47,12)</code> 行列后缀）。</td>
                <td className="py-3 px-3"><strong>自动收窄</strong>：解析为展开后的本地路径。</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-mono text-[var(--accent)]">file</td>
                <td className="py-3 px-3"><strong>v0.4.0+</strong> — 仅匹配本机实际存在的普通文件（不包含目录；<strong>v0.7.0+</strong> 自动剥离行列后缀）。</td>
                <td className="py-3 px-3"><strong>自动收窄</strong>：解析为展开后的文件路径。</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-mono text-[var(--accent)]">folder</td>
                <td className="py-3 px-3"><strong>v0.4.0+</strong> — 仅匹配本机实际存在的目录（不包含文件）。</td>
                <td className="py-3 px-3"><strong>自动收窄</strong>：解析为展开后的目录路径。</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-mono text-[var(--accent)]">option-&lt;id&gt;=&lt;val&gt;</td>
                <td className="py-3 px-3">当用户在扩展设置中将 <code>&lt;id&gt;</code> 选项配置为 <code>&lt;val&gt;</code> 时才显示动作。</td>
                <td className="py-3 px-3">不收窄。</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-mono text-amber-400">!&lt;requirement&gt;</td>
                <td className="py-3 px-3">取反条件（如 <code>!url</code> 表示文本中不包含网址时才显示）。</td>
                <td className="py-3 px-3">不收窄。</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="p-3.5 rounded-xl bg-[var(--well)] border border-[var(--border)] text-xs text-[var(--secondary)]">
          <strong className="text-[var(--foreground)]">正则锚定提示：</strong><code>regex</code> 默认做子串匹配。若希望仅在整段选中文本都符合规则时才显示按钮（避免选中一大段正文或文件列表时误触发），请务必加上 <code>^...$</code> 锚定（例如 <code>^\s*([0-9a-fA-F]&#123;7,40&#125;)\s*$</code>）。
        </div>
      </div>

      {/* Multilingual Localization Section */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2 flex items-center gap-2">
          <Globe className="text-[var(--secondary)]" size={20} />
          <span>多语言本地化配置 (i18n 支持)</span>
        </h2>
        <p className="text-xs sm:text-sm text-[var(--secondary)]">
          <strong>PopClip 与 MioClip 原生 100% 支持</strong>在 <code>Config.yaml</code> 中直接使用多语言字典映射配置 <code>name</code>（扩展名）、<code>description</code>（描述）、<code>title</code>（动作标题）以及 <code>options[].label</code>（设置项标签）。客户端会根据当前用户的系统/软件语言自动匹配显示（缺省回退至 <code>en</code>）：
        </p>

        <div className="p-4 rounded-xl bg-[var(--well)] border border-[var(--border)] font-mono text-xs text-[var(--accent)]">
          <pre>{`# 多语言扩展声明示例
name:
  en: Case Converter
  zh-CN: 大小写转换
  zh-Hans: 大小写转换
  zh-Hant: 大小寫轉換
  ja: ケース変換

description:
  en: Convert selected text between UPPER, lower, camelCase, snake_case.
  zh-CN: 选中文本在各种大小写与命名风格之间快速转换。

identifier: com.mioclip.extension.case-converter
icon: Aa

options:
  - identifier: target_format
    label:
      en: Default Format
      zh-CN: 默认转换格式
    type: multiple
    values: [upper, lower, camel, snake]
    value labels:
      - Upper (大写)
      - Lower (小写)
      - camelCase (小驼峰)
      - snake_case (下划线)
    default value: upper

actions:
  - title:
      en: Convert to UPPER
      zh-CN: 转换为大写
    javascript: return mioclip.input.text.toUpperCase();
    requirements: [text]
    after: paste-result`}</pre>
        </div>
      </div>

      <div className="pt-6 border-t border-[var(--border)] flex justify-between items-center text-xs">
        <Link href={getLocalizedHref("/dev/packages")} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--card)] border border-[var(--border)] text-[var(--secondary)] hover:text-[var(--foreground)] font-semibold transition-colors">
          <ArrowLeft size={14} />
          <span>上一页：扩展包结构</span>
        </Link>
        <Link href={getLocalizedHref("/dev/options")} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--action)] hover:bg-[var(--action-hover)] text-[var(--action-text)] font-semibold transition-colors">
          <span>下一步：参数选项规范</span>
          <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  );
}
