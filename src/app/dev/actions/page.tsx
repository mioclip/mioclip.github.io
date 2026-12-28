"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, Zap, Globe, AlertTriangle, Code, Cpu, Terminal } from "lucide-react";
import { useI18n } from "@/i18n/LanguageContext";

export default function DevActionsPage() {
  const { lang, getLocalizedHref } = useI18n();

  if (lang === "en") {
    return (
      <div className="space-y-10 text-[var(--secondary)] leading-relaxed text-sm sm:text-base">
        <div>
          <div className="text-xs font-bold text-[var(--accent)] uppercase tracking-wider mb-2">Developer Reference / Actions</div>
          <h1 className="text-3xl font-extrabold text-[var(--foreground)] mb-3">Action Categories & Examples</h1>
          <p className="text-[var(--secondary)]">
            MioClip follows a clean cross-platform layered architecture. To ensure consistency and high performance, JavaScript and URL actions are strongly recommended.
          </p>
        </div>

        {/* Zero Heavy Runtime Banner */}
        <div className="p-4 rounded-xl bg-[var(--well)] border border-[var(--border)] text-xs sm:text-sm text-[var(--secondary)] space-y-1">
          <div className="flex items-center gap-2 font-bold text-[var(--foreground)]">
            <Zap size={16} />
            <span>Zero Heavy Runtime Guarantee</span>
          </div>
          <p>
            MioClip <strong>never relies on WebView2</strong> and <strong>does not require Node.js</strong>. Built with a Rust statically-linked QuickJS engine featuring sub-millisecond cold start and minimal resident memory overhead.
          </p>
        </div>

        {/* Priority Matrix Table */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2">Action Type Priority Matrix</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-[var(--border)] text-[var(--secondary)]">
                  <th className="py-2.5 px-3">Action Type</th>
                  <th className="py-2.5 px-3">Priority</th>
                  <th className="py-2.5 px-3">Compatibility</th>
                  <th className="py-2.5 px-3">Usage & Best Practices</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)] text-[var(--secondary)]">
                <tr>
                  <td className="py-3 px-3 font-mono text-[var(--foreground)] font-bold">JavaScript / TS</td>
                  <td className="py-3 px-3"><span className="px-2 py-0.5 rounded bg-[var(--doc-highlight-soft)] text-[var(--doc-highlight)] font-semibold text-xs">Primary Choice</span></td>
                  <td className="py-3 px-3"><span className="text-[var(--foreground)] font-medium">Universal</span></td>
                  <td className="py-3 px-3">Recommended. Embedded QuickJS with cross-platform native commands (<code>mioclip.run</code> / <code>mioclip.spawn</code>) and async HTTP fetch.</td>
                </tr>
                <tr>
                  <td className="py-3 px-3 font-mono text-[var(--accent)] font-bold">URL Template</td>
                  <td className="py-3 px-3"><span className="px-2 py-0.5 rounded bg-[var(--card-hover)] text-[var(--accent)] font-semibold text-xs">Primary Choice</span></td>
                  <td className="py-3 px-3"><span className="text-[var(--accent)] font-medium">Universal</span></td>
                  <td className="py-3 px-3">Ideal for search engines, web translation, and browser navigation.</td>
                </tr>
                <tr>
                  <td className="py-3 px-3 font-mono text-[var(--secondary)]">Key Combo</td>
                  <td className="py-3 px-3"><span className="px-2 py-0.5 rounded bg-[var(--well)] text-[var(--secondary)] font-semibold text-xs">Secondary</span></td>
                  <td className="py-3 px-3"><span className="text-[var(--secondary)]">Universal</span></td>
                  <td className="py-3 px-3">Simulates standard keyboard shortcuts (use <code>primary</code> / <code>mod</code> for cross-platform <code>Ctrl</code> on Win/Linux and <code>⌘</code> on macOS).</td>
                </tr>
                <tr>
                  <td className="py-3 px-3 font-mono text-[var(--accent)] font-bold">Tools Bar Commands</td>
                  <td className="py-3 px-3"><span className="px-2 py-0.5 rounded bg-[var(--doc-highlight-soft)] text-[var(--doc-highlight)] font-semibold text-xs">v0.6.0+</span></td>
                  <td className="py-3 px-3"><span className="text-[var(--foreground)] font-medium">Universal</span></td>
                  <td className="py-3 px-3">Zero-selection commands with dynamic <code>populateCommand</code> submenus, <code>appicon:</code> / <code>labeled:</code> icons, and Declarative UI panels. See <Link href={getLocalizedHref("/dev/ui-extensions")} className="underline text-[var(--accent)]">UI Extensions</Link>.</td>
                </tr>
                <tr>
                  <td className="py-3 px-3 font-mono text-amber-400">Shell Script (PowerShell / POSIX sh)</td>
                  <td className="py-3 px-3"><span className="px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 font-semibold text-xs">Not Recommended</span></td>
                  <td className="py-3 px-3"><span className="text-amber-400 font-medium">OS-Specific</span></td>
                  <td className="py-3 px-3">PowerShell on Windows, POSIX <code>/bin/sh</code> on macOS/Linux. Prefer JavaScript for cross-platform extensions.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Real-World Code Examples */}
        <div className="space-y-8">
          <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2">Code Examples</h2>

          {/* Example 1 */}
          <div className="p-5 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-3">
            <h3 className="font-bold text-[var(--foreground)] text-base text-[var(--accent)] flex items-center gap-2">
              <Globe size={16} />
              <span>Example 1: Universal Web Search Extension</span>
            </h3>
            <div className="p-3.5 rounded-lg bg-[var(--well)] font-mono text-xs text-[var(--accent)]">
              <pre>{`name: Google Search
identifier: com.mioclip.extension.google-search
description: Search selected text on Google
icon: iconify:simple-icons:google
actions:
  - title: Google
    url: https://www.google.com/search?q=***
    requirements: [text]`}</pre>
            </div>
          </div>

          {/* Example 2 */}
          <div className="p-5 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-3">
            <h3 className="font-bold text-[var(--foreground)] text-base flex items-center gap-2">
              <Code size={16} />
              <span>Example 2: Pure JavaScript Text Transform (Recommended)</span>
            </h3>
            <div className="p-3.5 rounded-lg bg-[var(--well)] font-mono text-xs text-[var(--doc-highlight)]">
              <pre>{`name: CamelCase Convert
identifier: com.mioclip.extension.camel-case
description: Convert text with underscores or spaces to camelCase
icon: Aa
actions:
  - title: CamelCase
    javascript: |
      const text = mioclip.input.text.trim();
      return text.replace(/[-_\\s]+(.)?/g, (_, c) => c ? c.toUpperCase() : "");
    requirements: [text]
    after: paste-result`}</pre>
            </div>
          </div>

          {/* Example 3 */}
          <div className="p-5 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-3">
            <h3 className="font-bold text-[var(--foreground)] text-base flex items-center gap-2">
              <Terminal size={16} />
              <span>Example 3: Cross-Platform Native Command (mioclip.run)</span>
            </h3>
            <div className="p-3.5 rounded-lg bg-[var(--well)] font-mono text-xs text-[var(--doc-highlight)]">
              <pre>{`name: Git Status
identifier: com.mioclip.extension.git-status
icon: iconify:simple-icons:git
actions:
  - title: Git Status
    javascript: |
      const res = mioclip.run("git", ["status", "--short"]);
      if (res.code !== 0) {
        return \`Git Error: \${res.stderr}\`;
      }
      return res.stdout.trim() || "Working tree clean";
    requirements: [text]
    after: show-result`}</pre>
            </div>
            <p className="text-xs text-[var(--secondary)]">
              Tip: When triggering desktop GUI applications rather than capturing CLI output, use <code>mioclip.spawn(exe, args)</code> so QuickJS returns immediately and completes Windows foreground activation handoff.
            </p>
          </div>

          {/* Example 4 */}
          <div className="p-5 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-3">
            <h3 className="font-bold text-[var(--foreground)] text-base flex items-center gap-2">
              <Cpu size={16} />
              <span>Example 4: Dynamic List Actions (from option + tokens + mioclip.item)</span>
            </h3>
            <div className="p-3.5 rounded-lg bg-[var(--well)] font-mono text-xs text-[var(--doc-highlight)]">
              <pre>{`name: Quick Snippets
identifier: com.mioclip.extension.quick-snippets
options:
  - identifier: snippets
    label: Snippets
    type: list
    fields:
      - identifier: icon
        type: icon
        fallback field: content
      - identifier: content
        type: string
        multiline: true
        required: true
        tokens:
          - token: "{{date}}"
            label: Current Date
            hint: "YYYY-MM-DD"
            group: Date & Time
    default value:
      - icon: clock
        content: "[{{date}}] "
actions:
  - from option: snippets
    icon field: icon
    title field: content
    requirements: [paste]
    after: paste-result
    javascript: |
      const tpl = String((mioclip.item && mioclip.item.content) || "");
      return tpl.replace("{{date}}", new Date().toISOString().slice(0, 10));`}</pre>
            </div>
          </div>

          {/* Example 5 */}
          <div className="p-5 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-3">
            <h3 className="font-bold text-[var(--foreground)] text-base flex items-center gap-2">
              <Code size={16} />
              <span>Example 5: Static &amp; Dynamic Submenus (submenu / module: main.js)</span>
            </h3>
            <div className="p-3.5 rounded-lg bg-[var(--well)] font-mono text-xs text-[var(--doc-highlight)]">
              <pre>{`# Static YAML submenu (cascading horizontal hover dropdowns, max depth 4)
name: Formatting
icon: text:Fmt
mioclip version: "0.2.0"
options:
  - identifier: collapse_menu
    label: Collapse into Submenu
    type: boolean
    default value: true
submenu option: collapse_menu
submenu:
  - title: Bold
    javascript: return \`**\${mioclip.input.text}**\`;
    after: paste-result
  - separator: true
  - title: Inline Code
    javascript: return \`\\\`\${mioclip.input.text}\\\`\`;
    after: paste-result

# Dynamic JS Module submenu (main.js — PopClip standard, 50ms populate cap)
exports.actions = function (input) {
  const n = parseInt(String(input.text || "").trim(), 10);
  if (!Number.isFinite(n)) return [];
  return [{
    title: "Base Convert",
    icon: "text:0x",
    submenu: [
      { title: \`DEC \${n}\`, icon: \`text:\${n}\`, code: () => mioclip.copyText(String(n)) },
      { title: \`HEX 0x\${n.toString(16).toUpperCase()}\`, icon: "text:0x", code: () => mioclip.copyText(\`0x\${n.toString(16).toUpperCase()}\`) },
      { title: \`BIN \${n.toString(2)}\`, icon: "text:BIN", code: () => mioclip.copyText(n.toString(2)) }
    ]
  }];
};`}</pre>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-[var(--border)] flex justify-between items-center text-xs">
          <Link href={getLocalizedHref("/dev/options")} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--card)] border border-[var(--border)] text-[var(--secondary)] hover:text-[var(--foreground)] font-semibold transition-colors">
            <ArrowLeft size={14} />
            <span>Prev: Options</span>
          </Link>
          <Link href={getLocalizedHref("/dev/js-api")} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--action)] hover:bg-[var(--action-hover)] text-[var(--action-text)] font-semibold transition-colors">
            <span>Next: JavaScript API Reference</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-10 text-[var(--secondary)] leading-relaxed text-sm sm:text-base">
      <div>
        <div className="text-xs font-bold text-[var(--accent)] uppercase tracking-wider mb-2">Developer Reference / Actions</div>
        <h1 className="text-3xl font-extrabold text-[var(--foreground)] mb-3">动作分类标准与开发示例</h1>
        <p className="text-[var(--secondary)]">
          MioClip 遵循严格的跨平台分层架构。为保证全平台一致性与轻量性能，强烈推荐优先使用 JavaScript 与 URL 动作。
        </p>
      </div>

      {/* Zero Heavy Runtime Banner */}
      <div className="p-4 rounded-xl bg-[var(--well)] border border-[var(--border)] text-xs sm:text-sm text-[var(--secondary)] space-y-1">
        <div className="flex items-center gap-2 font-bold text-[var(--foreground)]">
          <Zap size={16} />
          <span>零笨重依赖架构保证 (Zero Heavy Runtime)</span>
        </div>
        <p>
          MioClip <strong>绝不依赖 WebView2</strong>，也<strong>无需用户电脑安装 Node.js</strong>。内置由 Rust 静态编译的高性能 QuickJS 引擎，冷启动可达亚毫秒级，常驻内存增量极低。
        </p>
      </div>

      {/* Priority Matrix Table */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2">动作类型选型优先级</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-[var(--border)] text-[var(--secondary)]">
                <th className="py-2.5 px-3">动作类型 (Type)</th>
                <th className="py-2.5 px-3">推荐等级</th>
                <th className="py-2.5 px-3">跨平台属性</th>
                <th className="py-2.5 px-3">说明与开发建议</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)] text-[var(--secondary)]">
              <tr>
                <td className="py-3 px-3 font-mono text-[var(--foreground)] font-bold">JavaScript / TS</td>
                <td className="py-3 px-3"><span className="px-2 py-0.5 rounded bg-[var(--doc-highlight-soft)] text-[var(--doc-highlight)] font-semibold text-xs">推荐首选</span></td>
                <td className="py-3 px-3"><span className="text-[var(--foreground)] font-medium">全平台通用</span></td>
                <td className="py-3 px-3">核心推荐。内嵌 QuickJS，支持调用跨平台本地命令（<code>mioclip.run</code> / <code>mioclip.spawn</code>）与网络请求。</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-mono text-[var(--accent)] font-bold">URL 模板动作</td>
                <td className="py-3 px-3"><span className="px-2 py-0.5 rounded bg-[var(--card-hover)] text-[var(--accent)] font-semibold text-xs">推荐首选</span></td>
                <td className="py-3 px-3"><span className="text-[var(--accent)] font-medium">全平台通用</span></td>
                <td className="py-3 px-3">适合搜索引擎、在线翻译、网页跳转等纯 Web 场景。</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-mono text-[var(--secondary)]">按键模拟 (Key Combo)</td>
                <td className="py-3 px-3"><span className="px-2 py-0.5 rounded bg-[var(--well)] text-[var(--secondary)] font-semibold text-xs">次选</span></td>
                <td className="py-3 px-3"><span className="text-[var(--secondary)]">平台通用</span></td>
                <td className="py-3 px-3">模拟标准快捷键动作（跨平台请优先使用 <code>primary</code> / <code>mod</code>，在 Win/Linux 发送 <code>Ctrl</code>、在 macOS 自动发送 <code>⌘</code>）。</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-mono text-amber-400">Shell 脚本 (PowerShell / POSIX sh)</td>
                <td className="py-3 px-3"><span className="px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 font-semibold text-xs">不推荐</span></td>
                <td className="py-3 px-3"><span className="text-amber-400 font-medium">按平台区分</span></td>
                <td className="py-3 px-3">Windows 使用 PowerShell，macOS/Linux 使用 POSIX <code>/bin/sh</code>。跨平台扩展请优先使用 JavaScript。</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Real-World Code Examples */}
      <div className="space-y-8">
        <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2">完整扩展开发实战示例</h2>

        {/* Example 1 */}
        <div className="p-5 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-3">
          <h3 className="font-bold text-[var(--foreground)] text-base text-[var(--accent)] flex items-center gap-2">
            <Globe size={16} />
            <span>示例 1：全平台通用 URL 搜索扩展</span>
          </h3>
          <div className="p-3.5 rounded-lg bg-[var(--well)] font-mono text-xs text-[var(--accent)]">
            <pre>{`name: 百度搜索
identifier: com.mioclip.extension.baidu-search
description: 在百度中搜索选中文本
icon: iconify:simple-icons:baidu
actions:
  - title: 百度
    url: https://www.baidu.com/s?wd=***
    requirements: [text]`}</pre>
          </div>
        </div>

        {/* Example 2 */}
        <div className="p-5 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-3">
          <h3 className="font-bold text-[var(--foreground)] text-base flex items-center gap-2">
            <Code size={16} />
            <span>示例 2：纯 JavaScript 文本转换扩展 (推荐首选)</span>
          </h3>
          <div className="p-3.5 rounded-lg bg-[var(--well)] font-mono text-xs text-[var(--doc-highlight)]">
            <pre>{`name: 驼峰命名转换
identifier: com.mioclip.extension.camel-case
description: 将下划线或空格文本转换为 camelCase
icon: Aa
actions:
  - title: 转换为驼峰
    javascript: |
      const text = mioclip.input.text.trim();
      return text.replace(/[-_\\s]+(.)?/g, (_, c) => c ? c.toUpperCase() : "");
    requirements: [text]
    after: paste-result`}</pre>
          </div>
        </div>

        {/* Example 3 */}
        <div className="p-5 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-3">
          <h3 className="font-bold text-[var(--foreground)] text-base flex items-center gap-2">
            <Terminal size={16} />
            <span>示例 3：JavaScript 跨平台调用本地 CLI 命令 (mioclip.run)</span>
          </h3>
          <div className="p-3.5 rounded-lg bg-[var(--well)] font-mono text-xs text-[var(--doc-highlight)]">
            <pre>{`name: Git 状态速览
identifier: com.mioclip.extension.git-status
icon: iconify:simple-icons:git
actions:
  - title: Git 状态
    javascript: |
      const res = mioclip.run("git", ["status", "--short"]);
      if (res.code !== 0) {
        return \`Git 错误: \${res.stderr}\`;
      }
      return res.stdout.trim() || "工作区干净";
    requirements: [text]
    after: show-result`}</pre>
          </div>
          <p className="text-xs text-[var(--secondary)]">
            提示：如果是直接唤起外部桌面 GUI 应用而非等待命令行输出，请改用 <code>mioclip.spawn(exe, args)</code>，避免阻塞线程并自动完成 Windows 前台窗口权限交接。
          </p>
        </div>

        {/* Example 4 */}
        <div className="p-5 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-3">
          <h3 className="font-bold text-[var(--foreground)] text-base flex items-center gap-2">
            <Cpu size={16} />
            <span>示例 4：动态列表动作（from option + tokens + mioclip.item）</span>
          </h3>
          <div className="p-3.5 rounded-lg bg-[var(--well)] font-mono text-xs text-[var(--doc-highlight)]">
            <pre>{`name: 常用片段
identifier: com.mioclip.extension.quick-snippets
options:
  - identifier: snippets
    label: 常用片段
    type: list
    fields:
      - identifier: icon
        type: icon
        fallback field: content
      - identifier: content
        type: string
        multiline: true
        required: true
        tokens:
          - token: "{{date}}"
            label: 当前日期
            hint: "YYYY-MM-DD"
            group: 日期与时间
    default value:
      - icon: clock
        content: "[{{date}}] "
actions:
  - from option: snippets
    icon field: icon
    title field: content
    requirements: [paste]
    after: paste-result
    javascript: |
      const tpl = String((mioclip.item && mioclip.item.content) || "");
      return tpl.replace("{{date}}", new Date().toISOString().slice(0, 10));`}</pre>
          </div>
        </div>

        {/* Example 5 */}
        <div className="p-5 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-3">
          <h3 className="font-bold text-[var(--foreground)] text-base flex items-center gap-2">
            <Code size={16} />
            <span>示例 5：静态与动态子菜单（submenu / module: main.js）</span>
          </h3>
          <div className="p-3.5 rounded-lg bg-[var(--well)] font-mono text-xs text-[var(--doc-highlight)]">
            <pre>{`# 静态 YAML 子菜单（横向悬停逐层展开，最多支持 4 层）
name: Formatting
icon: text:Fmt
mioclip version: "0.2.0"
options:
  - identifier: collapse_menu
    label: 折叠为子菜单
    type: boolean
    default value: true
submenu option: collapse_menu
submenu:
  - title: 加粗
    javascript: return \`**\${mioclip.input.text}**\`;
    after: paste-result
  - separator: true
  - title: 行内代码
    javascript: return \`\\\`\${mioclip.input.text}\\\`\`;
    after: paste-result

# 动态 JS Module 子菜单（main.js — 对齐 PopClip 标准，50ms 填充超时）
exports.actions = function (input) {
  const n = parseInt(String(input.text || "").trim(), 10);
  if (!Number.isFinite(n)) return [];
  return [{
    title: "进制转换",
    icon: "text:0x",
    submenu: [
      { title: \`DEC \${n}\`, icon: \`text:\${n}\`, code: () => mioclip.copyText(String(n)) },
      { title: \`HEX 0x\${n.toString(16).toUpperCase()}\`, icon: "text:0x", code: () => mioclip.copyText(\`0x\${n.toString(16).toUpperCase()}\`) },
      { title: \`BIN \${n.toString(2)}\`, icon: "text:BIN", code: () => mioclip.copyText(n.toString(2)) }
    ]
  }];
};`}</pre>
          </div>
        </div>
      </div>

      <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] text-xs sm:text-sm text-[var(--secondary)]">
        <strong>v0.6.0+ 扩展命令与 UI 面板：</strong>如需无需划词的快捷工具条命令（<code>commands</code> / <code>populateCommand</code>）或交互式原生面板（<code>showUI</code>），请查看 <Link href={getLocalizedHref("/dev/ui-extensions")} className="underline text-[var(--accent)]">UI 扩展开发专题</Link>。
      </div>

      <div className="pt-6 border-t border-[var(--border)] flex justify-between items-center text-xs">
        <Link href={getLocalizedHref("/dev/options")} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--card)] border border-[var(--border)] text-[var(--secondary)] hover:text-[var(--foreground)] font-semibold transition-colors">
          <ArrowLeft size={14} />
          <span>上一页：参数选项规范</span>
        </Link>
        <Link href={getLocalizedHref("/dev/js-api")} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--action)] hover:bg-[var(--action-hover)] text-[var(--action-text)] font-semibold transition-colors">
          <span>下一步：JavaScript API 手册</span>
          <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  );
}
