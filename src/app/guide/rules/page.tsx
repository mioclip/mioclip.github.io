"use client";

import Link from "next/link";
import { ArrowRight, ArrowLeft, Shield, Globe, Monitor, Zap, Wrench, Sparkles } from "lucide-react";
import { useI18n } from "@/i18n/LanguageContext";

export default function GuideRulesPage() {
  const { lang, getLocalizedHref } = useI18n();

  if (lang === "en") {
    return (
      <div className="space-y-8 text-[var(--secondary)] leading-relaxed text-sm sm:text-base">
        <div>
          <div className="text-xs font-bold text-[var(--accent)] uppercase tracking-wider mb-2">User Guide / Rules & Subscriptions</div>
          <h1 className="text-3xl font-extrabold text-[var(--foreground)] mb-3">Rule Subscriptions & Exclusions (Apps & Websites)</h1>
          <p className="text-[var(--secondary)]">
            Manage built-in &amp; community <strong>Rule Subscriptions</strong>, per-application capture modes, and website exclusion patterns so MioClip stays fast and unobtrusive everywhere.
          </p>
        </div>

        {/* Core highlight notice */}
        <div className="p-4 rounded-xl bg-[var(--card-hover)] border border-[var(--border)] flex items-start gap-3">
          <Zap className="text-[var(--accent)] mt-0.5 flex-shrink-0" size={18} />
          <div className="text-xs sm:text-sm text-[var(--secondary)]">
            <strong className="text-[var(--foreground)]">Manual Priority & Global Hotkey:</strong> Local rules added in <strong>Apps</strong>, <strong>Websites</strong>, or <strong>Tools Bar</strong> always override any subscribed rule. Even in silent/disabled apps, pressing your global hotkey (default: <code className="text-[var(--foreground)] bg-[var(--card-hover)] px-1.5 py-0.5 rounded">Ctrl + Alt + Q</code>) brings up the toolbar on demand.
          </div>
        </div>

        {/* Section 0: Rule Subscriptions */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 border-b border-[var(--border)] pb-2">
            <Sparkles className="text-[var(--accent)]" size={20} />
            <h2 className="text-xl font-bold text-[var(--foreground)]">1. Rule Subscriptions</h2>
          </div>
          <p className="text-xs sm:text-sm text-[var(--secondary)]">
            MioClip comes pre-subscribed to the official ruleset (<code>mioclip/mioclip-rules</code>) and checks for updates automatically on startup via ETag caching — including remote-desktop silencing, Office/WPS tweaks, and safe <strong>Windows Terminal / TUI</strong> capture (<code>Ctrl+Shift+C</code> so running commands aren&apos;t interrupted).
          </p>
          <div className="grid sm:grid-cols-2 gap-3 text-xs">
            <div className="p-3.5 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1">
              <h3 className="font-bold text-[var(--foreground)]">Multiple Ways to Subscribe</h3>
              <p className="text-[var(--secondary)]">Add an HTTPS <code>rules.json</code> URL, import/drag-drop a local <code>.json</code> file, or click a <code>mioclip://subscribe-rules?url=...</code> link.</p>
            </div>
            <div className="p-3.5 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1">
              <h3 className="font-bold text-[var(--foreground)]">Clean Child Rules & Help Popover</h3>
              <p className="text-[var(--secondary)]">Subscriptions start collapsed. Expand to toggle individual rules, or click the <strong>!</strong> button on any item to inspect its description and matched targets.</p>
            </div>
          </div>
          <div className="text-xs">
            <Link href={getLocalizedHref("/dev/rules")} className="text-[var(--accent)] font-semibold hover:underline">
              Learn how to create and publish your own rule subscription (<code>mioclip.rules/v1</code>) →
            </Link>
          </div>
        </div>

        {/* Section 1: Application Rules */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 border-b border-[var(--border)] pb-2">
            <Monitor className="text-[var(--accent)]" size={20} />
            <h2 className="text-xl font-bold text-[var(--foreground)]">2. Application Rules & Capture Modes</h2>
          </div>
          <p className="text-xs sm:text-sm text-[var(--secondary)]">
            Override capture behavior for specific executables with 3 per-app modes (local app rules always take precedence over subscriptions):
          </p>

          <div className="grid sm:grid-cols-3 gap-3 text-xs">
            <div className="p-3.5 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1">
              <h3 className="font-bold text-[var(--foreground)]">Disabled (Silent)</h3>
              <p className="text-[var(--secondary)]">Completely disables automatic selection, hold, and double-click triggers (ideal for remote desktop or full-screen games).</p>
            </div>
            <div className="p-3.5 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1">
              <h3 className="font-bold text-[var(--foreground)]">Non-invasive (UIA Only)</h3>
              <p className="text-[var(--secondary)]">Reads selections purely via UI Automation without ever injecting automatic Ctrl+C keystrokes on mouse release.</p>
            </div>
            <div className="p-3.5 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1">
              <h3 className="font-bold text-[var(--foreground)]">Clipboard Fallback</h3>
              <p className="text-[var(--secondary)]">Forces clipboard copy fallback when UI Automation yields nothing, even with non-standard cursors.</p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            <div className="p-3.5 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1">
              <h3 className="font-bold text-[var(--foreground)] text-xs text-[var(--accent)]">Process Name Matching</h3>
              <p className="text-xs text-[var(--secondary)]">Type <code>code</code> or <code>code.exe</code> on Windows, or app/process names on macOS. Matching is case-insensitive and rules are stored in separate per-OS buckets so cross-platform sync stays clean.</p>
            </div>
            <div className="p-3.5 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1">
              <h3 className="font-bold text-[var(--foreground)] text-xs text-[var(--accent)]">Wildcards Support</h3>
              <p className="text-xs text-[var(--secondary)]">Use <code>*game*</code> or <code>sublime*</code> to exclude groups of related background applications.</p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[var(--well)] border border-[var(--border)] space-y-2">
            <h4 className="text-xs font-bold text-[var(--foreground)] uppercase tracking-wider">Interactive App Picker</h4>
            <ul className="text-xs text-[var(--secondary)] space-y-1.5 list-disc list-inside">
              <li>Click <strong>&quot;Select from Running Apps...&quot;</strong> in Settings to open a fast, multi-threaded background process scanner.</li>
              <li>Filter running desktop applications in real-time or toggle <strong>&quot;Include Background Processes&quot;</strong>.</li>
              <li>Or click <strong>&quot;Browse .exe file...&quot;</strong> to directly pick any executable on your disk.</li>
            </ul>
          </div>
        </div>

        {/* Section 2: Website & URL Rules */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 border-b border-[var(--border)] pb-2">
            <Globe className="text-[var(--accent)]" size={20} />
            <h2 className="text-xl font-bold text-[var(--foreground)]">3. Website & Domain Rules</h2>
          </div>
          <p className="text-xs sm:text-sm text-[var(--secondary)]">
            Silence popups on rich web applications like Figma, Notion, Google Docs, or GitHub Code Editor:
          </p>

          <div className="overflow-x-auto rounded-xl border border-[var(--border)] bg-[var(--well)]">
            <table className="w-full text-left text-xs">
              <thead className="bg-[var(--card)] text-[var(--secondary)] font-semibold border-b border-[var(--border)]">
                <tr>
                  <th className="p-3">Rule Syntax</th>
                  <th className="p-3">Example</th>
                  <th className="p-3">Behavior & Matching Scope</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)] text-[var(--secondary)]">
                <tr>
                  <td className="p-3 font-mono text-[var(--accent)] font-semibold">Exact Domain</td>
                  <td className="p-3 font-mono text-[var(--foreground)]">figma.com</td>
                  <td className="p-3">Excludes root domain and pages, but allows subdomains like <code className="text-[var(--secondary)]">docs.figma.com</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[var(--accent)] font-semibold">Subdomain Wildcard</td>
                  <td className="p-3 font-mono text-[var(--foreground)]">*.github.com</td>
                  <td className="p-3">Excludes all subdomains (<code className="text-[var(--secondary)]">gist.github.com</code>, <code className="text-[var(--secondary)]">raw.github.com</code>, etc.).</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[var(--accent)] font-semibold">Deep Path Pattern</td>
                  <td className="p-3 font-mono text-[var(--foreground)]">github.com/*/edit/*</td>
                  <td className="p-3">Suppresses only inside code editing pages, normal browsing stays active.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-emerald-400 font-semibold">Whitelist Exception (!)</td>
                  <td className="p-3 font-mono text-[var(--foreground)]">!docs.figma.com</td>
                  <td className="p-3"><strong className="text-emerald-400">Highest priority</strong>: Overrides broad wildcard rules and allows popups.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-purple-400 font-semibold">Regex Pattern (regex:)</td>
                  <td className="p-3 font-mono text-[var(--foreground)]">regex:.*notion\.site/p/.*</td>
                  <td className="p-3">Matches complex dynamic URLs with zero-alloc global compiled caching.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Section 4: Quick Tools Bar Rules */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 border-b border-[var(--border)] pb-2">
            <Wrench className="text-[var(--accent)]" size={20} />
            <h2 className="text-xl font-bold text-[var(--foreground)]">4. Quick Tools Bar Rules &amp; Game Suppression</h2>
          </div>
          <p className="text-xs sm:text-sm text-[var(--secondary)]">
            Control where the independent Quick Tools Bar (middle-button hold trigger) stays quiet—ideal for CAD tools, 3D editors, and fullscreen games:
          </p>
          <div className="grid sm:grid-cols-2 gap-3 text-xs">
            <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1">
              <h3 className="font-bold text-[var(--foreground)]">Per-App Tools Bar Rules</h3>
              <p className="text-[var(--secondary)]">Add executables or app names under <strong>Rules → Tools Bar</strong> to silence the middle-hold trigger inside specific apps (stored separately per OS).</p>
            </div>
            <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1">
              <h3 className="font-bold text-[var(--foreground)]">Automatic Fullscreen Suppression</h3>
              <p className="text-[var(--secondary)]">Includes 4-layer Windows fullscreen game detection and macOS <code>AXFullScreen</code> suppression, plus adjustable drag sensitivity (<code>6</code> / <code>10</code> / <code>16 DIP</code>) in Settings.</p>
            </div>
          </div>
        </div>

        {/* Section 5: Multi-browser Architecture */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 border-b border-[var(--border)] pb-2">
            <Shield className="text-[var(--accent)]" size={20} />
            <h2 className="text-xl font-bold text-[var(--foreground)]">5. Supported Browsers & Architecture</h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1">
              <h3 className="font-bold text-[var(--foreground)] text-xs text-[var(--accent)]">Chromium & Firefox Support</h3>
              <p className="text-xs text-[var(--secondary)]">
                Native support for Chrome, Edge, Brave, Vivaldi, Opera, Arc, 360 Browser, Firefox, Zen Browser, and all derivatives.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1">
              <h3 className="font-bold text-[var(--foreground)] text-xs text-[var(--accent)]">600ms Multi-Window TTL Cache</h3>
              <p className="text-xs text-[var(--secondary)]">
                Independent cache per window handle. Switching tabs or browsers yields instant ~0ms lookup without UI freezing.
              </p>
            </div>
          </div>
        </div>

        {/* Pagination Nav */}
        <div className="pt-6 border-t border-[var(--border)] flex justify-between items-center text-xs">
          <Link href={getLocalizedHref("/guide/extensions")} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--card)] border border-[var(--border)] text-[var(--secondary)] hover:text-[var(--foreground)] font-semibold transition-colors">
            <ArrowLeft size={14} />
            <span>Prev: Extensions</span>
          </Link>
          <Link href={getLocalizedHref("/guide/settings")} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--action)] hover:bg-[var(--action-hover)] text-[var(--action-text)] font-semibold transition-colors">
            <span>Next: Preferences & Settings</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 text-[var(--secondary)] leading-relaxed text-sm sm:text-base">
        <div>
          <div className="text-xs font-bold text-[var(--accent)] uppercase tracking-wider mb-2">用户使用指南 / 规则订阅与排除</div>
          <h1 className="text-3xl font-extrabold text-[var(--foreground)] mb-3">规则订阅与排除设置 (Rules & Subscriptions)</h1>
          <p className="text-[var(--secondary)]">
            通过内置与社区的 <strong>规则订阅源</strong>、本地 <strong>应用取词策略</strong> 与 <strong>网址屏蔽规则</strong>，精细控制 MioClip 在不同软件与网页中的弹窗行为与取词方式。
          </p>
        </div>

        {/* 核心亮点提示 */}
        <div className="p-4 rounded-xl bg-[var(--card-hover)] border border-[var(--border)] flex items-start gap-3">
          <Zap className="text-[var(--accent)] mt-0.5 flex-shrink-0" size={18} />
          <div className="text-xs sm:text-sm text-[var(--secondary)]">
            <strong className="text-[var(--foreground)]">用户本地规则优先 &amp; 快捷键随时生效：</strong>您在「应用规则 / 网址规则 / 工具条规则」中手动添加的条目永远优先于所有订阅源；即便应用被设为「完全静默」，使用全局快捷键（默认 <code className="text-[var(--foreground)] bg-[var(--card-hover)] px-1.5 py-0.5 rounded">Ctrl + Alt + Q</code>）仍可随时呼出动作栏。
          </div>
        </div>

        {/* 第零部分：规则订阅 */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 border-b border-[var(--border)] pb-2">
            <Sparkles className="text-[var(--accent)]" size={20} />
            <h2 className="text-xl font-bold text-[var(--foreground)]">1. 规则订阅源 (Subscriptions)</h2>
          </div>
          <p className="text-xs sm:text-sm text-[var(--secondary)]">
            MioClip 默认内置并开启官方规则订阅（<code>mioclip/mioclip-rules</code>），每次启动自动通过 ETag 条件请求静默同步最新适配（例如远程控制静默、Office / WPS 深度适配、Windows Terminal / SSH / TUI 终端改用 <code>Ctrl+Shift+C</code> 防中断等）。
          </p>
          <div className="grid sm:grid-cols-2 gap-3 text-xs">
            <div className="p-3.5 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1">
              <h3 className="font-bold text-[var(--foreground)]">多种订阅导入方式</h3>
              <p className="text-[var(--secondary)]">支持输入在线 HTTPS 清单链接、拖入或导入本地 <code>.json</code> 文件，以及网页端点击 <code>mioclip://subscribe-rules?url=...</code> 一键拉起订阅。</p>
            </div>
            <div className="p-3.5 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1">
              <h3 className="font-bold text-[var(--foreground)]">清爽子规则与 ! 帮助浮框</h3>
              <p className="text-[var(--secondary)]">订阅卡片默认折叠；展开后可单独开关每一条规则，点击右侧 <strong>!</strong> 图标可弹出浮框查看详细说明与匹配进程。</p>
            </div>
          </div>
          <div className="text-xs">
            <Link href={getLocalizedHref("/dev/rules")} className="text-[var(--accent)] font-semibold hover:underline">
              开发者手册：查看如何编写、测试并发布你自己的订阅规则集（<code>mioclip.rules/v1</code>）→
            </Link>
          </div>
        </div>

        {/* 第一部分：应用规则 */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 border-b border-[var(--border)] pb-2">
            <Monitor className="text-[var(--accent)]" size={20} />
            <h2 className="text-xl font-bold text-[var(--foreground)]">2. 本地应用规则与取词模式</h2>
          </div>
          <p className="text-xs sm:text-sm text-[var(--secondary)]">
            你可以为任意进程单独指定取词模式，手动添加的规则会直接覆写订阅里的默认策略：
          </p>

          <div className="grid sm:grid-cols-3 gap-3 text-xs">
            <div className="p-3.5 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1">
              <h3 className="font-bold text-[var(--foreground)]">完全静默 (Disabled)</h3>
              <p className="text-[var(--secondary)]">彻底屏蔽鼠标划词、双击与长按弹出，适合远程控制客户端、全屏游戏与全屏演示工具。</p>
            </div>
            <div className="p-3.5 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1">
              <h3 className="font-bold text-[var(--foreground)]">无感取词 (Non-invasive)</h3>
              <p className="text-[var(--secondary)]">仅通过 UIA 无感读取选区，严禁松手时自动注入 Ctrl+C，避免触发 Excel 蚂蚁线或打断自带浮动栏。</p>
            </div>
            <div className="p-3.5 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1">
              <h3 className="font-bold text-[var(--foreground)]">剪贴板增强 (Clipboard)</h3>
              <p className="text-[var(--secondary)]">针对不支持 UIA 或使用非标准光标的老旧自绘软件，强制启用剪贴板回退抓取选区。</p>
            </div>
          </div>

        <div className="grid sm:grid-cols-2 gap-3">
          <div className="p-3.5 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1">
            <h3 className="font-bold text-[var(--foreground)] text-xs text-[var(--accent)]">进程名精准匹配</h3>
            <p className="text-xs text-[var(--secondary)]">Windows 输入 <code>code</code> 或 <code>code.exe</code>，macOS 输入应用或进程名即可；忽略大小写，且按操作系统分桶存储，跨平台同步互不干扰。</p>
          </div>
          <div className="p-3.5 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1">
            <h3 className="font-bold text-[var(--foreground)] text-xs text-[var(--accent)]">通配符模糊匹配</h3>
            <p className="text-xs text-[var(--secondary)]">支持 <code>*game*</code>、<code>sublime*</code> 等模式，一键批量排除同系列应用。</p>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-[var(--well)] border border-[var(--border)] space-y-2">
          <h4 className="text-xs font-bold text-[var(--foreground)] uppercase tracking-wider">可视化运行中应用选择器</h4>
          <ul className="text-xs text-[var(--secondary)] space-y-1.5 list-disc list-inside">
            <li>在设置中点击 <strong>「从运行中的应用选择...」</strong>，后台多线程极速扫描桌面窗口与进程，UI 全程 0 卡顿。</li>
            <li>支持实时输入进程名或窗口标题即时搜索过滤，可自由勾选 <strong>「包含后台进程」</strong>。</li>
            <li>亦可点击 <strong>「浏览 .exe 文件...」</strong> 直接通过文件管理器选择磁盘中的程序。</li>
          </ul>
        </div>
      </div>

      {/* 第二部分：网址排除规则 */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 border-b border-[var(--border)] pb-2">
          <Globe className="text-[var(--accent)]" size={20} />
          <h2 className="text-xl font-bold text-[var(--foreground)]">3. 网站与 URL 规则</h2>
        </div>
        <p className="text-xs sm:text-sm text-[var(--secondary)]">
          针对 Figma、Notion、语雀、飞书文档、Google Docs 或特定网页路径进行精细化控制：
        </p>

        <div className="overflow-x-auto rounded-xl border border-[var(--border)] bg-[var(--well)]">
          <table className="w-full text-left text-xs">
            <thead className="bg-[var(--card)] text-[var(--secondary)] font-semibold border-b border-[var(--border)]">
              <tr>
                <th className="p-3">规则语法</th>
                <th className="p-3">示例</th>
                <th className="p-3">匹配行为与适用场景</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)] text-[var(--secondary)]">
              <tr>
                <td className="p-3 font-mono text-[var(--accent)] font-semibold">精确主域名</td>
                <td className="p-3 font-mono text-[var(--foreground)]">figma.com</td>
                <td className="p-3">仅排除设计器主站，不会影响 <code className="text-[var(--secondary)]">docs.figma.com</code> 或帮助文档。</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[var(--accent)] font-semibold">子域名通配符</td>
                <td className="p-3 font-mono text-[var(--foreground)]">*.github.com</td>
                <td className="p-3">匹配该域名下的所有子站（如 <code className="text-[var(--secondary)]">gist.github.com</code>、<code className="text-[var(--secondary)]">raw.github.com</code> 等）。</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[var(--accent)] font-semibold">路径通配符</td>
                <td className="p-3 font-mono text-[var(--foreground)]">github.com/*/edit/*</td>
                <td className="p-3">仅在代码在线编辑页静默，浏览仓库普通页面时仍然正常划词。</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-emerald-400 font-semibold">白名单例外 (!)</td>
                <td className="p-3 font-mono text-[var(--foreground)]">!docs.figma.com</td>
                <td className="p-3"><strong className="text-emerald-400">最高优先级</strong>：即便主域或子域名已被排除，以 ! 开头的规则依然强制放行。</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-purple-400 font-semibold">正则表达式 (regex:)</td>
                <td className="p-3 font-mono text-[var(--foreground)]">regex:.*notion\.site/p/.*</td>
                <td className="p-3">匹配动态 URL，全局带原子指针缓存，零编译开销。</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* 第四部分：快捷工具条规则与全屏游戏抑制 */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 border-b border-[var(--border)] pb-2">
          <Wrench className="text-[var(--accent)]" size={20} />
          <h2 className="text-xl font-bold text-[var(--foreground)]">4. 快捷工具条规则与全屏游戏抑制</h2>
        </div>
        <p className="text-xs sm:text-sm text-[var(--secondary)]">
          独立控制鼠标中键长按呼出快捷工具条的静默范围，避免干扰 CAD、三维建模或游戏操作：
        </p>
        <div className="grid sm:grid-cols-2 gap-3 text-xs">
          <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1">
            <h3 className="font-bold text-[var(--foreground)]">按应用屏蔽工具条</h3>
            <p className="text-[var(--secondary)]">在<strong>规则管理 → 工具条</strong>中添加进程或应用名，即可在这些应用内屏蔽中键长按呼出（按系统独立保存）。</p>
          </div>
          <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1">
            <h3 className="font-bold text-[var(--foreground)]">自动全屏抑制与灵敏度</h3>
            <p className="text-[var(--secondary)]">内置 Windows 4 层全屏游戏抑制与 macOS <code>AXFullScreen</code> 抑制，并可在设置中调整防误触位移灵敏度（<code>6</code> / <code>10</code> / <code>16 DIP</code>）。</p>
          </div>
        </div>
      </div>

      {/* 第五部分：浏览器适配与架构 */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 border-b border-[var(--border)] pb-2">
          <Shield className="text-[var(--accent)]" size={20} />
          <h2 className="text-xl font-bold text-[var(--foreground)]">5. 浏览器支持与缓存架构</h2>
        </div>
        <div className="grid sm:grid-cols-2 gap-3">
          <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1">
            <h3 className="font-bold text-[var(--foreground)] text-xs text-[var(--accent)]">全系浏览器内核适配</h3>
            <p className="text-xs text-[var(--secondary)]">
              原生支持 Chrome、Edge、Brave、Vivaldi、Opera、Arc、360 浏览器、Firefox、Zen 等所有 Chromium 与 Gecko 浏览器。
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1">
            <h3 className="font-bold text-[var(--foreground)] text-xs text-[var(--accent)]">600ms 多窗口独立 TTL 缓存</h3>
            <p className="text-xs text-[var(--secondary)]">
              每个浏览器窗口独立分配缓存槽位，高频切换窗口或标签页时直接内存命中（~0ms），彻底告别卡顿。
            </p>
          </div>
        </div>
      </div>

      {/* 底部前后导航 */}
      <div className="pt-6 border-t border-[var(--border)] flex justify-between items-center text-xs">
        <Link href={getLocalizedHref("/guide/extensions")} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--card)] border border-[var(--border)] text-[var(--secondary)] hover:text-[var(--foreground)] font-semibold transition-colors">
          <ArrowLeft size={14} />
          <span>上一页：扩展管理</span>
        </Link>
        <Link href={getLocalizedHref("/guide/settings")} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--action)] hover:bg-[var(--action-hover)] text-[var(--action-text)] font-semibold transition-colors">
          <span>下一步：偏好设置</span>
          <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  );
}
