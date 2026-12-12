import { Player } from "@remotion/player";
import { AbsoluteFill, Html5Audio } from "remotion";
import { FONT } from "./engine/fonts";
import { Film, FILM, FILM_FRAMES } from "./film/Film";

const PreviewFilm = () => (
  <AbsoluteFill>
    <Film />
    <Html5Audio src="./narration-preview.wav" />
  </AbsoluteFill>
);

const REPO = "https://github.com/gdboy8777-source/momena-flood-remotion-film";

export default function App() {
  return (
    <div className="min-h-screen" style={{ background: "#120d1c", color: "#fbf3e4", fontFamily: `${FONT}, system-ui, sans-serif` }}>
      <header className="max-w-6xl mx-auto px-6 pt-10 pb-6">
        <p className="text-sm tracking-widest" style={{ color: "#e3a83b" }}>REMOTION · REACT · SVG — ২ডি অ্যানিমেশন</p>
        <h1 className="text-3xl md:text-5xl font-bold mt-2">যে বিধবাকে ধানচোর বলছিলাম</h1>
        <p className="mt-2 opacity-80">বন্যার রাইতে তার দেখানো পথেই বাঁচল এগারোজন মানুষ — {Math.round(FILM_FRAMES / 30 / 60 * 10) / 10} মিনিট · 1920×1080 · 30fps</p>
      </header>
      <main className="max-w-6xl mx-auto px-6 pb-16">
        <div className="rounded-2xl overflow-hidden" style={{ border: "4px solid #2b1d33", boxShadow: "0 12px 0 #2b1d33" }}>
          <Player component={PreviewFilm} durationInFrames={FILM_FRAMES} fps={30} compositionWidth={1920} compositionHeight={1080} controls style={{ width: "100%" }} acknowledgeRemotionLicense />
        </div>
        <p className="mt-3 text-sm opacity-70">প্রিভিউতে মূল narration শোনা যাবে। পূর্ণ রেন্ডারে পরিবেশের শব্দ ও ব্যাকগ্রাউন্ড মিউজিক যোগ হয়। দৃশ্য ও সংলাপের সময় আনুমানিক; চূড়ান্ত lip-sync যাচাই প্রয়োজন।</p>
        <div className="grid md:grid-cols-3 gap-4 mt-8">
          <a href={REPO} className="rounded-xl p-5 block" style={{ background: "#2b1d33", border: "2px solid #e3a83b" }}>
            <b>GitHub রিপোজিটরি</b>
            <div className="text-sm opacity-70 mt-1">সব সোর্স কোড, স্টোরিবোর্ড, ওয়ার্কফ্লো</div>
          </a>
          <a href={REPO + "/releases/tag/final-render"} className="rounded-xl p-5 block" style={{ background: "#2b1d33", border: "2px solid #2f7f7a" }}>
            <b>ফাইনাল ভিডিও ডাউনলোড</b>
            <div className="text-sm opacity-70 mt-1">Release: Momena_Flood_Final.mp4</div>
          </a>
          <a href={REPO + "/actions"} className="rounded-xl p-5 block" style={{ background: "#2b1d33", border: "2px solid #d9503f" }}>
            <b>রেন্ডার পাইপলাইন</b>
            <div className="text-sm opacity-70 mt-1">GitHub Actions — ২৬টি অংশে সমান্তরাল রেন্ডার</div>
          </a>
        </div>
        <h2 className="text-xl font-bold mt-10 mb-3">দৃশ্য-তালিকা ({FILM.clips.length}টি শট-গ্রুপ, অডিওর সাথে সময়-মেলানো)</h2>
        <ol className="grid md:grid-cols-2 gap-2 text-sm">
          {FILM.clips.map((c) => (
            <li key={c.key} className="rounded-lg px-3 py-2" style={{ background: "#1d1530" }}>
              <span style={{ color: "#e3a83b" }}>{new Date(c.start / 30 * 1000).toISOString().substring(14, 19)}</span> · {c.def.id} <span className="opacity-60">({c.def.scene})</span>
            </li>
          ))}
        </ol>
      </main>
    </div>
  );
}
