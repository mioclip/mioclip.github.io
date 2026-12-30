"use client";

import Link from "next/link";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { useI18n } from "@/i18n/LanguageContext";

export default function GuideBasicsPage() {
  const { lang, getLocalizedHref } = useI18n();

  if (lang === "en") {
    return (
      <div className="space-y-8 text-[var(--secondary)] leading-relaxed text-sm sm:text-base">
        <div>
          <div className="text-xs font-bold text-[var(--accent)] uppercase tracking-wider mb-2">User Guide / Basics</div>
          <h1 className="text-3xl font-extrabold text-[var(--foreground)] mb-3">Basics & Triggers</h1>
          <p className="text-[var(--secondary)]">
            MioClip provides multiple smart, low-friction trigger mechanisms to assist your workflow without getting in the way.
          </p>
        </div>

        <div className="space-y-6">
          <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2">Four Core Trigger Modes</h2>

          <div className="space-y-4">
            <div className="p-5 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-2">
              <h3 className="font-bold text-[var(--foreground)] text-base text-[var(--accent)]">1. Auto Selection Trigger</h3>
              <p className="text-xs sm:text-sm text-[var(--secondary)]">
                Drag, double-click, or triple-click to select text anywhere with your left mouse button. Upon releasing, the MioClip action palette floats right above the selection.
              </p>
              <p className="text-xs text-[var(--secondary)]">
                Smart Filtering: If an excluded app or fullscreen game is active, MioClip automatically stays silent.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-2">
              <h3 className="font-bold text-[var(--foreground)] text-base text-purple-400">2. Mouse Hold Trigger</h3>
              <p className="text-xs sm:text-sm text-[var(--secondary)]">
                Press and hold the left mouse button in an empty editable field for ~500ms <strong>or double-click</strong> to immediately bring up quick paste and action tools without pressing <code>Ctrl+V</code> / <code>⌘V</code>.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-2">
              <h3 className="font-bold text-[var(--foreground)] text-base text-emerald-400">3. Global Hotkey Trigger (Passive Mode)</h3>
              <p className="text-xs sm:text-sm text-[var(--secondary)]">
                If you prefer manual control, disable auto-trigger in Preferences and wake up the palette on-demand using a global shortcut (default: <code>Ctrl+Alt+Q</code> on Windows, customizable on macOS). You can also bind a standalone <strong>Process Clipboard</strong> shortcut (v0.6.0+) to run selection actions directly on clipboard text.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-2">
              <h3 className="font-bold text-[var(--foreground)] text-base text-[var(--accent)]">4. Independent Tools Bar &amp; Middle-Hold Trigger (v0.6.0+)</h3>
              <p className="text-xs sm:text-sm text-[var(--secondary)]">
                Hold the <strong>middle mouse button</strong> for <code>300ms</code> (with 80ms scroll-wheel grace and 4-layer fullscreen game suppression) or press your configured Tools Bar hotkey to open zero-selection extension commands and dynamic submenus anywhere. Trackpad users without a middle button can bind a shortcut in <strong>Settings → Shortcuts &amp; triggers</strong>. First-run users are greeted with an interactive <strong>Onboarding Wizard</strong> featuring virtual sandbox exercises (replayable anytime via <strong>General → Onboarding Guide</strong> or <strong>About → Start Guide</strong>).
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2">Toolbar Interactions</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1">
              <h3 className="font-bold text-[var(--foreground)]">Cascading Submenus &amp; Right-Click</h3>
              <p className="text-[var(--secondary)]">Hover folders or submenu extensions to expand up to 4 levels horizontally or in <strong>vertical submenu layout</strong> (v0.8.0+, with automatic screen-bounds clamping). Actions with both a primary command and submenu run the primary action on left-click and open the submenu on right-click.</p>
            </div>
            <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1">
              <h3 className="font-bold text-[var(--foreground)]">Markdown Bubbles, Detach/Pin &amp; Recall</h3>
              <p className="text-[var(--secondary)]">Slow actions collapse into a cancellable loading pill. Result bubbles natively render Markdown with scrolling for long output, support detaching/pinning as floating windows, and can be recalled via tray <strong>Show Last Result</strong>. Image/SVG bubbles support one-click copy (preserving GIF animation).</p>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-[var(--border)] flex justify-between items-center text-xs">
          <Link href={getLocalizedHref("/guide")} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--card)] border border-[var(--border)] text-[var(--secondary)] hover:text-[var(--foreground)] font-semibold transition-colors">
            <ArrowLeft size={14} />
            <span>Prev: Installation</span>
          </Link>
          <Link href={getLocalizedHref("/guide/tools-bar")} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--action)] hover:bg-[var(--action-hover)] text-[var(--action-text)] font-semibold transition-colors">
            <span>Next: Tools Bar</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 text-[var(--secondary)] leading-relaxed text-sm sm:text-base">
      <div>
        <div className="text-xs font-bold text-[var(--accent)] uppercase tracking-wider mb-2">User Guide / Basics</div>
        <h1 className="text-3xl font-extrabold text-[var(--foreground)] mb-3">基础交互与触发机制</h1>
        <p className="text-[var(--secondary)]">
          MioClip 提供了多种智能化、低干扰的触发方式，确保在不打扰您日常输入的前提下随叫随到。
        </p>
      </div>

      <div className="space-y-6">
        <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2">四种核心触发模式</h2>

        <div className="space-y-4">
          <div className="p-5 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-2">
            <h3 className="font-bold text-[var(--foreground)] text-base text-[var(--accent)]">1. 鼠标划选自动触发 (Auto Trigger)</h3>
            <p className="text-xs sm:text-sm text-[var(--secondary)]">
              在任意应用程序中使用鼠标左键拖拽、双击选词或三击选行，松开鼠标时，MioClip 动作栏会自动在选中文本的正上方弹出。
            </p>
            <p className="text-xs text-[var(--secondary)]">
              智能过滤：如果当前程序处于全屏游戏模式或特定排除名单中，MioClip 会自动静默不弹出。
            </p>
          </div>

          <div className="p-5 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-2">
            <h3 className="font-bold text-[var(--foreground)] text-base text-purple-400">2. 鼠标长按静止触发 (Hold Trigger)</h3>
            <p className="text-xs sm:text-sm text-[var(--secondary)]">
              在空白可编辑输入框内按住鼠标左键约 500ms 不动<strong>或直接双击输入框</strong>，即可自动呼出快捷粘贴与动作菜单，免去按 <code>Ctrl+V</code> / <code>⌘V</code> 的步骤。
            </p>
          </div>

          <div className="p-5 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-2">
            <h3 className="font-bold text-[var(--foreground)] text-base text-emerald-400">3. 全局热键被动触发 (Hotkey Mode)</h3>
            <p className="text-xs sm:text-sm text-[var(--secondary)]">
              如果您不希望每次选中文本都自动弹窗，可在设置中关闭「划选自动触发」，转为纯被动模式：划选文字后按下快捷键（Windows 默认 <code>Ctrl+Alt+Q</code>，macOS 可自定义）即刻唤醒动作栏。v0.6.0+ 还支持独立的「处理剪贴板」快捷键，无需划词直接对剪贴板内容弹出动作条。
            </p>
          </div>

          <div className="p-5 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-2">
            <h3 className="font-bold text-[var(--foreground)] text-base text-[var(--accent)]">4. 独立快捷工具条与中键长按呼出（v0.6.0+）</h3>
            <p className="text-xs sm:text-sm text-[var(--secondary)]">
              按住<strong>鼠标中键 300ms</strong>（内置 80ms 滚轮宽限与 4 层全屏游戏抑制）或按下工具条快捷键，即可随时呼出无需划词的扩展命令与动态子菜单；使用触控板或无中键鼠标时，可在「偏好设置 → 快捷键与触发」绑定快捷键。首次启动还提供交互式<strong>新手引导</strong>，通过虚拟沙盒快速上手划词、粘贴与工具条操作（可在「常规设置 → 新手引导」或「关于 → 开始引导」随时重开）。
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2">工具条进阶交互</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1">
            <h3 className="font-bold text-[var(--foreground)]">多级子菜单与右键展开</h3>
            <p className="text-[var(--secondary)]">悬停文件夹或子菜单扩展可横向或<strong>竖向布局</strong>（v0.8.0+，自动防出屏越界）逐层展开（最多 4 层）。同时带有主动作和子菜单的按钮，左键直接执行主动作、右键打开子菜单。</p>
          </div>
          <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1">
            <h3 className="font-bold text-[var(--foreground)]">Markdown 气泡、独立置顶与回看</h3>
            <p className="text-[var(--secondary)]">慢动作会自动折叠为可取消的加载胶囊。结果气泡原生支持轻量 Markdown 与长内容滚动，支持拆分为独立置顶浮窗，并可通过托盘「显示上次结果」快速回看。图片 / SVG 气泡支持一键复制（保留 GIF 动图）。</p>
          </div>
        </div>
      </div>

      <div className="pt-6 border-t border-[var(--border)] flex justify-between items-center text-xs">
        <Link href={getLocalizedHref("/guide")} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--card)] border border-[var(--border)] text-[var(--secondary)] hover:text-[var(--foreground)] font-semibold transition-colors">
          <ArrowLeft size={14} />
          <span>上一页：安装指南</span>
        </Link>
        <Link href={getLocalizedHref("/guide/tools-bar")} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--action)] hover:bg-[var(--action-hover)] text-[var(--action-text)] font-semibold transition-colors">
          <span>下一步：快捷工具条</span>
          <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  );
}
