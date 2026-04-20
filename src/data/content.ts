export type Difficulty = "basic" | "intermediate" | "advanced";

export interface Technique {
  index: number;
  title: string;
  difficulty: Difficulty;
  description: string;
  commonMistake: string;
  videoUrl: string;
  videoTitle: string;
}

export interface GearLink {
  label: string;
  url: string;
  variant: "primary" | "ghost" | "learn";
}

export interface Channel {
  name: string;
  url: string;
  description: string;
  subscribers: string;
  bestVideoUrl: string;
  bestVideoTitle: string;
}

export const techniques: Technique[] = [
  {
    index: 1,
    title: "Beatmatching",
    difficulty: "basic",
    description:
      "Match tempo + phase so kicks land together. Pitch fader for BPM, jog nudge for alignment. Listen for \"flamming\" in headphones — nudge until kicks merge into one hit.",
    commonMistake:
      "Relying solely on sync and never training your ear — leaves you helpless when BPM detection is wrong.",
    videoUrl: "https://www.youtube.com/watch?v=briGVH_JTQA",
    videoTitle: "How to Beatmatch (Complete Guide)",
  },
  {
    index: 2,
    title: "EQ / Frequency Swap",
    difficulty: "basic",
    description:
      "Swap low/mid/high bands between tracks. Cut bass on incoming, bring it in, then swap lows — kill bass on outgoing, restore on incoming. Mids and highs follow.",
    commonMistake:
      "Swapping all three bands simultaneously — causes muddy overlap or an empty gap mid-transition.",
    videoUrl: "https://www.youtube.com/watch?v=Dmb5GmLkbrY",
    videoTitle: "Bass Swap EQ Mixing Technique",
  },
  {
    index: 3,
    title: "Cut / Drop Swap",
    difficulty: "basic",
    description:
      "Instant switch on a downbeat — no blend, no overlap. Cue incoming to the \"1\", kill outgoing volume, slam in new track. Best for dramatic energy shifts or incompatible genres.",
    commonMistake:
      "Cutting mid-phrase instead of on the first beat of a new 8- or 16-bar phrase.",
    videoUrl: "https://www.youtube.com/watch?v=ZU7bw6y1l3Y",
    videoTitle: "Drop Swap Like a Pro",
  },
  {
    index: 4,
    title: "Looping Transitions",
    difficulty: "intermediate",
    description:
      "Loop 4-8 beats on outgoing to extend a section while bringing in the next track. Halve progressively (4→2→1→½) for a stutter build-up before the drop.",
    commonMistake:
      "Looping a section with a prominent vocal or hook — becomes annoying after 2-3 reps.",
    videoUrl: "https://www.youtube.com/watch?v=SkNPdpQQd3s",
    videoTitle: "5 Pro DJ Transitions Using Loops",
  },
  {
    index: 5,
    title: "Filter Sweeps",
    difficulty: "basic",
    description:
      "Use the filter knob to remove frequencies. Right = high-pass (thins out). Left = low-pass (muffles). Sweep outgoing to high-pass while bringing incoming clean.",
    commonMistake:
      "Moving the filter too fast — sounds like an abrupt on/off rather than a smooth sweep.",
    videoUrl: "https://www.youtube.com/watch?v=UY3uiQ3cmPs",
    videoTitle: "3 Pro DJ Filter Techniques",
  },
  {
    index: 6,
    title: "Echo / Delay Out",
    difficulty: "intermediate",
    description:
      "Engage tempo-synced echo on the outgoing track, then cut the channel — echoes decay rhythmically while the new track drops in clean. Your emergency exit tool.",
    commonMistake:
      "Setting feedback too high — echo sustains indefinitely and clashes with the incoming track.",
    videoUrl: "https://www.youtube.com/watch?v=R5xVG7cL4eA",
    videoTitle: "DJ Echo Out Transition Tutorial",
  },
  {
    index: 7,
    title: "Backspin",
    difficulty: "intermediate",
    description:
      "Spin the jog wheel backwards for a vinyl rewind sound, then drop the new track on the \"1\". Signals a clear energy reset. Great for genre switches.",
    commonMistake:
      "Backspinning too slowly (sounds weak) or not having the incoming track cued on the downbeat.",
    videoUrl: "https://www.youtube.com/watch?v=veR6e4dKFbQ",
    videoTitle: "How To Use the Backspin to Transition",
  },
  {
    index: 8,
    title: "Harmonic Mixing",
    difficulty: "intermediate",
    description:
      "Select tracks in compatible musical keys using the Camelot Wheel. Adjacent numbers = safe. Inner/outer ring switch = mood shift. Engine OS detects keys automatically.",
    commonMistake:
      "Treating key compatibility as a hard rule — a \"wrong\" key jump on a percussion-only section is fine.",
    videoUrl: "https://www.youtube.com/watch?v=gHnWc06EA10",
    videoTitle: "How to Mix in Key — Harmonic Mixing",
  },
  {
    index: 9,
    title: "Phrasing",
    difficulty: "basic",
    description:
      "All dance music = 4-beat bars in 8- or 16-bar phrases. Start your blend so both tracks' phrases align. Count: \"1-2-3-4, 2-2-3-4, 3-2-3-4, 4-2-3-4.\"",
    commonMistake:
      "Starting the incoming track mid-phrase — vocals and drops land at awkward, clashing points.",
    videoUrl: "https://www.youtube.com/watch?v=ZqGUt1U8gPo",
    videoTitle: "Beats, Bars and Phrase Mixing",
  },
  {
    index: 10,
    title: "FX-Driven Transitions",
    difficulty: "advanced",
    description:
      "Layer effects for dramatic builds. Reverb wash smears outgoing into ambient texture. Flanger adds jet-engine sweep. Engage 16 beats before transition. Combine with filter sweeps.",
    commonMistake:
      "Overusing FX so every transition sounds like a festival breakdown — save big moves for key moments.",
    videoUrl: "https://www.youtube.com/watch?v=9UhITRYgksA",
    videoTitle: "How to Use the Flanger FX",
  },
];

