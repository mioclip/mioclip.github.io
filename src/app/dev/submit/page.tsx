"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, ShieldCheck, Package, GitPullRequest, Globe } from "lucide-react";
import { useI18n } from "@/i18n/LanguageContext";

const MANIFEST_EXAMPLE = `identifier: com.example.hello-world
version: "1.0.0"
category: developer
repo: https://github.com/example/mioclip-hello-world
downloadUrl: https://github.com/example/mioclip-hello-world/releases/download/v1.0.0/HelloWorld.mioclipextz
sha256: "0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef"`;

const SHA_COMMANDS = `# Windows (PowerShell)
(Get-FileHash .\\HelloWorld.mioclipextz -Algorithm SHA256).Hash.ToLower()

# macOS
shasum -a 256 HelloWorld.mioclipextz

# Linux
sha256sum HelloWorld.mioclipextz`;

const WORKFLOW_EXAMPLE = `name: Publish to MioClip Store
on:
  release:
    types: [published]

jobs:
  submit:
    runs-on: ubuntu-latest
    steps:
      - uses: mioclip/mioclip-extensions/actions/submit-registry-pr@main
        with:
          identifier: com.example.hello-world
          category: developer
          asset: HelloWorld.mioclipextz
          token: \${{ secrets.MIOCLIP_REGISTRY_TOKEN }}`;

