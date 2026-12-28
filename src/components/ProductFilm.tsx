"use client";

import { useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import { useI18n } from "@/i18n/LanguageContext";

const chineseVideoPath = "/videos/mioclip-promo.mp4";
const englishVideoPath = "/videos/mioclip-promo-en.mp4";
const chinesePosterPath = "/videos/mioclip-promo-poster.jpg";
const englishPosterPath = "/videos/mioclip-promo-en-poster.jpg";

export default function ProductFilm() {
  const { lang } = useI18n();
  const zh = lang === "zh";
  const videoPath = zh ? chineseVideoPath : englishVideoPath;
  const posterPath = zh ? chinesePosterPath : englishPosterPath;
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  return (
    <div id="product-film" className="mx-auto mt-10 max-w-5xl scroll-mt-16 sm:mt-12">
      <div className="overflow-hidden rounded-[22px] border border-[var(--border)] bg-black shadow-[var(--stage-shadow)] sm:rounded-[30px]">
        {failed ? (
          <div className="flex aspect-video flex-col items-center justify-center gap-3 bg-[var(--surface-well)] p-6 text-center">
            <p className="text-[var(--ink-secondary)]">
              {zh ? "视频暂时无法播放。" : "The video could not be played."}
            </p>
            <a className="underline underline-offset-4" href={videoPath}>
              {zh ? "单独打开视频" : "Open the video"}
            </a>
          </div>
        ) : playing ? (
          <video
            key={videoPath}
            autoPlay
            controls
            playsInline
            preload="metadata"
            poster={posterPath}
            onError={() => setFailed(true)}
            className="block aspect-video w-full bg-black"
          >
            <source src={videoPath} type="video/mp4" />
          </video>
        ) : (
          <div className="relative aspect-video">
            <Image
              src={posterPath}
              alt=""
              fill
              sizes="(max-width: 1024px) 100vw, 1024px"
              loading="eager"
              fetchPriority="high"
              className="object-cover"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-black/5" />
            <button
              type="button"
              onClick={() => setPlaying(true)}
              aria-label={zh ? "播放 36 秒产品介绍视频" : "Play the 36-second product film"}
              className="group absolute left-[14%] top-[62%] inline-flex min-h-14 items-center gap-3 rounded-full border border-white/35 bg-black/35 py-2 pl-2 pr-5 text-white shadow-lg backdrop-blur-xl transition-[background-color,transform] hover:scale-[1.03] hover:bg-black/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-4 focus-visible:ring-offset-black/30"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-black transition-transform group-hover:scale-105">
                <Play aria-hidden="true" className="ml-0.5 h-5 w-5 fill-current" />
              </span>
              <span className="text-left">
                <span className="block text-sm font-semibold">
                  {zh ? "观看产品影片" : "Watch the film"}
                </span>
                <span className="block text-xs text-white/75">0:36</span>
              </span>
            </button>
          </div>
        )}
      </div>
      <div className="mt-3 flex items-center justify-between gap-4 px-1 text-[13px] text-[var(--ink-muted)]">
        <span>
          {zh
            ? "实机画面与动效演示 · 60 fps"
            : "App footage and motion graphics · 60 fps"}
        </span>
        <a
          href={videoPath}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-11 items-center text-right underline decoration-[var(--border-strong)] underline-offset-4 transition-colors hover:text-[var(--ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
        >
          {zh ? "单独打开视频" : "Open video separately"}
        </a>
      </div>
    </div>
  );
}
