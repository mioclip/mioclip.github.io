"use client";

import React from "react";
import {
  Activity,
  AlertCircle,
  AlignLeft,
  AppWindow,
  Archive,
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  Atom,
  AtSign,
  Award,
  BarChart3,
  Bell,
  Bookmark,
  BookOpen,
  Box,
  Braces,
  Briefcase,
  Bug,
  Calculator,
  Calendar,
  Camera,
  Check,
  CheckSquare,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Clipboard,
  ClipboardPaste,
  Clock,
  Cloud,
  CloudDownload,
  Code,
  Coffee,
  Compass,
  Copy,
  Cpu,
  CreditCard,
  Database,
  Dna,
  DollarSign,
  Download,
  Edit,
  Eraser,
  ExternalLink,
  Eye,
  File,
  FileText,
  Film,
  Filter,
  Flag,
  Flame,
  Folder,
  Gauge,
  GitBranch,
  Globe,
  GraduationCap,
  GripVertical,
  Hash,
  Headphones,
  Heart,
  Home,
  Image as ImageIcon,
  Info,
  Key,
  Languages,
  Layers,
  Leaf,
  Lightbulb,
  Link,
  ListOrdered,
  Lock,
  Mail,
  MapPin,
  MessageSquare,
  Mic,
  Moon,
  MoreHorizontal,
  Music,
  Newspaper,
  Package,
  Palette,
  Pause,
  Pencil,
  Percent,
  Phone,
  Play,
  Plus,
  Puzzle,
  QrCode,
  Quote,
  Rocket,
  RotateCcw,
  Scissors,
  Search,
  Send,
  SeparatorVertical,
  Server,
  Settings,
  Share2,
  Shield,
  ShieldAlert,
  ShoppingBag,
  Shuffle,
  Sigma,
  SlidersHorizontal,
  Sparkles,
  Star,
  Sun,
  Tag,
  Terminal,
  Timer,
  Trash2,
  Type,
  Unlink,
  Unlock,
  Upload,
  User,
  Users,
  Video,
  Volume2,
  Wand2,
  WifiOff,
  Wrench,
  X,
  Zap,
  type LucideIcon,
} from "lucide-react";

interface Props {
  icon: string;
  name?: string;
  className?: string;
  size?: number;
}

const GITHUB_PATH =
  "M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z";

// Legacy iconify fallback SVGs kept for compatibility with external links
const LEGACY_SVG_ICONS: Record<string, () => React.ReactNode> = {
  amazon: () => (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
      <path d="M13.62 14.514c-.67.54-1.637.834-2.883.834-1.782 0-3.32-.612-4.49-1.783l-.707.72c1.39 1.378 3.194 2.094 5.247 2.094 1.487 0 2.748-.41 3.737-1.199l-.904-.666zM22.002 18.06c-.328.43-1.603 1.258-3.47 1.258-2.35 0-4.46-1.34-5.49-3.48l1.04-.49c.81 1.68 2.47 2.73 4.34 2.73 1.41 0 2.44-.6 2.73-.97l.85.952zM15.82 5.002c-3.83 0-6.94 2.87-6.94 6.4 0 1.99 1 3.8 2.59 4.96l.82-1.04c-1.23-.9-1.99-2.28-1.99-3.81 0-2.73 2.45-4.96 5.52-4.96 3.06 0 5.52 2.23 5.52 4.96 0 1.58-.82 3.01-2.12 3.93l.8 1.05c1.69-1.19 2.74-3.04 2.74-5.09 0-3.53-3.11-6.39-6.94-6.39z" />
    </svg>
  ),
  baidu: () => (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
      <path d="M7.74 3.77c.72 1.46.22 3.12-1.12 3.72-1.34.6-3.01-.1-3.73-1.57-.72-1.46-.22-3.12 1.12-3.72 1.34-.6 3.01.11 3.73 1.57zm12.37 5.38c.67 1.48.11 3.13-1.25 3.68-1.36.55-3.01-.2-3.68-1.68-.67-1.48-.11-3.13 1.25-3.68 1.36-.55 3.01.2 3.68 1.68zm-16.22 3.7c.67 1.48.11 3.13-1.25 3.68-1.36.55-3.01-.2-3.68-1.68-.67-1.48-.11-3.13 1.25-3.68 1.36-.55 3.01.2 3.68 1.68zm12.35-9.08c.72 1.46.22 3.12-1.12 3.72-1.34.6-3.01-.1-3.73-1.57-.72-1.46-.22-3.12 1.12-3.72 1.34-.6 3.01.11 3.73 1.57zM12 9.25c-3.12 0-5.65 2.53-5.65 5.65 0 2.21 1.28 4.12 3.14 5.04-.15.42-.39 1.12-.39 1.56 0 1.38 1.34 2.5 3 2.5s3-1.12 3-2.5c0-.44-.24-1.14-.39-1.56 1.86-.92 3.14-2.83 3.14-5.04 0-3.12-2.53-5.65-5.65-5.65z" />
    </svg>
  ),
  github: () => (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
      <path d={GITHUB_PATH} />
    </svg>
  ),
  google: () => (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
      <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z" />
    </svg>
  ),
};

