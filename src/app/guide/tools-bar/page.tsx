"use client";

import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  FolderKanban,
  Keyboard,
  MousePointerClick,
  ShieldCheck,
  Sparkles,
  Wrench,
} from "lucide-react";
import { useI18n } from "@/i18n/LanguageContext";

export default function GuideToolsBarPage() {
  const { lang, getLocalizedHref } = useI18n();

  if (lang === "en") {
    return (
      <div className="space-y-8 text-[var(--secondary)] leading-relaxed text-sm sm:text-base">
        <div>
          <div className="text-xs font-bold text-[var(--accent)] uppercase tracking-wider mb-2">
            User Guide / Tools Bar (v0.6.0+)
          </div>
          <h1 className="text-3xl font-extrabold text-[var(--foreground)] mb-3 flex items-center gap-3">
            <Wrench className="text-[var(--accent)]" size={30} />
            <span>Independent Tools Bar</span>
          </h1>
          <p className="text-[var(--secondary)]">
            Starting in <strong>v0.6.0</strong>, MioClip ships a dedicated{" "}
            <strong className="text-[var(--foreground)]">Tools Bar</strong> alongside the Selection Bar.
            Summon launchers, clipboard history, snippets, and custom panels anywhere on your desktop —{" "}
            <strong className="text-[var(--foreground)]">without selecting any text</strong>.
          </p>
        </div>

        {/* 1. Selection Bar vs. Tools Bar */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2">
            1. Selection Bar vs. Tools Bar
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
            <div className="p-5 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-2">
              <div className="font-bold text-[var(--foreground)] flex items-center gap-2">
                <Sparkles size={16} className="text-[var(--accent)]" />
                <span>Selection Bar</span>
              </div>
              <p className="text-[var(--secondary)]">
                Appears when you select text or hold/double-click an editable field.
                Shows contextual actions like Copy, Paste, Translate, Search, and AI prompts for the selected text.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-2">
              <div className="font-bold text-[var(--foreground)] flex items-center gap-2">
                <Wrench size={16} className="text-[var(--accent)]" />
                <span>Tools Bar (Zero-Selection)</span>
              </div>
              <p className="text-[var(--secondary)]">
                Works anywhere — on the desktop, inside empty apps, or between windows.
                Opens extension panels, dynamic cascading submenus, and silent quick commands with zero text selected.
              </p>
            </div>
          </div>
        </section>

        {/* 2. Three Ways to Summon */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2">
            2. Three Ways to Summon the Tools Bar
          </h2>
          <div className="space-y-3 text-xs sm:text-sm">
            <div className="p-5 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1.5">
              <h3 className="font-bold text-[var(--foreground)] flex items-center gap-2">
                <MousePointerClick size={16} className="text-[var(--accent)]" />
                <span>Middle-Button Hold (300ms)</span>
              </h3>
              <p className="text-[var(--secondary)]">
                Press and hold the mouse middle button for <code>300ms</code> to pop the Tools Bar right at your cursor.
                Includes an <code>80ms</code> scroll-wheel grace period so regular scrolling never misfires, three movement sensitivity presets (<strong>Strict 6</strong> / <strong>Normal 10</strong> / <strong>Relaxed 16 DIP</strong>), and automatic 4-layer Windows fullscreen/game suppression (plus macOS <code>AXFullScreen</code> detection).
              </p>
            </div>

            <div className="p-5 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1.5">
              <h3 className="font-bold text-[var(--foreground)] flex items-center gap-2">
                <Keyboard size={16} className="text-[var(--accent)]" />
                <span>Global Tools Bar Hotkey</span>
              </h3>
              <p className="text-[var(--secondary)]">
                Using a trackpad or a mouse without a middle button? Bind a global shortcut under{" "}
                <strong>Settings → Shortcuts &amp; triggers</strong> to open the entire Tools Bar on demand.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1.5">
              <h3 className="font-bold text-[var(--foreground)] flex items-center gap-2">
                <Keyboard size={16} className="text-purple-400" />
                <span>Per-Command Direct Hotkey</span>
              </h3>
              <p className="text-[var(--secondary)]">
                Inside the <strong>Tools Commands</strong> tab, every individual command can have its own global hotkey — ideal for jumping straight into Clipboard History, Quick Launcher, or Snippets in a single keystroke.
              </p>
            </div>
          </div>
        </section>

        {/* 3. Managing & Organizing Commands */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2 flex items-center gap-2">
            <FolderKanban size={20} className="text-[var(--accent)]" />
            <span>3. Organizing the Tools Commands Tab</span>
          </h2>
          <div className="p-5 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-2.5 text-xs sm:text-sm">
            <ul className="list-disc pl-5 space-y-1.5 text-[var(--secondary)]">
              <li>
                <strong className="text-[var(--foreground)]">Drag-and-drop reordering &amp; nesting:</strong> Group related commands into folders (up to 4 levels deep) and add separators to keep the bar compact.
              </li>
              <li>
                <strong className="text-[var(--foreground)]">Icons &amp; Icon + Title display:</strong> Customize per-command icons (built-in Lucide, Iconify, SVG, or native app icons) and toggle side-by-side icon + label display where you want instant clarity.
              </li>
              <li>
                <strong className="text-[var(--foreground)]">Dynamic cascading submenus:</strong> Hover extensions that provide dynamic items (such as your pinned apps or snippet groups) to expand and launch them directly without opening a full panel.
              </li>
            </ul>
          </div>
        </section>

        {/* 4. Recommended Tools Bar Extensions */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2">
            4. Recommended Tools Bar Extensions
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs sm:text-sm">
            <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1.5">
              <div className="font-bold text-[var(--foreground)]">Quick Launcher</div>
              <p className="text-xs text-[var(--secondary)]">
                Pin frequently used apps, folders, and URLs with native cross-platform app icons and grouped cascading menus.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1.5">
              <div className="font-bold text-[var(--foreground)]">Clipboard History</div>
              <p className="text-xs text-[var(--secondary)]">
                Browse, search, and re-paste recent text and image copies directly from a resizable native floating panel.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1.5">
              <div className="font-bold text-[var(--foreground)]">Snippets</div>
              <p className="text-xs text-[var(--secondary)]">
                Store reusable replies, signatures, email addresses, and code blocks for instant one-click insertion anywhere.
              </p>
            </div>
          </div>
          <p className="text-xs text-[var(--secondary)]">
            Filter by the <strong>Tools Bar</strong> badge in the{" "}
            <Link href={getLocalizedHref("/extensions")} className="text-[var(--accent)] font-semibold hover:underline">
              Extension Hub
            </Link>{" "}
            or inside MioClip&apos;s in-app <strong>Discover</strong> tab to browse all Tools Bar extensions.
          </p>
        </section>

        {/* 5. Per-App Tools Bar Rules */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2 flex items-center gap-2">
            <ShieldCheck size={20} className="text-[var(--accent)]" />
            <span>5. Per-App Rules for Games &amp; CAD Apps</span>
          </h2>
          <div className="p-5 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-2 text-xs sm:text-sm">
            <p className="text-[var(--secondary)]">
              Apps like Blender, Figma, CAD editors, or MOBA/FPS games rely heavily on middle-button dragging to pan the canvas or camera.
              Open <strong>Rules → Tools Bar</strong> to silence middle-hold in specific apps while keeping your global hotkeys working everywhere.
              See{" "}
              <Link href={getLocalizedHref("/guide/rules")} className="text-[var(--accent)] font-semibold hover:underline">
                Rule Subscriptions &amp; Exclusions
              </Link>{" "}
              for details.
            </p>
          </div>
        </section>

        <div className="pt-6 border-t border-[var(--border)] flex justify-between items-center text-xs">
          <Link
            href={getLocalizedHref("/guide/basics")}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--card)] border border-[var(--border)] text-[var(--secondary)] hover:text-[var(--foreground)] font-semibold transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Prev: Basics &amp; Triggers</span>
          </Link>
          <Link
            href={getLocalizedHref("/guide/actions")}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--action)] hover:bg-[var(--action-hover)] text-[var(--action-text)] font-semibold transition-colors"
          >
            <span>Next: Built-in Actions</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 text-[var(--secondary)] leading-relaxed text-sm sm:text-base">
      <div>
        <div className="text-xs font-bold text-[var(--accent)] uppercase tracking-wider mb-2">
          使用指南 / 快捷工具条（v0.6.0+）
        </div>
        <h1 className="text-3xl font-extrabold text-[var(--foreground)] mb-3 flex items-center gap-3">
          <Wrench className="text-[var(--accent)]" size={30} />
          <span>独立快捷工具条（Tools Bar）</span>
        </h1>
        <p className="text-[var(--secondary)]">
          从 <strong>v0.6.0</strong> 开始，MioClip 在划词动作条之外新增了独立的{" "}
          <strong className="text-[var(--foreground)]">快捷工具条（Tools Bar）</strong>。
          <strong className="text-[var(--foreground)]">无需选中任何文本</strong>，即可在屏幕任意位置呼出快捷启动器、剪贴板历史、常用片段与各种原生效率面板。
        </p>
      </div>

      {/* 1. 划词条 vs 工具条 */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2">
          1. 它和「划词动作条」有什么区别？
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
          <div className="p-5 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-2">
            <div className="font-bold text-[var(--foreground)] flex items-center gap-2">
              <Sparkles size={16} className="text-[var(--accent)]" />
              <span>划词动作条（有选区）</span>
            </div>
            <p className="text-[var(--secondary)]">
              划选文本、双击选词或长按/双击空白输入框时弹出，围绕当前文本提供复制、粘贴、翻译、搜索、AI 处理等动作。
            </p>
          </div>

          <div className="p-5 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-2">
            <div className="font-bold text-[var(--foreground)] flex items-center gap-2">
              <Wrench size={16} className="text-[var(--accent)]" />
              <span>快捷工具条（零选区）</span>
            </div>
            <p className="text-[var(--secondary)]">
              在桌面、空窗口或任何应用中都能随时呼出，主打无需选词的扩展面板、动态级联子菜单与静默快捷命令。
            </p>
          </div>
        </div>
      </section>

      {/* 2. 三种呼出方式 */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2">
          2. 三种呼出方式
        </h2>
        <div className="space-y-3 text-xs sm:text-sm">
          <div className="p-5 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1.5">
            <h3 className="font-bold text-[var(--foreground)] flex items-center gap-2">
              <MousePointerClick size={16} className="text-[var(--accent)]" />
              <span>长按鼠标中键（300ms）</span>
            </h3>
            <p className="text-[var(--secondary)]">
              按住鼠标中键约 <code>300ms</code> 即可在光标处弹出工具条。内置 <code>80ms</code> 滚轮宽限防止日常滚动误触，提供 3 档移动灵敏度（<strong>严格 6</strong> / <strong>标准 10</strong> / <strong>宽松 16 DIP</strong>），并默认启用 Windows 4 层全屏/游戏抑制与 macOS <code>AXFullScreen</code> 全屏检测。
            </p>
          </div>

          <div className="p-5 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1.5">
            <h3 className="font-bold text-[var(--foreground)] flex items-center gap-2">
              <Keyboard size={16} className="text-[var(--accent)]" />
              <span>工具条全局快捷键</span>
            </h3>
            <p className="text-[var(--secondary)]">
              使用触控板或没有中键的鼠标时，可在 <strong>偏好设置 → 快捷键与触发</strong> 中绑定全局快捷键，一键呼出整个快捷工具条。
            </p>
          </div>

          <div className="p-5 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1.5">
            <h3 className="font-bold text-[var(--foreground)] flex items-center gap-2">
              <Keyboard size={16} className="text-purple-400" />
              <span>单条命令独立热键</span>
            </h3>
            <p className="text-[var(--secondary)]">
              在 <strong>工具命令</strong> 页签中，每条命令都可以单独绑定全局快捷键，例如直接一键打开剪贴板历史、快捷启动器或常用片段面板。
            </p>
          </div>
        </div>
      </section>

      {/* 3. 工具命令页签管理 */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2 flex items-center gap-2">
          <FolderKanban size={20} className="text-[var(--accent)]" />
          <span>3. 在「工具命令」页签里自由编排</span>
        </h2>
        <div className="p-5 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-2.5 text-xs sm:text-sm">
          <ul className="list-disc pl-5 space-y-1.5 text-[var(--secondary)]">
            <li>
              <strong className="text-[var(--foreground)]">拖拽排序、分组与分隔符：</strong>支持把常用命令拖进文件夹（最多 4 层嵌套）或插入分隔符，让工具条始终保持清爽顺手。
            </li>
            <li>
              <strong className="text-[var(--foreground)]">自定义图标与图文并显：</strong>支持切换内置 Lucide、Iconify、SVG 或原生应用图标，也能为需要的项开启「图标 + 文字」显示。
            </li>
            <li>
              <strong className="text-[var(--foreground)]">动态级联子菜单：</strong>像快捷启动或常用片段这类扩展，悬停即可横向展开你的启动项/分组列表，不用先打开面板也能一键直达。
            </li>
          </ul>
        </div>
      </section>

      {/* 4. 推荐搭配扩展 */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2">
          4. 推荐搭配的工具条扩展
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs sm:text-sm">
          <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1.5">
            <div className="font-bold text-[var(--foreground)]">快捷启动（Quick Launcher）</div>
            <p className="text-xs text-[var(--secondary)]">
              集中管理常用应用、文件夹与网址，支持自动识别原生应用图标、分组与子菜单直达。
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1.5">
            <div className="font-bold text-[var(--foreground)]">剪贴板历史</div>
            <p className="text-xs text-[var(--secondary)]">
              记录并搜索最近的文本与图片剪贴板内容，支持在可缩放浮窗中快速回贴。
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1.5">
            <div className="font-bold text-[var(--foreground)]">常用片段（Snippets）</div>
            <p className="text-xs text-[var(--secondary)]">
              存放常用回复、邮箱、签名与代码模板，随时从工具条一键插入到当前光标处。
            </p>
          </div>
        </div>
        <p className="text-xs text-[var(--secondary)]">
          前往{" "}
          <Link href={getLocalizedHref("/extensions")} className="text-[var(--accent)] font-semibold hover:underline">
            扩展中心
          </Link>{" "}
          或客户端「发现扩展」页签，勾选 <strong>工具条</strong> 筛选即可查看全部工具条扩展。
        </p>
      </section>

      {/* 5. 按应用工具条规则 */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2 flex items-center gap-2">
          <ShieldCheck size={20} className="text-[var(--accent)]" />
          <span>5. 为游戏 / 设计 / 建模软件单独屏蔽</span>
        </h2>
        <div className="p-5 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-2 text-xs sm:text-sm">
          <p className="text-[var(--secondary)]">
            Blender、Figma、CAD 等软件以及部分游戏会频繁使用「按住中键拖动画布/视角」。你可以在 <strong>规则管理 → 工具条</strong> 中为这些应用单独禁用中键长按触发（全局快捷键依然随时可用）。详见{" "}
            <Link href={getLocalizedHref("/guide/rules")} className="text-[var(--accent)] font-semibold hover:underline">
              规则订阅与排除设置
            </Link>
            。
          </p>
        </div>
      </section>

      <div className="pt-6 border-t border-[var(--border)] flex justify-between items-center text-xs">
        <Link
          href={getLocalizedHref("/guide/basics")}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--card)] border border-[var(--border)] text-[var(--secondary)] hover:text-[var(--foreground)] font-semibold transition-colors"
        >
          <ArrowLeft size={14} />
          <span>上一页：基础与触发机制</span>
        </Link>
        <Link
          href={getLocalizedHref("/guide/actions")}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--action)] hover:bg-[var(--action-hover)] text-[var(--action-text)] font-semibold transition-colors"
        >
          <span>下一步：内置快捷动作</span>
          <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  );
}
