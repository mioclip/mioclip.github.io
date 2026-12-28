"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Bot, Check, Copy, ExternalLink, Layers, Shield, Sparkles, Terminal, Wrench } from "lucide-react";
import { useI18n } from "@/i18n/LanguageContext";

const MANIFEST_SKELETON = `{
  "$schema": "https://raw.githubusercontent.com/mioclip/mioclip-rules/main/schema/mioclip.rules.v1.schema.json",
  "schema": "mioclip.rules/v1",
  "id": "my-team-rules",
  "name": {
    "zh": "团队定制取词规则集",
    "en": "Team Capture Rules"
  },
  "description": {
    "zh": "适配 SSH 终端、远程控制软件、设计工具与常用网页。",
    "en": "Adapters for SSH terminals, remote desktops, design tools, and websites."
  },
  "author": "Your Name",
  "homepage": "https://github.com/your-org/your-mioclip-rules",
  "version": "1.0.0",
  "updatedAt": "2026-12-16T02:00:00Z",
  "minAppVersion": "0.1.0",
  "ttlSec": 43200,
  "rules": [
    {
      "id": "ssh-terminals",
      "name": { "zh": "SSH 与 POSIX 终端适配", "en": "SSH & POSIX Terminals" },
      "description": {
        "zh": "改用 Ctrl+Insert / Shift+Insert 并忽略顶部标题栏区。",
        "en": "Uses Ctrl+Insert / Shift+Insert and ignores borderless top titlebar."
      },
      "kind": "adapter",
      "platforms": ["windows"],
      "priority": 10,
      "match": {
        "process": ["mintty.exe", "xshell.exe", "putty.exe"],
        "excludeWindowTitle": ["*Password*"]
      },
      "adapter": {
        "autoCopyMs": 100,
        "copyShortcut": "ctrl+insert",
        "pasteShortcut": "shift+insert",
        "clientAreaOnly": true,
        "clientInsets": { "top": 40 }
      }
    },
    {
      "id": "design-tools",
      "name": { "zh": "画布工具禁用长按", "en": "Canvas Apps (Disable Hold)" },
      "kind": "adapter",
      "platforms": ["windows"],
      "match": { "process": ["figma.exe", "xmind.exe"] },
      "adapter": {
        "disableTriggers": ["hold"],
        "pasteSettleMs": 220
      }
    },
    {
      "id": "remote-silent",
      "name": { "zh": "远程桌面完全静默", "en": "Remote Apps Disabled" },
      "kind": "app",
      "platforms": ["windows"],
      "match": { "process": ["gameviewer.exe"] },
      "mode": "disabled"
    },
    {
      "id": "web-exclusions",
      "name": { "zh": "在线画板网址屏蔽", "en": "Online Canvas Websites" },
      "kind": "website",
      "patterns": ["figma.com", "!docs.figma.com"]
    }
  ]
}`;

