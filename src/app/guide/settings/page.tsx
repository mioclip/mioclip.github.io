"use client";

import Link from "next/link";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { useI18n } from "@/i18n/LanguageContext";

export default function GuideSettingsPage() {
  const { lang } = useI18n();

  if (lang === "en") {
    return (
      <div className="space-y-8 text-[var(--secondary)] leading-relaxed text-sm sm:text-base">
        <div>
          <div className="text-xs font-bold text-[var(--accent)] uppercase tracking-wider mb-2">User Guide / Settings</div>
          <h1 className="text-3xl font-extrabold text-[var(--foreground)] mb-3">Preferences & Settings</h1>
          <p className="text-[var(--secondary)]">
            Customize MioClip&apos;s interactions, visual appearance, and system integration through the Preferences panel.
          </p>
        </div>

        <div className="space-y-6">
          <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2">Common Configuration Options</h2>

          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1">
              <h3 className="font-bold text-[var(--foreground)] text-sm text-[var(--accent)]">Start with Windows</h3>
              <p className="text-xs text-[var(--secondary)]">When enabled, MioClip launches automatically in the system tray on startup, ready at all times.</p>
            </div>

            <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1">
              <h3 className="font-bold text-[var(--foreground)] text-sm text-[var(--accent)]">Vertical Offset</h3>
              <p className="text-xs text-[var(--secondary)]">Fine-tune the pixel distance between the action bar and the selection boundary (default: 6px).</p>
            </div>

            <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1">
              <h3 className="font-bold text-[var(--foreground)] text-sm text-[var(--accent)]">Hold Trigger Duration</h3>
              <p className="text-xs text-[var(--secondary)]">Configure mouse hold duration required to trigger quick paste in text fields (default: 500ms).</p>
            </div>

            <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1">
              <h3 className="font-bold text-[var(--foreground)] text-sm text-[var(--accent)]">Global Passive Hotkey</h3>
              <p className="text-xs text-[var(--secondary)]">Customize global shortcut keys for passive trigger mode (e.g., <code>Ctrl+Alt+Q</code> or <code>Alt+Space</code>).</p>
            </div>

            <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1">
              <h3 className="font-bold text-[var(--foreground)] text-sm text-[var(--accent)]">Click Feedback</h3>
              <p className="text-xs text-[var(--secondary)]">Choose between displaying an Apple-style confirmation capsule pill after clicking a toolbar action (default) or disabling click confirmation feedback.</p>
            </div>

            <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1">
              <h3 className="font-bold text-[var(--foreground)] text-sm text-[var(--accent)]">Silent Startup</h3>
              <p className="text-xs text-[var(--secondary)]">Launch directly into the system tray with a brief status HUD banner instead of opening the main window on startup.</p>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-[var(--border)] flex justify-between items-center text-xs">
          <Link href="/guide/rules" className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--card)] border border-[var(--border)] text-[var(--secondary)] hover:text-[var(--foreground)] font-semibold transition-colors">
            <ArrowLeft size={14} />
            <span>Prev: Exclusion Rules</span>
          </Link>
          <Link href="/guide/troubleshooting" className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--action)] hover:bg-[var(--action-hover)] text-[var(--action-text)] font-semibold transition-colors">
            <span>Next: Troubleshooting FAQ</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 text-[var(--secondary)] leading-relaxed text-sm sm:text-base">
      <div>
        <div className="text-xs font-bold text-[var(--accent)] uppercase tracking-wider mb-2">User Guide / Settings</div>
        <h1 className="text-3xl font-extrabold text-[var(--foreground)] mb-3">偏好设置 (Settings)</h1>
        <p className="text-[var(--secondary)]">
          通过偏好设置面板，您可以随心所欲定制 MioClip 的交互行为、显示样式与系统集成。
        </p>
      </div>

      <div className="space-y-6">
        <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2">常用配置项说明</h2>

        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1">
            <h3 className="font-bold text-[var(--foreground)] text-sm text-[var(--accent)]">开机自动启动 (Start with Windows)</h3>
            <p className="text-xs text-[var(--secondary)]">开启后 MioClip 会在系统启动时自动在托盘中常驻运行，随时待命。</p>
          </div>

          <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1">
            <h3 className="font-bold text-[var(--foreground)] text-sm text-[var(--accent)]">动作栏垂直间距偏移 (Vertical Offset)</h3>
            <p className="text-xs text-[var(--secondary)]">支持微调浮动动作栏相对于选中文本顶部的像素距离（默认 6px），避免遮挡光标或上下行文字。</p>
          </div>

          <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1">
            <h3 className="font-bold text-[var(--foreground)] text-sm text-[var(--accent)]">长按阈值时间 (Hold Threshold)</h3>
            <p className="text-xs text-[var(--secondary)]">配置鼠标长按静止触发粘贴栏所需的时间（毫秒，默认 500ms）。</p>
          </div>

          <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1">
            <h3 className="font-bold text-[var(--foreground)] text-sm text-[var(--accent)]">全局被动唤醒热键 (Passive Hotkey)</h3>
            <p className="text-xs text-[var(--secondary)]">自定义被动模式下的键盘快捷键组合（例如 <code>Ctrl+Alt+Q</code> 或 <code>Alt+Space</code>）。</p>
          </div>

          <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1">
            <h3 className="font-bold text-[var(--foreground)] text-sm text-[var(--accent)]">点击反馈 (Click Feedback)</h3>
            <p className="text-xs text-[var(--secondary)]">点击弹出条动作后，可选择展示 Apple 风格确认胶囊提示（默认）或关闭点击确认反馈。</p>
          </div>

          <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1">
            <h3 className="font-bold text-[var(--foreground)] text-sm text-[var(--accent)]">静默启动 (Silent Startup)</h3>
            <p className="text-xs text-[var(--secondary)]">启动时不弹出主设置窗口，仅驻留后台托盘并显示一条轻量就绪提示横幅。</p>
          </div>
        </div>
      </div>

      <div className="pt-6 border-t border-[var(--border)] flex justify-between items-center text-xs">
        <Link href="/guide/rules" className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--card)] border border-[var(--border)] text-[var(--secondary)] hover:text-[var(--foreground)] font-semibold transition-colors">
          <ArrowLeft size={14} />
          <span>上一页：排除规则</span>
        </Link>
        <Link href="/guide/troubleshooting" className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--action)] hover:bg-[var(--action-hover)] text-[var(--action-text)] font-semibold transition-colors">
          <span>下一步：常见问题排查</span>
          <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  );
}