const BUILTIN_LUCIDE_MAP: Record<string, LucideIcon> = {
  gauge: Gauge,
  sliders: SlidersHorizontal,
  appwindow: AppWindow,
  filter: Filter,
  activity: Activity,
  settings: Settings,
  play: Play,
  pause: Pause,
  plus: Plus,
  search: Search,
  chevrondown: ChevronDown,
  chevronright: ChevronRight,
  chevronleft: ChevronLeft,
  chevronup: ChevronUp,
  check: Check,
  x: X,
  trash: Trash2,
  copy: Copy,
  clock: Clock,
  shield: Shield,
  shieldalert: ShieldAlert,
  lock: Lock,
  unlock: Unlock,
  arrowdown: ArrowDown,
  arrowup: ArrowUp,
  arrowupdown: ArrowUpDown,
  "arrow-up-down": ArrowUpDown,
  gitbranch: GitBranch,
  "git-commit": GitBranch,
  code: Code,
  layers: Layers,
  morehorizontal: MoreHorizontal,
  zap: Zap,
  wifioff: WifiOff,
  rotateccw: RotateCcw,
  folder: Folder,
  file: File,
  alertcircle: AlertCircle,
  grip: GripVertical,
  info: Info,
  globe: Globe,
  edit: Edit,
  externallink: ExternalLink,
  "external-link": ExternalLink,
  barchart: BarChart3,
  paste: ClipboardPaste,
  link: Link,
  "open-link": Link,
  mail: Mail,
  translate: Languages,
  languages: Languages,
  st: Languages,
  scissors: Scissors,
  cut: Scissors,
  terminal: Terminal,
  calculator: Calculator,
  sparkles: Sparkles,
  ai: Sparkles,
  bookmark: Bookmark,
  bookopen: BookOpen,
  "book-open": BookOpen,
  mappin: MapPin,
  "map-pin": MapPin,
  shoppingbag: ShoppingBag,
  "shopping-bag": ShoppingBag,
  film: Film,
  music: Music,
  volume2: Volume2,
  "volume-2": Volume2,
  hash: Hash,
  type: Type,
  listordered: ListOrdered,
  "list-ordered": ListOrdered,
  filetext: FileText,
  "file-text": FileText,
  checksquare: CheckSquare,
  "check-square": CheckSquare,
  camera: Camera,
  cloud: Cloud,
  clouddownload: CloudDownload,
  package: Package,
  dollarsign: DollarSign,
  "dollar-sign": DollarSign,
  calendar: Calendar,
  share2: Share2,
  "share-2": Share2,
  star: Star,
  wand: Wand2,
  braces: Braces,
  key: Key,
  separatorvertical: SeparatorVertical,
  download: Download,
  upload: Upload,
  heart: Heart,
  flag: Flag,
  tag: Tag,
  bell: Bell,
  alignleft: AlignLeft,
  quote: Quote,
  messagesquare: MessageSquare,
  send: Send,
  atsign: AtSign,
  phone: Phone,
  mic: Mic,
  headphones: Headphones,
  bug: Bug,
  cpu: Cpu,
  database: Database,
  server: Server,
  wrench: Wrench,
  eye: Eye,
  qrcode: QrCode,
  box: Box,
  archive: Archive,
  clipboard: Clipboard,
  image: ImageIcon,
  video: Video,
  compass: Compass,
  sun: Sun,
  moon: Moon,
  creditcard: CreditCard,
  flame: Flame,
  rocket: Rocket,
  coffee: Coffee,
  lightbulb: Lightbulb,
  briefcase: Briefcase,
  home: Home,
  user: User,
  users: Users,
  palette: Palette,
  pencil: Pencil,
  atom: Atom,
  dna: Dna,
  graduationcap: GraduationCap,
  "graduation-cap": GraduationCap,
  shuffle: Shuffle,
  unlink: Unlink,
  sigma: Sigma,
  percent: Percent,
  eraser: Eraser,
  award: Award,
  leaf: Leaf,
  newspaper: Newspaper,
};

