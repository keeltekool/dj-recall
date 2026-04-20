"use client";

import Image from "next/image";
import { FadeIn } from "@/components/FadeIn";
import { ThemeToggle } from "@/components/ThemeToggle";
import {
  techniques,
  gearSpecs,
  gearLinks,
  gearVideos,
  channels,
  quickControls,
  navItems,
  type Difficulty,
} from "@/data/content";

/* ── Helpers ── */

function difficultyColor(d: Difficulty) {
  return `var(--diff-${d})`;
}

function DifficultyPill({ difficulty }: { difficulty: Difficulty }) {
  return (
    <span
      className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full uppercase tracking-[0.12em] border"
      style={{
        fontFamily: "var(--font-mono)",
        fontSize: "var(--fs-xs)",
        color: difficultyColor(difficulty),
        borderColor: `color-mix(in oklab, ${difficultyColor(difficulty)} 40%, transparent)`,
      }}
    >
      <span
        className="w-1.5 h-1.5 rounded-full"
        style={{ background: "currentColor" }}
      />
      {difficulty}
    </span>
  );
}

/* ── Section Header ── */

function SectionHeader({
  eyebrow,
  title,
}: {
  eyebrow: string;
  title: string;
}) {
  return (
    <div className="mb-8">
      <p
        className="uppercase tracking-[0.2em] mb-4"
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "var(--fs-xs)",
          color: "var(--fg-muted)",
        }}
      >
        {eyebrow}
      </p>
      <h2
        className="uppercase underline decoration-2 underline-offset-8"
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "var(--fs-2xl)",
          letterSpacing: "0.1em",
          lineHeight: "var(--leading-tight)",
          textDecorationColor: "var(--accent)",
        }}
      >
        {title}
      </h2>
    </div>
  );
}

/* ── Button ── */

