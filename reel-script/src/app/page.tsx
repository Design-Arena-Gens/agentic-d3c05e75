type Voiceover = {
  speaker: string;
  text: string;
};

type Segment = {
  time: string;
  label: string;
  mood: string;
  music: string;
  visuals: string[];
  voiceovers: Voiceover[];
};

const segments: Segment[] = [
  {
    time: "0:00 – 0:08",
    label: "Intro",
    mood: "Nostalgic · Warm",
    music: "Soft sitar motif with a melancholic swell",
    visuals: [
      "Slow pan of Allahabad University drenched in amber sunrise light.",
      "Close-up of an old Hindi novel; pages rustle as the breeze flips them open.",
    ],
    voiceovers: [
      {
        speaker: "Narrator",
        text: "In the lanes of Allahabad, where love met sacrifice, lived a man — Chander.",
      },
    ],
  },
  {
    time: "0:09 – 0:18",
    label: "Love Blooms",
    mood: "Tender · Hopeful",
    music: "Light flute melody weaving through soft tanpura drones",
    visuals: [
      "Chander kneels to gather Sudha's fallen books in a sunlit corridor.",
      "Sudha's shy smile as their hands brush; dust motes shimmer around them.",
    ],
    voiceovers: [
      {
        speaker: "Sudha",
        text: "Chander… tum itne chup kyu rehte ho?",
      },
      {
        speaker: "Narrator",
        text: "He loved her — deeply, silently, purely…",
      },
    ],
  },
  {
    time: "0:19 – 0:32",
    label: "Conflict",
    mood: "Tension · Rain-soaked",
    music: "Piano chords under soft rain foley and a distant thunder roll",
    visuals: [
      "Chander writes a heartfelt letter under a flickering lamp, then hesitates.",
      "Rain streams down the hostel window; the unsent letter rests beside his heart.",
    ],
    voiceovers: [
      {
        speaker: "Chander (whisper)",
        text: "Main tumhein khona nahi chahta, Sudha…",
      },
      {
        speaker: "Narrator",
        text: "Duty bound his tongue, and love drowned in silence.",
      },
    ],
  },
  {
    time: "0:33 – 0:45",
    label: "Sacrifice",
    mood: "Bitter-sweet · Resolved",
    music: "Weighted strings with a single tanpura pulse",
    visuals: [
      "Sudha's wedding rituals blur past as Chander watches from the shadows.",
      "He folds his palms in blessing, eyes glistening yet unwavering.",
    ],
    voiceovers: [
      {
        speaker: "Narrator",
        text: "For her smile, he bartered his soul.",
      },
      {
        speaker: "Sudha (VO)",
        text: "Chander, tum ho toh sab kuchh hai…",
      },
    ],
  },
  {
    time: "0:46 – 0:55",
    label: "The God of Sins",
    mood: "Haunted · Searching",
    music: "Distant mridangam heartbeat beneath echoing vocals",
    visuals: [
      "Older Chander walks alone along the Sangam ghats at dusk.",
      "Flash of Sudha's anklets in memory; he reaches to an empty space beside him.",
    ],
    voiceovers: [
      {
        speaker: "Narrator",
        text: "Repentance crowned him: Gunahon Ka Devta — the god of sins.",
      },
      {
        speaker: "Chander",
        text: "Agar pyaar gunaah hai… toh main uska devta hoon.",
      },
    ],
  },
  {
    time: "0:56 – 1:00",
    label: "Outro",
    mood: "Ethereal · Echoing",
    music: "Hold the final chord, fade with a whispered sitar harmonic",
    visuals: [
      "The old book closes; dust rises like memories in the warm light.",
      "Frame lingers on the cover: 'Gunahon Ka Devta' as dawn turns to day.",
    ],
    voiceovers: [
      {
        speaker: "Narrator",
        text: "Some loves never speak — yet they echo forever in Allahabad's morning breeze.",
      },
    ],
  },
];