const NAMED_COLORS = new Set([
  "black", "white", "red", "green", "blue", "gray", "grey", "orange", "yellow",
  "purple", "pink", "cyan", "indigo", "teal", "amber", "emerald", "silver",
  "navy", "maroon", "olive", "lime", "aqua", "fuchsia",
]);

interface SvgStyle {
  fill?: string;
  stroke?: string;
  strokeWidth?: number;
  strokeLinecap?: "butt" | "round" | "square";
  strokeLinejoin?: "miter" | "round" | "bevel";
  transform?: string;
}

function sanitizeTransform(raw?: string): string | undefined {
  if (!raw) return undefined;
  const val = raw.trim();
  if (!val || val.length > 200) return undefined;
  return /^[a-zA-Z0-9\s.,()+-]+$/.test(val) ? val : undefined;
}

const ICONIFY_MIRRORS = [
  "https://api.iconify.design",
  "https://api.simplesvg.com",
];
const ICONIFY_MEM_CACHE = new Map<string, string>();
const ICONIFY_IN_FLIGHT = new Map<string, Promise<string | null>>();

function fmtSvgNum(v: number): string {
  if (Number.isInteger(v)) return String(v);
  return v.toFixed(4).replace(/\.?0+$/, "");
}

interface IconifyJsonIcon {
  body?: string;
  left?: number;
  top?: number;
  width?: number;
  height?: number;
  hFlip?: boolean;
  vFlip?: boolean;
  rotate?: number;
}

interface IconifyJsonAlias extends IconifyJsonIcon {
  parent: string;
}

interface IconifyJsonSet {
  width?: number;
  height?: number;
  icons?: Record<string, IconifyJsonIcon>;
  aliases?: Record<string, IconifyJsonAlias>;
}

function buildIconifySvg(set: IconifyJsonSet, name: string): string | null {
  let cur = name;
  let hFlip = false;
  let vFlip = false;
  let rotate = 0;
  let leftOv: number | undefined;
  let topOv: number | undefined;
  let widthOv: number | undefined;
  let heightOv: number | undefined;
  let data: IconifyJsonIcon | undefined;

  for (let hop = 0; hop <= 4; hop++) {
    if (set.icons && Object.prototype.hasOwnProperty.call(set.icons, cur)) {
      data = set.icons[cur];
      break;
    }
    const alias = set.aliases && Object.prototype.hasOwnProperty.call(set.aliases, cur)
      ? set.aliases[cur]
      : undefined;
    if (!alias) return null;
    hFlip = hFlip !== Boolean(alias.hFlip);
    vFlip = vFlip !== Boolean(alias.vFlip);
    rotate = (((rotate + (alias.rotate ?? 0)) % 4) + 4) % 4;
    if (leftOv === undefined && alias.left !== undefined) leftOv = alias.left;
    if (topOv === undefined && alias.top !== undefined) topOv = alias.top;
    if (widthOv === undefined && alias.width !== undefined) widthOv = alias.width;
    if (heightOv === undefined && alias.height !== undefined) heightOv = alias.height;
    cur = alias.parent;
  }

  if (!data || !data.body) return null;
  hFlip = hFlip !== Boolean(data.hFlip);
  vFlip = vFlip !== Boolean(data.vFlip);
  rotate = (((rotate + (data.rotate ?? 0)) % 4) + 4) % 4;

  const left = leftOv ?? data.left ?? 0;
  const top = topOv ?? data.top ?? 0;
  const w = widthOv ?? data.width ?? set.width ?? 24;
  const h = heightOv ?? data.height ?? set.height ?? 24;
  if (!Number.isFinite(w) || !Number.isFinite(h) || w <= 0 || h <= 0) return null;

  const transforms: string[] = [];
  if (rotate !== 0) {
    transforms.push(`rotate(${rotate * 90} ${fmtSvgNum(left + w / 2)} ${fmtSvgNum(top + h / 2)})`);
  }
  if (hFlip || vFlip) {
    const tx = hFlip ? left * 2 + w : 0;
    const ty = vFlip ? top * 2 + h : 0;
    transforms.push(`translate(${fmtSvgNum(tx)} ${fmtSvgNum(ty)}) scale(${hFlip ? -1 : 1} ${vFlip ? -1 : 1})`);
  }

  const trimmedBody = data.body.trim();
  const inner = transforms.length > 0
    ? `<g transform="${transforms.join(" ")}">${trimmedBody}</g>`
    : trimmedBody;
  const bodyLow = inner.toLowerCase();
  const hasPaint = bodyLow.includes("fill=") || bodyLow.includes("stroke=");
  const fillAttr = hasPaint ? "" : ' fill="currentColor"';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${fmtSvgNum(left)} ${fmtSvgNum(top)} ${fmtSvgNum(w)} ${fmtSvgNum(h)}"${fillAttr}>${inner}</svg>`;
}