function Btn({
  href,
  variant = "ghost",
  children,
}: {
  href: string;
  variant?: "primary" | "ghost" | "learn";
  children: React.ReactNode;
}) {
  const base =
    "inline-flex items-center gap-2 px-5 py-3 uppercase tracking-[0.14em] transition-all duration-[220ms]";

  const styles: Record<string, React.CSSProperties> = {
    primary: {
      fontFamily: "var(--font-display)",
      fontSize: "var(--fs-sm)",
      background: "var(--accent)",
      color: "var(--accent-fg)",
      borderRadius: "var(--radius-sm)",
    },
    ghost: {
      fontFamily: "var(--font-display)",
      fontSize: "var(--fs-sm)",
      border: "1px solid var(--border-strong)",
      color: "var(--fg)",
      borderRadius: "var(--radius-sm)",
    },
    learn: {
      fontFamily: "var(--font-display)",
      fontSize: "var(--fs-sm)",
      background: "var(--learn)",
      color: "#0a0a0a",
      borderRadius: "var(--radius-sm)",
    },
  };

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${base} hover:-translate-y-0.5`}
      style={styles[variant]}
    >
      {children}
      <span aria-hidden>→</span>
    </a>
  );
}

/* ══════════════════════════════════════════════
   PAGE
   ══════════════════════════════════════════════ */

export default function Home() {
  return (
    <>
      {/* ── TOPBAR ── */}
      <header
        className="sticky top-0 z-50 border-b backdrop-blur-md"
        style={{
          background: "color-mix(in oklab, var(--bg) 85%, transparent)",
          borderColor: "var(--border)",
        }}
      >
        <div
          className="mx-auto flex items-center justify-between"
          style={{
            maxWidth: "var(--max-w)",
            padding: "14px 24px",
          }}
        >
          <span
            className="uppercase tracking-[0.16em]"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "var(--fs-lg)",
            }}
          >
            DJ Recall<span style={{ color: "var(--accent)" }}>.</span>
          </span>

          <nav
            className="hidden md:flex gap-5"
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "var(--fs-xs)",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "var(--fg-muted)",
            }}
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="transition-colors duration-[140ms] hover:text-[var(--accent)]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <ThemeToggle />
        </div>
      </header>

      <main>
        {/* ── SECTION 1: HERO ── */}
        <section
          className="border-b"
          style={{
            borderColor: "var(--border)",
            padding: "var(--space-9) 24px var(--space-8)",
          }}
        >
          <div className="mx-auto" style={{ maxWidth: "var(--max-w)" }}>
            <FadeIn>
              <p
                className="uppercase tracking-[0.2em] mb-6"
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "var(--fs-xs)",
                  color: "var(--accent)",
                }}
              >
                Personal Learning Hub
              </p>
              <h1
                className="uppercase mb-4"
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(64px, 12vw, 180px)",
                  lineHeight: "0.88",
                  letterSpacing: "0.02em",
                }}
              >
                DJ Recall
              </h1>
              <p
                className="uppercase"
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(20px, 3vw, 32px)",
                  color: "var(--fg-muted)",
                  letterSpacing: "0.06em",
                }}
              >
                Refresh your transitions. Get gig-ready.
              </p>
            </FadeIn>

            <FadeIn delay={200}>
              <div
                className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-12 pt-8 border-t"
                style={{ borderColor: "var(--border)" }}
              >
                {[
                  { label: "Techniques", value: "10" },
                  { label: "Controller", value: "SC Live 4" },
                  { label: "Level", value: "Refresher" },
                ].map((item) => (
                  <div key={item.label}>
                    <p
                      className="uppercase tracking-[0.2em]"
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "var(--fs-xs)",
                        color: "var(--fg-muted)",
                      }}
                    >
                      {item.label}
                    </p>
                    <p
                      className="uppercase tracking-[0.08em] mt-1"
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "var(--fs-xl)",
                      }}
                    >
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>
        </section>

        {/* ── SECTION 2: TECHNIQUES ── */}
        <section
          id="techniques"
          className="border-b"
          style={{
            borderColor: "var(--border)",
            padding: "var(--space-7) 24px",
          }}
        >
          <div className="mx-auto" style={{ maxWidth: "var(--max-w)" }}>
            <FadeIn>
              <SectionHeader
                eyebrow="Core Skills"
                title="Transition Techniques"
              />
            </FadeIn>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {techniques.map((t, i) => (
                <FadeIn key={t.index} delay={i * 60}>
                  <div
                    className="flex flex-col gap-3 p-5 border rounded-[var(--radius-md)] transition-all duration-[220ms] hover:-translate-y-1 h-full"
                    style={{
                      background: "var(--bg-elev)",
                      borderColor: "var(--border)",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = "var(--bg-subtle)";
                      e.currentTarget.style.borderColor =
                        "var(--border-strong)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = "var(--bg-elev)";
                      e.currentTarget.style.borderColor = "var(--border)";
                    }}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p
                          className="uppercase tracking-[0.2em]"
                          style={{
                            fontFamily: "var(--font-mono)",
                            fontSize: "11px",
                            color: "var(--fg-muted)",
                          }}
                        >
                          {String(t.index).padStart(2, "0")}
                        </p>
                        <h3
                          className="uppercase tracking-[0.06em] mt-1"
                          style={{
                            fontFamily: "var(--font-display)",
                            fontSize: "var(--fs-xl)",
                            lineHeight: "1",
                          }}
                        >
                          {t.title}
                        </h3>
                      </div>
                      <DifficultyPill difficulty={t.difficulty} />
                    </div>

                    <p
                      className="flex-1"
                      style={{
                        fontSize: "var(--fs-sm)",
                        color: "var(--fg-muted)",
                        lineHeight: "var(--leading-body)",
                      }}
                    >
                      {t.description}
                    </p>

                    <p
                      className="italic"
                      style={{
                        fontSize: "var(--fs-xs)",
                        color: "var(--fg-muted)",
                        opacity: 0.8,
                      }}
                    >
                      ⚠ {t.commonMistake}
                    </p>

                    <div
                      className="pt-2 mt-auto border-t border-dashed"
                      style={{ borderColor: "var(--border)" }}
                    >
                      <a
                        href={t.videoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="uppercase tracking-[0.12em] transition-all duration-[140ms] hover:underline hover:underline-offset-4"
                        style={{
                          fontFamily: "var(--font-mono)",
                          fontSize: "var(--fs-xs)",
                          color: "var(--accent)",
                        }}
                      >
                        ▶ Watch Tutorial
                      </a>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* ── SECTION 3: GEAR ── */}
        <section
          id="gear"
          className="border-b"
          style={{
            borderColor: "var(--border)",
            padding: "var(--space-7) 24px",
          }}
        >
          <div className="mx-auto" style={{ maxWidth: "var(--max-w)" }}>
            <FadeIn>
              <SectionHeader
                eyebrow="Your Controller"
                title="Denon DJ SC Live 4"
              />
            </FadeIn>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Specs */}
              <FadeIn delay={100}>
                <div
                  className="border rounded-[var(--radius-md)] overflow-hidden"
                  style={{
                    background: "var(--bg-elev)",
                    borderColor: "var(--border)",
                  }}
                >
                  <div className="aspect-[4/3] relative bg-black/5 dark:bg-white/5">
                    <Image
                      src="/sc-live-4.png"
                      alt="Denon DJ SC Live 4 Controller"
                      fill
                      className="object-contain p-4"
                      sizes="(max-width: 768px) 100vw, 50vw"
                      priority
                    />
                  </div>
                  <div className="p-5">
                    <h3
                      className="uppercase tracking-[0.06em] mb-1"
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "clamp(32px, 5vw, 48px)",
                        lineHeight: "var(--leading-tight)",
                      }}
                    >
                      Standalone DJ System
                    </h3>
                    <p
                      style={{
                        fontSize: "var(--fs-sm)",
                        color: "var(--fg-muted)",
                      }}
                    >
                      4-channel, 7&quot; touchscreen, Engine DJ OS. No laptop
                      required — Wi-Fi streaming, built-in speakers, stem
                      separation.
                    </p>
                  </div>
                </div>
              </FadeIn>

              {/* Specs table + links */}
              <FadeIn delay={200}>
                <div className="flex flex-col gap-6">
                  <div
                    className="border rounded-[var(--radius-md)] overflow-hidden"
                    style={{
                      background: "var(--bg-elev)",
                      borderColor: "var(--border)",
                    }}
                  >
                    {gearSpecs.map((spec, i) => (
                      <div
                        key={spec.label}
                        className="flex justify-between px-4 py-3"
                        style={{
                          borderTop:
                            i > 0 ? "1px solid var(--border)" : undefined,
                        }}
                      >
                        <span
                          className="uppercase tracking-[0.12em]"
                          style={{
                            fontFamily: "var(--font-mono)",
                            fontSize: "var(--fs-xs)",
                            color: "var(--fg-muted)",
                          }}
                        >
                          {spec.label}
                        </span>
                        <span
                          style={{
                            fontSize: "var(--fs-sm)",
                            textAlign: "right",
                          }}
                        >
                          {spec.value}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-3">
                    {gearLinks.map((link) => (
                      <Btn
                        key={link.label}
                        href={link.url}
                        variant={link.variant}
                      >
                        {link.label}
                      </Btn>
                    ))}
                  </div>

                  {/* Gear videos */}
                  <div>
                    <p
                      className="uppercase tracking-[0.14em] mb-3"
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "var(--fs-xs)",
                        color: "var(--fg-muted)",
                      }}
                    >
                      Video Tutorials
                    </p>
                    <div className="flex flex-col gap-2">
                      {gearVideos.map((v) => (
                        <a
                          key={v.url}
                          href={v.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 transition-colors duration-[140ms] hover:text-[var(--accent)]"
                          style={{
                            fontSize: "var(--fs-sm)",
                            color: "var(--fg-muted)",
                          }}
                        >
                          <span style={{ color: "var(--accent)" }}>▶</span>
                          {v.title}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </FadeIn>
            </div>

            {/* Quick Controls Reference */}
            <FadeIn delay={300}>
              <div className="mt-8">
                <p
                  className="uppercase tracking-[0.14em] mb-4"
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "var(--fs-xs)",
                    color: "var(--fg-muted)",
                  }}
                >
                  Quick Controls Cheat Sheet
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {quickControls.map((c) => (
                    <div
                      key={c.control}
                      className="p-3 border rounded-[var(--radius-sm)]"
                      style={{
                        background: "var(--bg-elev)",
                        borderColor: "var(--border)",
                      }}
                    >
                      <p
                        className="uppercase tracking-[0.08em]"
                        style={{
                          fontFamily: "var(--font-display)",
                          fontSize: "var(--fs-sm)",
                        }}
                      >
                        {c.control}
                      </p>
                      <p
                        style={{
                          fontSize: "var(--fs-xs)",
                          color: "var(--fg-muted)",
                          marginTop: "2px",
                        }}
                      >
                        {c.use}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>
          </div>
        </section>

        {/* ── SECTION 4: TUTORIAL FEED (IFRAME) ── */}
        <section
          id="feed"
          className="border-b"
          style={{
            borderColor: "var(--border)",
            padding: "var(--space-7) 24px",
          }}
        >
          <div className="mx-auto" style={{ maxWidth: "var(--max-w)" }}>
            <FadeIn>
              <SectionHeader
                eyebrow="Live Feed"
                title="Latest DJ Tutorials"
              />
            </FadeIn>

            <FadeIn delay={100}>
              <div
                className="relative overflow-hidden flex items-center justify-center"
                style={{
                  border: "1px solid var(--border)",
                  background: "var(--bg-elev)",
                  borderRadius: "var(--radius-lg)",
                  height: "600px",
                }}
              >
                {/* Iframe Label */}
                <span
                  className="absolute top-3 left-3 uppercase tracking-[0.16em] px-2 py-1 rounded-full border z-10"
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "11px",
                    color: "var(--fg-muted)",
                    borderColor: "var(--border)",
                    background: "var(--bg)",
                  }}
                >
                  FeedBoard Pro
                </span>

                <iframe
                  src="https://feedboard-pro.vercel.app/embed/youtube/dj-techniques?theme=dark"
                  width="100%"
                  height="600"
                  frameBorder="0"
                  className="absolute inset-0 w-full h-full"
                  title="DJ Techniques YouTube Feed"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                />
              </div>
            </FadeIn>
          </div>
        </section>

        {/* ── SECTION 5: RESOURCES ── */}
        <section
          id="resources"
          style={{
            padding: "var(--space-7) 24px var(--space-9)",
          }}
        >
          <div className="mx-auto" style={{ maxWidth: "var(--max-w)" }}>
            <FadeIn>
              <SectionHeader
                eyebrow="Learn More"
                title="YouTube Channels & Resources"
              />
            </FadeIn>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {channels.map((ch, i) => (
                <FadeIn key={ch.name} delay={i * 60}>
                  <div
                    className="p-5 border rounded-[var(--radius-md)] transition-all duration-[220ms] hover:-translate-y-1"
                    style={{
                      background: "var(--bg-elev)",
                      borderColor: "var(--border)",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = "var(--bg-subtle)";
                      e.currentTarget.style.borderColor =
                        "var(--border-strong)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = "var(--bg-elev)";
                      e.currentTarget.style.borderColor = "var(--border)";
                    }}
                  >
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <a
                        href={ch.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="uppercase tracking-[0.06em] hover:text-[var(--accent)] transition-colors duration-[140ms]"
                        style={{
                          fontFamily: "var(--font-display)",
                          fontSize: "var(--fs-xl)",
                          lineHeight: "1",
                        }}
                      >
                        {ch.name}
                      </a>
                      <span
                        className="uppercase tracking-[0.12em] shrink-0"
                        style={{
                          fontFamily: "var(--font-mono)",
                          fontSize: "11px",
                          color: "var(--fg-muted)",
                        }}
                      >
                        {ch.subscribers}
                      </span>
                    </div>
                    <p
                      className="mb-3"
                      style={{
                        fontSize: "var(--fs-sm)",
                        color: "var(--fg-muted)",
                        lineHeight: "var(--leading-body)",
                      }}
                    >
                      {ch.description}
                    </p>
                    <a
                      href={ch.bestVideoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="uppercase tracking-[0.12em] transition-all duration-[140ms] hover:underline hover:underline-offset-4"
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "var(--fs-xs)",
                        color: "var(--accent)",
                      }}
                    >
                      ▶ {ch.bestVideoTitle}
                    </a>
                  </div>
                </FadeIn>
              ))}
            </div>

            {/* Extra links */}
            <FadeIn delay={400}>
              <div
                className="mt-8 pt-8 border-t flex flex-wrap gap-4"
                style={{ borderColor: "var(--border)" }}
              >
                <Btn href="https://www.denondj.com/sclive4" variant="ghost">
                  Denon DJ Official
                </Btn>
                <Btn
                  href="https://dj-portfolio-omega.vercel.app"
                  variant="ghost"
                >
                  DJ Portfolio
                </Btn>
              </div>
            </FadeIn>
          </div>
        </section>
      </main>

      {/* ── FOOTER ── */}
      <footer
        className="border-t py-8 text-center"
        style={{
          borderColor: "var(--border)",
          fontFamily: "var(--font-mono)",
          fontSize: "var(--fs-xs)",
          color: "var(--fg-muted)",
          letterSpacing: "0.14em",
          textTransform: "uppercase",
        }}
      >
        DJ Recall — Personal Learning Hub
      </footer>
    </>
  );
}
