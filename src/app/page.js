"use client";

import { useState, useEffect } from "react";
import Lottie from "lottie-react";
import LottieBegin from "./components/LottieBegin";
import lockAnimation from "../../public/Lock.json";
import boardingAnimation from "../../public/boarding.json";
import streakAnimation from "../../public/streak.json";
import arrowAnimation from "../../public/arrow.json";

const LANGUAGES = [
  { code: "en", label: "English" },
  { code: "vi", label: "Tiếng Việt" },
  { code: "zh", label: "中文" },
  { code: "ko", label: "한국어" },
  { code: "ja", label: "日本語" },
];

const TRANSLATIONS = {
  en: {
    languageHint: "Change language · i18n ready",
    heroBadge: "Mood Journal · Private only you & trusted friends",
    heroTitlePart1: "Turn",
    heroTitleMood: "messy moods",
    heroTitlePart2: "into",
    heroTitleStory: "a cool story",
    heroBody:
      "YooMood is your little corner to drop all your feelings every day, vent with your besties and look back at your emotional journey through cute charts, mood streaks & chill animations.",
    btnStoreSub: "Download on",
    btnStoreMain: "App Store",
    btnPlaySub: "Available on",
    btnPlayMain: "Google Play",
    chipStreak: "Keep your mood streak every day",
    chipBoard: "Aesthetic mood board",
    chipPrivate: 'Private mode for "only me" diary',
    freeLine: "Free 100% · No annoying ads · Your mood is always protected.",
    footerLine: "YooMood · Where every feeling is heard.",
    privacyPolicy: "Privacy policy",
    termsOfUse: "Terms of use",
  },
  vi: {
    languageHint: "Đổi ngôn ngữ · i18n sẵn sàng",
    heroBadge: "Mood Journal · Private chỉ bạn & bạn thân",
    heroTitlePart1: "Biến",
    heroTitleMood: "mood lộn xộn",
    heroTitlePart2: "thành",
    heroTitleStory: "câu chuyện xịn sò",
    heroBody:
      "YooMood là góc nhỏ để bạn xả hết cảm xúc mỗi ngày, drop vài dòng tâm sự với đám bạn thân và xem lại hành trình cảm xúc của mình qua các biểu đồ, mood streak & animation siêu chill.",
    btnStoreSub: "Tải trên",
    btnStoreMain: "App Store",
    btnPlaySub: "Có trên",
    btnPlayMain: "Google Play",
    chipStreak: "Giữ streak cảm xúc mỗi ngày",
    chipBoard: "Mood board siêu xinh",
    chipPrivate: 'Chế độ riêng tư cho nhật ký "chỉ mình mình biết"',
    freeLine: "Free 100% · Không quảng cáo khó chịu · Mood của bạn luôn được bảo vệ.",
    footerLine: "YooMood · Nơi mọi cảm xúc đều được lắng nghe.",
    privacyPolicy: "Chính sách riêng tư",
    termsOfUse: "Điều khoản sử dụng",
  },
  zh: {
    languageHint: "切换语言 · 已准备好 i18n",
    heroBadge: "心情日记 · 只给你和最信任的朋友",
    heroTitlePart1: "把",
    heroTitleMood: "乱七八糟的情绪",
    heroTitlePart2: "变成",
    heroTitleStory: "很酷的故事",
    heroBody:
      "YooMood 是你每天倾诉情绪的小角落，和好朋友分享心事，用可爱的图表、连击和动画回顾你的情绪旅程。",
    btnStoreSub: "下载自",
    btnStoreMain: "App Store",
    btnPlaySub: "可在",
    btnPlayMain: "Google Play 获取",
    chipStreak: "每天保持心情连击",
    chipBoard: "超好看的 mood board",
    chipPrivate: "仅自己可见的私密日记模式",
    freeLine: "完全免费 · 无恼人广告 · 你的心情始终被保护。",
    footerLine: "YooMood · 每一种情绪都被好好对待。",
    privacyPolicy: "隐私政策",
    termsOfUse: "使用条款",
  },
  ko: {
    languageHint: "언어 변경 · i18n 준비 완료",
    heroBadge: "무드 저널 · 나와 찐친만 보는 공간",
    heroTitlePart1: "",
    heroTitleMood: "복잡한 무드",
    heroTitlePart2: "를",
    heroTitleStory: "힙한 스토리로",
    heroBody:
      "YooMood는 하루의 감정을 싹 풀어놓는 작은 공간이에요. 베프랑 수다 떨고, 예쁜 차트와 무드 스트릭, 애니메이션으로 나의 감정 여정을 다시 볼 수 있어요.",
    btnStoreSub: "다운로드",
    btnStoreMain: "App Store",
    btnPlaySub: "지금",
    btnPlayMain: "Google Play에서",
    chipStreak: "매일 무드 스트릭 채우기",
    chipBoard: "감성 넘치는 무드 보드",
    chipPrivate: "나만 보는 프라이빗 다이어리",
    freeLine: "완전 무료 · 짜증나는 광고 없음 · 당신의 무드는 항상 안전해요.",
    footerLine: "YooMood · 모든 감정을 존중하는 곳.",
    privacyPolicy: "개인정보 처리방침",
    termsOfUse: "이용 약관",
  },
  ja: {
    languageHint: "言語を変更 · i18n 対応済み",
    heroBadge: "ムード日記 · あなただけと親友だけのスペース",
    heroTitlePart1: "",
    heroTitleMood: "ごちゃごちゃな気分",
    heroTitlePart2: "を",
    heroTitleStory: "ちょっとイケてるストーリーに",
    heroBody:
      "YooMood は、毎日の気持ちをこっそり書き出して、親しい友だちとシェアして、かわいいグラフやムードストリーク、アニメーションで自分の感情の旅を振り返れる、小さな居場所です。",
    btnStoreSub: "ダウンロード",
    btnStoreMain: "App Store",
    btnPlaySub: "配信中",
    btnPlayMain: "Google Play",
    chipStreak: "毎日ムードストリークをキープ",
    chipBoard: "エモいムードボード",
    chipPrivate: "自分だけのひみつ日記モード",
    freeLine: "完全無料 · ウザい広告なし · あなたの気持ちはしっかり守られます。",
    footerLine: "YooMood · すべての気持ちに居場所を。",
    privacyPolicy: "プライバシーポリシー",
    termsOfUse: "利用規約",
  },
};