export default function DevSubmitPage() {
  const { lang, getLocalizedHref } = useI18n();

  if (lang === "en") {
    return (
      <div className="space-y-8 text-[var(--secondary)] leading-relaxed text-sm sm:text-base">
        <div>
          <div className="text-xs font-bold text-[var(--accent)] uppercase tracking-wider mb-2">Developer Reference / Submit &amp; Publish</div>
          <h1 className="text-3xl font-extrabold text-[var(--foreground)] mb-3">Submit &amp; Publish Your Extension</h1>
          <p className="text-[var(--secondary)]">
            Choose how you want to distribute your MioClip extension. For independent repositories, we recommend the <strong>External Repository Manifest PR</strong> workflow — keep your code in your own repo and submit only a tiny verified manifest per release (or let our reusable GitHub Action open the PR automatically).
          </p>
        </div>

        {/* Comparison Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--accent)]/40 space-y-2">
            <div className="flex items-center gap-2 text-[var(--foreground)] font-bold text-sm">
              <GitPullRequest size={16} className="text-[var(--accent)]" />
              <span>1. External Repo Manifest PR</span>
            </div>
            <div className="inline-block text-[10px] font-semibold px-1.5 py-0.5 rounded bg-[var(--doc-highlight-soft)] text-[var(--doc-highlight)]">
              Recommended · Auto-PR Ready
            </div>
            <p className="text-xs leading-relaxed">
              Keep source code &amp; releases in your own GitHub repo. Open a 6-line PR in <code>mioclip-extensions/registry/</code> whenever you release a new version.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-2">
            <div className="flex items-center gap-2 text-[var(--foreground)] font-bold text-sm">
              <Package size={16} className="text-emerald-500" />
              <span>2. Direct Source PR</span>
            </div>
            <div className="inline-block text-[10px] font-semibold px-1.5 py-0.5 rounded bg-[var(--well)] text-[var(--secondary)]">
              Simple Extensions
            </div>
            <p className="text-xs leading-relaxed">
              Best for lightweight single-<code>Config.yaml</code> or small JS extensions. Submit the folder directly to <code>extensions/&lt;Name&gt;.mioclipext/</code>.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-2">
            <div className="flex items-center gap-2 text-[var(--foreground)] font-bold text-sm">
              <Globe size={16} className="text-sky-500" />
              <span>3. Custom Store Source</span>
            </div>
            <div className="inline-block text-[10px] font-semibold px-1.5 py-0.5 rounded bg-[var(--well)] text-[var(--secondary)]">
              Private / Team
            </div>
            <p className="text-xs leading-relaxed">
              Host your own <code>index.json</code> anywhere over HTTPS and let users subscribe inside MioClip under <strong>Extensions → Store Sources</strong>.
            </p>
          </div>
        </div>

        {/* Inclusion Guidelines */}
        <div className="p-5 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-2.5">
          <h3 className="text-base font-bold text-[var(--foreground)]">Official Store Inclusion Guidelines</h3>
          <p className="text-xs sm:text-sm">
            The official store curates <strong>general-purpose, everyday-useful</strong> extensions rather than accepting every submission:
          </p>
          <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm">
            <li><strong>Accepted</strong>: Practical tools useful to a broad audience — e.g., <strong>batch rename, image compression/conversion, translation, text formatting, popular notes/todo integrations, developer utilities</strong> — with complete functionality and clear bilingual metadata.</li>
            <li><strong>Not accepted</strong>: Personal/company-internal workflows, overly niche one-off scripts, low-differentiation duplicates, promotional/spam packages, or broken/undeclared risky scripts — please distribute those via <strong>Mode 3 (Custom Store Source)</strong> or direct <code>.mioclipextz</code> sharing.</li>
          </ul>
          <p className="text-xs text-[var(--secondary)]">
            Tip: Add <code>author: &#123; name: &quot;Your Name&quot;, url: &quot;https://github.com/you&quot; &#125;</code> in <code>Config.yaml</code> (or your manifest) so the website and in-app store display your clickable author name and profile link.
          </p>
        </div>

        {/* Mode 1 Walkthrough */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2">
            Mode 1: External Repository Manifest PR (Recommended)
          </h2>
          <ol className="list-decimal pl-5 space-y-2 text-xs sm:text-sm">
            <li>Package your extension as a standard <code>.mioclipextz</code> zip (with <code>Config.yaml</code> at root or inside a single <code>&lt;Name&gt;.mioclipext/</code> directory).</li>
            <li>Publish a version-tagged GitHub Release (e.g., <code>v1.0.0</code>) and attach your <code>.mioclipextz</code> asset.</li>
            <li>Compute the archive&apos;s lowercase 64-char SHA-256 checksum:</li>
          </ol>
          <div className="p-4 rounded-xl bg-[var(--well)] border border-[var(--border)] overflow-x-auto font-mono text-xs text-[var(--foreground)]">
            <pre>{SHA_COMMANDS}</pre>
          </div>
          <p className="text-xs sm:text-sm">
            Add or update <code>registry/&lt;identifier&gt;.yaml</code> in{" "}
            <a href="https://github.com/mioclip/mioclip-extensions/blob/main/registry/README.md" target="_blank" rel="noopener noreferrer" className="text-[var(--accent)] font-semibold hover:underline">
              mioclip/mioclip-extensions
            </a>{" "}
            and open a Pull Request:
          </p>
          <div className="p-4 rounded-xl bg-[var(--well)] border border-[var(--border)] overflow-x-auto font-mono text-xs text-[var(--accent)]">
            <pre>{MANIFEST_EXAMPLE}</pre>
          </div>
          <p className="text-xs text-[var(--secondary)]">
            <code>name</code>, <code>description</code>, <code>icon</code>, <code>mioclip version</code>, <code>options</code>, and <code>commands</code> are extracted automatically from the verified <code>Config.yaml</code> inside your package — no need to duplicate them. Optional fields: <code>author</code>, <code>homepage</code>, <code>license</code>.
          </p>
        </div>

        {/* Security Checklist */}
        <div className="p-5 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-3">
          <h3 className="text-base font-bold text-[var(--foreground)] flex items-center gap-2">
            <ShieldCheck size={18} className="text-emerald-500" />
            <span>Automated CI Checks &amp; Security Rules</span>
          </h3>
          <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm">
            <li><strong>Immutable release URLs only</strong>: Pin a tag (e.g., <code>/releases/download/v1.0.0/...</code>). Floating URLs such as <code>/releases/latest/download/</code> or <code>main</code>/<code>master</code> branch URLs are rejected.</li>
            <li><strong>Strict SHA-256 verification</strong>: CI downloads the archive, verifies the exact hash, and rejects mismatches or zip path traversal (<code>..</code>).</li>
            <li><strong>Reserved namespace &amp; uniqueness</strong>: Third-party IDs cannot start with <code>com.mioclip.extension.</code> or collide with existing official/community IDs.</li>
            <li><strong>Version &amp; ID parity</strong>: Manifest <code>identifier</code> and semver <code>version</code> must match the packaged <code>Config.yaml</code>.</li>
            <li><strong>No <code>api.github.com</code> calls</strong>: Embedded JS files must not call GitHub&apos;s rate-limited REST API; use static URLs instead.</li>
            <li><strong>No bundled native binaries</strong>: Distribute cross-platform CLIs separately via GitHub Releases on demand.</li>
          </ul>
        </div>

        {/* GitHub Actions snippet */}
        <div className="space-y-3">
          <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2">
            Recommended: Auto-Submit PR on Release (Official Action)
          </h2>
          <p className="text-xs sm:text-sm">
            Create a repository secret named <code>MIOCLIP_REGISTRY_TOKEN</code> (a GitHub PAT with <code>public_repo</code> scope so the action can fork and open a PR on your behalf), then add this workflow. Every published Release will automatically compute SHA-256 and open or update your manifest PR:
          </p>
          <div className="p-4 rounded-xl bg-[var(--well)] border border-[var(--border)] overflow-x-auto font-mono text-xs text-[var(--foreground)]">
            <pre>{WORKFLOW_EXAMPLE}</pre>
          </div>
        </div>

        <div className="pt-6 border-t border-[var(--border)] flex justify-between items-center text-xs">
          <Link href={getLocalizedHref("/dev/packages")} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--card)] border border-[var(--border)] text-[var(--secondary)] hover:text-[var(--foreground)] font-semibold transition-colors">
            <ArrowLeft size={14} />
            <span>Prev: Package Structure</span>
          </Link>
          <a href="https://github.com/mioclip/mioclip-extensions/blob/main/registry/README.md" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--action)] hover:bg-[var(--action-hover)] text-[var(--action-text)] font-semibold transition-colors">
            <span>View Registry Spec on GitHub</span>
            <ArrowRight size={14} />
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 text-[var(--secondary)] leading-relaxed text-sm sm:text-base">
      <div>
        <div className="text-xs font-bold text-[var(--accent)] uppercase tracking-wider mb-2">Developer Reference / Submit &amp; Publish</div>
        <h1 className="text-3xl font-extrabold text-[var(--foreground)] mb-3">发布与上架扩展</h1>
        <p className="text-[var(--secondary)]">
          如果你在自己的仓库维护 MioClip 扩展，推荐采用<strong>外部仓库清单 PR 模式</strong>——无需把源码搬进官方仓库，每次发版只需提交一个十几行的清单 PR（也可直接接入官方复用 GitHub Action，发 Release 时自动提 PR）。CI 自动校验通过并合并后，扩展会自动同步到官网与客户端官方商店。
        </p>
      </div>

      {/* Comparison Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--accent)]/40 space-y-2">
          <div className="flex items-center gap-2 text-[var(--foreground)] font-bold text-sm">
            <GitPullRequest size={16} className="text-[var(--accent)]" />
            <span>1. 外部仓库清单 PR</span>
          </div>
          <div className="inline-block text-[10px] font-semibold px-1.5 py-0.5 rounded bg-[var(--doc-highlight-soft)] text-[var(--doc-highlight)]">
            推荐 · 支持自动提 PR
          </div>
          <p className="text-xs leading-relaxed">
            源码与 Release 保留在你自己的 GitHub 仓库；发新版本时仅向 <code>mioclip-extensions/registry/</code> 提交 6 行清单 PR。
          </p>
        </div>
        <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-2">
          <div className="flex items-center gap-2 text-[var(--foreground)] font-bold text-sm">
            <Package size={16} className="text-emerald-500" />
            <span>2. 直接源码 PR</span>
          </div>
          <div className="inline-block text-[10px] font-semibold px-1.5 py-0.5 rounded bg-[var(--well)] text-[var(--secondary)]">
            轻量扩展适用
          </div>
          <p className="text-xs leading-relaxed">
            适合单 <code>Config.yaml</code> 或小型 JS 扩展，直接将目录提交至 <code>extensions/&lt;Name&gt;.mioclipext/</code>。
          </p>
        </div>
        <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-2">
          <div className="flex items-center gap-2 text-[var(--foreground)] font-bold text-sm">
            <Globe size={16} className="text-sky-500" />
            <span>3. 自建商店源</span>
          </div>
          <div className="inline-block text-[10px] font-semibold px-1.5 py-0.5 rounded bg-[var(--well)] text-[var(--secondary)]">
            私有 / 团队分发
          </div>
          <p className="text-xs leading-relaxed">
            在任意 HTTPS 地址托管一份标准 <code>index.json</code>，用户可在客户端「扩展中心 → 商店源管理」中订阅。
          </p>
        </div>
      </div>

      {/* Inclusion Guidelines */}
      <div className="p-5 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-2.5">
        <h3 className="text-base font-bold text-[var(--foreground)]">官方商店收录标准</h3>
        <p className="text-xs sm:text-sm">
          官方商店追求<strong>精而实用</strong>，并非所有提交都会被收录：
        </p>
        <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm">
          <li><strong>欢迎收录</strong>：面向大众、<strong>通用型且日常能使用到</strong>的实用扩展，例如：<strong>批量重命名、图片压缩/格式转换、翻译查词、文本清洗排版、常用笔记/待办联动、开发效率工具</strong>等；要求功能完整、维护稳定、中英文信息清晰。</li>
          <li><strong>不予收录</strong>：仅限个人/公司内部的私有流程、过于小众的一次性脚本、与现有扩展高度重复且无明显提升的作品、广告引流或长期失效的半成品。此类扩展请改用<strong>方式 3（自建商店源）</strong>或直接分享 <code>.mioclipextz</code> 离线包。</li>
        </ul>
        <p className="text-xs text-[var(--secondary)]">
          建议在 <code>Config.yaml</code>（或清单文件）中加上 <code>author: &#123; name: &quot;你的昵称&quot;, url: &quot;https://github.com/you&quot; &#125;</code>，官网与客户端扩展商店会展示可点击的作者名与主页链接。
        </p>
      </div>

      {/* Mode 1 Walkthrough */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2">
          方式 1：外部仓库清单 PR（推荐）
        </h2>
        <ol className="list-decimal pl-5 space-y-2 text-xs sm:text-sm">
          <li>将扩展打包为标准 <code>.mioclipextz</code>（根目录直接含 <code>Config.yaml</code>，或顶层为单个 <code>&lt;Name&gt;.mioclipext/</code> 目录）。</li>
          <li>在自己的仓库发布带固定版本号 tag 的 GitHub Release（例如 <code>v1.0.0</code>），上传 <code>.mioclipextz</code>。</li>
          <li>计算安装包的 64 位小写 SHA-256 校验和：</li>
        </ol>
        <div className="p-4 rounded-xl bg-[var(--well)] border border-[var(--border)] overflow-x-auto font-mono text-xs text-[var(--foreground)]">
          <pre>{SHA_COMMANDS}</pre>
        </div>
        <p className="text-xs sm:text-sm">
          在{" "}
          <a href="https://github.com/mioclip/mioclip-extensions/blob/main/registry/README.md" target="_blank" rel="noopener noreferrer" className="text-[var(--accent)] font-semibold hover:underline">
            mioclip/mioclip-extensions
          </a>{" "}
          新增或更新 <code>registry/&lt;identifier&gt;.yaml</code> 并提 PR：
        </p>
        <div className="p-4 rounded-xl bg-[var(--well)] border border-[var(--border)] overflow-x-auto font-mono text-xs text-[var(--accent)]">
          <pre>{MANIFEST_EXAMPLE}</pre>
        </div>
        <p className="text-xs text-[var(--secondary)]">
          无需重复填写 <code>name</code>、<code>description</code>、<code>icon</code>、<code>mioclip version</code>、<code>options</code>、<code>commands</code>：构建脚本会自动从校验通过的包内 <code>Config.yaml</code> 读取。可选字段：<code>author</code>、<code>homepage</code>、<code>license</code>。
        </p>
      </div>

      {/* Security Checklist */}
      <div className="p-5 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-3">
        <h3 className="text-base font-bold text-[var(--foreground)] flex items-center gap-2">
          <ShieldCheck size={18} className="text-emerald-500" />
          <span>CI 自动校验与安全规则</span>
        </h3>
        <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm">
          <li><strong>必须使用不可变下载链接</strong>：如 <code>/releases/download/v1.0.0/...</code>；严禁 <code>/releases/latest/download/</code> 或 <code>main</code>/<code>master</code> 分支浮动直链。</li>
          <li><strong>严格校验 SHA-256</strong>：CI 自动下载并核对校验和，同时拒绝任何含 <code>..</code> 或绝对路径的压缩包条目。</li>
          <li><strong>命名空间与唯一性</strong>：禁止使用官方保留前缀 <code>com.mioclip.extension.</code>，不得与现有官方或社区扩展重名。</li>
          <li><strong>版本与 ID 一致</strong>：清单中的 <code>identifier</code> 与 SemVer <code>version</code> 必须与包内 <code>Config.yaml</code> 完全一致。</li>
          <li><strong>严禁调用 <code>api.github.com</code></strong>：包内 JS 脚本不得请求限流 API，请使用静态直链。</li>
          <li><strong>禁止打包平台二进制 CLI</strong>：可执行运行时请通过 GitHub Releases 按需下载。</li>
        </ul>
      </div>

      {/* GitHub Actions snippet */}
      <div className="space-y-3">
        <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2">
          推荐：发 Release 时自动提 PR（官方复用 Action）
        </h2>
        <p className="text-xs sm:text-sm">
          在你的扩展仓库 Secret 中配置一次 <code>MIOCLIP_REGISTRY_TOKEN</code>（勾选 <code>public_repo</code> 权限的 GitHub PAT，用于自动 fork 并提交 PR），再添加以下 workflow，以后每次发布 Release 都会自动计算 SHA-256 并提交或更新清单 PR：
        </p>
        <div className="p-4 rounded-xl bg-[var(--well)] border border-[var(--border)] overflow-x-auto font-mono text-xs text-[var(--foreground)]">
          <pre>{WORKFLOW_EXAMPLE}</pre>
        </div>
      </div>

      <div className="pt-6 border-t border-[var(--border)] flex justify-between items-center text-xs">
        <Link href={getLocalizedHref("/dev/packages")} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--card)] border border-[var(--border)] text-[var(--secondary)] hover:text-[var(--foreground)] font-semibold transition-colors">
          <ArrowLeft size={14} />
          <span>上一页：扩展包结构</span>
        </Link>
        <a href="https://github.com/mioclip/mioclip-extensions/blob/main/registry/README.md" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--action)] hover:bg-[var(--action-hover)] text-[var(--action-text)] font-semibold transition-colors">
          <span>在 GitHub 查看清单规范</span>
          <ArrowRight size={14} />
        </a>
      </div>
    </div>
  );
}
