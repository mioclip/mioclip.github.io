"use client";

import Link from "next/link";
import { Download, Sparkles, FolderDown, ArrowRight, ArrowLeft, Zap, Link2 } from "lucide-react";
import { useI18n } from "@/i18n/LanguageContext";

export default function GuideExtensionsPage() {
  const { lang, getLocalizedHref } = useI18n();

  if (lang === "en") {
    return (
      <div className="space-y-8 text-[var(--secondary)] leading-relaxed text-sm sm:text-base">
        <div>
          <div className="text-xs font-bold text-[var(--accent)] uppercase tracking-wider mb-2">User Guide / Extensions</div>
          <h1 className="text-3xl font-extrabold text-[var(--foreground)] mb-3">Extension Installation & Protocol Specs</h1>
          <p className="text-[var(--secondary)]">
            MioClip supports <code>mioclip://</code> custom protocols, automatic online updates, text snippet selection installs, and local packages.
          </p>
        </div>

        <div className="space-y-6">
          <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2">Five Installation Methods (Recommended Order)</h2>

          <div className="space-y-4">
            {/* Method 1 */}
            <div className="p-5 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-2">
              <div className="flex items-center gap-2 text-[var(--foreground)] font-bold text-base">
                <Zap size={18} className="text-amber-400" />
                <span>Method 1: One-Click Web Install (<code>mioclip://</code>) — Most Recommended</span>
              </div>
              <p className="text-xs sm:text-sm text-[var(--secondary)]">
                Click <strong>&quot;One-Click Install&quot;</strong> in the Extension Hub. Your browser launches MioClip, downloads and installs the extension, and <strong>automatically binds the URL as its update source</strong> so future releases can be checked and updated in one click.
              </p>
              <p className="text-xs text-[var(--secondary)]">
                <strong>Note:</strong> Requires the <strong>Windows Installer (<code>setup.exe</code>)</strong> edition (which registers the <code>mioclip://</code> protocol). If you use the <strong>No-Installer (<code>.zip</code>)</strong> edition, use <strong>Method 2 (In-App Online URL Install)</strong> instead.
              </p>
            </div>

            {/* Method 2 */}
            <div className="p-5 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-2">
              <div className="flex items-center gap-2 text-[var(--foreground)] font-bold text-base">
                <Link2 size={18} className="text-[var(--accent)]" />
                <span>Method 2: Install from Online URL (In-App) — Recommended</span>
              </div>
              <p className="text-xs sm:text-sm text-[var(--secondary)]">
                Prefer pasting an HTTPS link (<code>.mioclipextz</code> or <code>Config.yaml</code>) directly inside <strong>Extensions → Install from URL</strong> over downloading an offline archive. It also binds the update source automatically for seamless upgrades without cluttering your Downloads folder.
              </p>
            </div>

            {/* Method 3 */}
            <div className="p-5 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-2">
              <div className="flex items-center gap-2 text-[var(--foreground)] font-bold text-base">
                <Sparkles size={18} className="text-amber-400" />
                <span>Method 3: Magic Text Snippet Install</span>
              </div>
              <p className="text-xs sm:text-sm text-[var(--secondary)]">
                Select text starting with <code># mioclip</code> or <code># popclip</code> anywhere on your screen. MioClip detects it and pops up an <strong>&quot;Install Extension&quot;</strong> action button immediately.
              </p>
            </div>

            {/* Method 4 */}
            <div className="p-5 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-2">
              <div className="flex items-center gap-2 text-[var(--foreground)] font-bold text-base">
                <Download size={18} className="text-[var(--secondary)]" />
                <span>Method 4: Offline Package (.mioclipextz)</span>
              </div>
              <p className="text-xs sm:text-sm text-[var(--secondary)]">
                Best for offline or air-gapped environments. Download the <code>.mioclipextz</code> archive and double-click it (or drag it into MioClip). Note: offline installs do not bind a cloud update URL.
              </p>
            </div>

            {/* Method 5 */}
            <div className="p-5 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-2">
              <div className="flex items-center gap-2 text-[var(--foreground)] font-bold text-base">
                <FolderDown size={18} className="text-[var(--secondary)]" />
                <span>Method 5: Developer Folder Mode (.mioclipext)</span>
              </div>
              <p className="text-xs sm:text-sm text-[var(--secondary)]">
                Create a <code>MyTool.mioclipext</code> directory under <code>%LOCALAPPDATA%\com.unifan.mioclip\extensions\</code> with a <code>Config.yaml</code> for live local debugging.
              </p>
            </div>
          </div>
        </div>

        {/* Extension Management & Custom Icons */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2">Extension Management &amp; Appearance</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1">
              <h3 className="font-bold text-[var(--foreground)] text-sm">In-App Store &amp; Selectable Batch Updates</h3>
              <p className="text-xs text-[var(--secondary)]">Browse the built-in <strong>Discover</strong> store tab (virtualized list with custom HTTPS / loopback store sources, 6-hour disk caching, and mirror fallback — works in both Installer and No-Installer editions). Startup update checks add a subtle indicator dot on the sidebar and <strong>Update extensions</strong> button, opening a selectable modal with checkboxes, Select All, and Invert.</p>
            </div>
            <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1">
              <h3 className="font-bold text-[var(--foreground)] text-sm">Standalone Icon Customizer</h3>
              <p className="text-xs text-[var(--secondary)]">Click any extension icon tile or palette button to customize its toolbar appearance (Iconify online search <code>iconify:&lt;prefix&gt;:&lt;name&gt;</code> with local disk cache &amp; mirror fallback in v0.3.0+, 90+ built-in icons, short custom text, or inline &lt;svg&gt; up to 4 KB) with a live capsule preview and one-click reset.</p>
            </div>
            <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1">
              <h3 className="font-bold text-[var(--foreground)] text-sm">Nested Folders, Drag-and-Drop &amp; Shortcuts</h3>
              <p className="text-xs text-[var(--secondary)]">Drag any row directly to reorder or nest into folders (up to 4 levels); press <code>Ctrl+Z</code> / <code>Ctrl+Shift+Z</code> / <code>Ctrl+Y</code> to undo/redo layout changes. New folders and dividers insert right after your selected item and scroll into view automatically. Empty folders hide disclosure chevrons.</p>
            </div>
            <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1">
              <h3 className="font-bold text-[var(--foreground)] text-sm">Source Viewer, Duplicate &amp; Built-in Cut</h3>
              <p className="text-xs text-[var(--secondary)]">Inspect extension source files (with one-click <em>Copy as Snippet</em>), duplicate extensions to tweak locally, and use the built-in <strong>Cut</strong> action in editable fields. Incompatible <code>mioclip version</code> packages show an upgrade prompt dialog.</p>
            </div>
            <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1 sm:col-span-2">
              <h3 className="font-bold text-[var(--foreground)] text-sm">New in v0.6.0–v0.9.0: Native Diff, UI Extensions, Tools Bar Commands, Offline Scan &amp; File Tools</h3>
              <p className="text-xs text-[var(--secondary)]">Adds <strong>Declarative UI Engine</strong> (21 native primitives incl. <code>diff</code> / <code>mioclip.showDiff</code>, <code>slider</code>, <code>contextMenu</code>, <code>on.fileDrop</code>, doc <code>on.paste</code>, auto-grow multiline <code>input</code>, resizable panels, <code>menu</code> with shortcut hints), independent <strong>Tools Bar</strong> commands (with independent bar size &amp; vertical submenus), shared Rust <strong>pinyin search</strong>, offline <strong>QR/barcode scanning</strong> (<code>image.scanCodes</code>), streaming single-pass multi-algo <strong><code>crypto.hashFile</code></strong> (up to 8 GiB), <code>image.process</code>, <code>fs.trash</code>/recursive <code>readDir</code>, native <code>appicon:&lt;path&gt;</code> app icons (128×128), and <code>mioclip.dialog.*</code> pickers.</p>
            </div>
          </div>
        </div>

        {/* URL Scheme Protocol Spec */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2">mioclip:// Protocol Specification</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-[var(--border)] text-[var(--secondary)]">
                  <th className="py-2.5 px-3">Protocol Format</th>
                  <th className="py-2.5 px-3">Parameters</th>
                  <th className="py-2.5 px-3">Behavior</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)] text-[var(--secondary)]">
                <tr>
                  <td className="py-3 px-3 font-mono text-[var(--accent)]">mioclip://install-extension?url=&lt;URL&gt;</td>
                  <td className="py-3 px-3"><code>url</code>: Remote package URL (.mioclipextz / .yaml)</td>
                  <td className="py-3 px-3">Downloads and installs package, binding update source URL.</td>
                </tr>
                <tr>
                  <td className="py-3 px-3 font-mono text-[var(--accent)]">mioclip://install-extension?data=&lt;CODE&gt;</td>
                  <td className="py-3 px-3"><code>data</code>: URL-encoded YAML / JSON manifest string</td>
                  <td className="py-3 px-3">Installs configuration directly into client without temp files.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="pt-6 border-t border-[var(--border)] flex justify-between items-center text-xs">
          <Link href={getLocalizedHref("/guide/actions")} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--card)] border border-[var(--border)] text-[var(--secondary)] hover:text-[var(--foreground)] font-semibold transition-colors">
            <ArrowLeft size={14} />
            <span>Prev: Actions</span>
          </Link>
          <Link href={getLocalizedHref("/guide/rules")} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--action)] hover:bg-[var(--action-hover)] text-[var(--action-text)] font-semibold transition-colors">
            <span>Next: Exclusion Rules</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 text-[var(--secondary)] leading-relaxed text-sm sm:text-base">
      <div>
        <div className="text-xs font-bold text-[var(--accent)] uppercase tracking-wider mb-2">User Guide / Extensions</div>
        <h1 className="text-3xl font-extrabold text-[var(--foreground)] mb-3">扩展安装、更新与 URL 协议规范</h1>
        <p className="text-[var(--secondary)]">
          MioClip 支持 <code>mioclip://</code> 自定义协议一键安装、URL 在线安装绑定更新源、划选即装与本地文件安装。
        </p>
      </div>

      <div className="space-y-6">
        <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2">五种安装方式（按推荐顺序）</h2>

        <div className="space-y-4">
          {/* Method 1: URL Scheme */}
          <div className="p-5 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-2">
            <div className="flex items-center gap-2 text-[var(--foreground)] font-bold text-base">
              <Zap size={18} className="text-amber-400" />
              <span>方式一：网页一键安装 (<code>mioclip://</code>) —— 最推荐</span>
            </div>
            <p className="text-xs sm:text-sm text-[var(--secondary)]">
              在官网扩展中心点击 <strong>「一键安装」</strong> 按钮，浏览器会自动唤起本地 MioClip 客户端，从远程 URL 下载并安装扩展，同时<strong>自动将该 URL 绑定为更新源</strong>，后续有新版时支持一键检测与升级。
            </p>
            <p className="text-xs text-[var(--secondary)]">
              <strong>注意：</strong>需要安装版（<code>setup.exe</code>）才支持（安装程序会自动注册 <code>mioclip://</code> 协议）。如果使用的是免安装版（<code>.zip</code>），请改用下方<strong>方式二：客户端内在线链接安装</strong>。
            </p>
          </div>

          {/* Method 2: Online URL inside app */}
          <div className="p-5 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-2">
            <div className="flex items-center gap-2 text-[var(--foreground)] font-bold text-base">
              <Link2 size={18} className="text-[var(--accent)]" />
              <span>方式二：客户端内在线链接安装 —— 推荐（优于下载离线包）</span>
            </div>
            <p className="text-xs sm:text-sm text-[var(--secondary)]">
              拿到第三方扩展的 HTTPS 直链（<code>.mioclipextz</code> 或 <code>Config.yaml</code>）后，建议直接在客户端 <strong>「扩展 → 通过链接安装」</strong> 中粘贴安装。相比手动下载离线包，在线链接会<strong>自动绑定更新源</strong>，无需占用下载目录，后续更新更省心。
            </p>
          </div>

          {/* Method 3: Snippet */}
          <div className="p-5 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-2">
            <div className="flex items-center gap-2 text-[var(--foreground)] font-bold text-base">
              <Sparkles size={18} className="text-amber-400" />
              <span>方式三：划词即装 Snippet (Magic Text Install)</span>
            </div>
            <p className="text-xs sm:text-sm text-[var(--secondary)]">
              在任意网页或文本中直接<strong>划选中以 <code># mioclip</code> 或 <code># popclip</code> 开头的配置代码</strong>，MioClip 会自动感知并浮出 <strong>「安装扩展」</strong> 按钮，免去复制粘贴与保存文件的繁琐步骤。
            </p>
          </div>

          {/* Method 4: Package Download */}
          <div className="p-5 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-2">
            <div className="flex items-center gap-2 text-[var(--foreground)] font-bold text-base">
              <Download size={18} className="text-[var(--secondary)]" />
              <span>方式四：下载离线扩展包 (.mioclipextz)</span>
            </div>
            <p className="text-xs sm:text-sm text-[var(--secondary)]">
              仅适合离线或无外网环境。下载 <code>.mioclipextz</code> 归档文件后双击（已与 MioClip 自动关联）或拖入 MioClip 窗口即可安装。注意：离线安装不会绑定在线更新源。
            </p>
          </div>

          {/* Method 5: Manual Folder */}
          <div className="p-5 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-2">
            <div className="flex items-center gap-2 text-[var(--foreground)] font-bold text-base">
              <FolderDown size={18} className="text-[var(--secondary)]" />
              <span>方式五：开发者手动目录模式 (.mioclipext)</span>
            </div>
            <p className="text-xs sm:text-sm text-[var(--secondary)]">
              在系统扩展目录 <code>%LOCALAPPDATA%\com.unifan.mioclip\extensions\</code> 下新建 <code>MyTool.mioclipext</code> 文件夹并放置 <code>Config.yaml</code> 即可进行实时本地调试。
            </p>
          </div>
        </div>
      </div>

      {/* Extension Management & Custom Icons */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2">扩展管理、批量更新与图标自定义</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1">
            <h3 className="font-bold text-[var(--foreground)] text-sm">应用内扩展商店与勾选批量更新</h3>
            <p className="text-xs text-[var(--secondary)]">内置<strong>发现扩展</strong>商店页签（虚拟化列表、自定义 HTTPS / 回环商店源、6 小时磁盘缓存与镜像回退，安装版与免安装版均可用）。启动单次检测扩展更新并在侧边栏与「更新扩展」按钮显示柔和红点；弹窗支持逐项勾选、全选、反选批量升级。</p>
          </div>
          <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1">
            <h3 className="font-bold text-[var(--foreground)] text-sm">独立图标外观定制</h3>
            <p className="text-xs text-[var(--secondary)]">点击扩展图标或调色板按钮可打开独立的外观弹窗，支持 Iconify 在线图标搜索（<code>iconify:&lt;prefix&gt;:&lt;name&gt;</code>，v0.3.0+ 本地磁盘缓存与多镜像回退）、90+ 内置图标库、自定义短文字（如 <code>译</code> / <code>AI</code>）或 ≤ 4 KB 内联 SVG 实时预览，随时恢复默认。</p>
          </div>
          <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1">
            <h3 className="font-bold text-[var(--foreground)] text-sm">多层文件夹、直接拖拽与撤销快捷键</h3>
            <p className="text-xs text-[var(--secondary)]">直接拖拽行即可调整顺序或放入文件夹（最多 4 层）；使用 <code>Ctrl+Z</code> / <code>Ctrl+Shift+Z</code> / <code>Ctrl+Y</code> 撤销/重做排序。新建文件夹与分隔符默认插在当前选中项之后并自动滚入视野；空文件夹自动隐藏展开箭头。</p>
          </div>
          <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1">
            <h3 className="font-bold text-[var(--foreground)] text-sm">查看源码、创建副本与内置剪切</h3>
            <p className="text-xs text-[var(--secondary)]">扩展详情支持查看源码（含一键「复制为 Snippet」）、创建本地副本、点击选项描述中的超链接，并内置可编辑区<strong>剪切（Cut）</strong>动作；若安装包的 <code>mioclip version</code> 高于当前应用将弹出升级提示框。</p>
          </div>
          <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1 sm:col-span-2">
            <h3 className="font-bold text-[var(--foreground)] text-sm">v0.6.0–v0.9.0 新能力：原生 Diff、UI 扩展、Tools Bar、离线扫码与文件工具</h3>
            <p className="text-xs text-[var(--secondary)]">新增<strong>声明式 UI 引擎</strong>（21 个原生原语，含 <code>diff</code> / <code>mioclip.showDiff</code>、<code>slider</code>、原生 <code>contextMenu</code>、拖入文件/文件夹 <code>on.fileDrop</code>、文档级 <code>on.paste</code>、自适应多行 <code>input</code>、可缩放窗口、带快捷键提示的 <code>menu</code>）、独立 <strong>Tools Bar</strong> 尺寸与竖向子菜单、共享 Rust <strong>简繁拼音搜索</strong>、纯 Rust <strong>离线二维码/条码识别</strong>（<code>image.scanCodes</code>）、<strong>8 GiB 单遍多算法流式 <code>crypto.hashFile</code></strong>、<code>image.process</code>、回收站 <code>fs.trash</code>/递归 <code>readDir</code>、128×128 高清应用图标与 <code>mioclip.dialog.*</code> 文件选择器。</p>
          </div>
        </div>
      </div>

      {/* URL Scheme Protocol Spec */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2">mioclip:// 自定义协议规范</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-[var(--border)] text-[var(--secondary)]">
                <th className="py-2.5 px-3">协议形式</th>
                <th className="py-2.5 px-3">参数说明</th>
                <th className="py-2.5 px-3">行为效果</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)] text-[var(--secondary)]">
              <tr>
                <td className="py-3 px-3 font-mono text-[var(--accent)]">mioclip://install-extension?url=&lt;URL&gt;</td>
                <td className="py-3 px-3"><code>url</code>: 远程扩展包地址（.mioclipextz / .yaml）</td>
                <td className="py-3 px-3">远程下载并安装，自动绑定该 URL 为更新源，支持后续自动更新。</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-mono text-[var(--accent)]">mioclip://install-extension?data=&lt;CODE&gt;</td>
                <td className="py-3 px-3"><code>data</code>: URL 编码后的 YAML / JSON 配置文本</td>
                <td className="py-3 px-3">直接将配置代码安装到客户端，无需经过剪贴板或本地文件。</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="pt-6 border-t border-[var(--border)] flex justify-between items-center text-xs">
        <Link href={getLocalizedHref("/guide/actions")} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--card)] border border-[var(--border)] text-[var(--secondary)] hover:text-[var(--foreground)] font-semibold transition-colors">
          <ArrowLeft size={14} />
          <span>上一页：内置动作</span>
        </Link>
        <Link href={getLocalizedHref("/guide/rules")} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--action)] hover:bg-[var(--action-hover)] text-[var(--action-text)] font-semibold transition-colors">
          <span>下一步：排除规则</span>
          <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  );
}