export const gearSpecs = [
  { label: "Decks", value: "4 (layer switching)" },
  { label: "Display", value: '7" multi-gesture touchscreen' },
  { label: "Jog Wheels", value: "6-inch, touch-sensitive" },
  { label: "Performance Pads", value: "16 per deck" },
  { label: "FX", value: "4 Sweep FX + 13 BPM FX" },
  { label: "Stems", value: "4-part separation (vocals/melody/bass/drums)" },
  { label: "Streaming", value: "Apple Music, Beatport, TIDAL, SoundCloud" },
  { label: "Outputs", value: "XLR, RCA, 1/4\" booth" },
  { label: "Connectivity", value: "Wi-Fi, Bluetooth, USB-B" },
  { label: "Weight", value: "5.8 kg / 12.8 lbs" },
];

export const gearLinks: GearLink[] = [
  {
    label: "Product Page",
    url: "https://www.denondj.com/sclive4",
    variant: "primary",
  },
  {
    label: "User Manual (PDF)",
    url: "https://www.denondj.com/sc-live-get-started",
    variant: "ghost",
  },
  {
    label: "Video Tutorials",
    url: "https://www.youtube.com/watch?v=WmPfhsTwbGo",
    variant: "learn",
  },
];

export const gearVideos = [
  {
    title: "Getting Started Overview (Official)",
    url: "https://www.youtube.com/watch?v=WmPfhsTwbGo",
  },
  {
    title: "SC Live 4 — Demo & Review",
    url: "https://www.youtube.com/watch?v=CMZn1Yn-NDo",
  },
  {
    title: "Real World Review",
    url: "https://www.youtube.com/watch?v=rdgFcBm7j-Q",
  },
];

