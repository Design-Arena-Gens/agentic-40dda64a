import type { CSSProperties } from "react";

type Scene = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  details: string[];
  image: string;
  accent: string;
  mood: string;
};

const scenes: Scene[] = [
  {
    id: "bed",
    title: "Linen Ritual",
    subtitle: "Hands smoothing crisp sheets, soft textures in frame.",
    description:
      "Start with a serene slow-motion glide over a freshly made bed. Focus on fabric movement, fingers tucking corners, light brushing across pastel linens.",
    details: [
      "Macro focus on woven cotton and gentle creases.",
      "Subtle lens flare grazing the duvet edge.",
      "Movement stays fluid and airy, 30% slow-motion.",
    ],
    image:
      "https://images.unsplash.com/photo-1493662453157-662e45373d88?auto=format&fit=crop&w=1600&q=80",
    accent: "#f2dfd2",
    mood: "Soft morning blush • 4K • 60fps → 24fps slow cut",
  },
  {
    id: "coffee",
    title: "Sunlit Brew",
    subtitle:
      "Golden hour beams through the window; steam curling over a warm cup.",
    description:
      "Transition to sunlight kissing a handmade ceramic mug. Capture the steam curl in macro, emphasizing warmth and depth with shallow depth-of-field.",
    details: [
      "Backlight the cup for glowing rim highlights.",
      "Use handheld micro-dolly drift to follow rising steam.",
      "Add soft bokeh particles for dreamy lift.",
    ],
    image:
      "https://images.unsplash.com/photo-1523942839745-7848c839b661?auto=format&fit=crop&w=1600&q=80",
    accent: "#f8e7c6",
    mood: "Golden honey tones • Soft jazz ambience",
  },
  {
    id: "bathroom",
    title: "Glass & Glow",
    subtitle:
      "Clean vanity styling with glass bottles, diffused reflections, airy whites.",
    description:
      "Drift the camera across a curated bathroom scene. Let glass bottles catch the light and bloom softly, highlighting the minimal aesthetic.",
    details: [
      "Wipe motion revealing curated skincare lineup.",
      "Mist spray catching light, sparkling micro droplets.",
      "Keep palette ivory, champagne, and eucalyptus greens.",
    ],
    image:
      "https://images.unsplash.com/photo-1612810806695-30ba0d4d296b?auto=format&fit=crop&w=1600&q=80",
    accent: "#e5f0f0",
    mood: "Clean minimal spa • Diffused whites",
  },
  {
    id: "face",
    title: "Cold Water Wake",
    subtitle:
      "Girl splashes cool water, droplets shimmering, sunlit window flare.",
    description:
      "Slow the moment hands meet water. Let droplets suspend mid-air, glistening against soft sunlight and pastel bathroom tiles.",
    details: [
      "High-speed capture blended to smooth 50% playback.",
      "Track droplets with gentle parallax as camera pulls back.",
      "Add prismatic flare for dreamy highlight hits.",
    ],
    image:
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1600&q=80",
    accent: "#e6edf7",
    mood: "Crystal aqua • Fresh awakening",
  },
  {
    id: "breakfast",
    title: "Breakfast Reverie",
    subtitle:
      "Top-down composition: milk pouring, fruit slicing, airy counter styling.",
    description:
      "Close with a stylized breakfast tableau. Showcase pastel ceramics, slow pour of milk, and jewel-toned fruits arranged artfully.",
    details: [
      "Overhead camera locked on tripod for calm symmetry.",
      "60fps pour slowed for silky stream highlights.",
      "Add subtle grain + vignette for filmic finish.",
    ],
    image:
      "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=1600&q=80",
    accent: "#f4d9d7",
    mood: "Muted pastels • Gentle acoustic brunch",
  },
];

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top,#fdf7f0,#f5f0ff_45%,#f0f4f7_85%)] pb-32 text-slate-900">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/40 via-transparent to-white/70" />
      <div className="relative mx-auto flex max-w-6xl flex-col gap-24 px-6 pt-24 md:px-10 lg:px-16">
        <header className="relative isolate flex flex-col gap-8 rounded-[3rem] border border-white/60 bg-white/60 p-10 shadow-[0_40px_120px_-45px_rgba(135,119,202,0.45)] backdrop-blur-xl md:p-16">
          <div className="pointer-events-none absolute inset-y-0 left-[-10%] hidden w-[45%] rotate-[-8deg] rounded-3xl bg-[radial-gradient(circle_at_top,#ffe2d4,#fde4ff_55%,#ffffff00)] opacity-80 blur-3xl lg:block" />
          <p className="text-xs uppercase tracking-[0.35em] text-slate-500">
            Calm Morning Storyboard
          </p>
          <h1 className="max-w-3xl text-balance text-4xl font-semibold leading-tight text-slate-900 md:text-5xl lg:text-6xl">
            Slow, cinematic sunrise ritual in pastel light and dreamy motion.
          </h1>
          <p className="max-w-2xl text-pretty text-lg leading-relaxed text-slate-600 md:text-xl">
            Use this structured sequence to capture a soft-girl Instagram reel.
            Each vignette leans into diffused glow, slow-motion texture, and an
            intimate lifestyle lens.
          </p>
          <div className="flex flex-col gap-4 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/70 text-base font-medium shadow-sm">
                4K
              </span>
              <div className="space-y-1">
                <p className="font-medium uppercase tracking-[0.25em]">
                  Shoot Specs
                </p>
                <p className="text-xs uppercase tracking-[0.35em] text-slate-400">
                  50mm • f/1.8 • 60fps → 24fps
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-full border border-white/60 bg-white/60 px-5 py-2.5 backdrop-blur-sm">
              <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-slate-400" />
              <span className="text-xs uppercase tracking-[0.3em] text-slate-500">
                Calm morning music mood · 72 bpm
              </span>
            </div>
          </div>
          <div className="flex flex-col gap-3 rounded-3xl border border-white/40 bg-white/60 p-5 shadow-inner backdrop-blur">
            <p className="text-sm uppercase tracking-[0.4em] text-slate-500">
              Ambient Track
            </p>
            <p className="text-pretty text-slate-600">
              Layer gentle keys, vinyl crackle, and whispered textures beneath
              your visuals. This loop keeps the pace calm and dreamy.
            </p>
            <audio
              controls
              preload="none"
              className="w-full rounded-full bg-white/70 p-2 shadow-sm backdrop-blur"
              controlsList="nodownload"
            >
              <source
                src="https://cdn.pixabay.com/download/audio/2022/10/04/audio_d9e4b05b4d.mp3?filename=soft-morning-ambient-12239.mp3"
                type="audio/mpeg"
              />
            </audio>
          </div>
        </header>

        <div className="flex flex-col gap-20">
          {scenes.map((scene, index) => {
            const reverse = index % 2 === 1;
            return (
              <section
                key={scene.id}
                className="relative grid gap-12 lg:grid-cols-2 lg:items-center"
                id={scene.id}
              >
                <div
                  className={`scene-visual group relative isolate overflow-hidden rounded-[2.5rem] border border-white/50 bg-white/50 shadow-[0_35px_120px_-60px_rgba(68,92,125,0.5)] backdrop-blur-2xl ${
                    reverse ? "lg:order-2" : ""
                  }`}
                  style={
                    {
                      "--scene-accent": scene.accent,
                      "--scene-image": `url(${scene.image})`,
                    } as CSSProperties
                  }
                >
                  <div className="relative aspect-[4/5] w-full overflow-hidden md:aspect-[5/4]">
                    <span className="scene-media" />
                    <span className="scene-flare" />
                    <span className="scene-grain" />
                    <div className="pointer-events-none absolute bottom-6 left-6 flex items-center gap-3 rounded-full bg-white/70 px-5 py-2 text-xs font-medium uppercase tracking-[0.35em] text-slate-500">
                      <span className="h-2.5 w-2.5 rounded-full bg-slate-400/80" />
                      {scene.mood}
                    </div>
                  </div>
                </div>

                <div
                  className={`space-y-6 rounded-[2.25rem] border border-white/60 bg-white/60 p-10 shadow-[0_30px_80px_-60px_rgba(18,28,68,0.58)] backdrop-blur-xl ${
                    reverse ? "lg:order-1" : ""
                  }`}
                >
                  <p className="text-xs uppercase tracking-[0.45em] text-slate-400">
                    Scene {index + 1}
                  </p>
                  <h2 className="text-balance text-3xl font-semibold text-slate-900 md:text-4xl">
                    {scene.title}
                  </h2>
                  <p className="text-base text-pretty leading-relaxed text-slate-600">
                    {scene.subtitle}
                  </p>
                  <p className="text-pretty text-base leading-relaxed text-slate-500">
                    {scene.description}
                  </p>
                  <ul className="space-y-3 text-sm text-slate-500">
                    {scene.details.map((detail) => (
                      <li
                        key={detail}
                        className="flex items-start gap-3 rounded-3xl border border-white/60 bg-white/60 px-5 py-3 leading-relaxed"
                      >
                        <span className="mt-1 inline-flex h-2.5 w-2.5 flex-none rounded-full bg-slate-300" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
            );
          })}
        </div>

        <footer className="flex flex-col gap-6 rounded-[2.5rem] border border-white/60 bg-white/60 p-10 text-sm uppercase tracking-[0.3em] text-slate-500 backdrop-blur-2xl md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <span className="h-3 w-3 rounded-full bg-slate-300" />
            Calm transitions every 1.8s · Fade + bloom overlays
          </div>
          <div className="flex items-center gap-4">
            <span className="h-3 w-3 rounded-full bg-slate-300" />
            Color grade: pastel film LUT · lift shadows to +10
          </div>
        </footer>
      </div>
    </main>
  );
}
