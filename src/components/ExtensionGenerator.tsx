"use client";

import { useState, useRef, useMemo } from "react";
import { Copy, Check, Sparkles, Wrench, Download, PackagePlus, Code, Terminal, Globe, Keyboard } from "lucide-react";
import { useI18n } from "@/i18n/LanguageContext";

interface OptionItem {
  id: string;
  label: string;
  type: "string" | "multiple" | "boolean" | "secret";
  defaultValue: string;
  values?: string;
}

function highlightJavaScript(code: string): string {
  if (!code) return "";
  const escapeHtml = (str: string) =>
    str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

  const tokenRegex = new RegExp(
    [
      "(?<comment>\\/\\/[^\\n]*|\\/\\*[\\s\\S]*?\\*\\/)",
      "(?<string>`(?:\\\\[\\s\\S]|[^`\\\\])*`|\"(?:\\\\[\\s\\S]|[^\"\\\\])*\"|'(?:\\\\[\\s\\S]|[^'\\\\])*')",
      "\\b(?<keyword>async|await|break|case|catch|class|const|continue|debugger|default|delete|do|else|export|extends|finally|for|function|if|import|in|instanceof|let|new|return|super|switch|this|throw|try|typeof|var|void|while|with|yield)\\b",
      "\\b(?<mioclip>mioclip|popclip|pressKey|fetch|run|input|options|text|matched|modifiers|process)\\b",
      "\\b(?<builtin>JSON|Math|Date|String|Array|Object|Promise|RegExp|Set|Map|TextEncoder|TextDecoder|encodeURIComponent|decodeURIComponent|btoa|atob|parseInt|parseFloat|console)\\b",
      "\\b(?<boolean>true|false|null|undefined|NaN|Infinity)\\b",
      "\\b(?<number>0x[\\da-fA-F]+|0b[01]+|0o[0-7]+|\\d+(?:\\.\\d+)?(?:[eE][+-]?\\d+)?)\\b",
      "(?<operator>=>|===|!==|==|!=|<=|>=|&&|\\|\\||\\+\\+|--|[+\\-*/%&|^!=<>?:]+)",
    ].join("|"),
    "g"
  );

  let html = "";
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = tokenRegex.exec(code)) !== null) {
    if (match.index > lastIndex) {
      html += escapeHtml(code.slice(lastIndex, match.index));
    }

    const groups = match.groups as Record<string, string | undefined>;
    const matchedText = escapeHtml(match[0]);

    if (groups.comment) {
      html += `<span class="text-[var(--secondary)] italic">${matchedText}</span>`;
    } else if (groups.string) {
      html += `<span class="text-emerald-400">${matchedText}</span>`;
    } else if (groups.keyword) {
      html += `<span class="text-purple-400 font-semibold">${matchedText}</span>`;
    } else if (groups.mioclip) {
      html += `<span class="text-[var(--ink-secondary)] font-bold">${matchedText}</span>`;
    } else if (groups.builtin) {
      html += `<span class="text-amber-300">${matchedText}</span>`;
    } else if (groups.boolean) {
      html += `<span class="text-rose-400 font-bold">${matchedText}</span>`;
    } else if (groups.number) {
      html += `<span class="text-amber-400 font-mono">${matchedText}</span>`;
    } else if (groups.operator) {
      html += `<span class="text-pink-400">${matchedText}</span>`;
    } else {
      html += matchedText;
    }

    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < code.length) {
    html += escapeHtml(code.slice(lastIndex));
  }

  return html;
}

function highlightYAML(yaml: string): string {
  const escapeHtml = (str: string) =>
    str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

  return yaml
    .split("\n")
    .map((line) => {
      if (line.trim().startsWith("#")) {
        return `<span class="text-[var(--secondary)] italic">${escapeHtml(line)}</span>`;
      }
      const match = line.match(/^(\s*)([a-zA-Z0-9_-]+)(\s*:)(.*)$/);
      if (match) {
        const indent = escapeHtml(match[1]);
        const key = escapeHtml(match[2]);
        const colon = escapeHtml(match[3]);
        const value = match[4];

        let valHtml = "";
        if (value.trim().startsWith("|") || value.trim().startsWith(">")) {
          valHtml = ` <span class="text-pink-400 font-bold">${escapeHtml(value.trim())}</span>`;
        } else if (value.trim().startsWith("[") && value.trim().endsWith("]")) {
          valHtml = ` <span class="text-amber-300">${escapeHtml(value.trim())}</span>`;
        } else if (value.trim().startsWith('"') || value.trim().startsWith("'")) {
          valHtml = ` <span class="text-emerald-400">${escapeHtml(value.trim())}</span>`;
        } else if (value.trim() === "true" || value.trim() === "false") {
          valHtml = ` <span class="text-rose-400 font-semibold">${escapeHtml(value.trim())}</span>`;
        } else if (value.trim().length > 0) {
          valHtml = ` <span class="text-[var(--foreground)]">${escapeHtml(value.trim())}</span>`;
        }
        return `${indent}<span class="text-[var(--ink-secondary)] font-semibold">${key}</span><span class="text-[var(--secondary)]">${colon}</span>${valHtml}`;
      }
      return escapeHtml(line);
    })
    .join("\n");
}

