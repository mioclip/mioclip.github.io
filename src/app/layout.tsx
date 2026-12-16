import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { LanguageProvider } from "@/i18n/LanguageContext";

export const metadata: Metadata = {
  metadataBase: new URL("https://mioclip.github.io"),
  title: "MioClip - Windows 版 PopClip | 高性能原生划词工具条",
  description: "对标 macOS PopClip 的 Windows 原生高性能划词工具条。纯 Rust + NSH Direct2D 打造，无 Electron / WebView 开销，兼容 PopClip 扩展生态，内置 95+ 官方扩展与规则订阅。",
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" data-theme="light">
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
