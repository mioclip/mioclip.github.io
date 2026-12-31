"use client";

import { useState, useMemo, useEffect, useCallback } from "react";
import Link from "next/link";
import { EXTENSIONS_DATA, ExtensionItem } from "@/data/extensions";
import { FEATURED_EXTENSION_IDS } from "@/data/featuredExtensions";
import DirectoryEntry from "@/components/DirectoryEntry";
import ExtensionModal from "@/components/ExtensionModal";
import { Search, Sparkles, Star, X, Filter, Globe, PenLine, Zap, Package, Wrench, Upload, type LucideIcon } from "lucide-react";
import { useI18n } from "@/i18n/LanguageContext";

type ArrangeMode = "categories" | "alpha" | "newest";

interface CategoryMeta {
  id: string;
  slug: string;
  titleEn: string;
  titleZh: string;
  icon: LucideIcon;
}

const CATEGORIES_CONFIG: CategoryMeta[] = [
  { id: "translation", slug: "translation", titleEn: "Translation & Language", titleZh: "翻译与语言", icon: Globe },
  { id: "search_ai", slug: "search-ai", titleEn: "Search, Academic & Community", titleZh: "搜索、学术与社区", icon: Search },
  { id: "text_tools", slug: "text-tools", titleEn: "Text Tools & Formatting", titleZh: "文本处理与清洗", icon: PenLine },
  { id: "developer", slug: "developer", titleEn: "Developer & Engineering", titleZh: "开发与工程工具", icon: Zap },
  { id: "shopping", slug: "shopping-notes", titleEn: "Notes, Media & Utilities", titleZh: "云笔记、影音与生活", icon: Package },
];

const PINNED_BY_CATEGORY: Record<string, string[]> = {
  translation: ["com.mioclip.extension.instant-translate", "com.mioclip.extension.multi-translate"],
};

function findExtByHash(hash: string): ExtensionItem | null {
  if (!hash || !hash.startsWith("#ext=")) return null;
  try {
    const id = decodeURIComponent(hash.slice(5));
    return EXTENSIONS_DATA.find((e) => e.id === id) || null;
  } catch (_) {
    return null;
  }
}