export default function ExtensionGenerator() {
  const { lang } = useI18n();

  const JS_PRESETS = useMemo(() => {
    if (lang === "en") {
      return [
        {
          name: "Uppercase Transform",
          code: `// Get selected text and convert to uppercase\nconst text = mioclip.input.text;\nreturn text.toUpperCase();`,
          after: "paste-result",
        },
        {
          name: "Simulate Key (Ctrl+C)",
          code: `// Simulate keyboard shortcut combo\nmioclip.pressKey("ctrl c");`,
          after: "none",
        },
        {
          name: "Regex Clean Spaces",
          code: `// Collapse duplicate whitespace into single spaces\nconst text = mioclip.input.text;\nreturn text.replace(/\\s+/g, ' ').trim();`,
          after: "paste-result",
        },
        {
          name: "HTTP API Call",
          code: `// Send local or remote HTTP request\nconst text = mioclip.input.text.trim();\nconst port = mioclip.options.port || "50020";\n\ntry {\n  const res = await mioclip.fetch(\`http://127.0.0.1:\${port}/text?content=\${encodeURIComponent(text)}\`);\n} catch (e) {\n  mioclip.run("cmd", ["/c", "start", \`pot:translate?text=\${encodeURIComponent(text)}\`]);\n}`,
          after: "none",
        },
        {
          name: "CLI Execution (Run App)",
          code: `// Run local executable via native sub-process\nconst text = mioclip.input.text;\nmioclip.run("notepad.exe", [text]);`,
          after: "none",
        },
        {
          name: "Word Count (Show Result)",
          code: `// Count characters and display in floating palette\nconst text = mioclip.input.text;\nconst chars = text.length;\nconst words = (text.match(/\\S+/g) || []).length;\nreturn \`\${chars} chars · \${words} words\`;`,
          after: "show-result",
        },
      ];
    }
    return [
      {
        name: "文本转换 (大写)",
        code: `// 获取选中文本并转换为大写\nconst text = mioclip.input.text;\nreturn text.toUpperCase();`,
        after: "paste-result",
      },
      {
        name: "模拟快捷键 (Ctrl+C)",
        code: `// 使用 JS 模拟触发快捷键组合\nmioclip.pressKey("ctrl c");`,
        after: "none",
      },
      {
        name: "正则清理 (消除多余空格)",
        code: `// 使用正则将连续多余空格压缩为单个空格\nconst text = mioclip.input.text;\nreturn text.replace(/\\s+/g, ' ').trim();`,
        after: "paste-result",
      },
      {
        name: "HTTP 请求 (API 翻译/调用)",
        code: `// 发送本地或远程 HTTP 请求\nconst text = mioclip.input.text.trim();\nconst port = mioclip.options.port || "50020";\n\ntry {\n  const res = await mioclip.fetch(\`http://127.0.0.1:\${port}/text?content=\${encodeURIComponent(text)}\`);\n} catch (e) {\n  mioclip.run("cmd", ["/c", "start", \`pot:translate?text=\${encodeURIComponent(text)}\`]);\n}`,
        after: "none",
      },
      {
        name: "命令行调用 (运行本地程序)",
        code: `// 跨平台调用本地可执行文件\nconst text = mioclip.input.text;\nmioclip.run("notepad.exe", [text]);`,
        after: "none",
      },
      {
        name: "字数统计 (提示栏显示)",
        code: `// 统计字数并在 MioClip 提示栏浮层中展示\nconst text = mioclip.input.text;\nconst chars = text.length;\nconst words = (text.match(/\\S+/g) || []).length;\nreturn \`\${chars} 字符 · \${words} 词\`;`,
        after: "show-result",
      },
    ];
  }, [lang]);

  const [nameEn, setNameEn] = useState("Uppercase Converter");
  const [nameZh, setNameZh] = useState("大小写转换");
  const [id, setId] = useState("com.mioclip.extension.uppercase");
  const [icon, setIcon] = useState("Aa");
  const [descEn, setDescEn] = useState("Quickly convert selected text to uppercase");
  const [descZh, setDescZh] = useState("选中文本快速转换为大写");
  const [actionType, setActionType] = useState<"javascript" | "url" | "powershell" | "keys">("javascript");

  // Action Contents
  const [jsCode, setJsCode] = useState(
    `// Convert text to uppercase\nconst text = mioclip.input.text;\nreturn text.toUpperCase();`
  );
  const [urlTemplate, setUrlTemplate] = useState("https://www.google.com/search?q=***");
  const [psCode, setPsCode] = useState("Write-Host -NoNewline $env:MIOCLIP_TEXT.ToUpper()");
  const [keyCombo, setKeyCombo] = useState("ctrl c");

  const [afterStep, setAfterStep] = useState("paste-result");
  const [requirements, setRequirements] = useState("text");

  // Options
  const [hasOptions, setHasOptions] = useState(false);
  const [options, setOptions] = useState<OptionItem[]>([
    { id: "port", label: "Port / 端口", type: "string", defaultValue: "50020" },
  ]);

  const [copied, setCopied] = useState(false);
  const [installed, setInstalled] = useState(false);

  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const preRef = useRef<HTMLPreElement>(null);

  const highlightedJsHtml = useMemo(() => highlightJavaScript(jsCode), [jsCode]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Tab") {
      e.preventDefault();
      const textarea = textareaRef.current;
      if (!textarea) return;
      const start = textarea.selectionStart;
      const end = textarea.selectionEnd;
      const value = textarea.value;
      textarea.value = value.substring(0, start) + "  " + value.substring(end);
      textarea.selectionStart = textarea.selectionEnd = start + 2;
      setJsCode(textarea.value);
    }
  };

  const applyPreset = (preset: { code: string; after: string }) => {
    setJsCode(preset.code);
    setAfterStep(preset.after);
  };

  const generateYaml = useMemo(() => {
    let yaml = "";
    if (nameEn.trim() && nameZh.trim() && nameEn !== nameZh) {
      yaml += `name:\n  en: ${nameEn}\n  zh-CN: ${nameZh}\n`;
    } else {
      yaml += `name: ${nameEn || nameZh || "My Extension"}\n`;
    }

    if (descEn.trim() && descZh.trim() && descEn !== descZh) {
      yaml += `description:\n  en: ${descEn}\n  zh-CN: ${descZh}\n`;
    } else if (descEn.trim() || descZh.trim()) {
      yaml += `description: ${descEn || descZh}\n`;
    }

    yaml += `identifier: ${id}\n`;
    yaml += `icon: ${icon}\n`;

    if (hasOptions && options.length > 0) {
      yaml += `options:\n`;
      options.forEach((opt) => {
        yaml += `  - identifier: ${opt.id}\n`;
        yaml += `    label: ${opt.label}\n`;
        yaml += `    type: ${opt.type}\n`;
        if (opt.type === "multiple" && opt.values) {
          const valList = opt.values.split(",").map((v) => v.trim()).filter(Boolean);
          yaml += `    values: [${valList.join(", ")}]\n`;
        }
        if (opt.defaultValue.trim()) {
          yaml += `    default value: ${opt.defaultValue}\n`;
        }
      });
    }

    yaml += `actions:\n`;
    if (nameEn.trim() && nameZh.trim() && nameEn !== nameZh) {
      yaml += `  - title:\n      en: ${nameEn}\n      zh-CN: ${nameZh}\n`;
    } else {
      yaml += `  - title: ${nameEn || nameZh || "Action"}\n`;
    }

    if (actionType === "javascript") {
      yaml += `    javascript: |\n`;
      const lines = jsCode.split("\n");
      lines.forEach((line) => {
        yaml += `      ${line}\n`;
      });
    } else if (actionType === "url") {
      yaml += `    url: ${urlTemplate}\n`;
    } else if (actionType === "powershell") {
      if (psCode.includes("\n")) {
        yaml += `    shell script: |\n`;
        const lines = psCode.split("\n");
        lines.forEach((line) => {
          yaml += `      ${line}\n`;
        });
      } else {
        yaml += `    shell script: ${psCode}\n`;
      }
    } else if (actionType === "keys") {
      yaml += `    key combo: ${keyCombo}\n`;
    }

    if (requirements.trim()) {
      const reqList = requirements.split(",").map((r) => r.trim()).filter(Boolean);
      yaml += `    requirements: [${reqList.join(", ")}]\n`;
    }

    if (afterStep && afterStep !== "none") {
      yaml += `    after: ${afterStep}\n`;
    }

    return yaml;
  }, [nameEn, nameZh, descEn, descZh, id, icon, hasOptions, options, actionType, jsCode, urlTemplate, psCode, keyCombo, requirements, afterStep]);

  const highlightedYamlHtml = useMemo(() => highlightYAML(generateYaml), [generateYaml]);

  const handleCopy = () => {
    navigator.clipboard.writeText(generateYaml);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([generateYaml], { type: "text/yaml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Config.yaml";
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleInstallToMioClip = () => {
    const snippet = `# mioclip\n${generateYaml}`;
    const displayName = lang === "en" ? (nameEn || nameZh) : (nameZh || nameEn);
    const schemeUrl = `mioclip://install-extension?name=${encodeURIComponent(displayName)}&data=${encodeURIComponent(snippet)}`;
    try {
      window.open(schemeUrl, "_blank");
      setInstalled(true);
      setTimeout(() => setInstalled(false), 3000);
    } catch (_) {}
  };

  const lineCount = jsCode.split("\n").length;

  return (
    <div className="bg-[var(--card)] border border-[var(--border)] rounded-2xl p-6 sm:p-8 shadow-2xl space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[var(--border)]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[var(--card-hover)] text-[var(--accent)] flex items-center justify-center border border-[var(--border)]">
            <Wrench size={20} />
          </div>
          <div>
            <h2 className="text-xl font-bold text-[var(--foreground)] flex items-center gap-2">
              <span>{lang === "en" ? "Live Extension Generator" : "在线扩展配置生成器"}</span>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-[var(--doc-highlight-soft)] text-[var(--doc-highlight)] font-semibold border border-[var(--border)]">
                {lang === "en" ? "i18n & Syntax Editor" : "双语与语法高亮编辑器"}
              </span>
            </h2>
            <p className="text-xs text-[var(--secondary)]">
              {lang === "en"
                ? "Author JavaScript code, generate validated multilingual Config.yaml manifests, and install with one click."
                : "实时编写 JavaScript 代码，生成符合多语言规范的 Config.yaml 并一键安装"}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleInstallToMioClip}
            className="px-3.5 py-2 rounded-xl bg-[var(--action)] hover:bg-[var(--action-hover)] text-[var(--action-text)] text-xs font-semibold flex items-center gap-1.5 transition-all shadow-md  active:scale-95"
            title={lang === "en" ? "One-click install into MioClip" : "一键唤起 MioClip 客户端安装此扩展"}
          >
            <PackagePlus size={15} strokeWidth={1.75} aria-hidden="true" />
            <span>
              {installed
                ? lang === "en" ? "Launched..." : "已唤起安装..."
                : lang === "en" ? "One-Click Install" : "一键安装到 MioClip"}
            </span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Form & Code Editor (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Metadata Cards */}
          <div className="space-y-4 bg-[var(--well)] border border-[var(--border)] rounded-xl p-4">
            <span className="text-xs font-bold text-[var(--secondary)] uppercase tracking-wider block">
              {lang === "en" ? "Metadata (Bilingual Name & Description)" : "基本元信息 (支持中英文多语言)"}
            </span>

            {/* Bilingual Names */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-[var(--secondary)] mb-1">
                  {lang === "en" ? "Extension Name (English)" : "扩展英文名 (Name - EN)"}
                </label>
                <input
                  type="text"
                  value={nameEn}
                  onChange={(e) => {
                    setNameEn(e.target.value);
                    setId(`com.mioclip.extension.${e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`);
                  }}
                  className="w-full px-3 py-2 rounded-lg bg-[var(--card)] border border-[var(--border)] text-sm text-[var(--foreground)] focus:outline-none focus:border-[var(--border)]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[var(--secondary)] mb-1">
                  {lang === "en" ? "Extension Name (Chinese)" : "扩展中文名 (Name - 中文)"}
                </label>
                <input
                  type="text"
                  value={nameZh}
                  onChange={(e) => setNameZh(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-[var(--card)] border border-[var(--border)] text-sm text-[var(--foreground)] focus:outline-none focus:border-[var(--border)]"
                />
              </div>
            </div>

            {/* Identifier & Icon */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-[var(--secondary)] mb-1">
                  {lang === "en" ? "Identifier" : "唯一标识符 (Identifier)"}
                </label>
                <input
                  type="text"
                  value={id}
                  onChange={(e) => setId(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-[var(--card)] border border-[var(--border)] text-xs font-mono text-[var(--secondary)] focus:outline-none focus:border-[var(--border)]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[var(--secondary)] mb-1">
                  {lang === "en" ? "Icon" : "图标 (Icon)"}
                </label>
                <input
                  type="text"
                  value={icon}
                  placeholder={lang === "en" ? "e.g. Aa, MD, or iconify:lucide:search" : "如 Aa, MD, 或 iconify:lucide:search"}
                  onChange={(e) => setIcon(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-[var(--card)] border border-[var(--border)] text-sm text-[var(--foreground)] focus:outline-none focus:border-[var(--border)]"
                />
              </div>
            </div>

            {/* Bilingual Descriptions */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-[var(--secondary)] mb-1">
                  {lang === "en" ? "Description (English)" : "功能描述 (EN)"}
                </label>
                <input
                  type="text"
                  value={descEn}
                  onChange={(e) => setDescEn(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-[var(--card)] border border-[var(--border)] text-sm text-[var(--foreground)] focus:outline-none focus:border-[var(--border)]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[var(--secondary)] mb-1">
                  {lang === "en" ? "Description (Chinese)" : "功能描述 (中文)"}
                </label>
                <input
                  type="text"
                  value={descZh}
                  onChange={(e) => setDescZh(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-[var(--card)] border border-[var(--border)] text-sm text-[var(--foreground)] focus:outline-none focus:border-[var(--border)]"
                />
              </div>
            </div>
          </div>

          {/* Action Type Selector */}
          <div className="space-y-3">
            <label className="block text-xs font-bold text-[var(--secondary)] uppercase tracking-wider">
              {lang === "en" ? "Action Type" : "选择动作类型 (Action Type)"}
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              <button
                type="button"
                onClick={() => setActionType("javascript")}
                className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-1.5 transition-all ${
                  actionType === "javascript"
                    ? "bg-emerald-500/15 border-emerald-500 text-emerald-300 font-bold shadow-md shadow-emerald-500/10"
                    : "bg-[var(--well)] border-[var(--border)] text-[var(--secondary)] hover:border-slate-500 hover:text-[var(--foreground)]"
                }`}
              >
                <Code size={18} className={actionType === "javascript" ? "text-emerald-400" : "text-[var(--secondary)]"} />
                <span className="text-xs">JavaScript</span>
                <span className="text-[10px] text-[var(--secondary)]">
                  {lang === "en" ? "Recommended" : "首选推荐"}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setActionType("url")}
                className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-1.5 transition-all ${
                  actionType === "url"
                    ? "bg-[var(--card-hover)] border-[var(--border)] text-[var(--accent)] font-bold shadow-md "
                    : "bg-[var(--well)] border-[var(--border)] text-[var(--secondary)] hover:border-slate-500 hover:text-[var(--foreground)]"
                }`}
              >
                <Globe size={18} className={actionType === "url" ? "text-[var(--accent)]" : "text-[var(--secondary)]"} />
                <span className="text-xs">{lang === "en" ? "URL Template" : "URL 模板"}</span>
                <span className="text-[10px] text-[var(--accent)]/80">
                  {lang === "en" ? "Web / Search" : "网页/搜索"}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setActionType("powershell")}
                className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-1.5 transition-all ${
                  actionType === "powershell"
                    ? "bg-amber-500/15 border-amber-500 text-amber-300 font-bold shadow-md shadow-amber-500/10"
                    : "bg-[var(--well)] border-[var(--border)] text-[var(--secondary)] hover:border-slate-500 hover:text-[var(--foreground)]"
                }`}
              >
                <Terminal size={18} className={actionType === "powershell" ? "text-amber-400" : "text-[var(--secondary)]"} />
                <span className="text-xs">PowerShell</span>
                <span className="text-[10px] text-amber-400/80">
                  {lang === "en" ? "Windows Only" : "Windows 专用"}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setActionType("keys")}
                className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-1.5 transition-all ${
                  actionType === "keys"
                    ? "bg-purple-500/15 border-purple-500 text-purple-300 font-bold shadow-md shadow-purple-500/10"
                    : "bg-[var(--well)] border-[var(--border)] text-[var(--secondary)] hover:border-slate-500 hover:text-[var(--foreground)]"
                }`}
              >
                <Keyboard size={18} className={actionType === "keys" ? "text-purple-400" : "text-[var(--secondary)]"} />
                <span className="text-xs">{lang === "en" ? "Key Combo" : "快捷键模拟"}</span>
                <span className="text-[10px] text-purple-400/80">Hotkeys</span>
              </button>
            </div>
          </div>

          {/* Action Editor depending on Type */}
          {actionType === "javascript" && (
            <div className="space-y-3">
              {/* Presets Bar */}
              <div className="flex items-center justify-between flex-wrap gap-2">
                <span className="text-xs font-bold text-[var(--secondary)] flex items-center gap-1.5">
                  <Sparkles size={13} className="text-[var(--secondary)]" />
                  <span>
                    {lang === "en"
                      ? "JavaScript Code Editor (Syntax Highlighted)"
                      : "JavaScript 脚本代码编辑器 (内置语法高亮)"}
                  </span>
                </span>
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="text-[11px] text-[var(--secondary)]">
                    {lang === "en" ? "Presets:" : "预设模版:"}
                  </span>
                  {JS_PRESETS.map((preset, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => applyPreset(preset)}
                      className="px-2 py-0.5 rounded bg-[var(--well)] hover:bg-emerald-500/20 hover:text-emerald-300 text-[11px] text-[var(--secondary)] border border-[var(--border)] transition-colors"
                    >
                      {preset.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Code Editor Container */}
              <div className="border border-[var(--border)] rounded-xl overflow-hidden bg-[var(--well)] shadow-inner">
                {/* Editor Top Toolbar */}
                <div className="px-4 py-2 bg-[var(--well)] border-b border-[var(--border)] flex items-center justify-between text-xs text-[var(--secondary)] font-mono">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500/80 inline-block" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80 inline-block" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[var(--doc-highlight)] inline-block" />
                    <span className="text-[var(--secondary)] font-semibold ml-2">action.js</span>
                  </div>
                  <span className="text-[11px] text-[var(--secondary)]">
                    {lang === "en" ? "Supports Tab indent (2 spaces)" : "支持 Tab 缩进 (2 空格)"}
                  </span>
                </div>

                {/* Editor with Gutter and Synchronized Syntax Highlighting */}
                <div className="flex text-xs font-mono leading-relaxed relative min-h-[260px] bg-[var(--well)]">
                  {/* Line Numbers Gutter */}
                  <div className="w-10 py-3 bg-[var(--well)] text-slate-600 text-right pr-3 select-none border-r border-[var(--card-hover)] flex-shrink-0">
                    {Array.from({ length: Math.max(lineCount, 10) }).map((_, i) => (
                      <div key={i} className="h-5 leading-5">{i + 1}</div>
                    ))}
                  </div>

                  {/* Code Area with Syntax Highlighting Backdrop */}
                  <div className="flex-1 relative overflow-hidden">
                    <pre
                      ref={preRef}
                      aria-hidden="true"
                      className="absolute inset-0 p-3 m-0 pointer-events-none font-mono text-xs leading-5 whitespace-pre-wrap break-all overflow-hidden text-[var(--foreground)]"
                      dangerouslySetInnerHTML={{ __html: highlightedJsHtml + "\n" }}
                    />

                    <textarea
                      ref={textareaRef}
                      value={jsCode}
                      onChange={(e) => setJsCode(e.target.value)}
                      onKeyDown={handleKeyDown}
                      onScroll={(e) => {
                        if (preRef.current) {
                          preRef.current.scrollTop = e.currentTarget.scrollTop;
                          preRef.current.scrollLeft = e.currentTarget.scrollLeft;
                        }
                      }}
                      spellCheck={false}
                      className="absolute inset-0 w-full h-full p-3 m-0 bg-transparent text-transparent caret-[var(--ink-secondary)] font-mono text-xs leading-5 whitespace-pre-wrap break-all focus:outline-none resize-none z-10 selection:bg-[var(--card-hover)] selection:text-[var(--foreground)]"
                      placeholder={
                        lang === "en"
                          ? "// Enter JavaScript code here. Access mioclip.input.text, mioclip.pressKey, mioclip.fetch, etc."
                          : "// 在此输入 JavaScript 代码，支持 mioclip.input.text, mioclip.pressKey, mioclip.fetch, mioclip.run 等"
                      }
                    />
                  </div>
                </div>
              </div>

              <div className="p-3 rounded-lg bg-[var(--well)] border border-[var(--border)] text-[11px] text-[var(--secondary)] space-y-1">
                <p>
                  {lang === "en" ? (
                    <>
                      <strong>Standard JS APIs</strong>: <code>mioclip.input.text</code> (selected text), <code>mioclip.pressKey(&quot;ctrl c&quot;)</code> (simulate keys), <code>mioclip.options.*</code> (parameters), <code>return &quot;result&quot;</code> (auto-replaces selection with <code>after: paste-result</code>), <code>await mioclip.fetch()</code> (HTTP fetch), <code>mioclip.run()</code> (native sub-process).
                    </>
                  ) : (
                    <>
                      <strong>JS 常用 API 说明</strong>：<code>mioclip.input.text</code>（选中文本）、<code>mioclip.pressKey(&quot;ctrl c&quot;)</code>（模拟快捷键）、<code>mioclip.options.*</code>（配置项）、<code>return &quot;结果&quot;</code>（配合 <code>after: paste-result</code> 自动替换选区）、<code>await mioclip.fetch(url, options)</code>（HTTP 请求）、<code>mioclip.run(cmd, args)</code>（唤起本地程序）。
                    </>
                  )}
                </p>
              </div>
            </div>
          )}

          {actionType === "url" && (
            <div className="space-y-2">
              <label className="block text-xs font-medium text-[var(--secondary)]">
                {lang === "en"
                  ? <>URL Template (supports <code>***</code> or <code>&#123;mioclip text&#125;</code> placeholders)</>
                  : <>URL 模板 (支持 <code>***</code> 或 <code>&#123;mioclip text&#125;</code> 占位符)</>}
              </label>
              <input
                type="text"
                value={urlTemplate}
                onChange={(e) => setUrlTemplate(e.target.value)}
                className="w-full px-3 py-2.5 rounded-lg bg-[var(--well)] border border-[var(--border)] font-mono text-xs text-[var(--accent)] focus:outline-none focus:border-[var(--border)]"
                placeholder="https://www.google.com/search?q=***"
              />
              <p className="text-[11px] text-[var(--secondary)]">
                {lang === "en"
                  ? "Example: https://example.com/search?q={mioclip text}&lang={mioclip option target_lang}"
                  : "支持参数替换，例如：https://example.com/search?q={mioclip text}&lang={mioclip option target_lang}"}
              </p>
            </div>
          )}

          {actionType === "powershell" && (
            <div className="space-y-2">
              <label className="block text-xs font-medium text-[var(--secondary)]">
                {lang === "en"
                  ? <>PowerShell Command (Receives <code>$env:MIOCLIP_TEXT</code>)</>
                  : <>PowerShell 脚本命令 (接收 <code>$env:MIOCLIP_TEXT</code>)</>}
              </label>
              <textarea
                value={psCode}
                onChange={(e) => setPsCode(e.target.value)}
                rows={4}
                className="w-full px-3 py-2 rounded-lg bg-[var(--well)] border border-[var(--border)] font-mono text-xs text-amber-300 focus:outline-none focus:border-amber-500"
                placeholder="Write-Host -NoNewline $env:MIOCLIP_TEXT.ToUpper()"
              />
            </div>
          )}

          {actionType === "keys" && (
            <div className="space-y-2">
              <label className="block text-xs font-medium text-[var(--secondary)]">
                {lang === "en" ? "Key Combo Sequence" : "按键序列 (Key Combo)"}
              </label>
              <input
                type="text"
                value={keyCombo}
                onChange={(e) => setKeyCombo(e.target.value)}
                className="w-full px-3 py-2.5 rounded-lg bg-[var(--well)] border border-[var(--border)] font-mono text-xs text-purple-300 focus:outline-none focus:border-purple-500"
                placeholder={lang === "en" ? "e.g. ctrl c or ctrl shift f" : "例如: ctrl c 或 ctrl shift f"}
              />
            </div>
          )}

          {/* After Step & Requirements */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[var(--well)] border border-[var(--border)] rounded-xl p-4">
            <div>
              <label className="block text-xs font-medium text-[var(--secondary)] mb-1">
                {lang === "en" ? "After Step" : "执行后后续动作 (After Step)"}
              </label>
              <select
                value={afterStep}
                onChange={(e) => setAfterStep(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-[var(--card)] border border-[var(--border)] text-xs text-[var(--foreground)] focus:outline-none focus:border-[var(--border)]"
              >
                <option value="none">{lang === "en" ? "None (Execute only)" : "无 (None / 仅执行)"}</option>
                <option value="paste-result">{lang === "en" ? "Paste & Replace Selection (paste-result)" : "直接粘贴替换选区 (paste-result)"}</option>
                <option value="show-result">{lang === "en" ? "Show in Palette (show-result)" : "浮层提示栏展示 (show-result)"}</option>
                <option value="copy-result">{lang === "en" ? "Copy to Clipboard (copy-result)" : "仅复制到剪贴板 (copy-result)"}</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-[var(--secondary)] mb-1">
                {lang === "en" ? "Requirements" : "触发条件 (Requirements)"}
              </label>
              <input
                type="text"
                value={requirements}
                onChange={(e) => setRequirements(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-[var(--card)] border border-[var(--border)] text-xs font-mono text-[var(--foreground)] focus:outline-none focus:border-[var(--border)]"
                placeholder="text, url, path, email"
              />
            </div>
          </div>

          {/* Options Section */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-xs font-bold text-[var(--secondary)] cursor-pointer">
                <input
                  type="checkbox"
                  checked={hasOptions}
                  onChange={(e) => setHasOptions(e.target.checked)}
                  className="w-4 h-4 rounded text-[var(--ink-secondary)] bg-[var(--well)] border-[var(--border)] focus:ring-0"
                />
                <span>{lang === "en" ? "Declare Configurable Options" : "添加扩展配置选项 (Options)"}</span>
              </label>
              {hasOptions && (
                <button
                  type="button"
                  onClick={() => setOptions([...options, { id: `opt_${options.length + 1}`, label: lang === "en" ? "New Option" : "新选项", type: "string", defaultValue: "" }])}
                  className="text-xs text-[var(--accent)] hover:text-[var(--accent)] font-semibold"
                >
                  {lang === "en" ? "+ Add Option" : "+ 添加选项"}
                </button>
              )}
            </div>

            {hasOptions && (
              <div className="space-y-3 bg-[var(--well)] border border-[var(--border)] rounded-xl p-4">
                {options.map((opt, idx) => (
                  <div key={idx} className="grid grid-cols-1 sm:grid-cols-4 gap-2 pb-3 border-b border-[var(--border)] last:border-b-0 last:pb-0">
                    <div>
                      <span className="text-[10px] text-[var(--secondary)] block mb-1">{lang === "en" ? "Option ID" : "选项 ID"}</span>
                      <input
                        type="text"
                        value={opt.id}
                        onChange={(e) => {
                          const n = [...options];
                          n[idx].id = e.target.value;
                          setOptions(n);
                        }}
                        className="w-full px-2 py-1.5 rounded bg-[var(--card)] border border-[var(--border)] text-xs text-[var(--foreground)] font-mono"
                      />
                    </div>
                    <div>
                      <span className="text-[10px] text-[var(--secondary)] block mb-1">{lang === "en" ? "Label" : "显示标签 (Label)"}</span>
                      <input
                        type="text"
                        value={opt.label}
                        onChange={(e) => {
                          const n = [...options];
                          n[idx].label = e.target.value;
                          setOptions(n);
                        }}
                        className="w-full px-2 py-1.5 rounded bg-[var(--card)] border border-[var(--border)] text-xs text-[var(--foreground)]"
                      />
                    </div>
                    <div>
                      <span className="text-[10px] text-[var(--secondary)] block mb-1">{lang === "en" ? "Type" : "类型"}</span>
                      <select
                        value={opt.type}
                        onChange={(e) => {
                          const n = [...options];
                          n[idx].type = e.target.value as OptionItem["type"];
                          setOptions(n);
                        }}
                        className="w-full px-2 py-1.5 rounded bg-[var(--card)] border border-[var(--border)] text-xs text-[var(--foreground)]"
                      >
                        <option value="string">{lang === "en" ? "Text (string)" : "文本 (string)"}</option>
                        <option value="boolean">{lang === "en" ? "Switch (boolean)" : "开关 (boolean)"}</option>
                        <option value="multiple">{lang === "en" ? "Choice Chips (multiple)" : "多选列表 (multiple)"}</option>
                        <option value="secret">{lang === "en" ? "Secret Key (secret)" : "凭据/Token (secret)"}</option>
                      </select>
                    </div>
                    <div>
                      <span className="text-[10px] text-[var(--secondary)] block mb-1">{lang === "en" ? "Default Value" : "默认值"}</span>
                      <input
                        type="text"
                        value={opt.defaultValue}
                        onChange={(e) => {
                          const n = [...options];
                          n[idx].defaultValue = e.target.value;
                          setOptions(n);
                        }}
                        className="w-full px-2 py-1.5 rounded bg-[var(--card)] border border-[var(--border)] text-xs text-[var(--foreground)]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Live YAML Output (5 cols) */}
        <div className="lg:col-span-5 flex flex-col justify-between bg-[var(--well)] border border-[var(--border)] rounded-xl p-5 shadow-xl">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-[var(--border)] mb-3">
              <span className="text-xs font-bold text-[var(--secondary)] uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles size={14} className="text-[var(--accent)]" />
                <span>{lang === "en" ? "Generated Config.yaml" : "实时生成的 Config.yaml"}</span>
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleDownload}
                  title={lang === "en" ? "Download as Config.yaml" : "下载为 Config.yaml 文件"}
                  className="px-2.5 py-1 rounded bg-[var(--card)] hover:bg-[var(--card-hover)] border border-[var(--border)] text-[var(--secondary)] hover:text-[var(--foreground)] text-xs font-semibold flex items-center gap-1 transition-colors"
                >
                  <Download size={12} />
                  <span>{lang === "en" ? "Download" : "下载"}</span>
                </button>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="px-2.5 py-1 rounded bg-[var(--card-hover)] hover:bg-[var(--action-hover)] text-[var(--accent)] hover:text-[var(--foreground)] text-xs font-semibold flex items-center gap-1 transition-colors"
                >
                  {copied ? <Check size={12} className="text-[var(--secondary)]" /> : <Copy size={12} />}
                  <span>{copied ? (lang === "en" ? "Copied" : "已复制") : (lang === "en" ? "Copy" : "复制")}</span>
                </button>
              </div>
            </div>

            {/* Code Output with Syntax Highlighting */}
            <div className="p-4 rounded-xl bg-[var(--well)] border border-[var(--card-hover)] overflow-x-auto max-h-[520px] overflow-y-auto">
              <pre
                className="font-mono text-xs text-[var(--foreground)] leading-relaxed whitespace-pre select-all"
                dangerouslySetInnerHTML={{ __html: highlightedYamlHtml }}
              />
            </div>
          </div>

          {/* Quick Install Banner */}
          <div className="pt-4 border-t border-[var(--border)] mt-4 space-y-3">
            <button
              type="button"
              onClick={handleInstallToMioClip}
              className="w-full py-2.5 px-4 rounded-xl bg-[var(--action)] hover:bg-[var(--action-hover)] text-[var(--action-text)] font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-lg  active:scale-95"
            >
              <PackagePlus size={15} strokeWidth={1.75} aria-hidden="true" />
              <span>{lang === "en" ? "Install Snippet to MioClip" : "直接载入 Snippet 到 MioClip 安装"}</span>
            </button>
            <p className="text-[11px] text-[var(--secondary)] text-center leading-normal">
              {lang === "en" ? (
                <>Tip: Create folder <code>{nameEn || "Extension"}.mioclipext/</code> and save this content as <code>Config.yaml</code> to test locally.</>
              ) : (
                <>提示：创建文件夹 <code>{nameEn || nameZh}.mioclipext/</code> 并将此文件保存为 <code>Config.yaml</code> 放入其中，即可直接作为本地扩展使用。</>
              )}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
