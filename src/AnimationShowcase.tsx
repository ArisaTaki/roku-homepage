import { Play } from "lucide-react";
import type { Locale } from "./i18n";
import { usePreparedPreviewImage } from "./usePreparedPreviewImage";
import "./AnimationShowcase.css";

type Film = {
  bvid: string;
  cover: string;
  duration: string;
  copy: Record<Locale, { label: string; title: string }>;
};

const feature: Film = {
  bvid: "BV1LR1tzuEhh",
  cover: "/assets/animation/kaguya-meshi-03.webp",
  duration: "07:22",
  copy: {
    zh: { label: "辉夜饭 · 第 03 话", title: "零食挑选！" },
    en: { label: "Kaguya Meshi · Episode 03", title: "Picking Out Snacks!" },
    ja: { label: "超かぐやメシ！ · 第03話", title: "おやつ選び！" },
  },
};

const companionFilms: Film[] = [
  {
    bvid: "BV1Bp1izAEQM",
    cover: "/assets/animation/making-of.webp",
    duration: "04:42",
    copy: {
      zh: { label: "Astra 6.2 + Remotion", title: "视频是怎么做出来的？" },
      en: { label: "Astra 6.2 + Remotion", title: "How Was the Video Made?" },
      ja: { label: "Astra 6.2 + Remotion", title: "この映像はどうやって作ったの？" },
    },
  },
  {
    bvid: "BV1RtyzzaEGa",
    cover: "/assets/animation/episode-03-clip.webp",
    duration: "00:20",
    copy: {
      zh: { label: "Minimax H3", title: "超辉夜饭03话片段展示" },
      en: { label: "Minimax H3", title: "Kaguya Meshi · Episode 03 Clip" },
      ja: { label: "Minimax H3", title: "超かぐやメシ！ 第03話のワンシーン" },
    },
  },
  {
    bvid: "BV1eUW66NEUD",
    cover: "/assets/animation/h3-style-test.webp",
    duration: "00:26",
    copy: {
      zh: { label: "Minimax H3", title: "超辉夜姬风格测试" },
      en: { label: "Minimax H3", title: "Cosmic Princess Kaguya! Style Test" },
      ja: { label: "Minimax H3", title: "超かぐや姫！ 作風テスト" },
    },
  },
];

const watchLabel = { zh: "在 B 站观看", en: "Watch on Bilibili", ja: "Bilibili で見る" };

export function AnimationShowcase({ locale }: { locale: Locale }) {
  const preparedCover = usePreparedPreviewImage(feature.cover);
  const selected = feature.copy[locale];
  return (
    <div className="animation-program">
      <a className="animation-feature" href={`https://www.bilibili.com/video/${feature.bvid}/`}
        target="_blank" rel="noreferrer">
        <img src={preparedCover ?? feature.cover} width={960} height={540} alt="" decoding="async" />
        <span className="animation-feature-copy">
          <span className="animation-series">{selected.label}</span>
          <strong>{selected.title}</strong>
          <span className="animation-watch"><Play aria-hidden="true" size={14} fill="currentColor" />{watchLabel[locale]}</span>
        </span>
        <span className="animation-duration">{feature.duration}</span>
      </a>
      <ul className="animation-shorts">
        {companionFilms.map((film) => (
          <li key={film.bvid}>
            <a href={`https://www.bilibili.com/video/${film.bvid}/`} target="_blank" rel="noreferrer">
              <span className="animation-still">
                <img src={film.cover} width={672} height={378} alt="" loading="lazy" decoding="async" />
                <span className="animation-duration">{film.duration}</span>
              </span>
              <span className="animation-short-copy">
                <span>{film.copy[locale].label}</span>
                <strong>{film.copy[locale].title}</strong>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