export default function ExtensionsPage() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [arrange, setArrange] = useState<ArrangeMode>("categories");
  const [selectedExt, setSelectedExt] = useState<ExtensionItem | null>(null);
  const [autoInstall, setAutoInstall] = useState(false);
  const { lang, getLocalizedHref } = useI18n();

  useEffect(() => {
    const syncFromHash = () => {
      const found = findExtByHash(window.location.hash);
      if (found) {
        setSelectedExt(found);
      } else {
        setSelectedExt(null);
        setAutoInstall(false);
      }
    };
    syncFromHash();
    window.addEventListener("popstate", syncFromHash);
    window.addEventListener("hashchange", syncFromHash);
    return () => {
      window.removeEventListener("popstate", syncFromHash);
      window.removeEventListener("hashchange", syncFromHash);
    };
  }, []);

  const handleOpenModal = useCallback((ext: ExtensionItem, autoTrigger = false) => {
    setSelectedExt(ext);
    setAutoInstall(autoTrigger);
    const nextHash = `#ext=${encodeURIComponent(ext.id)}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(
        { mioclipExtModal: ext.id },
        "",
        `${window.location.pathname}${window.location.search}${nextHash}`
      );
    }
  }, []);

  const handleCloseModal = useCallback(() => {
    if (window.location.hash.startsWith("#ext=")) {
      if (window.history.state && (window.history.state as { mioclipExtModal?: string }).mioclipExtModal) {
        window.history.back();
        return;
      }
      window.history.replaceState(null, "", `${window.location.pathname}${window.location.search}`);
    }
    setSelectedExt(null);
    setAutoInstall(false);
  }, []);

  // Curated editor's picks (ordered as declared in FEATURED_EXTENSION_IDS)
  const featuredItems = useMemo(() => {
    const byId = new Map(EXTENSIONS_DATA.map((e) => [e.id, e]));
    return FEATURED_EXTENSION_IDS.flatMap((id) => {
      const extension = byId.get(id);
      return extension ? [extension] : [];
    });
  }, []);

  // Extensions exposing Quick Tools Bar commands
  const toolsItems = useMemo(
    () => EXTENSIONS_DATA.filter((e) => Boolean(e.hasCommands)),
    []
  );

  // Category counts for badges
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {
      all: EXTENSIONS_DATA.length,
      featured: featuredItems.length,
      tools: toolsItems.length,
    };
    CATEGORIES_CONFIG.forEach((cat) => {
      counts[cat.id] = EXTENSIONS_DATA.filter((e) => e.category === cat.id).length;
    });
    return counts;
  }, [featuredItems.length, toolsItems.length]);

  // Filtered extensions
  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    const base =
      selectedCategory === "featured"
        ? featuredItems
        : selectedCategory === "tools"
          ? toolsItems
          : EXTENSIONS_DATA;
    return base.filter((ext) => {
      const matchCat =
        selectedCategory === "all" ||
        selectedCategory === "featured" ||
        selectedCategory === "tools" ||
        ext.category === selectedCategory;
      if (!matchCat) return false;
      if (!q) return true;
      const nameMatch =
        ext.name.toLowerCase().includes(q) ||
        (ext.nameZh && ext.nameZh.toLowerCase().includes(q)) ||
        (ext.nameEn && ext.nameEn.toLowerCase().includes(q));
      const idMatch = ext.id.toLowerCase().includes(q);
      const descMatch =
        (ext.description && ext.description.toLowerCase().includes(q)) ||
        (ext.descriptionZh && ext.descriptionZh.toLowerCase().includes(q));
      const authorMatch = ext.author && ext.author.toLowerCase().includes(q);
      return nameMatch || idMatch || descMatch || authorMatch;
    });
  }, [search, selectedCategory, featuredItems, toolsItems]);

  // Grouped by category
  const categorizedGroups = useMemo(() => {
    const groups: { meta: CategoryMeta; items: ExtensionItem[] }[] = [];
    CATEGORIES_CONFIG.forEach((cat) => {
      if (selectedCategory !== "all" && selectedCategory !== cat.id) return;
      const pinned = PINNED_BY_CATEGORY[cat.id];
      const items = filtered.filter((ext) => ext.category === cat.id);
      if (pinned && pinned.length > 0 && items.length > 1) {
        items.sort((a, b) => {
          const ia = pinned.indexOf(a.id);
          const ib = pinned.indexOf(b.id);
          if (ia !== -1 && ib !== -1) return ia - ib;
          if (ia !== -1) return -1;
          if (ib !== -1) return 1;
          return 0;
        });
      }
      if (items.length > 0) {
        groups.push({ meta: cat, items });
      }
    });
    return groups;
  }, [filtered, selectedCategory]);

  // Grouped by Alphabet (A-Z)
  const alphaGroups = useMemo(() => {
    const map: Record<string, ExtensionItem[]> = {};
    const sorted = [...filtered].sort((a, b) => a.name.localeCompare(b.name));
    sorted.forEach((ext) => {
      const firstChar = (ext.name[0] || "#").toUpperCase();
      const letter = /[A-Z]/.test(firstChar) ? firstChar : "#";
      if (!map[letter]) map[letter] = [];
      map[letter].push(ext);
    });
    return Object.keys(map).sort().map((letter) => ({ letter, items: map[letter] }));
  }, [filtered]);

  // Sorted by newest
  const newestList = useMemo(() => {
    return [...filtered].reverse();
  }, [filtered]);

  return (
    <div className="py-10 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
      {/* Top Header */}
      <div className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div className="space-y-1">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[var(--foreground)] tracking-tight">
            {lang === "zh" ? "MioClip 官方扩展目录" : "MioClip Extensions Directory"}
          </h1>
          <p className="text-[var(--secondary)] text-sm">
            {lang === "zh"
              ? "涵盖划词动作与快捷工具条效率扩展，点击扩展名称查看详情与参数，支持一键安装。"
              : "Selection actions and Quick Tools Bar extensions for Windows & macOS. Click any extension for details and one-click install."}
          </p>
        </div>
        <Link
          href={getLocalizedHref("/dev/submit")}
          className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-[var(--card)] border border-[var(--border)] hover:bg-[var(--card-hover)] text-[var(--foreground)] text-xs font-semibold transition-colors shrink-0 self-start sm:self-auto"
        >
          <Upload size={14} aria-hidden="true" />
          <span>{lang === "zh" ? "投稿 / 上架扩展" : "Submit Extension"}</span>
        </Link>
      </div>

      {/* Control Box: Search on Top, Category Chips + Arrange on Bottom */}
      <div className="p-3.5 sm:p-4 rounded-xl bg-[var(--well)] border border-[var(--border)] shadow-lg mb-6 space-y-3">
        {/* Search Bar */}
        <div className="relative w-full">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--secondary)]" size={16} />
          <input
            type="text"
            placeholder={
              lang === "zh"
                ? "输入名称、关键词或 ID 快速筛选扩展..."
                : "Filter by name, keyword or description..."
            }
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-9 py-2 rounded-lg bg-[var(--card)] border border-[var(--border)] text-sm text-[var(--foreground)] focus:outline-none focus:border-[var(--border)] transition-colors placeholder:text-[var(--secondary)]"
          />
          {search && (
            <button
              onClick={() => setSearch("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--secondary)] hover:text-[var(--foreground)]"
            >
              <X size={15} />
            </button>
          )}
        </div>

        {/* Category Filter Chips & Arrange Mode Controls */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 pt-1 border-t border-[var(--border)]/60">
          {/* Category Chips (TextGo / PopClip style) */}
          <div className="flex items-center gap-1.5 flex-wrap">
            <div className="flex items-center gap-1 text-xs text-[var(--secondary)] mr-1 flex-shrink-0">
              <Filter size={13} className="text-[var(--accent)]" />
              <span>{lang === "zh" ? "分类:" : "Category:"}</span>
            </div>

            {/* All chip */}
            <button
              onClick={() => setSelectedCategory("all")}
              className={`px-2.5 py-1 rounded-md text-xs font-medium transition-all cursor-pointer ${
                selectedCategory === "all"
                  ? "bg-[var(--action)] text-[var(--action-text)] font-semibold shadow-sm"
                  : "bg-[var(--card)] text-[var(--secondary)] hover:text-[var(--foreground)] hover:bg-[var(--card-hover)] border border-[var(--border)]"
              }`}
            >
              {lang === "zh" ? "全部" : "All"}
              <span className="ml-1 opacity-70 text-[10px]">({categoryCounts.all})</span>
            </button>

            {/* Editor's Picks chip */}
            <button
              onClick={() => setSelectedCategory("featured")}
              className={`px-2.5 py-1 rounded-md text-xs font-medium transition-all flex items-center gap-1 cursor-pointer ${
                selectedCategory === "featured"
                  ? "bg-[var(--action)] text-[var(--action-text)] font-semibold shadow-sm"
                  : "bg-[var(--card)] text-[var(--secondary)] hover:text-[var(--foreground)] hover:bg-[var(--card-hover)] border border-[var(--border)]"
              }`}
            >
              <Star
                size={14}
                aria-hidden="true"
                className={selectedCategory === "featured" ? "" : "text-amber-500"}
              />
              <span>{lang === "zh" ? "作者精选" : "Editor's Picks"}</span>
              <span className="opacity-70 text-[10px]">({categoryCounts.featured})</span>
            </button>

            {/* Quick Tools Bar chip */}
            <button
              onClick={() => setSelectedCategory("tools")}
              className={`px-2.5 py-1 rounded-md text-xs font-medium transition-all flex items-center gap-1 cursor-pointer ${
                selectedCategory === "tools"
                  ? "bg-[var(--action)] text-[var(--action-text)] font-semibold shadow-sm"
                  : "bg-[var(--card)] text-[var(--secondary)] hover:text-[var(--foreground)] hover:bg-[var(--card-hover)] border border-[var(--border)]"
              }`}
            >
              <Wrench
                size={14}
                aria-hidden="true"
                className={selectedCategory === "tools" ? "" : "text-sky-500"}
              />
              <span>{lang === "zh" ? "快捷工具条" : "Tools Bar"}</span>
              <span className="opacity-70 text-[10px]">({categoryCounts.tools})</span>
            </button>

            {/* Individual Category Chips */}
            {CATEGORIES_CONFIG.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-2.5 py-1 rounded-md text-xs font-medium transition-all flex items-center gap-1 cursor-pointer ${
                  selectedCategory === cat.id
                    ? "bg-[var(--action)] text-[var(--action-text)] font-semibold shadow-sm"
                    : "bg-[var(--card)] text-[var(--secondary)] hover:text-[var(--foreground)] hover:bg-[var(--card-hover)] border border-[var(--border)]"
                }`}
              >
                <cat.icon size={16} aria-hidden="true" />
                <span>{lang === "zh" ? cat.titleZh : cat.titleEn}</span>
                <span className="opacity-70 text-[10px]">({categoryCounts[cat.id] || 0})</span>
              </button>
            ))}
          </div>

          {/* Arrange Toggle Buttons */}
          <div className="flex items-center gap-1.5 flex-shrink-0 self-start lg:self-auto">
            <span className="text-xs text-[var(--secondary)] mr-0.5">
              {lang === "zh" ? "排列:" : "Sort:"}
            </span>
            <div className="inline-flex p-0.5 rounded-lg bg-[var(--card)] border border-[var(--border)]">
              <button
                onClick={() => setArrange("categories")}
                className={`px-2.5 py-0.5 rounded-md text-xs font-medium transition-all ${
                  arrange === "categories"
                    ? "bg-[var(--action)] text-[var(--action-text)] font-semibold shadow-sm"
                    : "text-[var(--secondary)] hover:text-[var(--foreground)]"
                }`}
              >
                {lang === "zh" ? "分类" : "Categories"}
              </button>
              <button
                onClick={() => setArrange("alpha")}
                className={`px-2.5 py-0.5 rounded-md text-xs font-medium transition-all ${
                  arrange === "alpha"
                    ? "bg-[var(--action)] text-[var(--action-text)] font-semibold shadow-sm"
                    : "text-[var(--secondary)] hover:text-[var(--foreground)]"
                }`}
              >
                {lang === "zh" ? "A–Z" : "A–Z"}
              </button>
              <button
                onClick={() => setArrange("newest")}
                className={`px-2.5 py-0.5 rounded-md text-xs font-medium transition-all ${
                  arrange === "newest"
                    ? "bg-[var(--action)] text-[var(--action-text)] font-semibold shadow-sm"
                    : "text-[var(--secondary)] hover:text-[var(--foreground)]"
                }`}
              >
                {lang === "zh" ? "最新" : "New"}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Info Counter */}
      <div className="flex items-center justify-between text-xs text-[var(--secondary)] mb-5 px-1">
        <span>
          {selectedCategory === "featured"
            ? lang === "zh"
              ? `显示 ${filtered.length} 个作者精选扩展（总计 ${EXTENSIONS_DATA.length} 款）`
              : `Showing ${filtered.length} editor's picks (${EXTENSIONS_DATA.length} total)`
            : selectedCategory === "tools"
              ? lang === "zh"
                ? `显示 ${filtered.length} 个快捷工具条扩展（总计 ${EXTENSIONS_DATA.length} 款）`
                : `Showing ${filtered.length} tools bar extensions (${EXTENSIONS_DATA.length} total)`
              : lang === "zh"
                ? `显示 ${filtered.length} 个扩展（总计 ${EXTENSIONS_DATA.length} 款）`
                : `Showing ${filtered.length} of ${EXTENSIONS_DATA.length} extensions`}
        </span>
        {(search || selectedCategory !== "all") && (
          <button
            onClick={() => {
              setSearch("");
              setSelectedCategory("all");
            }}
            className="text-[var(--accent)] hover:underline text-xs"
          >
            {lang === "zh" ? "重置所有筛选" : "Reset filters"}
          </button>
        )}
      </div>

      {/* Single Column 1-Per-Row Directory List */}
      {filtered.length > 0 ? (
        <div className="space-y-8">
          {/* Mode 1: Categories Mode (or dedicated Featured list) */}
          {arrange === "categories" && selectedCategory === "featured" && (
            <section className="space-y-2">
              <div className="flex items-center gap-2 pb-1.5 border-b border-[var(--border)]">
                <Star size={18} aria-hidden="true" className="text-amber-500 fill-amber-500/20" />
                <h2 className="text-base sm:text-lg font-bold text-[var(--foreground)] tracking-tight">
                  {lang === "zh" ? "作者精选" : "Editor's Picks"}
                </h2>
                <span className="text-xs px-2 py-0.5 rounded-full bg-[var(--well)] border border-[var(--border)] text-[var(--secondary)] font-mono">
                  {filtered.length}
                </span>
              </div>
              <div className="flex flex-col space-y-1 divide-y divide-[var(--border)]/30">
                {filtered.map((ext) => (
                  <DirectoryEntry key={ext.id} extension={ext} onOpenModal={handleOpenModal} />
                ))}
              </div>
            </section>
          )}

          {arrange === "categories" && selectedCategory === "tools" && (
            <section className="space-y-2">
              <div className="flex items-center gap-2 pb-1.5 border-b border-[var(--border)]">
                <Wrench size={18} aria-hidden="true" className="text-sky-500" />
                <h2 className="text-base sm:text-lg font-bold text-[var(--foreground)] tracking-tight">
                  {lang === "zh" ? "快捷工具条" : "Tools Bar"}
                </h2>
                <span className="text-xs px-2 py-0.5 rounded-full bg-[var(--well)] border border-[var(--border)] text-[var(--secondary)] font-mono">
                  {filtered.length}
                </span>
              </div>
              <div className="flex flex-col space-y-1 divide-y divide-[var(--border)]/30">
                {filtered.map((ext) => (
                  <DirectoryEntry key={ext.id} extension={ext} onOpenModal={handleOpenModal} />
                ))}
              </div>
            </section>
          )}

          {arrange === "categories" &&
            selectedCategory !== "featured" &&
            selectedCategory !== "tools" &&
            categorizedGroups.map((group) => (
              <section key={group.meta.id} className="space-y-2">
                <div className="flex items-center gap-2 pb-1.5 border-b border-[var(--border)]">
                  <group.meta.icon size={18} aria-hidden="true" />
                  <h2 className="text-base sm:text-lg font-bold text-[var(--foreground)] tracking-tight">
                    {lang === "zh" ? group.meta.titleZh : group.meta.titleEn}
                  </h2>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-[var(--well)] border border-[var(--border)] text-[var(--secondary)] font-mono">
                    {group.items.length}
                  </span>
                </div>

                <div className="flex flex-col space-y-1 divide-y divide-[var(--border)]/30">
                  {group.items.map((ext) => (
                    <DirectoryEntry key={ext.id} extension={ext} onOpenModal={handleOpenModal} />
                  ))}
                </div>
              </section>
            ))}

          {/* Mode 2: A-Z Mode */}
          {arrange === "alpha" &&
            alphaGroups.map((group) => (
              <section key={group.letter} className="space-y-2">
                <div className="flex items-center gap-2 pb-1.5 border-b border-[var(--border)]">
                  <span className="w-6 h-6 rounded-md bg-[var(--card-hover)] border border-[var(--border)] text-[var(--accent)] font-black text-xs flex items-center justify-center">
                    {group.letter}
                  </span>
                  <span className="text-xs text-[var(--secondary)] font-mono">({group.items.length})</span>
                </div>

                <div className="flex flex-col space-y-1 divide-y divide-[var(--border)]/30">
                  {group.items.map((ext) => (
                    <DirectoryEntry key={ext.id} extension={ext} onOpenModal={handleOpenModal} />
                  ))}
                </div>
              </section>
            ))}

          {/* Mode 3: Newest Mode */}
          {arrange === "newest" && (
            <section className="space-y-2">
              <div className="flex flex-col space-y-1 divide-y divide-[var(--border)]/30">
                {newestList.map((ext) => (
                  <DirectoryEntry key={ext.id} extension={ext} onOpenModal={handleOpenModal} />
                ))}
              </div>
            </section>
          )}
        </div>
      ) : (
        /* Empty Search State */
        <div className="text-center py-16 bg-[var(--well)] border border-[var(--border)] rounded-xl p-8">
          <Sparkles className="w-8 h-8 text-[var(--secondary)] mx-auto mb-2" />
          <h3 className="text-base font-bold text-[var(--foreground)] mb-1">
            {lang === "zh" ? "没有找到匹配的扩展" : "No matching extensions"}
          </h3>
          <p className="text-xs text-[var(--secondary)]">
            {lang === "zh" ? "尝试更换搜索词或重置分类筛选" : "Try another keyword or reset category filter"}
          </p>
        </div>
      )}

      {/* Detail Modal */}
      {selectedExt && (
        <ExtensionModal
          extension={selectedExt}
          onClose={handleCloseModal}
          autoTriggerInstall={autoInstall}
        />
      )}
    </div>
  );
}