export const channels: Channel[] = [
  {
    name: "Crossfader",
    url: "https://www.youtube.com/@wearecrossfader",
    description:
      "Structured DJ courses from beginner to advanced — the closest thing to a free online DJ school.",
    subscribers: "525K",
    bestVideoUrl: "https://www.youtube.com/watch?v=vdbcvsUKY2s",
    bestVideoTitle: "12 DJ Transitions You Must Know",
  },
  {
    name: "DJ Carlo",
    url: "https://www.youtube.com/@djcarlo",
    description:
      "Champion-level technical tips, stems workflows, and real-world gigging advice.",
    subscribers: "831K",
    bestVideoUrl: "https://www.youtube.com/watch?v=9IhXVBktMqY",
    bestVideoTitle: "From Basic to Pro DJ Transitions",
  },
  {
    name: "Digital DJ Tips",
    url: "https://www.youtube.com/@digitaldjtips",
    description:
      "Gear reviews, weekly tips livestreams, and beginner-friendly mixing concepts.",
    subscribers: "378K",
    bestVideoUrl: "https://www.youtube.com/watch?v=EU87WJVmSAI",
    bestVideoTitle: "How to Always Have a Perfect Transition",
  },
  {
    name: "DJ TechTools",
    url: "https://www.youtube.com/@djtechtools",
    description:
      "Short, focused tutorials on controller setups, MIDI mapping, and creative techniques.",
    subscribers: "331K",
    bestVideoUrl: "https://www.youtube.com/watch?v=R-tsx_hV6Ck",
    bestVideoTitle: "7 Pro DJ Transitions",
  },
  {
    name: "Club Ready DJ School",
    url: "https://www.youtube.com/@ClubReadyDJSchool",
    description:
      "Real-world club performance — reading crowds, programming sets, venue transitions.",
    subscribers: "139K",
    bestVideoUrl: "https://www.youtube.com/watch?v=ZqGUt1U8gPo",
    bestVideoTitle: "Beats, Bars and Phrase Mixing",
  },
  {
    name: "DJ LiftOFF",
    url: "https://www.youtube.com/@DJLiftOFF",
    description:
      "One technique per video — echo out, backspin, drop mix — with clear before/after demos.",
    subscribers: "39K",
    bestVideoUrl: "https://www.youtube.com/watch?v=veR6e4dKFbQ",
    bestVideoTitle: "How To Use the Backspin",
  },
  {
    name: "Laidback Luke",
    url: "https://www.youtube.com/@laidbackluke",
    description:
      "Pro-level insights from a touring headliner — mixing philosophy and set preparation.",
    subscribers: "298K",
    bestVideoUrl: "https://www.youtube.com/@laidbackluke/videos",
    bestVideoTitle: "DJ Masterclass Series",
  },
  {
    name: "ellaskins",
    url: "https://www.youtube.com/@ellaskins",
    description:
      "The OG YouTube DJ tutor — simple, no-frills beatmatching and mixing fundamentals.",
    subscribers: "300K",
    bestVideoUrl: "https://www.youtube.com/watch?v=-AI-p6y6tbY",
    bestVideoTitle: "Step by Step Beat Mixing Lesson",
  },
];

export const quickControls = [
  { control: "Channel Faders", use: "Volume blending between tracks" },
  { control: "Crossfader", use: "Quick cuts and scratching" },
  { control: "EQ Knobs (Hi/Mid/Low)", use: "Frequency swapping transitions" },
  { control: "Filter/Sweep FX Knob", use: "Filter sweeps, noise sweeps" },
  { control: "Loop Encoder", use: "Set auto-loops, halve/double" },
  { control: "Performance Pads", use: "Hot cues, loops, rolls, slicers" },
  { control: "FX Select + Engage", use: "BPM FX (echo, reverb, flanger)" },
  { control: "Jog Wheels", use: "Nudge, scratch, backspin" },
];

export const navItems = [
  { label: "Techniques", href: "#techniques" },
  { label: "Gear", href: "#gear" },
  { label: "Feed", href: "#feed" },
  { label: "Resources", href: "#resources" },
];
