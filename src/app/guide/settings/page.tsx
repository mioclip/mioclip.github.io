"use client";

import Link from "next/link";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { useI18n } from "@/i18n/LanguageContext";

export default function GuideSettingsPage() {
  const { lang, getLocalizedHref } = useI18n();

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
              <h3 className="font-bold text-[var(--foreground)] text-sm text-[var(--accent)]">Launch at Login (Windows &amp; macOS)</h3>
              <p className="text-xs text-[var(--secondary)]">When enabled, MioClip launches automatically in the system tray on startup, ready at all times.</p>
            </div>

            <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1">
              <h3 className="font-bold text-[var(--foreground)] text-sm text-[var(--accent)]">Vertical &amp; Horizontal Offset</h3>
              <p className="text-xs text-[var(--secondary)]">Fine-tune the toolbar&apos;s DIP distance from the selection edge (with automatic HiDPI work-area flipping). Keyboard input and moving more than 150 DIP away for 500ms auto-dismiss the bar.</p>
            </div>

            <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1">
              <h3 className="font-bold text-[var(--foreground)] text-sm text-[var(--accent)]">Interface Scale (100%–150%)</h3>
              <p className="text-xs text-[var(--secondary)]">Adjust overall display scaling under <strong>Appearance &amp; Language → Interface scale</strong> (<code>100%</code> / <code>110%</code> / <code>120%</code> / <code>130%</code> / <code>140%</code> / <code>150%</code>, stored per-device in <code>local\locals.json</code>). Proportionally scales the main window, modals, popups, tooltips, floating action bar, submenus, and result bubbles.</p>
            </div>

            <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1">
              <h3 className="font-bold text-[var(--foreground)] text-sm text-[var(--accent)]">Toolbar Size, Overflow Collapse &amp; Tooltip Speed</h3>
              <p className="text-xs text-[var(--secondary)]">Choose device-local <strong>Toolbar Size</strong> presets (Compact <code>36px</code> / Standard <code>40px</code> default / Large <code>44px</code> / Extra Large <code>48px</code>, <code>32px</code> minimum text button width; stackable with Interface Scale and stored in <code>local\locals.json</code>), configure the maximum visible toolbar items (overflow items collapse into a <code>...</code> menu with automatic screen-width fallback), and set synced <strong>Tooltip Speed</strong> (Off / Fast / Normal / Slow default).</p>
            </div>

            <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1">
              <h3 className="font-bold text-[var(--foreground)] text-sm text-[var(--accent)]">Check Extension Updates on Startup</h3>
              <p className="text-xs text-[var(--secondary)]">Under <strong>General → System &amp; Shortcuts</strong> (enabled by default), MioClip runs a one-shot check for extension updates on launch and displays a subtle indicator dot on the sidebar and <strong>Update extensions</strong> button.</p>
            </div>

            <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1">
              <h3 className="font-bold text-[var(--foreground)] text-sm text-[var(--accent)]">Hold Trigger Duration</h3>
              <p className="text-xs text-[var(--secondary)]">Configure mouse hold duration required to trigger quick paste in text fields (default: 500ms).</p>
            </div>

            <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1">
              <h3 className="font-bold text-[var(--foreground)] text-sm text-[var(--accent)]">Global Hotkeys, Tools Bar Trigger &amp; Sensitivity (v0.6.0+)</h3>
              <p className="text-xs text-[var(--secondary)]">Configure the passive selection hotkey, standalone <strong>Process Clipboard</strong> shortcut, and <strong>Tools Bar</strong> hotkey or middle-button hold trigger (Strict <code>6</code> / Normal <code>10</code> / Relaxed <code>16 DIP</code> movement sensitivity, plus per-app Tools Bar rules under <strong>Rules → Tools</strong>). Extension panels also support <code>cursor</code> / <code>remember</code> / <code>perScreen</code> window position modes.</p>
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

        <div className="space-y-6">
          <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2">Settings Tabs: General, Trigger &amp; Position, Backup &amp; Sync, and About</h2>

          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1.5">
              <h3 className="font-bold text-[var(--foreground)] text-sm text-[var(--accent)]">Local Backup &amp; Cloud Sync (WebDAV / S3)</h3>
              <p className="text-xs text-[var(--secondary)]">
                Export or import manual <code>.zip</code> backups (with an <strong>Open Data Folder</strong> button that respects your default Windows file manager on a background thread). Cloud Sync stores a single rolling <code>mioclip-sync.zip</code> on WebDAV (Jianguoyun, Nextcloud, Alist, Synology) or S3-compatible storage (AWS S3, R2, MinIO, OSS, COS) using Windows DPAPI-encrypted credentials. Restore mirrors extensions, local rule packs, and settings cleanly—removing items deleted in the backup.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-2">
              <h3 className="font-bold text-[var(--foreground)] text-sm text-[var(--accent)]">Data Storage &amp; Sync Boundaries</h3>
              <p className="text-xs text-[var(--secondary)]">
                Data under <code>%LOCALAPPDATA%\com.unifan.mioclip\</code> is cleanly split into syncable root items and a machine-local <code>local\</code> folder:
              </p>
              <ul className="list-disc pl-5 text-xs text-[var(--secondary)] space-y-1">
                <li><strong>Root (synced / backed up):</strong> <code>settings.json</code> (language, behavior, OS-bucketed <code>app rules</code>, cross-platform <code>excluded urls</code>, extension order/icons/sources, and non-path/non-secret options), <code>rule_subscriptions.json</code>, <code>rules\</code> (locally imported rule packs), and <code>extensions\</code>.</li>
                <li><strong><code>local\locals.json</code> (device-only):</strong> theme, accent, window material, <code>ui scale</code>, <code>bar size</code>, <code>bar offset</code>, <code>bar offset x</code> (auto-migrated from pre-0.3.0 <code>settings.json</code>), <code>onboarding_version</code>, hotkey, startup/silent launch, update mirror preference, cloud sync provider tab, and <code>path</code> extension options.</li>
                <li><strong><code>local\secrets.json</code> &amp; <code>local\secret_storage\</code> (opt-in):</strong> extension API keys (<code>secret</code> options) and runtime <code>mioclip.storage.secret</code> entries, encrypted at rest with Windows DPAPI / macOS Keychain. Included during backup/restore only when <em>Include extension secrets</em> is enabled.</li>
                <li><strong>Other <code>local\</code> files (never backed up):</strong> <code>cloud_sync.json</code>, <code>stats.json</code>, <code>window_positions.json</code>, <code>mioclip.log</code>, <code>mioclip-crash.log</code>, <code>icon-cache\</code>, <code>store_cache\</code>, <code>storage\</code>, <code>cache\</code>, <code>data\</code>, and <code>rules_cache\</code> (synced extension KV lives in root <code>sync_storage\</code>).</li>
              </ul>
            </div>

            <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1">
              <h3 className="font-bold text-[var(--foreground)] text-sm text-[var(--accent)]">About, Updates &amp; Diagnostic Log Viewer</h3>
              <p className="text-xs text-[var(--secondary)]">
                Check for signed updates, switch between Mirror and Official routes, and install updates right inside <strong>Settings → About</strong> (action buttons and download progress are pinned above the embedded release notes card). When a new version is available, a subtle dot appears on both the sidebar <strong>Settings</strong> entry and the <strong>About</strong> tab. Open the built-in <strong>Diagnostic Log</strong> viewer (bounded at <code>5 MiB</code>, reset on launch) to inspect live logs with level filters, a searchable source picker (including <code>ext:&lt;id&gt;</code>), debounced search, and a per-device verbose logging toggle. You can also replay the interactive <strong>Onboarding Guide</strong> anytime from <strong>General → Open Guide</strong> or <strong>About → Start Guide</strong>.
              </p>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-[var(--border)] flex justify-between items-center text-xs">
          <Link href={getLocalizedHref("/guide/rules")} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--card)] border border-[var(--border)] text-[var(--secondary)] hover:text-[var(--foreground)] font-semibold transition-colors">
            <ArrowLeft size={14} />
            <span>Prev: Exclusion Rules</span>
          </Link>
          <Link href={getLocalizedHref("/guide/troubleshooting")} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--action)] hover:bg-[var(--action-hover)] text-[var(--action-text)] font-semibold transition-colors">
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
            <h3 className="font-bold text-[var(--foreground)] text-sm text-[var(--accent)]">开机自动启动 (Windows / macOS)</h3>
            <p className="text-xs text-[var(--secondary)]">开启后 MioClip 会在系统启动时自动在托盘中常驻运行，随时待命。</p>
          </div>

          <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1">
            <h3 className="font-bold text-[var(--foreground)] text-sm text-[var(--accent)]">垂直与水平偏移 (Offset)</h3>
            <p className="text-xs text-[var(--secondary)]">支持按 DIP 微调工具条相对选区的位置（配合 HiDPI 屏幕边界自动翻转）；输入键盘按键或鼠标离开动态区域 150 DIP 超过 500ms 时自动收起。</p>
          </div>

          <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1">
            <h3 className="font-bold text-[var(--foreground)] text-sm text-[var(--accent)]">界面缩放 (100%–150%)</h3>
            <p className="text-xs text-[var(--secondary)]">可在 <strong>外观与语言 → 界面缩放</strong> 中选择 <code>100%</code> / <code>110%</code> / <code>120%</code> / <code>130%</code> / <code>140%</code> / <code>150%</code> 六档实时缩放（按设备保存在 <code>local\locals.json</code>，不影响同步），等比放大主窗口、弹窗/下拉框、提示气泡、悬浮工具条、子菜单与结果气泡。</p>
          </div>

          <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1">
            <h3 className="font-bold text-[var(--foreground)] text-sm text-[var(--accent)]">工具条大小、溢出折叠与按钮提示速度</h3>
            <p className="text-xs text-[var(--secondary)]">提供按设备保存的四档<strong>工具条大小</strong>（紧凑 <code>36px</code> / 标准默认 <code>40px</code> / 舒适 <code>44px</code> / 特大 <code>48px</code>，最小文字宽度统一 <code>32px</code>，可与界面缩放叠加，存于 <code>local\locals.json</code>）、可配置最大可见动作数（超出自动折叠进 <code>...</code> 菜单并按屏幕宽度兜底），以及跨设备同步的四档<strong>按钮提示速度</strong>（关闭 / 快速 / 普通 / 慢速默认）。</p>
          </div>

          <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1">
            <h3 className="font-bold text-[var(--foreground)] text-sm text-[var(--accent)]">启动时自动检测扩展更新</h3>
            <p className="text-xs text-[var(--secondary)]">位于 <strong>常规设置 → 系统与快捷键</strong>（默认开启）。开启后启动时执行一次扩展更新检查，发现可更新扩展时在侧边栏与「更新扩展」按钮显示柔和红点提示。</p>
          </div>

          <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1">
            <h3 className="font-bold text-[var(--foreground)] text-sm text-[var(--accent)]">长按阈值时间 (Hold Threshold)</h3>
            <p className="text-xs text-[var(--secondary)]">配置鼠标长按静止触发粘贴栏所需的时间（毫秒，默认 500ms）。</p>
          </div>

          <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1">
            <h3 className="font-bold text-[var(--foreground)] text-sm text-[var(--accent)]">全局热键、Tools Bar 触发与灵敏度（v0.6.0+）</h3>
            <p className="text-xs text-[var(--secondary)]">支持配置被动划词热键、独立<strong>处理剪贴板</strong>快捷键，以及<strong>快捷工具条</strong>热键与中键长按灵敏度（严格 <code>6</code> / 标准 <code>10</code> / 宽松 <code>16 DIP</code>），并可在<strong>规则管理 → 工具条</strong>按应用屏蔽。扩展弹窗同时支持 <code>cursor</code> / <code>remember</code> / <code>perScreen</code> 定位模式。</p>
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

      <div className="space-y-6">
        <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2">页签说明：常规 / 触发与位置 / 备份与同步 / 关于</h2>

        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1.5">
            <h3 className="font-bold text-[var(--foreground)] text-sm text-[var(--accent)]">本地备份与云端同步（WebDAV / S3）</h3>
            <p className="text-xs text-[var(--secondary)]">
              支持手动导出/导入 <code>.zip</code> 备份包，并提供<strong>打开数据目录</strong>按钮（后台线程调用系统默认文件管理器，兼容 Directory Opus、Total Commander、Files 等且不卡界面）。云端同步使用单文件 <code>mioclip-sync.zip</code> 覆盖存储，支持坚果云/Nextcloud/Alist/群晖 WebDAV 及 AWS S3/R2/MinIO/OSS/COS；云端凭据通过 Windows DPAPI 加密保存于本机。恢复采用镜像替换，备份中已删除的扩展、本地规则或空密钥会同步清理。
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-2">
            <h3 className="font-bold text-[var(--foreground)] text-sm text-[var(--accent)]">数据目录分层与同步边界</h3>
            <p className="text-xs text-[var(--secondary)]">
              数据目录 <code>%LOCALAPPDATA%\com.unifan.mioclip\</code> 清晰分为可同步根目录与仅限本机的 <code>local\</code> 子目录：
            </p>
            <ul className="list-disc pl-5 text-xs text-[var(--secondary)] space-y-1">
              <li><strong>根目录（随备份/同步）：</strong><code>settings.json</code>（语言、行为、按系统分桶的 <code>app rules</code>、跨平台 <code>excluded urls</code>、扩展排序/图标/来源及普通扩展参数）、<code>rule_subscriptions.json</code>、<code>rules\</code>（本地导入的规则包）和 <code>extensions\</code>。</li>
              <li><strong><code>local\locals.json</code>（仅本机，永不进备份）：</strong>主题、强调色、窗口材质、<code>ui scale</code>、<code>bar size</code>、<code>bar offset</code>、<code>bar offset x</code>（自动从 v0.2.0 及更早版本的 <code>settings.json</code> 一次性迁移）、<code>onboarding_version</code>、全局热键、开机/静默启动、更新源、云同步页签及 <code>path</code> 类型扩展参数。</li>
              <li><strong><code>local\secrets.json</code> 与 <code>local\secret_storage\</code>（按需同步）：</strong>分别存放 <code>secret</code> 选项密钥与运行时 <code>mioclip.storage.secret</code> 数据，通过 Windows DPAPI / macOS Keychain 加密落盘，仅在勾选“包含扩展密钥”时同步。</li>
              <li><strong>其余 <code>local\</code> 文件（永不进备份）：</strong><code>cloud_sync.json</code>、<code>stats.json</code>、<code>window_positions.json</code>、<code>mioclip.log</code>、<code>mioclip-crash.log</code>、<code>icon-cache\</code>、<code>store_cache\</code>、<code>storage\</code>、<code>cache\</code>、<code>data\</code> 与 <code>rules_cache\</code>（可同步的扩展 KV 数据位于根目录 <code>sync_storage\</code>）。</li>
            </ul>
          </div>

          <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1">
            <h3 className="font-bold text-[var(--foreground)] text-sm text-[var(--accent)]">关于、更新提醒与诊断日志查看器</h3>
            <p className="text-xs text-[var(--secondary)]">
              原独立「关于」页已收纳至<strong>常规设置 → 关于</strong>，可检查签名更新与切换镜像优先级（操作按钮与下载进度条固定在更新日志卡片上方）；检测到新版本时，左侧导航栏<strong>常规设置</strong>与顶部<strong>关于</strong>页签会同步显示柔和红点提示。同时内置<strong>诊断日志</strong>查看器（上限 <code>5 MiB</code>、启动重置），支持按级别与来源（含 <code>ext:&lt;id&gt;</code>）筛选、防抖搜索及本机详细日志开关。此外，也可在<strong>常规设置 → 打开新手引导</strong>或<strong>关于 → 开始引导</strong>随时重开交互式新手引导。
            </p>
          </div>
        </div>
      </div>

      <div className="pt-6 border-t border-[var(--border)] flex justify-between items-center text-xs">
        <Link href={getLocalizedHref("/guide/rules")} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--card)] border border-[var(--border)] text-[var(--secondary)] hover:text-[var(--foreground)] font-semibold transition-colors">
          <ArrowLeft size={14} />
          <span>上一页：排除规则</span>
        </Link>
        <Link href={getLocalizedHref("/guide/troubleshooting")} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--action)] hover:bg-[var(--action-hover)] text-[var(--action-text)] font-semibold transition-colors">
          <span>下一步：常见问题排查</span>
          <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  );
}
