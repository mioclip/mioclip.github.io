import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { LanguageProvider } from "@/i18n/LanguageContext";

export const metadata: Metadata = {
  metadataBase: new URL("https://mioclip.github.io"),
  title: "MioClip - Windows & macOS 原生划词与效率工具条",
  description: "跨平台高性能原生划词与桌面效率工具（Windows / macOS）。纯 Rust + NSH 原生渲染，无 Electron / WebView 开销，集成划词动作条、中键/热键独立快捷工具条、声明式原生 UI 扩展与 PopClip 扩展生态。",
  icons: {
    apple: "/mioclip-icon.png",
  },
  alternates: {
    canonical: "/",
    languages: {
      "zh-CN": "/zh",
      "en-US": "/",
      "x-default": "/",
    },
  },
};

const INIT_SCRIPT = `(function(){try{var d=document.documentElement;var t=null;try{t=localStorage.getItem("mioclip_theme");}catch(_){}if(t!=="dark"&&t!=="light"){t=window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";}d.setAttribute("data-theme",t);d.style.colorScheme=t;var p=window.location.pathname||"/";var isZh=p==="/zh"||p.indexOf("/zh/")===0;var l=null;try{l=localStorage.getItem("mioclip_lang");}catch(_){}var langs=Array.isArray(navigator.languages)&&navigator.languages.length?navigator.languages:(navigator.language?[navigator.language]:[]);var primary=String(langs[0]||"").trim();var isZhBrowser=/^(zh|cmn|yue|wuu|hak|nan)(?:[-_]|$)/i.test(primary);var target=isZh?"zh":"en";if(l==="zh"||l==="en"){target=l;}else if(!isZh&&isZhBrowser){target="zh";}d.lang=target==="zh"?"zh-CN":"en";if(target==="zh"&&!isZh){window.location.replace((p==="/"?"/zh/":"/zh"+p)+window.location.search+window.location.hash);}else if(target==="en"&&isZh){window.location.replace((p.replace(/^\\/zh(?=\\/|$)/,"")||"/")+window.location.search+window.location.hash);}}catch(_){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" data-theme="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: INIT_SCRIPT }} />
      </head>
      <body className="min-h-screen flex flex-col bg-[var(--background)] text-[var(--foreground)] antialiased">
        <LanguageProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