function readSessionIconCache(key: string): string | null {
  if (typeof window === "undefined") return null;
  try {
    return window.sessionStorage.getItem(`mioclip:iconify:${key}`);
  } catch {
    return null;
  }
}

function writeSessionIconCache(key: string, svg: string): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(`mioclip:iconify:${key}`, svg);
  } catch {
    // Ignore storage quota errors
  }
}

function fetchIconifySvg(prefix: string, name: string): Promise<string | null> {
  const key = `${prefix}:${name}`;
  const mem = ICONIFY_MEM_CACHE.get(key);
  if (mem) return Promise.resolve(mem);
  const existing = ICONIFY_IN_FLIGHT.get(key);
  if (existing) return existing;

  const task = (async () => {
    for (const host of ICONIFY_MIRRORS) {
      try {
        const resp = await fetch(`${host}/${encodeURIComponent(prefix)}.json?icons=${encodeURIComponent(name)}`);
        if (!resp.ok) continue;
        const data = (await resp.json()) as IconifyJsonSet;
        const svg = buildIconifySvg(data, name);
        if (svg) {
          ICONIFY_MEM_CACHE.set(key, svg);
          writeSessionIconCache(key, svg);
          return svg;
        }
      } catch {
        // Try next direct mirror
      }
    }
    return null;
  })().finally(() => {
    ICONIFY_IN_FLIGHT.delete(key);
  });

  ICONIFY_IN_FLIGHT.set(key, task);
  return task;
}

function IconifyOnlineIcon({
  prefix,
  name,
  className,
  fallback,
}: {
  prefix: string;
  name: string;
  className: string;
  fallback: React.ReactNode;
}) {
  const key = `${prefix}:${name}`;
  const [svg, setSvg] = React.useState<string | null>(() => ICONIFY_MEM_CACHE.get(key) ?? null);

  React.useEffect(() => {
    const cached = ICONIFY_MEM_CACHE.get(key) ?? readSessionIconCache(key);
    if (cached) {
      ICONIFY_MEM_CACHE.set(key, cached);
      setSvg(cached);
      return;
    }
    let alive = true;
    void fetchIconifySvg(prefix, name).then((fetched) => {
      if (alive && fetched) {
        setSvg(fetched);
      }
    });
    return () => {
      alive = false;
    };
  }, [key, prefix, name]);

  if (svg) {
    const rendered = renderSafeInlineSvg(svg, "w-full h-full");
    if (rendered) {
      return (
        <div className={`${className} text-[var(--accent)] flex items-center justify-center flex-shrink-0`}>
          {rendered}
        </div>
      );
    }
  }
  return <>{fallback}</>;
}

function sanitizeColor(raw?: string): string | undefined {
  if (!raw) return undefined;
  const val = raw.trim();
  if (!val) return undefined;
  const lower = val.toLowerCase();
  if (lower === "none" || lower === "transparent") return "none";
  if (lower === "currentcolor") return "currentColor";
  if (/^#([0-9a-f]{3}|[0-9a-f]{4}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(val)) return val;
  if (/^rgba?\(\s*\d{1,3}\s*,\s*\d{1,3}\s*,\s*\d{1,3}(\s*,\s*(0|1|0?\.\d+))?\s*\)$/i.test(val)) {
    return val;
  }
  if (NAMED_COLORS.has(lower)) return lower;
  return undefined;
}

function parseTagAttrs(raw: string): Record<string, string> {
  const attrs: Record<string, string> = {};
  const re = /([a-zA-Z_:][\w:.-]*)\s*=\s*(?:"([^"]*)"|'([^']*)')/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(raw)) !== null) {
    attrs[m[1].toLowerCase()] = m[2] ?? m[3] ?? "";
  }
  return attrs;
}

