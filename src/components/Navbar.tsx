"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import { Sun, Moon, Download, Menu, X, Globe, Check, ChevronDown } from "lucide-react";
import { useI18n } from "@/i18n/LanguageContext";

export default function Navbar() {
  const pathname = usePathname();
  const [theme, setTheme] = useState("light");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { lang, switchLanguage, getLocalizedHref, t } = useI18n();

  useEffect(() => {
    const readSavedTheme = (): "dark" | "light" | null => {
      try {
        const v = localStorage.getItem("mioclip_theme");
        return v === "dark" || v === "light" ? v : null;
      } catch (_) {
        return null;
      }
    };

    const applyTheme = (next: "dark" | "light") => {
      setTheme(next);
      document.documentElement.setAttribute("data-theme", next);
      document.documentElement.style.colorScheme = next;
    };

    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const syncTheme = () => {
      const saved = readSavedTheme();
      applyTheme(saved ?? (media.matches ? "dark" : "light"));
    };

    syncTheme();

    const handleStorage = (e: StorageEvent) => {
      if (e.key === "mioclip_theme") syncTheme();
    };
    const handleMediaChange = (e: MediaQueryListEvent) => {
      if (!readSavedTheme()) applyTheme(e.matches ? "dark" : "light");
    };

    window.addEventListener("pageshow", syncTheme);
    window.addEventListener("storage", handleStorage);
    if (media.addEventListener) {
      media.addEventListener("change", handleMediaChange);
    }

    return () => {
      window.removeEventListener("pageshow", syncTheme);
      window.removeEventListener("storage", handleStorage);
      if (media.removeEventListener) {
        media.removeEventListener("change", handleMediaChange);
      }
    };
  }, []);

  // Close dropdown on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setLangDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    try {
      localStorage.setItem("mioclip_theme", next);
    } catch (_) {}
    document.documentElement.setAttribute("data-theme", next);
    document.documentElement.style.colorScheme = next;
  };

  const navLinks = [
    { name: t("nav.home"), href: "/" },
    { name: t("nav.extensions"), href: "/extensions" },
    { name: t("nav.guide"), href: "/guide" },
    { name: t("nav.dev"), href: "/dev" },
    { name: t("nav.download"), href: "/download" },
  ];

  return (
    <header className="apple-glass sticky top-0 z-40 w-full border-b border-[var(--border)]">
        <div className="mx-auto flex h-[52px] max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href={getLocalizedHref("/")} className="flex items-center gap-3 group">
          <img src="/mioclip-icon.png" width="30" height="30" alt="" />
          <span className="font-bold text-xl tracking-tight text-[var(--foreground)]">MioClip</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const localizedHref = getLocalizedHref(link.href);
            const isActive =
              pathname === localizedHref ||
              pathname === link.href ||
              (link.href !== "/" && (pathname.startsWith(link.href) || pathname.startsWith(`/zh${link.href}`)));

            return (
              <Link
                key={link.href}
                href={localizedHref}
                className={`px-3.5 py-1.5 rounded-md text-sm font-medium transition-colors ${
                  isActive
                    ? "text-[var(--foreground)] bg-[var(--card-hover)] font-semibold"
                    : "text-[var(--secondary)] hover:text-[var(--foreground)] hover:bg-[var(--card-hover)]/50"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          {/* Gopeed-style Language Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setLangDropdownOpen(!langDropdownOpen)}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-[var(--border)] bg-[var(--well)] text-xs font-semibold text-[var(--secondary)] hover:text-[var(--foreground)] hover:border-[var(--border)] transition-colors"
              aria-label="Switch language"
              title={lang === "zh" ? "切换语言 (Switch Language)" : "Switch Language"}
            >
              <Globe size={14} className="text-[var(--accent)]" />
              <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">{lang === "zh" ? "简体中文" : "English"}</span>
              <ChevronDown size={12} className={`text-slate-400 transition-transform ${langDropdownOpen ? "rotate-180" : ""}`} />
            </button>

            {langDropdownOpen && (
              <div className="absolute right-0 mt-1.5 w-36 rounded-xl bg-[var(--card)] border border-[var(--border)] shadow-2xl py-1.5 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                <button
                  onClick={() => {
                    switchLanguage("zh");
                    setLangDropdownOpen(false);
                  }}
                  className={`w-full px-3 py-2 text-left text-xs flex items-center justify-between hover:bg-[var(--card-hover)] transition-colors ${
                    lang === "zh" ? "text-[var(--accent)] font-bold bg-[var(--card-hover)]" : "text-[var(--secondary)]"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span>简体中文</span>
                  </span>
                  {lang === "zh" && <Check size={14} className="text-[var(--accent)]" />}
                </button>

                <button
                  onClick={() => {
                    switchLanguage("en");
                    setLangDropdownOpen(false);
                  }}
                  className={`w-full px-3 py-2 text-left text-xs flex items-center justify-between hover:bg-[var(--card-hover)] transition-colors ${
                    lang === "en" ? "text-[var(--accent)] font-bold bg-[var(--card-hover)]" : "text-[var(--secondary)]"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span>English</span>
                  </span>
                  {lang === "en" && <Check size={14} className="text-[var(--accent)]" />}
                </button>
              </div>
            )}
          </div>

          <button
            onClick={toggleTheme}
            className="w-9 h-9 flex items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--well)] text-[var(--secondary)] hover:text-[var(--foreground)] hover:border-[var(--border)] transition-colors"
            title={t("nav.toggleTheme")}
          >
            {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
          </button>

          <a
            href="https://github.com/mioclip/mioclip"
            target="_blank"
            rel="noreferrer"
            className="w-9 h-9 flex items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--well)] text-[var(--secondary)] hover:text-[var(--foreground)] hover:border-[var(--border)] transition-colors"
            title={t("nav.github")}
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg>
          </a>

          <a
            href="https://qm.qq.com/q/7HQbCOH2mY"
            target="_blank"
            rel="noreferrer"
            className="w-9 h-9 flex items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--well)] text-[var(--secondary)] hover:text-[var(--foreground)] hover:border-[var(--border)] transition-colors"
            title={lang === "zh" ? "加入 QQ 交流群" : "Join QQ Group"}
            aria-label={lang === "zh" ? "加入 QQ 交流群" : "Join QQ Group"}
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M19.914 14.529a32 32 0 0 0-.676-1.886l-.91-2.246c.002-.026.013-.468.013-.696C18.34 5.86 16.508 2 12 2S5.66 5.86 5.66 9.7c0 .229.011.671.012.697l-.91 2.246a32 32 0 0 0-.675 1.886c-.86 2.737-.581 3.87-.369 3.895c.455.054 1.771-2.06 1.771-2.06c0 1.224.637 2.822 2.016 3.976c-.515.157-1.147.399-1.554.695c-.365.267-.319.54-.253.65c.289.481 4.955.307 6.303.157c1.347.15 6.014.324 6.302-.158c.066-.11.112-.382-.253-.649c-.407-.296-1.039-.538-1.555-.695c1.379-1.154 2.016-2.752 2.016-3.977c0 0 1.316 2.115 1.771 2.06c.212-.025.49-1.157-.37-3.894"/></svg>
          </a>

          <Link
            href={getLocalizedHref("/download")}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[var(--action)] hover:bg-[var(--action-hover)] text-[var(--action-text)] font-medium text-sm shadow-md   transition-all hover:-translate-y-0.5"
          >
            <Download size={16} />
            <span>{t("nav.downloadBtn")}</span>
          </Link>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden w-9 h-9 flex items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--well)] text-[var(--secondary)] hover:text-[var(--foreground)]"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-[var(--border)] bg-[var(--well)] px-4 pt-2 pb-4 space-y-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={getLocalizedHref(link.href)}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-md text-sm font-medium text-[var(--secondary)] hover:text-[var(--foreground)] hover:bg-[var(--card-hover)]"
            >
              {link.name}
            </Link>
          ))}
          <div className="pt-2">
            <Link
              href={getLocalizedHref("/download")}
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-lg bg-[var(--action)] hover:bg-[var(--action-hover)] text-[var(--action-text)] font-semibold text-sm"
            >
              <Download size={16} />
              <span>{t("nav.downloadBtn")}</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