export default function DevRulesPage() {
  const { lang, getLocalizedHref } = useI18n();
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const schemaUrl =
    "https://raw.githubusercontent.com/mioclip/mioclip-rules/main/schema/mioclip.rules.v1.schema.json";
  const officialRulesUrl =
    "https://raw.githubusercontent.com/mioclip/mioclip-rules/main/rules/official.json";
  const rulesSkillUrl =
    "https://raw.githubusercontent.com/mioclip/mioclip-rules/main/skills/mioclip-rules-developer/SKILL.md";
  const rulesSkillCmd = "npx skills add mioclip/mioclip-rules";
  const deepLinkExample =
    "mioclip://subscribe-rules?url=https%3A%2F%2Fraw.githubusercontent.com%2Fmioclip%2Fmioclip-rules%2Fmain%2Frules%2Fofficial.json";

  const copyText = (key: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  if (lang === "en") {
    return (
      <div className="space-y-10 text-[var(--secondary)] leading-relaxed text-sm sm:text-base">
        <div>
          <div className="text-xs font-bold text-[var(--accent)] uppercase tracking-wider mb-2">
            Developer Reference / Rule Subscriptions
          </div>
          <h1 className="text-3xl font-extrabold text-[var(--foreground)] mb-3">
            Rule Subscription Specification (`mioclip.rules/v1`)
          </h1>
          <p className="text-[var(--secondary)]">
            Publish declarative JSON rule subscriptions to teach MioClip how to adapt to any desktop application, terminal, design tool, or website—without modifying client code or shipping app-specific workarounds.
          </p>
        </div>

        {/* Links Bar */}
        <div className="p-4 rounded-2xl bg-[var(--card)] border border-[var(--border)] grid sm:grid-cols-2 gap-3 text-xs">
          <div className="space-y-1.5">
            <div className="font-bold text-[var(--foreground)]">Official JSON Schema</div>
            <div className="font-mono text-[11px] text-[var(--accent)] break-all select-all bg-[var(--well)] p-2 rounded-lg border border-[var(--border)]">
              {schemaUrl}
            </div>
          </div>
          <div className="space-y-1.5">
            <div className="font-bold text-[var(--foreground)]">One-Click Deep Link Format</div>
            <div className="font-mono text-[11px] text-[var(--accent)] break-all select-all bg-[var(--well)] p-2 rounded-lg border border-[var(--border)]">
              mioclip://subscribe-rules?url=&lt;url_encoded_json&gt;
            </div>
          </div>
        </div>

        {/* AI Rules Skill Callout */}
        <div className="p-5 rounded-2xl bg-gradient-to-br from-[var(--card-hover)] to-[var(--card)] border border-[var(--border)] space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--accent)] uppercase tracking-wider">
                <Bot size={14} />
                <span>Dedicated AI Skill for Rules Authoring</span>
              </div>
              <div className="text-sm font-bold text-[var(--foreground)]">
                <code>skills/mioclip-rules-developer/SKILL.md</code> — Let AI build &amp; validate <code>mioclip.rules/v1</code> manifests
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => copyText("skill_url", rulesSkillUrl)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--action)] hover:bg-[var(--action-hover)] text-xs font-semibold text-[var(--action-text)]"
              >
                {copiedKey === "skill_url" ? <Check size={12} /> : <Copy size={12} />}
                <span>{copiedKey === "skill_url" ? "Copied URL" : "Copy SKILL.md URL"}</span>
              </button>
              <Link
                href={getLocalizedHref("/dev/ai-skill")}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[var(--card)] border border-[var(--border)] text-xs text-[var(--secondary)] hover:text-[var(--foreground)]"
              >
                <span>All AI Skills</span>
                <ArrowRight size={12} />
              </Link>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-lg bg-[var(--well)] border border-[var(--border)] text-xs">
            <div className="flex items-center gap-2 font-mono text-[var(--foreground)]">
              <Terminal size={13} className="text-[var(--accent)] shrink-0" />
              <span className="select-all">{rulesSkillCmd}</span>
            </div>
            <button
              onClick={() => copyText("skill_cmd", rulesSkillCmd)}
              className="inline-flex items-center gap-1 text-xs text-[var(--secondary)] hover:text-[var(--foreground)]"
            >
              {copiedKey === "skill_cmd" ? <Check size={12} /> : <Copy size={12} />}
              <span>{copiedKey === "skill_cmd" ? "Copied CLI" : "Copy CLI"}</span>
            </button>
          </div>
        </div>

        {/* Section 1: Distribution & Hosting */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2 flex items-center gap-2">
            <Sparkles className="text-[var(--accent)]" size={20} />
            <span>1. Hosting, Importing & Automatic Sync</span>
          </h2>
          <div className="grid sm:grid-cols-3 gap-3 text-xs">
            <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1.5">
              <div className="font-bold text-[var(--foreground)]">Remote HTTPS URL</div>
              <p>Host a JSON file (&le; 2 MB) on GitHub Raw, JSDelivr, Gitee, or Cloudflare R2. MioClip sends conditional ETag checks at cold launch and syncs every <code>ttlSec</code>.</p>
            </div>
            <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1.5">
              <div className="font-bold text-[var(--foreground)]">One-Click Subscribe Link</div>
              <p>Share <code>mioclip://subscribe-rules?url=...</code> on websites or READMEs. Clicking it launches MioClip and opens the preview checklist.</p>
            </div>
            <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1.5">
              <div className="font-bold text-[var(--foreground)]">Local <code>.miocliprules</code> / <code>.json</code> File</div>
              <p>Double-click a <code>.miocliprules</code> file (associated on Windows &amp; macOS), or drag &amp; drop any <code>.miocliprules</code> / <code>.json</code> manifest into Subscriptions for offline team sharing.</p>
            </div>
          </div>
          <div className="p-3.5 rounded-xl bg-[var(--well)] border border-[var(--border)] flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-mono text-[var(--accent)] break-all">{deepLinkExample}</span>
            <button
              onClick={() => copyText("deeplink", deepLinkExample)}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[var(--card)] border border-[var(--border)] text-[var(--foreground)] hover:bg-[var(--card-hover)]"
            >
              {copiedKey === "deeplink" ? <Check size={12} /> : <Copy size={12} />}
              <span>{copiedKey === "deeplink" ? "Copied" : "Copy Link"}</span>
            </button>
          </div>
        </div>

        {/* Section 2: Manifest Top-Level Fields */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2 flex items-center gap-2">
            <Layers className="text-[var(--accent)]" size={20} />
            <span>2. Top-Level Manifest Structure</span>
          </h2>
          <div className="overflow-x-auto rounded-xl border border-[var(--border)] bg-[var(--well)]">
            <table className="w-full text-left text-xs">
              <thead className="bg-[var(--card)] text-[var(--foreground)] border-b border-[var(--border)]">
                <tr>
                  <th className="p-3">Field</th>
                  <th className="p-3">Type</th>
                  <th className="p-3">Required</th>
                  <th className="p-3">Description</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)]">
                <tr><td className="p-3 font-mono text-[var(--accent)]">schema</td><td className="p-3 font-mono">string</td><td className="p-3">Yes</td><td className="p-3">Format identifier: <code>&quot;mioclip.rules/v1&quot;</code></td></tr>
                <tr><td className="p-3 font-mono text-[var(--accent)]">id</td><td className="p-3 font-mono">string</td><td className="p-3">Yes</td><td className="p-3">Unique slug matching <code>^[a-z0-9][a-z0-9._-]{"{1,63}"}$</code></td></tr>
                <tr><td className="p-3 font-mono text-[var(--accent)]">name</td><td className="p-3 font-mono">string | {"{zh,en}"}</td><td className="p-3">Yes</td><td className="p-3">Subscription title displayed in UI</td></tr>
                <tr><td className="p-3 font-mono text-[var(--accent)]">description</td><td className="p-3 font-mono">string | {"{zh,en}"}</td><td className="p-3">No</td><td className="p-3">Subtitle shown on subscription card</td></tr>
                <tr><td className="p-3 font-mono text-[var(--accent)]">version</td><td className="p-3 font-mono">string</td><td className="p-3">Yes</td><td className="p-3">Manifest version shown to users (e.g. <code>&quot;1.2.0&quot;</code>)</td></tr>
                <tr><td className="p-3 font-mono text-[var(--accent)]">minAppVersion</td><td className="p-3 font-mono">string</td><td className="p-3">No</td><td className="p-3">Minimum MioClip version required for this manifest</td></tr>
                <tr><td className="p-3 font-mono text-[var(--accent)]">ttlSec</td><td className="p-3 font-mono">integer</td><td className="p-3">No</td><td className="p-3">Cache interval in seconds (clamped <code>300..604800</code>, default <code>43200</code>)</td></tr>
                <tr><td className="p-3 font-mono text-[var(--accent)]">platforms</td><td className="p-3 font-mono">(&quot;windows&quot; | &quot;macos&quot; | &quot;linux&quot;)[]</td><td className="p-3">No</td><td className="p-3">Default target OSes inherited by rules that omit item-level <code>platforms</code></td></tr>
                <tr><td className="p-3 font-mono text-[var(--accent)]">rules</td><td className="p-3 font-mono">RuleItem[]</td><td className="p-3">Yes</td><td className="p-3">Ordered list of rule items</td></tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Section 3: Rule Kinds & Priority */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2">
            3. Rule Kinds, Priority &amp; Local Overrides
          </h2>
          <div className="grid sm:grid-cols-3 gap-3 text-xs">
            <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1.5">
              <div className="font-bold text-[var(--foreground)]">website</div>
              <p>Declares URL/domain exclusion rules via <code>patterns</code> (exact domains, <code>*.subdomains</code>, path globs, <code>!exceptions</code>, <code>regex:...</code>).</p>
            </div>
            <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1.5">
              <div className="font-bold text-[var(--foreground)]">app</div>
              <p>Sets high-level capture mode via <code>match</code> + <code>mode</code>: <code>disabled</code>, <code>pure_uia</code> (Non-invasive), or <code>aggressive</code>.</p>
            </div>
            <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1.5">
              <div className="font-bold text-[var(--foreground)]">adapter</div>
              <p>Deep capture configuration via <code>match</code> + <code>adapter</code> controlling shortcuts, safe insets, trigger filters, cursors, UIA, and browser URLs.</p>
            </div>
          </div>
          <div className="p-4 rounded-xl bg-[var(--card-hover)] border border-[var(--border)] text-xs space-y-1">
            <div><strong className="text-[var(--foreground)]">Precedence Order:</strong> User manual rules under <strong>Rules → Apps / Websites</strong> always override all subscriptions. Within subscriptions, active rules are sorted descending by <code>priority</code> (integer, default <code>0</code>).</div>
            <div><strong className="text-[var(--foreground)]">Platform Isolation:</strong> Both manifests and individual rules accept optional <code>platforms</code> (<code>[&quot;windows&quot;, &quot;macos&quot;, &quot;linux&quot;]</code>). Precedence: item <code>platforms</code> → manifest <code>platforms</code> → default (all OSes for <code>website</code>; <code>[&quot;windows&quot;]</code> for <code>app</code>/<code>adapter</code>). Non-matching rules are skipped cleanly on other OSes.</div>
          </div>
        </div>

        {/* Section 4: Match Clauses */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2">
            4. Window Matching (`match`) &amp; Negative Exclusions
          </h2>
          <p className="text-xs sm:text-sm">
            <code>match</code> takes a single clause object or an array of OR-clauses. Every clause must include at least one positive condition (<code>process</code>, <code>windowClass</code>, or <code>windowTitle</code>), optionally combined with negative exclusions:
          </p>
          <div className="overflow-x-auto rounded-xl border border-[var(--border)] bg-[var(--well)]">
            <table className="w-full text-left text-xs">
              <thead className="bg-[var(--card)] text-[var(--foreground)] border-b border-[var(--border)]">
                <tr>
                  <th className="p-3">Clause Field</th>
                  <th className="p-3">Role</th>
                  <th className="p-3">Matching Target</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)]">
                <tr><td className="p-3 font-mono text-[var(--accent)]">process</td><td className="p-3">Include</td><td className="p-3">Windows executable basename or macOS lowercased app/process name (case-insensitive, supports <code>*</code> / <code>?</code> globs)</td></tr>
                <tr><td className="p-3 font-mono text-[var(--accent)]">windowClass</td><td className="p-3">Include</td><td className="p-3">Windows: Win32 window/root class; macOS: lowercased App Bundle ID (e.g. <code>com.apple.terminal</code>)</td></tr>
                <tr><td className="p-3 font-mono text-[var(--accent)]">windowTitle</td><td className="p-3">Include</td><td className="p-3">Window or root ancestor title</td></tr>
                <tr><td className="p-3 font-mono text-amber-400">excludeProcess</td><td className="p-3">Exclude</td><td className="p-3">Rejects clause if process matches</td></tr>
                <tr><td className="p-3 font-mono text-amber-400">excludeWindowClass</td><td className="p-3">Exclude</td><td className="p-3">Rejects clause if window/root class (Windows) or bundle ID (macOS) matches</td></tr>
                <tr><td className="p-3 font-mono text-amber-400">excludeWindowTitle</td><td className="p-3">Exclude</td><td className="p-3">Rejects clause if title matches (e.g. <code>&quot;*Password*&quot;</code>)</td></tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Section 5: Adapter Reference */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2 flex items-center gap-2">
            <Wrench className="text-[var(--accent)]" size={20} />
            <span>5. Deep Adapter Primitives Reference (`adapter`)</span>
          </h2>
          <div className="overflow-x-auto rounded-xl border border-[var(--border)] bg-[var(--well)]">
            <table className="w-full text-left text-xs">
              <thead className="bg-[var(--card)] text-[var(--foreground)] border-b border-[var(--border)]">
                <tr>
                  <th className="p-3">Property</th>
                  <th className="p-3">Values / Type</th>
                  <th className="p-3">Behavior</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)]">
                <tr><td className="p-3 font-mono text-[var(--accent)]">mode</td><td className="p-3 font-mono">disabled | pure_uia | aggressive</td><td className="p-3">Sets base capture strategy for matched window.</td></tr>
                <tr><td className="p-3 font-mono text-[var(--accent)]">uia</td><td className="p-3 font-mono">default | skip</td><td className="p-3"><code>skip</code> disables UI Automation inspection (for GPU/TUI canvases).</td></tr>
                <tr><td className="p-3 font-mono text-[var(--accent)]">editable</td><td className="p-3 font-mono">default | always | never | win32_edit_only | client_cursors</td><td className="p-3">Controls Hold/Double-Click Paste detection. <code>never</code> suppresses even when hovering child popups.</td></tr>
                <tr><td className="p-3 font-mono text-[var(--accent)]">editableCursors</td><td className="p-3 font-mono">(ibeam | arrow | hidden | custom)[]</td><td className="p-3">Allowed cursor shapes when <code>editable: &quot;client_cursors&quot;</code>.</td></tr>
                <tr><td className="p-3 font-mono text-[var(--accent)]">clientAreaOnly</td><td className="p-3 font-mono">boolean</td><td className="p-3">Restricts Paste gestures to Win32 <code>HTCLIENT</code> area.</td></tr>
                <tr><td className="p-3 font-mono text-[var(--accent)]">clientInsets</td><td className="p-3 font-mono">{"{ top, right, bottom, left }"}</td><td className="p-3">Logical 96-DPI insets from root client edges; ignores non-IBeam clicks in borderless custom titlebars while keeping I-Beam inputs active.</td></tr>
                <tr><td className="p-3 font-mono text-[var(--accent)]">disableTriggers</td><td className="p-3 font-mono">(drag | double_click | shift_click | hold)[]</td><td className="p-3">Selectively blocks specific mouse gesture kinds.</td></tr>
                <tr><td className="p-3 font-mono text-[var(--accent)]">suppressNonIbeam</td><td className="p-3 font-mono">boolean</td><td className="p-3">Suppresses selection gestures when pointer cursor is not I-Beam.</td></tr>
                <tr><td className="p-3 font-mono text-[var(--accent)]">cursorExempt</td><td className="p-3 font-mono">boolean</td><td className="p-3">Allows clipboard fallback/deferred capture under custom cursor handles.</td></tr>
                <tr><td className="p-3 font-mono text-[var(--accent)]">allowCtrlC / allowDeferred</td><td className="p-3 font-mono">boolean</td><td className="p-3">Disables synthetic copy keystrokes or empty deferred toolbars.</td></tr>
                <tr><td className="p-3 font-mono text-[var(--accent)]">copyShortcut</td><td className="p-3 font-mono">ctrl+c | ctrl+insert | ctrl+shift+c | none</td><td className="p-3">Keystroke injected during clipboard capture and <code>before: copy</code>.</td></tr>
                <tr><td className="p-3 font-mono text-[var(--accent)]">pasteShortcut</td><td className="p-3 font-mono">ctrl+v | shift+insert | ctrl+shift+v</td><td className="p-3">Keystroke injected by Paste, <code>paste-result</code>, and <code>mioclip.paste()</code>.</td></tr>
                <tr><td className="p-3 font-mono text-[var(--accent)]">pasteSettleMs</td><td className="p-3 font-mono">integer (10..2000)</td><td className="p-3">Wait time (default <code>150</code> ms) before restoring the clipboard after pasting.</td></tr>
                <tr><td className="p-3 font-mono text-[var(--accent)]">autoCopyMs / stagedWriteMs</td><td className="p-3 font-mono">integer</td><td className="p-3">Auto-copy terminal polling window &amp; multi-stage clipboard write wait.</td></tr>
                <tr><td className="p-3 font-mono text-[var(--accent)]">preferPlace</td><td className="p-3 font-mono">auto | below | above</td><td className="p-3">Preferred toolbar position relative to selection.</td></tr>
                <tr><td className="p-3 font-mono text-[var(--accent)]">isBrowser / addressBarIds / titleSuffixes</td><td className="p-3 font-mono">browser metadata</td><td className="p-3">Identifies web browsers for URL-rule inspection and title cleanup.</td></tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Section 6: Forward Compat */}
        <div className="space-y-3">
          <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2 flex items-center gap-2">
            <Shield className="text-[var(--accent)]" size={20} />
            <span>6. Forward Compatibility &amp; Versioning</span>
          </h2>
          <p className="text-xs sm:text-sm">
            If a rule relies on newer MioClip capabilities, set <code>minAppVersion</code> or bump item <code>apiVersion</code>. Older MioClip releases isolate only that rule with an <strong>Upgrade Required</strong> prompt while keeping every other rule in the subscription running seamlessly.
          </p>
        </div>

        {/* Section 7: Full Template */}
        <div className="space-y-3">
          <div className="flex items-center justify-between border-b border-[var(--border)] pb-2">
            <h2 className="text-xl font-bold text-[var(--foreground)]">7. Complete Production Manifest Template</h2>
            <button
              onClick={() => copyText("manifest", MANIFEST_SKELETON)}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[var(--card)] border border-[var(--border)] text-xs font-semibold text-[var(--foreground)] hover:bg-[var(--card-hover)]"
            >
              {copiedKey === "manifest" ? <Check size={13} /> : <Copy size={13} />}
              <span>{copiedKey === "manifest" ? "Copied JSON" : "Copy Template"}</span>
            </button>
          </div>
          <pre className="p-4 rounded-xl bg-[var(--well)] border border-[var(--border)] font-mono text-xs text-[var(--accent)] overflow-x-auto">
            {MANIFEST_SKELETON}
          </pre>
          <div className="flex flex-wrap gap-3 text-xs pt-1">
            <a
              href={officialRulesUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-[var(--accent)] hover:underline"
            >
              <span>Inspect official.json</span>
              <ExternalLink size={12} />
            </a>
            <Link href={getLocalizedHref("/dev/ai-skill")} className="text-[var(--accent)] hover:underline">
              Use AI Skill to generate rule packs →
            </Link>
          </div>
        </div>

        <div className="pt-6 border-t border-[var(--border)] flex justify-between items-center text-xs">
          <Link href={getLocalizedHref("/dev/migration")} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--card)] border border-[var(--border)] text-[var(--secondary)] hover:text-[var(--foreground)] font-semibold transition-colors">
            <ArrowLeft size={14} />
            <span>Prev: PopClip Converter Tool</span>
          </Link>
          <Link href={getLocalizedHref("/guide/rules")} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--action)] hover:bg-[var(--action-hover)] text-[var(--action-text)] font-semibold transition-colors">
            <span>User Guide: Rule Subscriptions</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-10 text-[var(--secondary)] leading-relaxed text-sm sm:text-base">
      <div>
        <div className="text-xs font-bold text-[var(--accent)] uppercase tracking-wider mb-2">
          开发者参考 / 订阅规则集开发规范
        </div>
        <h1 className="text-3xl font-extrabold text-[var(--foreground)] mb-3">
          订阅规则集制作指南 (`mioclip.rules/v1`)
        </h1>
        <p className="text-[var(--secondary)]">
          无需改动 MioClip 客户端源码，只需编写一份声明式 JSON 规则清单（支持 <strong>网址屏蔽</strong>、<strong>应用策略</strong> 与 <strong>深度适配原语</strong>），即可发布为在线订阅或本地规则包，覆盖终端、设计软件、远程桌面及各种特殊输入控件。
        </p>
      </div>

      {/* Links Bar */}
      <div className="p-4 rounded-2xl bg-[var(--card)] border border-[var(--border)] grid sm:grid-cols-2 gap-3 text-xs">
        <div className="space-y-1.5">
          <div className="font-bold text-[var(--foreground)]">官方 JSON Schema 校验地址</div>
          <div className="font-mono text-[11px] text-[var(--accent)] break-all select-all bg-[var(--well)] p-2 rounded-lg border border-[var(--border)]">
            {schemaUrl}
          </div>
        </div>
        <div className="space-y-1.5">
          <div className="font-bold text-[var(--foreground)]">一键安装协议链接格式</div>
          <div className="font-mono text-[11px] text-[var(--accent)] break-all select-all bg-[var(--well)] p-2 rounded-lg border border-[var(--border)]">
            mioclip://subscribe-rules?url=&lt;经过 URL 编码的规则地址&gt;
          </div>
        </div>
      </div>

      {/* AI Rules Skill Callout */}
      <div className="p-5 rounded-2xl bg-gradient-to-br from-[var(--card-hover)] to-[var(--card)] border border-[var(--border)] space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--accent)] uppercase tracking-wider">
              <Bot size={14} />
              <span>官方规则库专属 AI Skill</span>
            </div>
            <div className="text-sm font-bold text-[var(--foreground)]">
              <code>skills/mioclip-rules-developer/SKILL.md</code> —— 让 AI 助手直接编写、排查与校验 <code>mioclip.rules/v1</code> 规则集
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => copyText("skill_url_zh", rulesSkillUrl)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--action)] hover:bg-[var(--action-hover)] text-xs font-semibold text-[var(--action-text)]"
            >
              {copiedKey === "skill_url_zh" ? <Check size={12} /> : <Copy size={12} />}
              <span>{copiedKey === "skill_url_zh" ? "已复制链接" : "复制 SKILL.md 链接"}</span>
            </button>
            <Link
              href={getLocalizedHref("/dev/ai-skill")}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[var(--card)] border border-[var(--border)] text-xs text-[var(--secondary)] hover:text-[var(--foreground)]"
            >
              <span>查看全部 AI Skill</span>
              <ArrowRight size={12} />
            </Link>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-lg bg-[var(--well)] border border-[var(--border)] text-xs">
          <div className="flex items-center gap-2 font-mono text-[var(--foreground)]">
            <Terminal size={13} className="text-[var(--accent)] shrink-0" />
            <span className="select-all">{rulesSkillCmd}</span>
          </div>
          <button
            onClick={() => copyText("skill_cmd_zh", rulesSkillCmd)}
            className="inline-flex items-center gap-1 text-xs text-[var(--secondary)] hover:text-[var(--foreground)]"
          >
            {copiedKey === "skill_cmd_zh" ? <Check size={12} /> : <Copy size={12} />}
            <span>{copiedKey === "skill_cmd_zh" ? "已复制命令" : "复制安装命令"}</span>
          </button>
        </div>
      </div>

      {/* Section 1 */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2 flex items-center gap-2">
          <Sparkles className="text-[var(--accent)]" size={20} />
          <span>1. 发布托管、本地导入与自动同步机制</span>
        </h2>
        <div className="grid sm:grid-cols-3 gap-3 text-xs">
          <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1.5">
            <div className="font-bold text-[var(--foreground)]">在线 HTTPS 订阅</div>
            <p>将单个 <code>.json</code> 文件（&le; 2 MB）托管在 GitHub Raw、Gitee、JSDelivr 或任意 CDN。客户端每次冷启动自动执行 ETag 条件更新，并支持国内代理镜像容灾。</p>
          </div>
          <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1.5">
            <div className="font-bold text-[var(--foreground)]">一键协议拉起订阅</div>
            <p>在网页或 README 放置 <code>mioclip://subscribe-rules?url=...</code> 链接，点击后会唤醒 MioClip 并弹出预览勾选窗。</p>
          </div>
          <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1.5">
            <div className="font-bold text-[var(--foreground)]">本地 <code>.miocliprules</code> / <code>.json</code> 导入</div>
            <p>支持在 Windows 与 macOS 上双击 <code>.miocliprules</code> 文件直接导入，也可将 <code>.miocliprules</code> / <code>.json</code> 拖入「规则管理 → 规则订阅」界面预览并启用。</p>
          </div>
        </div>
        <div className="p-3.5 rounded-xl bg-[var(--well)] border border-[var(--border)] flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-mono text-[var(--accent)] break-all">{deepLinkExample}</span>
          <button
            onClick={() => copyText("deeplink", deepLinkExample)}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[var(--card)] border border-[var(--border)] text-[var(--foreground)] hover:bg-[var(--card-hover)]"
          >
            {copiedKey === "deeplink" ? <Check size={12} /> : <Copy size={12} />}
            <span>{copiedKey === "deeplink" ? "已复制" : "复制示例链接"}</span>
          </button>
        </div>
      </div>

      {/* Section 2 */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2 flex items-center gap-2">
          <Layers className="text-[var(--accent)]" size={20} />
          <span>2. 顶层清单字段规范</span>
        </h2>
        <div className="overflow-x-auto rounded-xl border border-[var(--border)] bg-[var(--well)]">
          <table className="w-full text-left text-xs">
            <thead className="bg-[var(--card)] text-[var(--foreground)] border-b border-[var(--border)]">
              <tr>
                <th className="p-3">字段</th>
                <th className="p-3">类型</th>
                <th className="p-3">必填</th>
                <th className="p-3">说明</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)]">
              <tr><td className="p-3 font-mono text-[var(--accent)]">schema</td><td className="p-3 font-mono">string</td><td className="p-3">是</td><td className="p-3">固定填写 <code>&quot;mioclip.rules/v1&quot;</code></td></tr>
              <tr><td className="p-3 font-mono text-[var(--accent)]">id</td><td className="p-3 font-mono">string</td><td className="p-3">是</td><td className="p-3">订阅源唯一 ID，符合 <code>^[a-z0-9][a-z0-9._-]{"{1,63}"}$</code>（请勿使用 <code>mioclip-official</code>）</td></tr>
              <tr><td className="p-3 font-mono text-[var(--accent)]">name</td><td className="p-3 font-mono">string | {"{zh,en}"}</td><td className="p-3">是</td><td className="p-3">订阅名称，推荐双语对象写法</td></tr>
              <tr><td className="p-3 font-mono text-[var(--accent)]">description</td><td className="p-3 font-mono">string | {"{zh,en}"}</td><td className="p-3">否</td><td className="p-3">展示在订阅卡片标题下方</td></tr>
              <tr><td className="p-3 font-mono text-[var(--accent)]">version</td><td className="p-3 font-mono">string</td><td className="p-3">是</td><td className="p-3">规则包版本号（如 <code>&quot;1.2.0&quot;</code>）</td></tr>
              <tr><td className="p-3 font-mono text-[var(--accent)]">minAppVersion</td><td className="p-3 font-mono">string</td><td className="p-3">否</td><td className="p-3">整份规则集所需的最低 MioClip 版本</td></tr>
              <tr><td className="p-3 font-mono text-[var(--accent)]">ttlSec</td><td className="p-3 font-mono">integer</td><td className="p-3">否</td><td className="p-3">自动检查更新间隔（秒），有效范围 <code>300..604800</code>，默认 <code>43200</code></td></tr>
              <tr><td className="p-3 font-mono text-[var(--accent)]">platforms</td><td className="p-3 font-mono">(&quot;windows&quot; | &quot;macos&quot; | &quot;linux&quot;)[]</td><td className="p-3">否</td><td className="p-3">整包默认目标平台，可被单条规则的 <code>platforms</code> 覆盖</td></tr>
              <tr><td className="p-3 font-mono text-[var(--accent)]">rules</td><td className="p-3 font-mono">RuleItem[]</td><td className="p-3">是</td><td className="p-3">规则条目列表</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Section 3 */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2">
          3. 三类规则 (`kind`) 与优先级模型
        </h2>
        <div className="grid sm:grid-cols-3 gap-3 text-xs">
          <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1.5">
            <div className="font-bold text-[var(--foreground)]">website（网址规则）</div>
            <p>通过 <code>patterns</code> 批量定义域名、子域名 <code>*.a.com</code>、路径匹配、<code>!例外</code> 与 <code>regex:</code>。</p>
          </div>
          <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1.5">
            <div className="font-bold text-[var(--foreground)]">app（应用策略）</div>
            <p>通过 <code>match</code> + <code>mode</code> 指定进程策略：<code>disabled</code>（完全静默）、<code>pure_uia</code>（无感取词）、<code>aggressive</code>（剪贴板增强）。</p>
          </div>
          <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-1.5">
            <div className="font-bold text-[var(--foreground)]">adapter（深度适配）</div>
            <p>通过 <code>match</code> + <code>adapter</code> 精细控制快捷键、防误触内边距、手势过滤、光标可编辑性、弹窗位置等。</p>
          </div>
        </div>
        <div className="p-4 rounded-xl bg-[var(--card-hover)] border border-[var(--border)] text-xs space-y-1">
          <div><strong className="text-[var(--foreground)]">优先级覆盖顺序：</strong>用户在本地「规则管理 → 应用规则 / 网址规则」手动添加的规则永远拥有最高优先级；订阅内的规则会按整数字段 <code>priority</code>（默认 <code>0</code>）从大到小生效，高优先级字段可精准覆写通用基础规则。</div>
          <div><strong className="text-[var(--foreground)]">跨平台系统隔离：</strong>清单顶层与单条规则均支持可选 <code>platforms</code>（<code>[&quot;windows&quot;, &quot;macos&quot;, &quot;linux&quot;]</code>）。生效顺序：单条规则 → 清单顶层 → 默认值（<code>website</code> 默认全平台，<code>app</code>/<code>adapter</code> 默认 <code>[&quot;windows&quot;]</code>）。不匹配当前系统的规则会自动跳过且不干扰其他平台。</div>
        </div>
      </div>

      {/* Section 4 */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2">
          4. 窗口匹配器 (`match`) 与反向排除
        </h2>
        <p className="text-xs sm:text-sm">
          <code>match</code> 可以是单个对象，也可以是数组（任意一条满足即命中）。单条对象内同时出现的正向条件为“且”关系，反向排除字段用于剔除特例窗口。<strong>注意：每条匹配句至少要填写一个正向条件</strong>（不能只写排除字段）。
        </p>
        <div className="overflow-x-auto rounded-xl border border-[var(--border)] bg-[var(--well)]">
          <table className="w-full text-left text-xs">
            <thead className="bg-[var(--card)] text-[var(--foreground)] border-b border-[var(--border)]">
              <tr>
                <th className="p-3">字段</th>
                <th className="p-3">方向</th>
                <th className="p-3">匹配对象与语法（支持 * / ? 通配符）</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)]">
              <tr><td className="p-3 font-mono text-[var(--accent)]">process</td><td className="p-3">正向包含</td><td className="p-3">Windows 可执行文件名或 macOS 小写应用/进程名（不区分大小写，如 <code>&quot;winword.exe&quot;</code>、<code>&quot;terminal&quot;</code>）</td></tr>
              <tr><td className="p-3 font-mono text-[var(--accent)]">windowClass</td><td className="p-3">正向包含</td><td className="p-3">Windows 为控件/顶级窗口 Win32 类名；macOS 为小写 App Bundle ID（如 <code>&quot;com.apple.terminal&quot;</code>）</td></tr>
              <tr><td className="p-3 font-mono text-[var(--accent)]">windowTitle</td><td className="p-3">正向包含</td><td className="p-3">目标或顶层窗口标题</td></tr>
              <tr><td className="p-3 font-mono text-amber-400">excludeProcess</td><td className="p-3">反向排除</td><td className="p-3">命中这些进程时不应用本条规则</td></tr>
              <tr><td className="p-3 font-mono text-amber-400">excludeWindowClass</td><td className="p-3">反向排除</td><td className="p-3">命中指定窗口类名（Windows）或 Bundle ID（macOS）时跳过</td></tr>
              <tr><td className="p-3 font-mono text-amber-400">excludeWindowTitle</td><td className="p-3">反向排除</td><td className="p-3">命中特定标题（如 <code>&quot;*Password*&quot;</code>）时跳过</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Section 5 */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2 flex items-center gap-2">
          <Wrench className="text-[var(--accent)]" size={20} />
          <span>5. 深度适配原语全量参考 (`adapter`)</span>
        </h2>
        <div className="overflow-x-auto rounded-xl border border-[var(--border)] bg-[var(--well)]">
          <table className="w-full text-left text-xs">
            <thead className="bg-[var(--card)] text-[var(--foreground)] border-b border-[var(--border)]">
              <tr>
                <th className="p-3">属性名</th>
                <th className="p-3">取值类型</th>
                <th className="p-3">作用说明</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)]">
              <tr><td className="p-3 font-mono text-[var(--accent)]">mode</td><td className="p-3 font-mono">disabled | pure_uia | aggressive</td><td className="p-3">覆盖该窗口的基础取词模式（<code>pure_uia</code> 对应界面「无感取词」）。</td></tr>
              <tr><td className="p-3 font-mono text-[var(--accent)]">uia</td><td className="p-3 font-mono">default | skip</td><td className="p-3">设为 <code>skip</code> 可跳过 UI Automation 探测（适合终端、自绘 GPUI/游戏窗口）。</td></tr>
              <tr><td className="p-3 font-mono text-[var(--accent)]">editable</td><td className="p-3 font-mono">default | always | never | win32_edit_only | client_cursors</td><td className="p-3">控制长按/双击时如何判定输入区（<code>never</code> 还可跨子预览窗屏蔽粘贴）。</td></tr>
              <tr><td className="p-3 font-mono text-[var(--accent)]">editableCursors</td><td className="p-3 font-mono">(ibeam | arrow | hidden | custom)[]</td><td className="p-3">当 <code>editable</code> 为 <code>client_cursors</code> 时，允许触发粘贴的光标形状。</td></tr>
              <tr><td className="p-3 font-mono text-[var(--accent)]">clientAreaOnly</td><td className="p-3 font-mono">boolean</td><td className="p-3">要求命中的点属于 Win32 客户区（排除系统标题栏与边框调整区）。</td></tr>
              <tr><td className="p-3 font-mono text-[var(--accent)]">clientInsets</td><td className="p-3 font-mono">{"{ top, right, bottom, left }"}</td><td className="p-3">96-DPI 逻辑像素安全内边距（自动按窗口 DPI 缩放）。常设 <code>top: 40</code> 屏蔽无边框自绘标题栏误触，且保留搜索框内的文本光标输入。</td></tr>
              <tr><td className="p-3 font-mono text-[var(--accent)]">disableTriggers</td><td className="p-3 font-mono">(drag | double_click | shift_click | hold)[]</td><td className="p-3">按手势类型精准禁用（例如画布类工具只禁用 <code>hold</code> 长按，保留划词）。</td></tr>
              <tr><td className="p-3 font-mono text-[var(--accent)]">suppressNonIbeam</td><td className="p-3 font-mono">boolean</td><td className="p-3">非文本光标（I-Beam）下直接静默拖拽选区（如 Excel 框选、资源管理器拖文件）。</td></tr>
              <tr><td className="p-3 font-mono text-[var(--accent)]">cursorExempt</td><td className="p-3 font-mono">boolean</td><td className="p-3">豁免光标形状门禁，允许在自绘光标软件（如 WPS、PDF 阅读器）中延迟/回退取词。</td></tr>
              <tr><td className="p-3 font-mono text-[var(--accent)]">allowCtrlC / allowDeferred</td><td className="p-3 font-mono">boolean</td><td className="p-3">彻底禁止模拟复制按键或禁止无文本时弹出空工具条。</td></tr>
              <tr><td className="p-3 font-mono text-[var(--accent)]">copyShortcut</td><td className="p-3 font-mono">ctrl+c | ctrl+insert | ctrl+shift+c | none</td><td className="p-3">指定剪贴板回退取词与 <code>before: copy</code> 注入的复制快捷键。</td></tr>
              <tr><td className="p-3 font-mono text-[var(--accent)]">pasteShortcut</td><td className="p-3 font-mono">ctrl+v | shift+insert | ctrl+shift+v</td><td className="p-3">指定内置粘贴、<code>paste-result</code> 与 <code>mioclip.paste()</code> 注入的粘贴快捷键。</td></tr>
              <tr><td className="p-3 font-mono text-[var(--accent)]">pasteSettleMs</td><td className="p-3 font-mono">integer (10..2000)</td><td className="p-3">自动粘贴并开启「恢复剪贴板」时，等待目标软件读走剪贴板的延迟（默认 150ms）。</td></tr>
              <tr><td className="p-3 font-mono text-[var(--accent)]">autoCopyMs / stagedWriteMs</td><td className="p-3 font-mono">integer</td><td className="p-3">终端划选自动写入监听窗口期 &amp; 多阶段剪贴板写入等待时间（ms）。</td></tr>
              <tr><td className="p-3 font-mono text-[var(--accent)]">preferPlace</td><td className="p-3 font-mono">auto | below | above</td><td className="p-3">期望工具条停靠方向（Word / WPS 可设为 <code>below</code> 避开顶部原生浮动工具栏）。</td></tr>
              <tr><td className="p-3 font-mono text-[var(--accent)]">isBrowser / addressBarIds / titleSuffixes</td><td className="p-3 font-mono">浏览器标识字段</td><td className="p-3">将匹配程序识别为浏览器并配置地址栏 AutomationId 与窗口标题后缀清洗。</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Section 6 */}
      <div className="space-y-3">
        <h2 className="text-xl font-bold text-[var(--foreground)] border-b border-[var(--border)] pb-2 flex items-center gap-2">
          <Shield className="text-[var(--accent)]" size={20} />
          <span>6. 版本与向前兼容隔离机制</span>
        </h2>
        <p className="text-xs sm:text-sm">
          当某条新规则使用了更高版本的特性时，只需为该规则标注 <code>minAppVersion</code> 或提升条目级 <code>apiVersion</code>。旧版本客户端会自动将这一条标记为「需升级应用」并在 UI 提示升级，同清单内其余已支持的规则依然正常加载工作。
        </p>
      </div>

      {/* Section 7 */}
      <div className="space-y-3">
        <div className="flex items-center justify-between border-b border-[var(--border)] pb-2">
          <h2 className="text-xl font-bold text-[var(--foreground)]">7. 完整规则集模板（可直接复用）</h2>
          <button
            onClick={() => copyText("manifest", MANIFEST_SKELETON)}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[var(--card)] border border-[var(--border)] text-xs font-semibold text-[var(--foreground)] hover:bg-[var(--card-hover)]"
          >
            {copiedKey === "manifest" ? <Check size={13} /> : <Copy size={13} />}
            <span>{copiedKey === "manifest" ? "已复制模板" : "复制 JSON 模板"}</span>
          </button>
        </div>
        <pre className="p-4 rounded-xl bg-[var(--well)] border border-[var(--border)] font-mono text-xs text-[var(--accent)] overflow-x-auto">
          {MANIFEST_SKELETON}
        </pre>
        <div className="flex flex-wrap gap-3 text-xs pt-1">
          <a
            href={officialRulesUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-[var(--accent)] hover:underline"
          >
            <span>查看官方 official.json 源码</span>
            <ExternalLink size={12} />
          </a>
          <Link href={getLocalizedHref("/dev/ai-skill")} className="text-[var(--accent)] hover:underline">
            使用 AI Skill 自动生成定制规则集 →
          </Link>
        </div>
      </div>

      <div className="pt-6 border-t border-[var(--border)] flex justify-between items-center text-xs">
        <Link href={getLocalizedHref("/dev/migration")} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--card)] border border-[var(--border)] text-[var(--secondary)] hover:text-[var(--foreground)] font-semibold transition-colors">
          <ArrowLeft size={14} />
          <span>上一页：PopClip 扩展转换器</span>
        </Link>
        <Link href={getLocalizedHref("/guide/rules")} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--action)] hover:bg-[var(--action-hover)] text-[var(--action-text)] font-semibold transition-colors">
          <span>用户指南：规则订阅与配置</span>
          <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  );
}