function renderSafeInlineSvg(raw: string, className: string): React.ReactNode | null {
  const trimmed = raw.trim();
  const lower = trimmed.toLowerCase();
  if (!lower.startsWith("<svg") || !lower.includes("</svg>") || trimmed.length > 4096) {
    return null;
  }
  const cleaned = trimmed
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<\s*(script|style|defs|metadata|title|desc)\b[^>]*>[\s\S]*?<\/\s*\1\s*>/gi, "")
    .replace(/<\s*(script|style|defs)\b[^>]*\/\s*>/gi, "");

  const svgOpen = /<\s*svg\b([^>]*)>/i.exec(cleaned);
  if (!svgOpen) return null;
  const rootAttrs = parseTagAttrs(svgOpen[1] ?? "");
  const viewBox = rootAttrs.viewbox || `0 0 ${rootAttrs.width || "24"} ${rootAttrs.height || "24"}`;
  const rootStyle: SvgStyle = {
    fill: sanitizeColor(rootAttrs.fill),
    stroke: sanitizeColor(rootAttrs.stroke),
    strokeWidth: rootAttrs["stroke-width"] ? Number.parseFloat(rootAttrs["stroke-width"]) : undefined,
    strokeLinecap: rootAttrs["stroke-linecap"] as SvgStyle["strokeLinecap"],
    strokeLinejoin: rootAttrs["stroke-linejoin"] as SvgStyle["strokeLinejoin"],
  };
  if (!rootStyle.fill && !rootStyle.stroke) rootStyle.fill = "currentColor";

  const elements: React.ReactNode[] = [];
  const tagRe = /<\s*(\/?)\s*([a-zA-Z][\w:-]*)\b([^>]*?)(\/?)\s*>/g;
  const stack: SvgStyle[] = [rootStyle];
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = tagRe.exec(cleaned)) !== null && elements.length < 128) {
    const isClose = match[1] === "/";
    const tag = match[2].toLowerCase();
    const attrs = parseTagAttrs(match[3] ?? "");
    const selfClosing = match[4] === "/";
    if (tag === "svg") continue;

    const parent = stack[stack.length - 1];
    const localTransform = sanitizeTransform(attrs.transform);
    const mergedTransform = [parent.transform, localTransform].filter(Boolean).join(" ") || undefined;
    const style: SvgStyle = {
      fill: sanitizeColor(attrs.fill) ?? parent.fill,
      stroke: sanitizeColor(attrs.stroke) ?? parent.stroke,
      strokeWidth: attrs["stroke-width"] ? Number.parseFloat(attrs["stroke-width"]) : parent.strokeWidth,
      strokeLinecap: (attrs["stroke-linecap"] as SvgStyle["strokeLinecap"]) ?? parent.strokeLinecap,
      strokeLinejoin: (attrs["stroke-linejoin"] as SvgStyle["strokeLinejoin"]) ?? parent.strokeLinejoin,
      transform: mergedTransform,
    };

    if (tag === "g") {
      if (isClose) {
        if (stack.length > 1) stack.pop();
      } else if (!selfClosing) {
        stack.push(style);
      }
      continue;
    }
    if (isClose) continue;

    const svgProps = {
      fill: style.fill,
      stroke: style.stroke,
      strokeWidth: style.strokeWidth,
      strokeLinecap: style.strokeLinecap,
      strokeLinejoin: style.strokeLinejoin,
      transform: style.transform,
    };

    if (tag === "path" && attrs.d) {
      elements.push(<path key={key++} d={attrs.d} {...svgProps} />);
    } else if (tag === "circle") {
      elements.push(<circle key={key++} cx={attrs.cx} cy={attrs.cy} r={attrs.r} {...svgProps} />);
    } else if (tag === "ellipse") {
      elements.push(<ellipse key={key++} cx={attrs.cx} cy={attrs.cy} rx={attrs.rx} ry={attrs.ry} {...svgProps} />);
    } else if (tag === "rect") {
      elements.push(
        <rect
          key={key++}
          x={attrs.x}
          y={attrs.y}
          width={attrs.width}
          height={attrs.height}
          rx={attrs.rx}
          ry={attrs.ry}
          {...svgProps}
        />,
      );
    } else if (tag === "line") {
      elements.push(<line key={key++} x1={attrs.x1} y1={attrs.y1} x2={attrs.x2} y2={attrs.y2} {...svgProps} />);
    } else if (tag === "polyline" && attrs.points) {
      elements.push(<polyline key={key++} points={attrs.points} {...svgProps} />);
    } else if (tag === "polygon" && attrs.points) {
      elements.push(<polygon key={key++} points={attrs.points} {...svgProps} />);
    }
  }

  if (elements.length === 0) return null;
  return (
    <svg viewBox={viewBox} className={className} aria-hidden="true">
      {elements}
    </svg>
  );
}