const GRAIN_TEXTURE =
  "data:image/svg+xml,%3Csvg width='160' height='160' viewBox='0 0 160 160' xmlns='http://www.w3.org/2000/svg'%3E%3Crect opacity='0.03' width='160' height='160' fill='%23ffffff'/%3E%3C/svg%3E";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-black">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,200,150,0.15),_transparent_60%),_radial-gradient(circle_at_bottom,_rgba(89,40,99,0.35),_transparent_55%)]" />
      <div
        className="pointer-events-none absolute inset-0 mix-blend-soft-light"
        style={{ backgroundImage: `url('${GRAIN_TEXTURE}')` }}
      />
      <main className="relative z-10 mx-auto flex max-w-5xl flex-col gap-16 px-6 py-20 sm:px-10 lg:px-16">
        <header className="space-y-6 text-balance">
          <p className="text-sm uppercase tracking-[0.4em] text-amber-200/80">
            Cinematic · Emotional · Slow Storytelling
          </p>
          <h1 className="text-4xl font-semibold leading-tight text-zinc-50 sm:text-5xl">
            &ldquo;Gunahon Ka Devta&rdquo; — One-Minute Reel Script
          </h1>
          <p className="max-w-3xl text-lg text-zinc-300 sm:text-xl">
            A YouTube Shorts / Instagram Reels blueprint capturing Chander and Sudha&apos;s bittersweet story in sixty seconds. Designed for languid pacing, evocative visuals, and immersive voiceover cues.
          </p>
          <div className="flex flex-wrap gap-3 text-xs font-medium text-zinc-300">
            <span className="rounded-full border border-amber-200/40 px-4 py-1 uppercase tracking-widest">
              Duration · 0:00 to 1:00
            </span>
            <span className="rounded-full border border-amber-200/40 px-4 py-1 uppercase tracking-widest">
              Format · Shorts / Reels
            </span>
            <span className="rounded-full border border-amber-200/40 px-4 py-1 uppercase tracking-widest">
              Audio · Sitar · Flute · Strings
            </span>
          </div>
        </header>

        <section className="space-y-10">
          {segments.map((segment) => (
            <article
              key={segment.label}
              className="relative overflow-hidden rounded-3xl border border-white/5 bg-white/5 backdrop-blur-xl transition duration-300 hover:border-amber-200/60 hover:bg-white/10"
            >
              <div className="absolute right-8 top-8 hidden h-16 w-16 rounded-full border border-amber-100/30 bg-amber-200/10 blur-2xl sm:block" />
              <div className="relative grid gap-8 p-8 sm:p-10 lg:grid-cols-[200px_1fr] lg:gap-10">
                <header className="space-y-4">
                  <span className="inline-flex rounded-full border border-amber-200/50 bg-amber-200/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-amber-100">
                    {segment.time}
                  </span>
                  <div>
                    <h2 className="text-2xl font-semibold text-zinc-50">
                      {segment.label}
                    </h2>
                    <p className="mt-2 text-sm font-medium text-amber-200/80">
                      {segment.mood}
                    </p>
                  </div>
                  <p className="text-sm text-zinc-300">
                    <strong className="font-semibold text-zinc-100">Music Cue:</strong> {segment.music}
                  </p>
                </header>

                <div className="grid gap-8 md:grid-cols-2">
                  <div className="space-y-4">
                    <h3 className="text-xs uppercase tracking-[0.35em] text-amber-200/80">
                      Visual Palette
                    </h3>
                    <ul className="space-y-3 text-sm text-zinc-200">
                      {segment.visuals.map((visual) => (
                        <li key={visual} className="flex items-start gap-3">
                          <span className="mt-1 inline-flex h-2.5 w-2.5 flex-none rounded-full bg-amber-200" />
                          <span>{visual}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-xs uppercase tracking-[0.35em] text-amber-200/80">
                      Voiceover & Dialogue
                    </h3>
                    <ul className="space-y-3 text-sm text-zinc-200">
                      {segment.voiceovers.map((line, index) => (
                        <li key={`${segment.label}-${index}`} className="rounded-2xl border border-white/5 bg-white/5 px-4 py-3">
                          <span className="block text-xs font-semibold uppercase tracking-[0.3em] text-amber-100">
                            {line.speaker}
                          </span>
                          <p className="mt-1 text-[0.95rem] text-zinc-100">“{line.text}”</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </section>

        <footer className="space-y-4 border-t border-white/10 pt-10 text-sm text-zinc-400">
          <p>
            Pace each card over ~10 seconds, letting transitions linger on breath and rain. Allow the instrumentation to swell and release with every emotional turn.
          </p>
          <p className="text-zinc-300">
            Final beat: hold on the closed book for a full two-count before cutting to black.
          </p>
        </footer>
      </main>
    </div>
  );
}
