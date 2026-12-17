"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useI18n } from "@/i18n/LanguageContext";

export default function DevOptionsPage() {
  const { lang } = useI18n();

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
          <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2">Five Supported Option Types</h2>

          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-2">
              <h3 className="font-bold text-[var(--foreground)] text-sm text-[var(--accent)]">1. Toggle Switch (boolean)</h3>
              <p className="text-xs text-[var(--secondary)]">Renders as a Windows switch control. Injected as <code>1</code> (on) or <code>0</code> (off).</p>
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
              <h3 className="font-bold text-[var(--foreground)] text-sm text-[var(--accent)]">3. Text Input (string)</h3>
              <p className="text-xs text-[var(--secondary)]">Renders as a single-line or multi-line text input field.</p>
              <div className="p-3 rounded-lg bg-[var(--well)] font-mono text-xs text-[var(--foreground)]">
                <pre>{`- identifier: custom_prefix
  label: Custom Prefix
  type: string
  default value: "# "`}</pre>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-2">
              <h3 className="font-bold text-[var(--foreground)] text-sm text-[var(--accent)]">4. Secret Credentials (secret)</h3>
              <p className="text-xs text-[var(--secondary)]">Masked password field for storing sensitive API keys such as OpenAI tokens.</p>
              <div className="p-3 rounded-lg bg-[var(--well)] font-mono text-xs text-[var(--foreground)]">
                <pre>{`- identifier: api_key
  label: OpenAI API Key
  type: secret`}</pre>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-2">
              <h3 className="font-bold text-[var(--foreground)] text-sm text-[var(--accent)]">5. File &amp; Executable Path (path / file)</h3>
              <p className="text-xs text-[var(--secondary)]">
                Renders a text field paired with a native file picker button. Supports <code>%ENV%</code> expansion (e.g. <code>%LOCALAPPDATA%</code>), optional <code>filters</code> (unrestricted by default; <code>All Files (*.*)</code> is always selectable), and declarative Windows <code>detect</code> auto-detection across environment variables, registry <code>App Paths</code> / <code>Uninstall</code> entries, and fallback candidates.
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
          </div>
        </div>

        <div className="pt-6 border-t border-[var(--border)] flex justify-between items-center text-xs">
          <Link href="/dev/config" className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--card)] border border-[var(--border)] text-[var(--secondary)] hover:text-[var(--foreground)] font-semibold transition-colors">
            <ArrowLeft size={14} />
            <span>Prev: Config Spec</span>
          </Link>
          <Link href="/dev/actions" className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--action)] hover:bg-[var(--action-hover)] text-[var(--action-text)] font-semibold transition-colors">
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
        <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2">支持的 5 种选项类型</h2>

        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-2">
            <h3 className="font-bold text-[var(--foreground)] text-sm text-[var(--accent)]">1. 开关类型 (boolean)</h3>
            <p className="text-xs text-[var(--secondary)]">渲染为 Windows 开关 Switch 控件。注入为 <code>1</code>（开启）或 <code>0</code>（关闭）。</p>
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
            <h3 className="font-bold text-[var(--foreground)] text-sm text-[var(--accent)]">3. 文本输入 (string)</h3>
            <p className="text-xs text-[var(--secondary)]">渲染为单行或多行文本输入框，适合配置自定义分隔符或前缀。</p>
            <div className="p-3 rounded-lg bg-[var(--well)] font-mono text-xs text-[var(--foreground)]">
              <pre>{`- identifier: custom_prefix
  label: 自定义前缀
  type: string
  default value: "# "`}</pre>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-2">
            <h3 className="font-bold text-[var(--foreground)] text-sm text-[var(--accent)]">4. 密钥凭据 (secret)</h3>
            <p className="text-xs text-[var(--secondary)]">安全输入框，用于存放 OpenAI API Key 等敏感 Token。</p>
            <div className="p-3 rounded-lg bg-[var(--well)] font-mono text-xs text-[var(--foreground)]">
              <pre>{`- identifier: api_key
  label: OpenAI API Key
  type: secret`}</pre>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-2">
            <h3 className="font-bold text-[var(--foreground)] text-sm text-[var(--accent)]">5. 文件与程序路径 (path / file)</h3>
            <p className="text-xs text-[var(--secondary)]">
              渲染为路径输入框与原生文件浏览按钮。支持 <code>%ENV%</code> 环境变量动态展开、可选 <code>filters</code>（默认不限制文件后缀，文件对话框始终可选 <code>All Files (*.*)</code>），以及通过 <code>detect</code> 声明式自动检测安装路径（依次读取环境变量、Windows 注册表 <code>App Paths</code> / <code>Uninstall</code> 记录与候选路径）。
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
        </div>
      </div>

      <div className="pt-6 border-t border-[var(--border)] flex justify-between items-center text-xs">
        <Link href="/dev/config" className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--card)] border border-[var(--border)] text-[var(--secondary)] hover:text-[var(--foreground)] font-semibold transition-colors">
          <ArrowLeft size={14} />
          <span>上一页：Config 规范</span>
        </Link>
        <Link href="/dev/actions" className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--action)] hover:bg-[var(--action-hover)] text-[var(--action-text)] font-semibold transition-colors">
          <span>下一步：动作类型与脚本</span>
          <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  );
}