function LanguageSwitcher({ active, onChange }) {
  return (
    <div className="flex items-center gap-1.5 text-[11px] text-slate-200">
      <span className="hidden text-[10px] uppercase tracking-[0.2em] text-slate-400 md:inline">
        Language
      </span>
      <div className="flex items-center gap-1 rounded-full bg-slate-900/60 p-0.5 ring-1 ring-white/10 sm:gap-1.5 sm:p-1">
        {LANGUAGES.map((lang) => {
          const isActive = active === lang.code;
          return (
            <button
              key={lang.code}
              type="button"
              onClick={() => onChange(lang.code)}
              className={`rounded-full px-2 py-1 text-[9px] font-medium transition sm:px-2.5 sm:text-[10px] ${
                isActive
                  ? "bg-slate-50 text-slate-900 shadow-sm"
                  : "text-slate-200/80 hover:bg-slate-700/60"
              }`}
            >
              {lang.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function Home() {
  const [activeLang, setActiveLang] = useState("vi");
  const t = TRANSLATIONS[activeLang] ?? TRANSLATIONS.vi;

  const [streakCount, setStreakCount] = useState(1);

  useEffect(() => {
    const interval = setInterval(() => {
      setStreakCount((prev) => (prev >= 30 ? 1 : prev + 1));
    }, 120);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen px-4 py-6 text-sm text-slate-50 sm:px-6 md:px-8 md:py-10">
      {/* Language switcher i18n */}
      <header className="mx-auto flex max-w-6xl justify-end">
        <div className="inline-flex items-center rounded-full border border-white/5 bg-white/5 px-2 py-1.5 shadow-[0_18px_70px_rgba(15,23,42,0.45)] backdrop-blur-xl sm:px-3 sm:py-2 md:px-5">
          <LanguageSwitcher active={activeLang} onChange={setActiveLang} />
        </div>
      </header>

      <main className="relative mx-auto mt-6 flex max-w-6xl flex-col gap-10 rounded-3xl border border-white/5 bg-[radial-gradient(circle_at_top,_rgba(236,72,153,0.18),transparent_50%),_radial-gradient(circle_at_bottom,_rgba(56,189,248,0.18),transparent_55%),_rgba(15,23,42,0.96)] p-6 shadow-[0_22px_120px_rgba(15,23,42,0.95)] backdrop-blur-2xl md:mt-8 md:flex-row md:items-center md:gap-14 md:p-10 lg:p-12 overflow-visible">
        {/* Hat decoration at top left - wearing on the corner */}
        <img
          src="/hat-yoomood.png"
          alt="YooMood hat"
          className="absolute left-0 top-0 z-20 w-36 origin-center -translate-x-[45%] -translate-y-[45%] rotate-[-18deg] drop-shadow-2xl object-contain md:w-48"
        />
        <section className="flex-1 space-y-6 md:space-y-7">
          <div className="space-y-3 md:space-y-4">
            <h1 className="text-balance text-3xl font-extrabold leading-tight tracking-tight text-slate-50 sm:text-4xl md:text-5xl">
              {t.heroTitlePart1 && <>{t.heroTitlePart1} </>}
              <span className="bg-gradient-to-r from-pink-400 via-violet-400 to-sky-300 bg-clip-text text-transparent">
                {t.heroTitleMood}
              </span>{" "}
              {t.heroTitlePart2 && <>{t.heroTitlePart2} </>}
              <span className="bg-gradient-to-r from-emerald-300 to-lime-300 bg-clip-text text-transparent">
                {t.heroTitleStory}
              </span>
              .
            </h1>

            <p className="max-w-xl text-balance text-[13px] leading-relaxed text-slate-300 sm:text-sm md:text-base">
              {t.heroBody}
            </p>
          </div>

          <div className="space-y-4">
            <div className="flex flex-col gap-2.5">
              <div className="flex flex-row flex-wrap gap-2.5">
                <button className="inline-flex items-center gap-1.5 rounded-2xl bg-gradient-to-r from-slate-950 via-slate-900 to-slate-800 px-3.5 py-1.5 text-left text-[11px] font-semibold text-slate-50 shadow-[0_10px_30px_rgba(15,23,42,0.85)] ring-1 ring-white/10 transition hover:-translate-y-0.5 hover:brightness-110 active:translate-y-0 active:brightness-100">
                  <span className="flex h-6 w-6 items-center justify-center rounded-xl bg-slate-800 text-[11px]">
                    
                  </span>
                  <span className="flex flex-col leading-tight">
                    <span className="text-[9px] font-medium uppercase tracking-[0.18em] text-slate-300">
                      {t.btnStoreSub}
                    </span>
                    <span className="text-[12px]">{t.btnStoreMain}</span>
                  </span>
                </button>

                <button className="inline-flex items-center gap-1.5 rounded-2xl bg-gradient-to-r from-sky-500 via-sky-600 to-blue-700 px-3.5 py-1.5 text-left text-[11px] font-semibold text-slate-50 shadow-[0_10px_30px_rgba(14,116,144,0.85)] ring-1 ring-sky-200/60 transition hover:-translate-y-0.5 hover:brightness-110 active:translate-y-0 active:brightness-100">
                  <span className="flex h-6 w-6 items-center justify-center rounded-xl bg-sky-400/20 text-[12px]">
                    ▶
                  </span>
                  <span className="flex flex-col leading-tight">
                    <span className="text-[9px] font-medium uppercase tracking-[0.18em] text-sky-100">
                      {t.btnPlaySub}
                    </span>
                    <span className="text-[12px]">{t.btnPlayMain}</span>
                  </span>
                </button>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 text-[11px] text-slate-200">
              <span className="inline-flex items-center gap-1 rounded-full bg-white/5 px-2.5 py-1 ring-1 ring-white/10">
                <span className="flex h-4 w-4 items-center justify-center">
                  <Lottie
                    animationData={streakAnimation}
                    loop
                    autoplay
                    className="h-4 w-4"
                  />
                </span>
                {t.chipStreak}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-white/5 px-2.5 py-1 ring-1 ring-white/10">
                <span className="flex h-4 w-4 items-center justify-center">
                  <Lottie
                    animationData={boardingAnimation}
                    loop
                    autoplay
                    className="h-4 w-4"
                  />
                </span>
                {t.chipBoard}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-white/5 px-2.5 py-1 ring-1 ring-white/10">
                <span className="flex h-4 w-4 items-center justify-center">
                  <Lottie
                    animationData={lockAnimation}
                    loop
                    autoplay
                    className="h-4 w-4"
                  />
                </span>
                {t.chipPrivate}
              </span>
            </div>

            <p className="text-[11px] text-slate-300">
              {t.freeLine}
            </p>
          </div>
        </section>

        <section className="relative flex flex-1 flex-col items-center justify-center gap-5">
          <div className="pointer-events-none absolute -top-10 right-4 hidden h-32 w-32 rounded-full bg-pink-500/25 blur-3xl md:block" />
          <div className="pointer-events-none absolute -bottom-10 left-0 hidden h-28 w-28 rounded-full bg-sky-400/25 blur-3xl md:block" />
          <div className="pointer-events-none absolute -right-6 top-10 hidden h-16 w-16 rotate-6 rounded-3xl border border-white/10 bg-white/5 text-[10px] text-slate-100 shadow-lg backdrop-blur md:flex md:flex-col md:items-center md:justify-center md:gap-1 md:px-3 md:py-2">
            <span className="mb-1 rounded-full bg-emerald-400/15 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.18em] text-emerald-200">
              Mood streak
            </span>
            <span className="text-xl font-bold text-emerald-300 transition-transform duration-200">
              {streakCount}
            </span>
            <span className="flex h-6 w-6 items-center justify-center">
              <Lottie
                animationData={arrowAnimation}
                loop
                autoplay
                className="h-6 w-6"
              />
            </span>
          </div>

          <LottieBegin />
        </section>
      </main>

      <footer className="mx-auto mt-6 flex max-w-6xl flex-col items-center justify-between gap-3 rounded-2xl border border-white/5 bg-white/5 px-5 py-4 text-[11px] text-slate-300 shadow-[0_14px_60px_rgba(15,23,42,0.75)] backdrop-blur sm:flex-row">
        <p>© {new Date().getFullYear()} {t.footerLine}</p>
        <div className="flex flex-wrap items-center gap-3">
          <button className="underline-offset-4 hover:text-slate-100 hover:underline">
            {t.privacyPolicy}
          </button>
          <span className="h-1 w-1 rounded-full bg-slate-500" />
          <button className="underline-offset-4 hover:text-slate-100 hover:underline">
            {t.termsOfUse}
          </button>
        </div>
      </footer>
    </div>
  );
}
