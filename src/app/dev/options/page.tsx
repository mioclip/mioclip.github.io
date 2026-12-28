"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useI18n } from "@/i18n/LanguageContext";

export default function DevOptionsPage() {
  const { lang, getLocalizedHref } = useI18n();

  if (lang === "en") {
    return (
      <div className="space-y-8 text-[var(--secondary)] leading-relaxed text-sm sm:text-base">
        <div>
          <div className="text-xs font-bold text-[var(--accent)] uppercase tracking-wider mb-2">Developer Reference / Options</div>
          <h1 className="text-3xl font-extrabold text-[var(--foreground)] mb-3">Options & Parameter Schema</h1>
          <p className="text-[var(--secondary)]">
            MioClip allows developers to declare configurable fields via the <code>options</code> property, rendered automatically as interactive controls in preferences.
          </p>
        </div>

        <div className="space-y-6">
          <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2">Nine Supported Option Types</h2>

          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-2">
              <h3 className="font-bold text-[var(--foreground)] text-sm text-[var(--accent)]">1. Toggle Switch (boolean)</h3>
              <p className="text-xs text-[var(--secondary)]">Renders as a switch control. Injected as <code>true</code> / <code>false</code> (or <code>1</code> / <code>0</code> for legacy scripts).</p>
              <div className="p-3 rounded-lg bg-[var(--well)] font-mono text-xs text-[var(--foreground)]">
                <pre>{`- identifier: url_safe
  label: URL Safe Mode
  type: boolean
  default value: false`}</pre>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-2">
              <h3 className="font-bold text-[var(--foreground)] text-sm text-[var(--accent)]">2. Segmented Single Choice (multiple)</h3>
              <p className="text-xs text-[var(--secondary)]">
                Renders as horizontal segmented choice chips (single-select from a list of options, matching PopClip&apos;s <code>multiple</code> option type).
              </p>
              <div className="p-3 rounded-lg bg-[var(--well)] font-mono text-xs text-[var(--foreground)]">
                <pre>{`- identifier: target_lang
  label: Target Language
  type: multiple
  values: [zh-CN, en, ja, ko]
  value labels: [Simplified Chinese, English, Japanese, Korean]
  default value: zh-CN`}</pre>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-2">
              <h3 className="font-bold text-[var(--foreground)] text-sm text-[var(--accent)]">3. Text Input &amp; Variable Picker (string)</h3>
              <p className="text-xs text-[var(--secondary)]">
                Renders as a single-line or <code>multiline: true</code> scrollable text field (max height 200px top-level / 160px inside list items). Optional <code>tokens</code> declares grouped placeholders rendered as an Apple-style <strong>+ Insert variable</strong> popover that inserts directly at the caret position.
              </p>
              <div className="p-3 rounded-lg bg-[var(--well)] font-mono text-xs text-[var(--foreground)]">
                <pre>{`- identifier: template
  label: Template
  type: string
  multiline: true
  default value: "[{{date}}] "
  tokens:
    - token: "{{date}}"
      label: { en: Current Date, zh-CN: 当前日期 }
      hint: "YYYY-MM-DD"
      group: { en: Date & Time, zh-CN: 日期与时间 }`}</pre>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-2">
              <h3 className="font-bold text-[var(--foreground)] text-sm text-[var(--accent)]">4. Numeric Stepper (number / integer)</h3>
              <p className="text-xs text-[var(--secondary)]">
                Renders as an Apple-style compact <code>[ − | value | + ]</code> stepper with optional <code>min</code>, <code>max</code>, <code>step</code>, and <code>unit</code> suffix. Automatically infers integer mode when <code>min</code>/<code>max</code>/<code>step</code> are whole numbers and passes a native JS <code>number</code> to scripts.
              </p>
              <div className="p-3 rounded-lg bg-[var(--well)] font-mono text-xs text-[var(--foreground)]">
                <pre>{`- identifier: port
  label: Local Port
  type: integer
  min: 1024
  max: 65535
  step: 1
  default value: 30020`}</pre>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-2">
              <h3 className="font-bold text-[var(--foreground)] text-sm text-[var(--accent)]">5. Range Slider (range / slider)</h3>
              <p className="text-xs text-[var(--secondary)]">
                Renders an Apple-style slider paired with a compact editable inspector numeric input (with optional <code>unit</code> suffix) synced in both directions. Supports drag, keyboard arrows, direct typing, and automatic clamping to <code>[min, max]</code> on blur/submit. Passed as a native JS <code>number</code>.
              </p>
              <div className="p-3 rounded-lg bg-[var(--well)] font-mono text-xs text-[var(--foreground)]">
                <pre>{`- identifier: delay_ms
  label: Debounce Delay
  type: range
  min: 100
  max: 2000
  step: 50
  integer: true
  unit: ms
  default value: 500`}</pre>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-2">
              <h3 className="font-bold text-[var(--foreground)] text-sm text-[var(--accent)]">6. Secret Credentials (secret)</h3>
              <p className="text-xs text-[var(--secondary)]">Masked password field for storing sensitive API keys such as OpenAI tokens. Persisted separately in OS-encrypted <code>local\secrets.json</code> (alongside runtime <code>mioclip.storage.secret</code> in <code>local\secret_storage\</code>; synced only when <em>Include extension secrets</em> is enabled, while <code>mioclip.storage.sync</code> lives in <code>sync_storage\</code>).</p>
              <div className="p-3 rounded-lg bg-[var(--well)] font-mono text-xs text-[var(--foreground)]">
                <pre>{`- identifier: api_key
  label: OpenAI API Key
  type: secret`}</pre>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-2">
              <h3 className="font-bold text-[var(--foreground)] text-sm text-[var(--accent)]">7. File &amp; Executable Path (path / file)</h3>
              <p className="text-xs text-[var(--secondary)]">
                Renders a text field paired with a native file picker button. Stored in <code>local\locals.json</code> so machine-specific paths never sync or overwrite other devices during backup/cloud restore. Supports cross-platform <code>~</code> / <code>$HOME</code> / <code>%ENV%</code> expansion (e.g. <code>%LOCALAPPDATA%</code> or <code>/Applications/MyTool.app</code> on macOS), optional <code>filters</code> (unrestricted by default; <code>All Files (*.*)</code> is always selectable), and declarative Windows <code>detect</code> auto-detection across environment variables, registry <code>App Paths</code> / <code>Uninstall</code> entries, and fallback candidates.
              </p>
              <div className="p-3 rounded-lg bg-[var(--well)] font-mono text-xs text-[var(--foreground)]">
                <pre>{`- identifier: exe_path
  label: Tool Executable
  type: path
  filters: [exe]
  default value: "%LOCALAPPDATA%\\\\Programs\\\\MyTool\\\\MyTool.exe"
  detect:
    env: [MYTOOL_EXE]
    app names: [com.example.MyTool, MyTool]
    executable: MyTool.exe
    candidates:
      - "%LOCALAPPDATA%\\\\Programs\\\\MyTool\\\\MyTool.exe"`}</pre>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-2">
              <h3 className="font-bold text-[var(--foreground)] text-sm text-[var(--accent)]">8. Schema-Driven Dynamic List (list)</h3>
              <p className="text-xs text-[var(--secondary)]">
                Renders reorderable item cards with add/remove and per-item <strong>enable/disable</strong> toggles (<code>enabled: false</code> items are skipped at runtime). Supports <code>item label</code>, <code>add label</code>, and sub-fields of type <code>string</code> (with <code>multiline</code> &amp; <code>tokens</code>), <code>number</code>/<code>integer</code>, <code>range</code>/<code>slider</code>, <code>multiple</code>, <code>boolean</code>, <code>path</code>, and <code>icon</code> (with <code>fallback field</code> auto-caption). Pair with action <code>from option</code> to expand each enabled item into its own toolbar button receiving <code>mioclip.item</code>.
              </p>
              <div className="p-3 rounded-lg bg-[var(--well)] font-mono text-xs text-[var(--foreground)]">
                <pre>{`- identifier: snippets
  label: Snippets
  type: list
  item label: Snippet
  add label: Add Snippet
  fields:
    - identifier: icon
      label: Icon
      type: icon
      fallback field: content
    - identifier: content
      label: Content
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
      content: "{{datetime}}"`}</pre>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-2">
              <h3 className="font-bold text-[var(--foreground)] text-sm text-[var(--accent)]">9. Section Heading (heading)</h3>
              <p className="text-xs text-[var(--secondary)]">Non-interactive visual section header used to group related options cleanly.</p>
              <div className="p-3 rounded-lg bg-[var(--well)] font-mono text-xs text-[var(--foreground)]">
                <pre>{`- identifier: advanced_section
  label: Advanced Settings
  type: heading`}</pre>
              </div>
            </div>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-[var(--well)] border border-[var(--border)] text-xs text-[var(--secondary)]">
          <strong>Need a richer Settings panel? (v0.6.0+):</strong> Declare <code>settings ui: true</code> in <code>Config.yaml</code> and export <code>settingsUI</code> / <code>onSettingsAction</code> to render a full Declarative UI Engine panel inside Settings. See <Link href={getLocalizedHref("/dev/ui-extensions")} className="underline text-[var(--accent)]">UI Extensions</Link>.
        </div>

        <div className="pt-6 border-t border-[var(--border)] flex justify-between items-center text-xs">
          <Link href={getLocalizedHref("/dev/config")} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--card)] border border-[var(--border)] text-[var(--secondary)] hover:text-[var(--foreground)] font-semibold transition-colors">
            <ArrowLeft size={14} />
            <span>Prev: Config Spec</span>
          </Link>
          <Link href={getLocalizedHref("/dev/actions")} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--action)] hover:bg-[var(--action-hover)] text-[var(--action-text)] font-semibold transition-colors">
            <span>Next: Actions & Scripts</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 text-[var(--secondary)] leading-relaxed text-sm sm:text-base">
      <div>
        <div className="text-xs font-bold text-[var(--accent)] uppercase tracking-wider mb-2">Developer Reference / Options</div>
        <h1 className="text-3xl font-extrabold text-[var(--foreground)] mb-3">参数选项规范 (Options Specification)</h1>
        <p className="text-[var(--secondary)]">
          MioClip 允许开发者通过 <code>options</code> 字段为扩展提供直观的图形化设置面板。
        </p>
      </div>

      <div className="space-y-6">
        <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2">支持的 9 种选项类型</h2>

        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-2">
            <h3 className="font-bold text-[var(--foreground)] text-sm text-[var(--accent)]">1. 开关类型 (boolean)</h3>
            <p className="text-xs text-[var(--secondary)]">渲染为开关 Switch 控件。在 JS 中以原生 <code>true</code> / <code>false</code> 传入（兼容旧脚本 <code>1</code> / <code>0</code>）。</p>
            <div className="p-3 rounded-lg bg-[var(--well)] font-mono text-xs text-[var(--foreground)]">
              <pre>{`- identifier: url_safe
  label: URL 安全模式
  type: boolean
  default value: false`}</pre>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-2">
            <h3 className="font-bold text-[var(--foreground)] text-sm text-[var(--accent)]">2. 候选项单选分段组 (multiple)</h3>
            <p className="text-xs text-[var(--secondary)]">
              渲染为水平分段按钮组（从多个预设候选项中<strong>单选其一</strong>，与 PopClip 的 <code>multiple</code> 类型标准完全一致）。
            </p>
            <div className="p-3 rounded-lg bg-[var(--well)] font-mono text-xs text-[var(--foreground)]">
              <pre>{`- identifier: target_lang
  label: 目标语言
  type: multiple
  values: [zh-CN, en, ja, ko]
  value labels: [简体中文, English, 日本語, 한국어]
  default value: zh-CN`}</pre>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-2">
            <h3 className="font-bold text-[var(--foreground)] text-sm text-[var(--accent)]">3. 文本输入与变量插入菜单 (string)</h3>
            <p className="text-xs text-[var(--secondary)]">
              渲染为单行或 <code>multiline: true</code> 多行文本输入框（超过最大高度后内部滚动：顶层 200px / 列表子项 160px）。通过可选 <code>tokens</code> 声明分组变量后，右上角会自动出现 Apple 风格「<strong>+ 插入变量</strong>」弹出菜单，点击即可将占位符插入当前光标位置。
            </p>
            <div className="p-3 rounded-lg bg-[var(--well)] font-mono text-xs text-[var(--foreground)]">
              <pre>{`- identifier: template
  label: 文本模板
  type: string
  multiline: true
  default value: "[{{date}}] "
  tokens:
    - token: "{{date}}"
      label: { en: Current Date, zh-CN: 当前日期 }
      hint: "YYYY-MM-DD"
      group: { en: Date & Time, zh-CN: 日期与时间 }`}</pre>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-2">
            <h3 className="font-bold text-[var(--foreground)] text-sm text-[var(--accent)]">4. 数值步进器 (number / integer)</h3>
            <p className="text-xs text-[var(--secondary)]">
              渲染为 Apple 风格紧凑型 <code>[ − | 数值 | + ]</code> 步进框，支持可选 <code>min</code>、<code>max</code>、<code>step</code> 与单位后缀 <code>unit</code>。当边界与步长均为整数时自动启用整数取整，在 JS 中以原生 <code>number</code> 传入。
            </p>
            <div className="p-3 rounded-lg bg-[var(--well)] font-mono text-xs text-[var(--foreground)]">
              <pre>{`- identifier: port
  label: 本地端口
  type: integer
  min: 1024
  max: 65535
  step: 1
  default value: 30020`}</pre>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-2">
            <h3 className="font-bold text-[var(--foreground)] text-sm text-[var(--accent)]">5. 滑动条数值区间 (range / slider)</h3>
            <p className="text-xs text-[var(--secondary)]">
              渲染为 Apple 风格滑动条，右侧联动一个可编辑的紧凑数值输入框（含可选 <code>unit</code> 后缀），支持拖拽、键盘微调与直接键入，失焦/回车自动按 <code>[min, max]</code> 钳制校正。在 JS 中以原生 <code>number</code> 传入。
            </p>
            <div className="p-3 rounded-lg bg-[var(--well)] font-mono text-xs text-[var(--foreground)]">
              <pre>{`- identifier: delay_ms
  label: 防抖延迟
  type: range
  min: 100
  max: 2000
  step: 50
  integer: true
  unit: ms
  default value: 500`}</pre>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-2">
            <h3 className="font-bold text-[var(--foreground)] text-sm text-[var(--accent)]">6. 密钥凭据 (secret)</h3>
            <p className="text-xs text-[var(--secondary)]">安全输入框，用于存放 OpenAI API Key 等敏感 Token。独立保存于 <code>local\secrets.json</code>（绝不写入 <code>settings.json</code>），仅在用户勾选「包含扩展密钥」时随备份/云同步打包或恢复。</p>
            <div className="p-3 rounded-lg bg-[var(--well)] font-mono text-xs text-[var(--foreground)]">
              <pre>{`- identifier: api_key
  label: OpenAI API Key
  type: secret`}</pre>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-2">
            <h3 className="font-bold text-[var(--foreground)] text-sm text-[var(--accent)]">7. 文件与程序路径 (path / file)</h3>
            <p className="text-xs text-[var(--secondary)]">
              渲染为路径输入框与原生文件浏览按钮。值仅保存于本机 <code>local/locals.json</code>，跨设备备份/恢复时不会互相覆盖。支持跨平台 <code>~</code> / <code>$HOME</code> / <code>%ENV%</code> 展开（macOS 可指向 <code>/Applications/MyTool.app</code>，<code>mioclip.spawn</code> 会自动以 <code>open -a</code> 启动）、可选 <code>filters</code>（默认不限制文件后缀，文件对话框始终可选 <code>All Files (*.*)</code>），以及 Windows 下的 <code>detect</code> 声明式自动检测安装路径（依次读取环境变量、注册表 <code>App Paths</code> / <code>Uninstall</code> 记录与候选路径）。
            </p>
            <div className="p-3 rounded-lg bg-[var(--well)] font-mono text-xs text-[var(--foreground)]">
              <pre>{`- identifier: exe_path
  label: 可执行文件路径
  type: path
  filters: [exe]
  default value: "%LOCALAPPDATA%\\\\Programs\\\\MyTool\\\\MyTool.exe"
  detect:
    env: [MYTOOL_EXE]
    app names: [com.example.MyTool, MyTool]
    executable: MyTool.exe
    candidates:
      - "%LOCALAPPDATA%\\\\Programs\\\\MyTool\\\\MyTool.exe"`}</pre>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-2">
            <h3 className="font-bold text-[var(--foreground)] text-sm text-[var(--accent)]">8. Schema 驱动动态列表 (list)</h3>
            <p className="text-xs text-[var(--secondary)]">
              渲染可增删、排序、独立<strong>开启/禁用</strong>（<code>enabled: false</code> 条目不展开）的条目卡片。支持 <code>item label</code>、<code>add label</code> 及子字段类型：<code>string</code>（支持 <code>multiline</code> 与 <code>tokens</code>）、<code>number</code>/<code>integer</code>、<code>range</code>/<code>slider</code>、<code>multiple</code>、<code>boolean</code>、<code>path</code> 与 <code>icon</code>（支持 <code>fallback field</code> 留空自动取文字摘要）。配合动作的 <code>from option</code> 可将每条启用项展开为工具条按钮并注入 <code>mioclip.item</code>。
            </p>
            <div className="p-3 rounded-lg bg-[var(--well)] font-mono text-xs text-[var(--foreground)]">
              <pre>{`- identifier: snippets
  label: 常用片段
  type: list
  item label: 片段
  add label: 添加片段
  fields:
    - identifier: icon
      label: 外观
      type: icon
      fallback field: content
    - identifier: content
      label: 内容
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
      content: "{{datetime}}"`}</pre>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-2">
            <h3 className="font-bold text-[var(--foreground)] text-sm text-[var(--accent)]">9. 分组标题 (heading)</h3>
            <p className="text-xs text-[var(--secondary)]">用于视觉分组的非交互式小节标题。</p>
            <div className="p-3 rounded-lg bg-[var(--well)] font-mono text-xs text-[var(--foreground)]">
              <pre>{`- identifier: advanced_section
  label: 高级设置
  type: heading`}</pre>
            </div>
          </div>
        </div>
      </div>

      <div className="p-4 rounded-xl bg-[var(--well)] border border-[var(--border)] text-xs text-[var(--secondary)]">
        <strong>需要更复杂的自定义设置页？（v0.6.0+）：</strong>在 <code>Config.yaml</code> 中声明 <code>settings ui: true</code> 并导出 <code>settingsUI</code> / <code>onSettingsAction</code>，即可在设置弹窗内直接渲染声明式 UI 引擎 界面（<code>mioclip.storage.secret</code> 存于 <code>local/secret_storage/</code>，<code>mioclip.storage.sync</code> 存于 <code>sync_storage/</code>）。详见 <Link href={getLocalizedHref("/dev/ui-extensions")} className="underline text-[var(--accent)]">UI 扩展开发专题</Link>。
      </div>

      <div className="pt-6 border-t border-[var(--border)] flex justify-between items-center text-xs">
        <Link href={getLocalizedHref("/dev/config")} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--card)] border border-[var(--border)] text-[var(--secondary)] hover:text-[var(--foreground)] font-semibold transition-colors">
          <ArrowLeft size={14} />
          <span>上一页：Config 规范</span>
        </Link>
        <Link href={getLocalizedHref("/dev/actions")} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--action)] hover:bg-[var(--action-hover)] text-[var(--action-text)] font-semibold transition-colors">
          <span>下一步：动作类型与脚本</span>
          <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  );
}
