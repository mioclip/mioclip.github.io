"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useI18n } from "@/i18n/LanguageContext";

export default function GuideTroubleshootingPage() {
  const { lang, getLocalizedHref } = useI18n();

  if (lang === "en") {
    return (
      <div className="space-y-8 text-[var(--secondary)] leading-relaxed text-sm sm:text-base">
        <div>
          <div className="text-xs font-bold text-[var(--accent)] uppercase tracking-wider mb-2">User Guide / Troubleshooting</div>
          <h1 className="text-3xl font-extrabold text-[var(--foreground)] mb-3">Troubleshooting & FAQ</h1>
          <p className="text-[var(--secondary)]">
            Frequently asked questions and troubleshooting steps for common scenarios.
          </p>
        </div>

        <div className="space-y-6">
          <div className="p-5 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-2">
            <h3 className="font-bold text-[var(--foreground)] text-base">Q: Why does text selection or the action bar not trigger on macOS (or stop working after an update)?</h3>
            <p className="text-xs sm:text-sm text-[var(--secondary)] leading-relaxed">
              A: Open <strong>System Settings → Privacy &amp; Security → Accessibility</strong> and make sure MioClip is enabled. If you upgraded an unsigned or ad-hoc-signed build, macOS may treat the new binary as untrusted — remove (<code>-</code>) the old MioClip entry, re-add it, and restart MioClip. (Note: <strong>Automation</strong> permission is only requested on demand when an extension runs AppleScript.)
            </p>
          </div>

          <div className="p-5 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-2">
            <h3 className="font-bold text-[var(--foreground)] text-base">Q: Why does the action bar not popup in some specific applications?</h3>
            <p className="text-xs sm:text-sm text-[var(--secondary)] leading-relaxed">
              A: First check <strong>Rules → Subscriptions / Apps / Websites</strong> in case a silent rule matched that app or URL (you can still press the global hotkey, default <code>Ctrl+Alt+Q</code>, to trigger on demand). Also, for elevated/admin programs (e.g. Task Manager, Registry Editor), Windows UIPI prevents non-admin processes from reading their UI — run MioClip as Administrator if you need support there.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-2">
            <h3 className="font-bold text-[var(--foreground)] text-base">Q: How do I completely uninstall an extension?</h3>
            <p className="text-xs sm:text-sm text-[var(--secondary)] leading-relaxed">
              A: Open MioClip <strong>Extensions</strong>, select the extension, and click the <strong>Delete (trash) button</strong> to uninstall it and clean up its saved options/update source automatically. You can also delete its <code>.mioclipext</code> folder manually via &quot;Open Extensions Folder&quot;.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-2">
            <h3 className="font-bold text-[var(--foreground)] text-base">Q: Does selecting text in Windows Terminal / SSH interrupt running commands?</h3>
            <p className="text-xs sm:text-sm text-[var(--secondary)] leading-relaxed">
              A: No. The official ruleset adapts Windows Terminal and common SSH/TUI tools to use <code>Ctrl+Shift+C</code> (or terminal-native shortcuts) instead of <code>Ctrl+C</code>. Click <strong>Sync Rules</strong> under <strong>Rules → Subscriptions</strong> to make sure you have the latest definitions.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-2">
            <h3 className="font-bold text-[var(--foreground)] text-base">Q: Why doesn&apos;t the middle-button hold Tools Bar trigger inside fullscreen games?</h3>
            <p className="text-xs sm:text-sm text-[var(--secondary)] leading-relaxed">
              A: That is intentional. MioClip applies 4-layer fullscreen/gaming suppression on Windows (hidden cursor, clipped cursor, <code>SHQueryUserNotificationState</code>, borderless fullscreen) and <code>AXFullScreen</code> suppression on macOS, plus an 80ms wheel grace window. You can also exclude specific apps under <strong>Rules → Tools</strong> or lower/raise hold sensitivity in Settings.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-2">
            <h3 className="font-bold text-[var(--foreground)] text-base">Q: An extension says it requires a newer MioClip version, or online updates are slow?</h3>
            <p className="text-xs sm:text-sm text-[var(--secondary)] leading-relaxed">
              A: Open <strong>Settings → About</strong> to update MioClip to the latest release (<strong>v0.6.0+</strong> is required for Declarative UI Engine panels, Tools Bar <code>commands</code>/<code>populateCommand</code>, <code>settings ui</code>, <code>mioclip.dialog.*</code>, and <code>appicon:</code> icons). If GitHub downloads are slow, switch the update route between <strong>Mirror</strong> and <strong>Official</strong>.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-2">
            <h3 className="font-bold text-[var(--foreground)] text-base">Q: How do I adjust spacing if the palette covers adjacent lines of text?</h3>
            <p className="text-xs sm:text-sm text-[var(--secondary)] leading-relaxed">
              A: Increase the &quot;Vertical Offset&quot; setting in Preferences (e.g. change 6px to 12px) to expand safety margins around selections.
            </p>
          </div>
        </div>

        <div className="pt-6 border-t border-[var(--border)] flex justify-between items-center text-xs">
          <Link href={getLocalizedHref("/guide/settings")} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--card)] border border-[var(--border)] text-[var(--secondary)] hover:text-[var(--foreground)] font-semibold transition-colors">
            <ArrowLeft size={14} />
            <span>Prev: Preferences</span>
          </Link>
          <Link href={getLocalizedHref("/dev")} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--action)] hover:bg-[var(--action-hover)] text-[var(--action-text)] font-semibold transition-colors">
            <span>Go to Developer Reference</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 text-[var(--secondary)] leading-relaxed text-sm sm:text-base">
      <div>
        <div className="text-xs font-bold text-[var(--accent)] uppercase tracking-wider mb-2">User Guide / Troubleshooting</div>
        <h1 className="text-3xl font-extrabold text-[var(--foreground)] mb-3">常见问题排查 (FAQ)</h1>
        <p className="text-[var(--secondary)]">
          汇集了日常使用中可能遇到的常见场景与解决方案。
        </p>
      </div>

      <div className="space-y-6">
        <div className="p-5 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-2">
          <h3 className="font-bold text-[var(--foreground)] text-base">Q: macOS 上无法划词弹出，或更新版本后失效怎么办？</h3>
          <p className="text-xs sm:text-sm text-[var(--secondary)] leading-relaxed">
            A: 请前往 <strong>系统设置 → 隐私与安全性 → 辅助功能</strong> 确认已勾选 MioClip。若你使用的是未公证的临时签名包，覆盖更新版本后 macOS 可能重置信任状态，请点击 <code>-</code> 移除旧条目后重新添加 MioClip 并重启即可。（「自动化」权限仅在扩展运行 AppleScript 时按需弹窗。）
          </p>
        </div>

        <div className="p-5 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-2">
          <h3 className="font-bold text-[var(--foreground)] text-base">Q: 在某些特定程序中划词没有弹出动作栏？</h3>
          <p className="text-xs sm:text-sm text-[var(--secondary)] leading-relaxed">
            A: 请先检查 <strong>规则 → 订阅 / 应用 / 网址</strong> 中是否命中了静默规则（此时仍可用全局快捷键默认 <code>Ctrl+Alt+Q</code> 手动唤醒）。另外针对以管理员权限运行的程序（如任务管理器、注册表编辑器），普通权限进程无法读取其 UI 元素，如需支持请以管理员身份运行 MioClip。
          </p>
        </div>

        <div className="p-5 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-2">
          <h3 className="font-bold text-[var(--foreground)] text-base">Q: 如何完全卸载某个不需要的扩展？</h3>
          <p className="text-xs sm:text-sm text-[var(--secondary)] leading-relaxed">
            A: 在 MioClip <strong>扩展</strong> 列表中直接点击该扩展的<strong>删除（垃圾桶）按钮</strong>即可安全卸载并自动清理关联配置与更新源；也可以点击「打开扩展文件夹」手动删除对应的 <code>.mioclipext</code> 文件夹。
          </p>
        </div>

        <div className="p-5 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-2">
          <h3 className="font-bold text-[var(--foreground)] text-base">Q: 在 Windows Terminal 或 SSH 终端里划词会误发 Ctrl+C 打断命令吗？</h3>
          <p className="text-xs sm:text-sm text-[var(--secondary)] leading-relaxed">
            A: 不会。官方规则订阅已为 Windows Terminal 及常见 SSH / TUI 工具适配了 <code>Ctrl+Shift+C</code> 等安全快捷键。在 <strong>规则 → 订阅</strong> 中点一下「同步规则」即可获取最新适配。
          </p>
        </div>

        <div className="p-5 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-2">
          <h3 className="font-bold text-[var(--foreground)] text-base">Q: 为什么全屏游戏里长按鼠标中键不会呼出快捷工具条？</h3>
          <p className="text-xs sm:text-sm text-[var(--secondary)] leading-relaxed">
            A: 这是为了防止误触。MioClip 在 Windows 上启用了 4 层全屏/游戏抑制（隐藏光标、光标锁定、系统通知状态、无边框全屏），macOS 上检测 <code>AXFullScreen</code>，并内置 80ms 滚轮宽限。你也可以在<strong>规则管理 → 工具条</strong>按应用单独屏蔽，或在设置中调整灵敏度档位。
          </p>
        </div>

        <div className="p-5 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-2">
          <h3 className="font-bold text-[var(--foreground)] text-base">Q: 提示扩展需要更高版本 MioClip，或检查更新较慢怎么办？</h3>
          <p className="text-xs sm:text-sm text-[var(--secondary)] leading-relaxed">
            A: 请前往 <strong>常规设置 → 关于</strong> 升级客户端（声明式 UI 引擎 面板、Tools Bar 命令/动态子菜单、<code>settings ui</code>、文件选择器与 <code>appicon:</code> 图标需要 <strong>v0.6.0 及以上</strong>）。若直连 GitHub 较慢，可切换镜像加速源后再试。
          </p>
        </div>

        <div className="p-5 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-2">
          <h3 className="font-bold text-[var(--foreground)] text-base">Q: 动作栏偶尔会遮挡下一行文字如何调整？</h3>
          <p className="text-xs sm:text-sm text-[var(--secondary)] leading-relaxed">
            A: 在设置界面中将「动作栏垂直间距」适当调大（例如从 6px 调整为 12px），即可扩大与选区的安全间距。
          </p>
        </div>
      </div>

      <div className="pt-6 border-t border-[var(--border)] flex justify-between items-center text-xs">
        <Link href={getLocalizedHref("/guide/settings")} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--card)] border border-[var(--border)] text-[var(--secondary)] hover:text-[var(--foreground)] font-semibold transition-colors">
          <ArrowLeft size={14} />
          <span>上一页：偏好设置</span>
        </Link>
        <Link href={getLocalizedHref("/dev")} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--action)] hover:bg-[var(--action-hover)] text-[var(--action-text)] font-semibold transition-colors">
          <span>进入开发者参考文档</span>
        </Link>
      </div>
    </div>
  );
}
