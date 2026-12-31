"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, Layers, Sparkles, Terminal, ShieldCheck, Cpu } from "lucide-react";
import { useI18n } from "@/i18n/LanguageContext";

export default function DevUiExtensionsPage() {
  const { lang, getLocalizedHref } = useI18n();

  if (lang === "en") {
    return (
      <div className="space-y-10 text-[var(--secondary)] leading-relaxed text-sm sm:text-base">
        <div>
          <div className="text-xs font-bold text-[var(--accent)] uppercase tracking-wider mb-2">
            Developer Reference / UI Extensions (v0.6.0+)
          </div>
          <h1 className="text-3xl font-extrabold text-[var(--foreground)] mb-3 flex items-center gap-3">
            <Layers className="text-[var(--accent)]" size={30} />
            <span>UI Extensions &amp; Declarative UI Engine</span>
          </h1>
          <p className="text-[var(--secondary)]">
            MioClip <strong>v0.6.0</strong> introduces pure-Rust <strong>Declarative UI Engine</strong>, an independent <strong>Tools Bar</strong> for zero-selection extension commands, custom extension settings UIs, and stateful background event VMs — all without Electron, WebView2, or a frontend build step.
          </p>
        </div>

        <div className="p-4 rounded-xl bg-[var(--well)] border border-[var(--border)] text-xs sm:text-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2 font-bold text-[var(--foreground)]">
            <Sparkles size={16} className="text-[var(--accent)]" />
            <span>High-frequency interactions stay in Rust/NSH; business logic runs in short-lived QuickJS.</span>
          </div>
          <code className="px-2.5 py-1 rounded-full bg-[var(--doc-highlight-soft)] text-[var(--doc-highlight)] font-mono text-[11px] font-semibold">
            mioclip version: &quot;0.6.0&quot;
          </code>
        </div>

        {/* 1. Entry Points */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2">
            1. Four UI Entry Points
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-[var(--border)] text-[var(--secondary)]">
                  <th className="py-2.5 px-3">Scenario</th>
                  <th className="py-2.5 px-3">Manifest / Export</th>
                  <th className="py-2.5 px-3">Behavior</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)]">
                <tr>
                  <td className="py-3 px-3 font-semibold text-[var(--foreground)]">Interactive Selection Card</td>
                  <td className="py-3 px-3 font-mono text-[var(--accent)]">mioclip.showUI(doc) + onUIAction</td>
                  <td className="py-3 px-3">Opens beside the cursor; supports <code>patchUI</code>, <code>ViewStack</code>, resize &amp; pin.</td>
                </tr>
                <tr>
                  <td className="py-3 px-3 font-semibold text-[var(--foreground)]">Tools Bar Command</td>
                  <td className="py-3 px-3 font-mono text-[var(--accent)]">commands: + populateCommand / onCommand</td>
                  <td className="py-3 px-3">Zero-selection launcher panel or silent command with dynamic cascading submenus.</td>
                </tr>
                <tr>
                  <td className="py-3 px-3 font-semibold text-[var(--foreground)]">Custom Settings UI</td>
                  <td className="py-3 px-3 font-mono text-[var(--accent)]">settings ui: true + settingsUI / onSettingsAction</td>
                  <td className="py-3 px-3">Renders a full Declarative UI panel inside the extension Settings modal.</td>
                </tr>
                <tr>
                  <td className="py-3 px-3 font-semibold text-[var(--foreground)]">Live Background Updates</td>
                  <td className="py-3 px-3 font-mono text-[var(--accent)]">events: + onStart / onEvent / onStop + notifyUI</td>
                  <td className="py-3 px-3">Persistent 16 MiB event VM (e.g. <code>clipboard.change</code>, zero-idle-CPU <code>timer.minute</code>, <strong>v0.7.0+</strong> <code>extension.installed</code>) pushing updates into open windows.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* 2. UiDoc & Window Options */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2">
            2. Root Document (<code>UiDoc</code>) &amp; Window Options
          </h2>
          <p className="text-xs sm:text-sm">
            Top-level fields: <code>title</code>, <code>icon</code>, <code>help</code> (renders header <code>?</code> tooltip button), <code>source</code>, <code>width</code> (<code>220..=720</code>), <code>maxHeight</code> (<code>160..=640</code>), <code>frameless</code>, <code>window</code>, <code>styles</code>, <code>actions</code>, <code>shortcuts</code> (<code>escape</code> reserved), <code>timers</code> (≤ <code>8</code>/view, <code>250ms–1h</code>, auto-paused on <code>pushUI</code>, cleared via <code>setMeta.timers: null</code>), <code>state</code> (≤ <code>256 KiB</code>), <code>header</code>, <code>blocks</code>, <code>footer</code>, <code>copyText</code>.
          </p>
          <div className="p-4 rounded-xl bg-[var(--well)] border border-[var(--border)] font-mono text-xs text-[var(--doc-highlight)] overflow-x-auto">
            <pre>{`window: {
  movable: true,                    // auto-true when resizable/rememberPosition/!closeOnBlur/alwaysOnTop
  resizable: true,                  // frameless windows automatically get edge resize grips
  minWidth: 440, minHeight: 380,    // clamped 220..=1000 / 160..=800
  closeOnBlur: true,                // false = standalone taskbar window
  alwaysOnTop: false,
  rememberPosition: "quick-launch", // persists (x, y, w, h) in local/window_positions.json
  positionMode: "remember",         // "cursor" | "remember" | "perScreen"
  lockPositionMode: false,
  showCopy: false, showPin: true, showSettings: false // Close (×) is always forced visible
}`}</pre>
          </div>
        </section>

        {/* 3. 21 Primitives */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2">
            3. All 21 Native Primitives (<code>mioclip.ui.*</code>)
          </h2>
          <p className="text-xs sm:text-sm">
            Every node supports <code>id</code>, 3-state <code>hidden</code> (<code>false</code> / <code>true</code> / <code>&quot;collapse&quot;</code> / <code>&quot;keepSpace&quot;</code>), <code>rect</code> (inside <code>canvas</code>), and <code>style</code> (named ref or inline <code>NodeStyle</code> with <code>hoverBg</code>, <code>bg</code>, <code>color</code>, <code>padding</code>, <code>radius</code>, <code>flex</code>, etc.).
          </p>
          <div className="grid gap-3 sm:grid-cols-3 text-xs">
            <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-2">
              <div className="font-bold text-[var(--foreground)]">Containers (6)</div>
              <ul className="space-y-1 font-mono text-[var(--accent)]">
                <li>row <span className="text-[var(--secondary)] font-sans">(on.press, contextMenu, fileDrop, drag, wrap)</span></li>
                <li>col <span className="text-[var(--secondary)] font-sans">(filterBy, keyboardNav, reorderable, contextMenu, fileDrop)</span></li>
                <li>canvas <span className="text-[var(--secondary)] font-sans">(rect overlay)</span></li>
                <li>scroll <span className="text-[var(--secondary)] font-sans">(virtualized, autoScrollBottom)</span></li>
                <li>group <span className="text-[var(--secondary)] font-sans">(collapsible, status)</span></li>
                <li>tabs <span className="text-[var(--secondary)] font-sans">(underline / segmented)</span></li>
              </ul>
            </div>
            <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-2">
              <div className="font-bold text-[var(--foreground)]">Display (9)</div>
              <ul className="space-y-1 font-mono text-[var(--accent)]">
                <li>listItem <span className="text-[var(--secondary)] font-sans">(searchText, trailing)</span></li>
                <li>text <span className="text-[var(--secondary)] font-sans">(tone, size, weight, mono)</span></li>
                <li>markdown <span className="text-[var(--secondary)] font-sans">(selectable, links)</span></li>
                <li>diff <span className="text-[var(--secondary)] font-sans">(v0.9 Inline/Split/Result, streaming)</span></li>
                <li>icon <span className="text-[var(--secondary)] font-sans">(iconify:, appicon:, svg)</span></li>
                <li>image <span className="text-[var(--secondary)] font-sans">(svg, data URI, local, https)</span></li>
                <li>progress <span className="text-[var(--secondary)] font-sans">(0..1 or null)</span></li>
                <li>divider <span className="text-[var(--secondary)] font-sans">(horizontal / vertical)</span></li>
                <li>spacer <span className="text-[var(--secondary)] font-sans">(fixed / flex spring)</span></li>
              </ul>
            </div>
            <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-2">
              <div className="font-bold text-[var(--foreground)]">Controls (6)</div>
              <ul className="space-y-1 font-mono text-[var(--accent)]">
                <li>button <span className="text-[var(--secondary)] font-sans">(variant, tooltip, icon)</span></li>
                <li>menu <span className="text-[var(--secondary)] font-sans">(items ≤32, shortcut hint)</span></li>
                <li>select <span className="text-[var(--secondary)] font-sans">(options ≤256, ghost, v0.7 searchable/clearable/groups + ui.combobox)</span></li>
                <li>toggle <span className="text-[var(--secondary)] font-sans">(switch / pill)</span></li>
                <li>slider <span className="text-[var(--secondary)] font-sans">(v0.8 min/max/step/unit/showValue)</span></li>
                <li>input <span className="text-[var(--secondary)] font-sans">(v0.9 auto-grow maxHeight, Enter submit, password, debounce)</span></li>
              </ul>
            </div>
          </div>
        </section>

        {/* 4. Zero-JS & Atomic patchUI */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2 flex items-center gap-2">
            <Cpu size={18} className="text-[var(--accent)]" />
            <span>4. Zero-JS Interactions, 16 Atomic <code>UiOp</code>s &amp; <code>ViewStack</code></span>
          </h2>
          <p className="text-xs sm:text-sm">
            <code>UiActionSpec</code> handles <code>copy</code>, <code>paste</code>, <code>speak</code>, <code>audioUrl</code>, <code>openUrl</code>, <code>toast</code>, <code>detach</code>, <code>pin</code>, <code>close</code>, <code>pop</code>, <code>openSettings</code>, <code>focus</code>, <code>scrollTo</code>, <code>setValues</code>, and <code>confirm</code> entirely inside Rust with <code>{`{{values.<id>}}`}</code> and <code>{`{{state.<path>}}`}</code> interpolation. Containers support zero-JS <code>filterBy</code>, <code>keyboardNav</code>, and drag <code>reorderable</code>.
          </p>
          <div className="p-4 rounded-xl bg-[var(--well)] border border-[var(--border)] font-mono text-xs text-[var(--doc-highlight)] overflow-x-auto">
            <pre>{`// Atomic batch (<=128 ops, mode: "atomic" | "bestEffort"):
mioclip.patchUI([
  { op: "patchNode", id: "status", patch: { text: "Done", tone: "success" } },
  { op: "prependChildren", id: "list", children: [ui.listItem({ id: "i1", title: "Saved" })] },
  { op: "setMeta", timers: [{ id: "poll", intervalMs: 1000, action: "onTick" }] }, // or timers: null to stop
  { op: "toast", message: "Updated", tone: "success" }
]);

// Timer events fire with event: "timer", payload: { tick, timestamp, data } (latest-wins coalescing per timer id).
// All 16 UiOp variants:
// patchNode | appendChildren | prependChildren | insertChildren | removeNode | replaceNode
// replaceChildren | setState | setMeta | toast | focus | scrollTo | pushView | popView | popAndReplace | close

// Helpers:
mioclip.setUIState({ tab: "all" }, { merge: true });
mioclip.pushUI(detailDoc);
mioclip.popUI();          // or popUI(nextDoc)
mioclip.closeUI();`}</pre>
          </div>
        </section>

        {/* 5. Tools Bar Commands & populateCommand */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2 flex items-center gap-2">
            <Terminal size={18} className="text-[var(--accent)]" />
            <span>5. Tools Bar Commands, <code>populateCommand</code> &amp; <code>appicon:</code></span>
          </h2>
          <p className="text-xs sm:text-sm">
            Declare zero-selection <code>commands</code> in <code>Config.yaml</code> (exporting <code>populateCommand</code> automatically enables dynamic submenus — no extra YAML flag needed). Dynamic items accept <code>{`{ id, title, icon?, showTitle?, separator?, children? }`}</code>, where <code>showTitle: true</code> normalizes to <code>labeled:&lt;icon&gt;</code> and <code>appicon:&lt;path&gt;</code> extracts native app icons cross-platform (Windows <code>.lnk</code>/<code>.exe</code> without shortcut arrows, macOS <code>.app</code>, Linux <code>.desktop</code>).
          </p>
          <div className="p-4 rounded-xl bg-[var(--well)] border border-[var(--border)] font-mono text-xs text-[var(--doc-highlight)] overflow-x-auto">
            <pre>{`# Config.yaml
mioclip version: "0.6.0"
commands:
  - id: open
    title: { en: "Quick Launcher", zh-CN: "快捷启动" }
    mode: panel   # panel | silent
    icon: rocket
    # defaultEnabled: false  # optional (default true; starts disabled until user enables it)

# main.js
exports.populateCommand = (cmdId) => {
  if (cmdId !== "open") return [];
  const items = mioclip.storage.get("items") || [];
  return items.map((it) => ({
    id: it.id,
    title: it.title,
    icon: it.kind === "app" ? \`appicon:\${it.target}\` : "folder",
    showTitle: it.kind === "folder"
  }));
};

exports.commands = {
  open: (options, context, itemId) => {
    if (itemId) { /* launch item */ return; }
    return { title: "Quick Launcher", blocks: [...] };
  }
};`}</pre>
          </div>
          <p className="text-xs text-[var(--secondary)]">
            <code>populateCommand</code> runs in an LRU-cached read-only sandbox (<code>200ms</code> / <code>16 MiB</code> / max <code>24</code> items / depth <code>4</code>; read-only <code>storage</code> &amp; <code>storage.sync</code> only). For selecting apps or folders interactively inside your panel, call <code>await mioclip.dialog.openFile()</code> or <code>openFolder()</code>.
          </p>
        </section>

        {/* 6. Budgets & Guardrails */}
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2 flex items-center gap-2">
            <ShieldCheck size={18} className="text-[var(--accent)]" />
            <span>6. Security &amp; Resource Budgets</span>
          </h2>
          <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] text-xs sm:text-sm">
            <ul className="list-disc pl-5 space-y-1.5">
              <li><code>MAX_NODES = 8,192</code>, <code>MAX_DEPTH = 8</code>, <code>MAX_VIEW_STACK = 4</code>, <code>MAX_TEXT_CHARS = 32,000</code>, <code>MAX_VIEW_TEXT_BYTES = 2 MiB</code>, <code>state ≤ 256 KiB</code>, JSON nesting <code>≤ 40</code>.</li>
              <li><code>events</code> VMs use <code>onStart</code> (2s) / <code>onEvent</code> (3s) / <code>onStop</code> (0.5s) in a <code>16 MiB</code> sandbox with periodic GC every 16 events; <code>timer.minute</code> and <strong>v0.7.0+</strong> <code>extension.installed</code> need no <code>entitlements</code> and stay at 0% idle CPU with 0 subscribers.</li>
              <li>View timers: max <code>8</code> per view, <code>250ms–1h</code>, payload ≤ <code>16 KiB</code>, auto-paused on <code>pushUI</code> and auto-cancelled on close.</li>
              <li>Inline <code>&lt;svg&gt;</code> icons: ≤ <code>4 KiB</code> / ≤ <code>128</code> primitives (<code>&lt;script&gt;</code>, <code>&lt;foreignObject&gt;</code>, <code>&lt;image&gt;</code>, <code>&lt;use&gt;</code> rejected).</li>
              <li>Max <code>8</code> concurrent detached/pinned windows; host Close (<code>×</code>) is always forced visible.</li>
            </ul>
          </div>
        </section>

        <div className="pt-6 border-t border-[var(--border)] flex justify-between items-center text-xs">
          <Link href={getLocalizedHref("/dev/js-api")} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--card)] border border-[var(--border)] text-[var(--secondary)] hover:text-[var(--foreground)] font-semibold transition-colors">
            <ArrowLeft size={14} />
            <span>Prev: JavaScript API</span>
          </Link>
          <Link href={getLocalizedHref("/dev/variables")} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--action)] hover:bg-[var(--action-hover)] text-[var(--action-text)] font-semibold transition-colors">
            <span>Next: Variables &amp; Placeholders</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-10 text-[var(--secondary)] leading-relaxed text-sm sm:text-base">
      <div>
        <div className="text-xs font-bold text-[var(--accent)] uppercase tracking-wider mb-2">
          开发者参考 / UI 扩展专题（v0.6.0+）
        </div>
        <h1 className="text-3xl font-extrabold text-[var(--foreground)] mb-3 flex items-center gap-3">
          <Layers className="text-[var(--accent)]" size={30} />
          <span>UI 扩展与声明式 UI 引擎</span>
        </h1>
        <p className="text-[var(--secondary)]">
          MioClip <strong>v0.6.0</strong> 引入纯 Rust <strong>声明式 UI 引擎</strong>、无需划词即可调用的独立 <strong>快捷工具条（Tools Bar）</strong>、自定义扩展设置页与常驻后台事件 VM —— 无需 Electron、WebView2 或任何前端打包链。
        </p>
      </div>

      <div className="p-4 rounded-xl bg-[var(--well)] border border-[var(--border)] text-xs sm:text-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2 font-bold text-[var(--foreground)]">
          <Sparkles size={16} className="text-[var(--accent)]" />
          <span>高频交互由 Rust/NSH 原生托管，低频业务逻辑交给短生命周期 QuickJS 脚本。</span>
        </div>
        <code className="px-2.5 py-1 rounded-full bg-[var(--doc-highlight-soft)] text-[var(--doc-highlight)] font-mono text-[11px] font-semibold">
          mioclip version: &quot;0.6.0&quot;
        </code>
      </div>

      {/* 1. Entry Points */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2">
          1. 四种 UI 扩展入口
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-[var(--border)] text-[var(--secondary)]">
                <th className="py-2.5 px-3">使用场景</th>
                <th className="py-2.5 px-3">清单 / 导出钩子</th>
                <th className="py-2.5 px-3">行为说明</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)]">
              <tr>
                <td className="py-3 px-3 font-semibold text-[var(--foreground)]">交互式划词卡片</td>
                <td className="py-3 px-3 font-mono text-[var(--accent)]">mioclip.showUI(doc) + onUIAction</td>
                <td className="py-3 px-3">光标旁弹出，支持局部 <code>patchUI</code>、<code>ViewStack</code>、可缩放与置顶。</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-semibold text-[var(--foreground)]">Tools Bar 扩展命令</td>
                <td className="py-3 px-3 font-mono text-[var(--accent)]">commands: + populateCommand / onCommand</td>
                <td className="py-3 px-3">无需划词直达面板或静默命令，支持横向级联动态子菜单。</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-semibold text-[var(--foreground)]">自定义扩展设置页</td>
                <td className="py-3 px-3 font-mono text-[var(--accent)]">settings ui: true + settingsUI / onSettingsAction</td>
                <td className="py-3 px-3">直接在设置弹窗内渲染完整的 声明式 UI 面板。</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-semibold text-[var(--foreground)]">后台事件实时刷新</td>
                <td className="py-3 px-3 font-mono text-[var(--accent)]">events: + onStart / onEvent / onStop + notifyUI</td>
                <td className="py-3 px-3">常驻 16 MiB 事件 VM（如监听 <code>clipboard.change</code>、零空闲 CPU 的 <code>timer.minute</code>、<strong>v0.7.0+</strong> <code>extension.installed</code>），向已打开窗口推送刷新。</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* 2. UiDoc & Window Options */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2">
          2. 根文档（<code>UiDoc</code>）与正交窗口选项
        </h2>
        <p className="text-xs sm:text-sm">
          顶层字段：<code>title</code>、<code>icon</code>、<code>help</code>（顶栏 <code>?</code> 帮助气泡）、<code>source</code>、<code>width</code>（<code>220..=720</code>）、<code>maxHeight</code>（<code>160..=640</code>）、<code>frameless</code>、<code>window</code>、<code>styles</code>、<code>actions</code>、<code>shortcuts</code>（<code>escape</code> 保留）、<code>timers</code>（每视图 ≤ <code>8</code> 个、<code>250ms–1h</code>、<code>pushUI</code> 自动暂停、<code>setMeta.timers: null</code> 清除）、<code>state</code>（≤ <code>256 KiB</code>）、<code>header</code>、<code>blocks</code>、<code>footer</code>、<code>copyText</code>。
        </p>
        <div className="p-4 rounded-xl bg-[var(--well)] border border-[var(--border)] font-mono text-xs text-[var(--doc-highlight)] overflow-x-auto">
          <pre>{`window: {
  movable: true,                    // 开启 resizable / rememberPosition / !closeOnBlur / alwaysOnTop 时自动为 true
  resizable: true,                  // frameless 窗口自动附带边缘缩放手柄
  minWidth: 440, minHeight: 380,    // 限幅 220..=1000 / 160..=800
  closeOnBlur: true,                // false = 独立任务栏窗口
  alwaysOnTop: false,
  rememberPosition: "quick-launch", // 记忆 (x, y, w, h) 至 local/window_positions.json
  positionMode: "remember",         // "cursor" | "remember" | "perScreen"
  lockPositionMode: false,
  showCopy: false, showPin: true, showSettings: false // 关闭按钮 × 始终强制保留
}`}</pre>
        </div>
      </section>

      {/* 3. 21 Primitives */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2">
          3. 全部 21 个原生原语（<code>mioclip.ui.*</code>）
        </h2>
        <p className="text-xs sm:text-sm">
          所有节点统一支持 <code>id</code>、三态 <code>hidden</code>（<code>false</code> / <code>true</code> / <code>&quot;collapse&quot;</code> / <code>&quot;keepSpace&quot;</code>）、<code>rect</code>（<code>canvas</code> 内绝对定位）与 <code>style</code>（命名样式或内联 <code>NodeStyle</code>，含 <code>hoverBg</code>、<code>bg</code>、<code>color</code>、<code>padding</code>、<code>radius</code>、<code>flex</code> 等）。
        </p>
        <div className="grid gap-3 sm:grid-cols-3 text-xs">
          <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-2">
            <div className="font-bold text-[var(--foreground)]">布局容器 (6)</div>
            <ul className="space-y-1 font-mono text-[var(--accent)]">
              <li>row <span className="text-[var(--secondary)] font-sans">(on.press, contextMenu, fileDrop, drag, wrap)</span></li>
              <li>col <span className="text-[var(--secondary)] font-sans">(filterBy, keyboardNav, reorderable, contextMenu, fileDrop)</span></li>
              <li>canvas <span className="text-[var(--secondary)] font-sans">(rect 自由叠层)</span></li>
              <li>scroll <span className="text-[var(--secondary)] font-sans">(virtualized, autoScrollBottom)</span></li>
              <li>group <span className="text-[var(--secondary)] font-sans">(collapsible, status)</span></li>
              <li>tabs <span className="text-[var(--secondary)] font-sans">(underline / 分段式)</span></li>
            </ul>
          </div>
          <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-2">
            <div className="font-bold text-[var(--foreground)]">展示元素 (9)</div>
            <ul className="space-y-1 font-mono text-[var(--accent)]">
              <li>listItem <span className="text-[var(--secondary)] font-sans">(searchText, trailing)</span></li>
              <li>text <span className="text-[var(--secondary)] font-sans">(tone, size, weight, mono)</span></li>
              <li>markdown <span className="text-[var(--secondary)] font-sans">(可选中、可点链接)</span></li>
              <li>diff <span className="text-[var(--secondary)] font-sans">(v0.9 行内/分栏/结果、流式更新)</span></li>
              <li>icon <span className="text-[var(--secondary)] font-sans">(iconify:, appicon:, svg)</span></li>
              <li>image <span className="text-[var(--secondary)] font-sans">(svg, data URI, 本地, https)</span></li>
              <li>progress <span className="text-[var(--secondary)] font-sans">(0..1 或 null 不定态)</span></li>
              <li>divider <span className="text-[var(--secondary)] font-sans">(横向 / 纵向)</span></li>
              <li>spacer <span className="text-[var(--secondary)] font-sans">(固定 / 弹性占位)</span></li>
            </ul>
          </div>
          <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-2">
            <div className="font-bold text-[var(--foreground)]">交互控件 (6)</div>
            <ul className="space-y-1 font-mono text-[var(--accent)]">
              <li>button <span className="text-[var(--secondary)] font-sans">(variant, tooltip, icon)</span></li>
              <li>menu <span className="text-[var(--secondary)] font-sans">(≤32 项、shortcut 提示)</span></li>
              <li>select <span className="text-[var(--secondary)] font-sans">(≤256 项、ghost、v0.7 searchable/clearable/分组 + ui.combobox)</span></li>
              <li>toggle <span className="text-[var(--secondary)] font-sans">(switch / pill)</span></li>
              <li>slider <span className="text-[var(--secondary)] font-sans">(v0.8 滑块 min/max/step/unit)</span></li>
              <li>input <span className="text-[var(--secondary)] font-sans">(v0.9 自适应 maxHeight、Enter 提交、密码、debounce)</span></li>
            </ul>
          </div>
        </div>
      </section>

      {/* 4. Zero-JS & Atomic patchUI */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2 flex items-center gap-2">
          <Cpu size={18} className="text-[var(--accent)]" />
          <span>4. 零 JS 交互、16 种原子 <code>UiOp</code> 与 <code>ViewStack</code></span>
        </h2>
        <p className="text-xs sm:text-sm">
          <code>UiActionSpec</code> 支持在 Rust 侧直接执行 <code>copy</code>、<code>paste</code>、<code>speak</code>、<code>audioUrl</code>、<code>openUrl</code>、<code>toast</code>、<code>detach</code>、<code>pin</code>、<code>close</code>、<code>pop</code>、<code>openSettings</code>、<code>focus</code>、<code>scrollTo</code>、<code>setValues</code> 与 <code>confirm</code>（支持 <code>{`{{values.<id>}}`}</code> 与 <code>{`{{state.<path>}}`}</code> 模板插值）；容器原生支持零 JS <code>filterBy</code>、<code>keyboardNav</code> 与拖拽 <code>reorderable</code>。
        </p>
        <div className="p-4 rounded-xl bg-[var(--well)] border border-[var(--border)] font-mono text-xs text-[var(--doc-highlight)] overflow-x-auto">
          <pre>{`// 原子批量刷新（<=128 条，mode: "atomic" | "bestEffort"）：
mioclip.patchUI([
  { op: "patchNode", id: "status", patch: { text: "完成", tone: "success" } },
  { op: "prependChildren", id: "list", children: [ui.listItem({ id: "i1", title: "已保存" })] },
  { op: "setMeta", timers: [{ id: "poll", intervalMs: 1000, action: "onTick" }] }, // 传 null 清除停止
  { op: "toast", message: "已更新", tone: "success" }
]);

// 定时器触发 event: "timer"，payload: { tick, timestamp, data }（按 timer:<id> 做 latest-wins 去重）。
// 全部 16 种 UiOp：
// patchNode | appendChildren | prependChildren | insertChildren | removeNode | replaceNode
// replaceChildren | setState | setMeta | toast | focus | scrollTo | pushView | popView | popAndReplace | close

// 便捷方法：
mioclip.setUIState({ tab: "all" }, { merge: true });
mioclip.pushUI(detailDoc);
mioclip.popUI();          // 或 popUI(nextDoc)
mioclip.closeUI();`}</pre>
        </div>
      </section>

      {/* 5. Tools Bar Commands & populateCommand */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2 flex items-center gap-2">
          <Terminal size={18} className="text-[var(--accent)]" />
          <span>5. Tools Bar 命令、<code>populateCommand</code> 与 <code>appicon:</code></span>
        </h2>
        <p className="text-xs sm:text-sm">
          在 <code>Config.yaml</code> 中声明 <code>commands</code> 后，只要 JS 模块导出 <code>populateCommand</code> 即自动启用动态子菜单（无需在 YAML 中额外声明开关）。返回项支持 <code>{`{ id, title, icon?, showTitle?, separator?, children? }`}</code>，其中 <code>showTitle: true</code> 自动收敛为 <code>labeled:&lt;icon&gt;</code>，<code>appicon:&lt;path&gt;</code> 可跨平台提取原生应用图标（Windows <code>.lnk</code>/<code>.exe</code> 去除快捷方式角标、macOS <code>.app</code>、Linux <code>.desktop</code>）。
        </p>
        <div className="p-4 rounded-xl bg-[var(--well)] border border-[var(--border)] font-mono text-xs text-[var(--doc-highlight)] overflow-x-auto">
          <pre>{`# Config.yaml
mioclip version: "0.6.0"
commands:
  - id: open
    title: { en: "Quick Launcher", zh-CN: "快捷启动" }
    mode: panel   # panel | silent
    icon: rocket
    # defaultEnabled: false  # 可选，默认 true；设为 false 时安装后默认关闭，需用户在设置中开启

# main.js
exports.populateCommand = (cmdId) => {
  if (cmdId !== "open") return [];
  const items = mioclip.storage.get("items") || [];
  return items.map((it) => ({
    id: it.id,
    title: it.title,
    icon: it.kind === "app" ? \`appicon:\${it.target}\` : "folder",
    showTitle: it.kind === "folder"
  }));
};

exports.commands = {
  open: (options, context, itemId) => {
    if (itemId) { /* 启动目标项 */ return; }
    return { title: "快捷启动", blocks: [...] };
  }
};`}</pre>
        </div>
        <p className="text-xs text-[var(--secondary)]">
          <code>populateCommand</code> 运行在带 LRU 缓存的只读沙盒内（<code>200ms</code> / <code>16 MiB</code> / 最多 <code>24</code> 项 / 深度 <code>4</code>；仅可读 <code>storage</code> 与 <code>storage.sync</code>）。在面板内引导用户选择应用或文件夹时，请调用 <code>await mioclip.dialog.openFile()</code> 或 <code>openFolder()</code>。
        </p>
      </section>

      {/* 6. Budgets & Guardrails */}
      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2 flex items-center gap-2">
          <ShieldCheck size={18} className="text-[var(--accent)]" />
          <span>6. 安全边界与资源预算</span>
        </h2>
        <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] text-xs sm:text-sm">
          <ul className="list-disc pl-5 space-y-1.5">
            <li><code>MAX_NODES = 8,192</code>、<code>MAX_DEPTH = 8</code>、<code>MAX_VIEW_STACK = 4</code>、<code>MAX_TEXT_CHARS = 32,000</code>、<code>MAX_VIEW_TEXT_BYTES = 2 MiB</code>、<code>state ≤ 256 KiB</code>、JSON 嵌套 <code>≤ 40</code>。</li>
            <li><code>events</code> 常驻 VM 使用 <code>onStart</code>（2s）/ <code>onEvent</code>（3s）/ <code>onStop</code>（0.5s），<code>16 MiB</code> 隔离并每 16 次事件自动 GC；<code>timer.minute</code> 与 <strong>v0.7.0+</strong> <code>extension.installed</code> 无需 <code>entitlements</code>，0 订阅时 0% 空闲 CPU。</li>
            <li>视图级定时器：每视图最多 <code>8</code> 个、周期 <code>250ms–1h</code>、单条 <code>payload ≤ 16 KiB</code>，<code>pushUI</code> 自动暂停、关窗自动清理。</li>
            <li>内联 <code>&lt;svg&gt;</code> 图标上限 <code>4 KiB</code> / <code>128</code> 图元（拒绝 <code>&lt;script&gt;</code>、<code>&lt;foreignObject&gt;</code>、<code>&lt;image&gt;</code>、<code>&lt;use&gt;</code>）。</li>
            <li>最多同时打开 <code>8</code> 个独立/置顶窗口；右上角关闭按钮（<code>×</code>）始终强制保留。</li>
          </ul>
        </div>
      </section>

      <div className="pt-6 border-t border-[var(--border)] flex justify-between items-center text-xs">
        <Link href={getLocalizedHref("/dev/js-api")} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--card)] border border-[var(--border)] text-[var(--secondary)] hover:text-[var(--foreground)] font-semibold transition-colors">
          <ArrowLeft size={14} />
          <span>上一页：JavaScript API</span>
        </Link>
        <Link href={getLocalizedHref("/dev/variables")} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--action)] hover:bg-[var(--action-hover)] text-[var(--action-text)] font-semibold transition-colors">
          <span>下一步：占位符与环境变量</span>
          <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  );
}