export default function ExtensionIcon({ icon, name, className = "w-5 h-5", size = 20 }: Props) {
  const trimmed = (icon || "").trim();
  const lower = trimmed.toLowerCase();

  // 1. Inline SVG
  if (lower.startsWith("<svg")) {
    const rendered = renderSafeInlineSvg(trimmed, "w-full h-full");
    if (rendered) {
      return (
        <div className={`${className} text-[var(--accent)] flex items-center justify-center flex-shrink-0`}>
          {rendered}
        </div>
      );
    }
  }

  // 2. Explicit text badge (`text:...`)
  if (lower.startsWith("text:")) {
    const label = trimmed.slice(5).trim().slice(0, 16);
    if (label) {
      return (
        <span
          className={`font-extrabold select-none tracking-tight text-[var(--accent)] flex items-center justify-center leading-none ${
            label.length >= 3 ? "text-[10px]" : "text-xs"
          }`}
        >
          {label}
        </span>
      );
    }
  }

  // 3. Built-in icon name (camelCase or kebab-case)
  const lookupKey = lower.replace(/-/g, "");
  if (lookupKey === "github") {
    return (
      <div className={`${className} text-[var(--accent)] flex items-center justify-center flex-shrink-0`}>
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full" aria-hidden="true">
          <path d={GITHUB_PATH} />
        </svg>
      </div>
    );
  }
  const BuiltinGlyph = BUILTIN_LUCIDE_MAP[lower] ?? BUILTIN_LUCIDE_MAP[lookupKey];
  if (BuiltinGlyph) {
    return <BuiltinGlyph size={size} className={className} aria-hidden="true" />;
  }

  // 4. Online Iconify (`iconify:<prefix>:<name>`) with legacy fallback while loading
  if (lower.startsWith("iconify:")) {
    const match = /^iconify:([a-z0-9_-]+):([a-z0-9_-]+)$/.exec(lower);
    const normalizedKey = lower.replace(/^iconify:[^:]+:/, "");
    const legacy = Object.prototype.hasOwnProperty.call(LEGACY_SVG_ICONS, normalizedKey)
      ? LEGACY_SVG_ICONS[normalizedKey]
      : undefined;
    const fallbackNode = legacy ? (
      <div className={`${className} text-[var(--accent)] flex items-center justify-center flex-shrink-0`}>
        {legacy()}
      </div>
    ) : (
      (() => {
        const cleanKey = normalizedKey.replace(/-/g, "");
        const Glyph = BUILTIN_LUCIDE_MAP[normalizedKey] ?? BUILTIN_LUCIDE_MAP[cleanKey] ?? Puzzle;
        return <Glyph size={size} className={className} aria-hidden="true" />;
      })()
    );
    if (match) {
      return (
        <IconifyOnlineIcon
          prefix={match[1]}
          name={match[2]}
          className={className}
          fallback={fallbackNode}
        />
      );
    }
    if (legacy) return fallbackNode;
  }

  // 5. Fallback glyph / short text
  if (/\p{Extended_Pictographic}|\p{Regional_Indicator}|\u20e3/u.test(trimmed)) {
    const Glyph = /\u23f1/u.test(trimmed) ? Timer : Puzzle;
    return <Glyph size={size} className={className} aria-hidden="true" />;
  }
  const isShort = trimmed.length <= 4 && !trimmed.includes(":");
  const displayBadge = isShort ? trimmed : name?.slice(0, 2).toUpperCase();
  if (!displayBadge) return <Puzzle size={size} className={className} aria-hidden="true" />;
  return (
    <span className="font-extrabold text-xs select-none tracking-tight text-[var(--accent)] flex items-center justify-center">
      {displayBadge}
    </span>
  );
}
