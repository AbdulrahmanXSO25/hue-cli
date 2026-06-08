import { Link } from "react-router-dom";
import useResponsive from "../hooks/useResponsive";

const features = [
  {
    title: "30 Curated Palettes",
    desc: "From brutalism to luxury, SaaS to kawaii. Every palette is hand-tuned, not algorithm-generated.",
    icon: "🎨",
  },
  {
    title: "Live Preview",
    desc: "See every palette rendered as a real UI — nav bars, buttons, cards, inputs. No guesswork.",
    icon: "⚡",
  },
  {
    title: "AI-Ready Exports",
    desc: "Copy a complete prompt block. Paste it into any AI. Get back components that match your palette perfectly.",
    icon: "🤖",
  },
  {
    title: "CSS Design Tokens",
    desc: "Every palette exports as CSS custom properties. Drop them into your project and ship.",
    icon: "◆",
  },
  {
    title: "Typography Paired",
    desc: "Display + body font pairs chosen for each mood. Google Fonts links included.",
    icon: "Aa",
  },
  {
    title: "Zero Lock-in",
    desc: "No npm package. No account. No API. Copy what you need and go build.",
    icon: "→",
  },
];

const featuredPalettes = [
  { id: "void", name: "VOID", tagline: "Dark Futuristic", bg: "#020408", accent: "#00f5d4" },
  { id: "pure", name: "PURE", tagline: "Refined Simplicity", bg: "#fbfbfd", accent: "#0071e3", text: "#1d1d1f" },
  { id: "terminal", name: "ROOT", tagline: "Hacker Terminal", bg: "#000000", accent: "#00ff41" },
  { id: "aurum", name: "AURUM", tagline: "Dark Luxury", bg: "#0c0b0a", accent: "#c9a84c" },
  { id: "doux", name: "DOUX", tagline: "Soft Kawaii", bg: "#fff8ff", accent: "#e879f9", text: "#3d1a4c" },
  { id: "fjord", name: "FJORD", tagline: "Nordic Minimal", bg: "#f2f4f0", accent: "#2d5a3d", text: "#1c2b1e" },
];

export default function Landing() {
  const { mobile } = useResponsive();
  return (
    <main style={{ minHeight: "100vh" }}>
      {/* ── HERO ── */}
      <section
        data-landing-section
        style={{
          padding: mobile ? "48px 16px 40px" : "80px 24px 64px",
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Background glow */}
        <div
          style={{
            position: "absolute",
            top: "20%",
            left: "50%",
            transform: "translateX(-50%)",
            width: mobile ? 300 : 600,
            height: mobile ? 300 : 600,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(0,245,212,0.06) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />

        <div style={{ position: "relative", maxWidth: 720, margin: "0 auto" }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              background: "rgba(0,245,212,0.08)",
              border: "1px solid rgba(0,245,212,0.2)",
              borderRadius: 100,
              padding: "4px 16px 4px 4px",
              marginBottom: 32,
              fontFamily: "'Share Tech Mono', monospace",
              fontSize: 11,
              color: "#00f5d4",
            }}
          >
            <span
              style={{
                background: "#00f5d4",
                color: "#020408",
                borderRadius: 100,
                padding: "2px 8px",
                fontWeight: 700,
                fontSize: 10,
              }}
            >
              v1.0
            </span>
            Zero dependencies · Zero cost
          </div>

          <h1
            style={{
              fontFamily: "'Orbitron', sans-serif",
              fontSize: "clamp(32px, 5vw, 56px)",
              fontWeight: 900,
              color: "#fff",
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
              marginBottom: 20,
            }}
          >
            30 palettes.
            <br />
            <span style={{ color: "#00f5d4" }}>One CLI*.</span> Infinite UIs.
          </h1>

          <p
            style={{
              fontFamily: "'Share Tech Mono', monospace",
              fontSize: 14,
              color: "rgba(255,255,255,0.5)",
              lineHeight: 1.7,
              maxWidth: 520,
              margin: "0 auto 36px",
            }}
          >
            Curated color design systems for frontend engineers &amp; vibe coders.
            Preview, export, and prompt — without installing a thing.
          </p>

          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <Link
              to="/explorer"
              style={{
                fontFamily: "'Share Tech Mono', monospace",
                fontSize: 13,
                fontWeight: 700,
                background: "#00f5d4",
                color: "#020408",
                border: "none",
                borderRadius: 4,
                padding: "12px 28px",
                letterSpacing: "0.04em",
                transition: "all 0.2s",
              }}
            >
              Explore Palettes →
            </Link>
            <Link
              to="/about"
              style={{
                fontFamily: "'Share Tech Mono', monospace",
                fontSize: 13,
                background: "transparent",
                color: "rgba(255,255,255,0.7)",
                border: "1px solid rgba(255,255,255,0.15)",
                borderRadius: 4,
                padding: "12px 28px",
                transition: "all 0.2s",
              }}
            >
              About Hue CLI
            </Link>
          </div>

          <p
            style={{
              marginTop: 16,
              fontFamily: "'Share Tech Mono', monospace",
              fontSize: 10,
              color: "rgba(255,255,255,0.2)",
            }}
          >
            * There is no CLI. It's just a website. But the vibes are terminal-grade.
          </p>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section
        data-landing-section
        style={{
          padding: mobile ? "40px 16px" : "60px 24px",
          maxWidth: 960,
          margin: "0 auto",
        }}
      >
        <h2
          style={{
            fontFamily: "'Orbitron', sans-serif",
            fontSize: 20,
            fontWeight: 700,
            color: "#fff",
            letterSpacing: "0.04em",
            textAlign: "center",
            marginBottom: 40,
          }}
        >
          Everything you need to{" "}
          <span style={{ color: "#00f5d4" }}>ship beautiful UIs</span>
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: 16,
          }}
        >
          {features.map((f) => (
            <div
              key={f.title}
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.06)",
                borderRadius: 10,
                padding: "24px 20px",
                transition: "all 0.25s",
              }}
            >
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 8,
                  background: "rgba(0,245,212,0.08)",
                  border: "1px solid rgba(0,245,212,0.15)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 16,
                  marginBottom: 14,
                  color: "#00f5d4",
                  fontFamily: "'Share Tech Mono', monospace",
                  fontWeight: 700,
                }}
              >
                {f.icon}
              </div>
              <h3
                style={{
                  fontFamily: "'Orbitron', sans-serif",
                  fontSize: 13,
                  fontWeight: 700,
                  color: "#fff",
                  marginBottom: 8,
                  letterSpacing: "0.03em",
                }}
              >
                {f.title}
              </h3>
              <p
                style={{
                  fontFamily: "'Share Tech Mono', monospace",
                  fontSize: 11,
                  color: "rgba(255,255,255,0.45)",
                  lineHeight: 1.7,
                }}
              >
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ── PALETTE SHOWCASE ── */}
      <section
        data-landing-section
        style={{
          padding: mobile ? "40px 16px 60px" : "60px 24px 80px",
          maxWidth: 960,
          margin: "0 auto",
        }}
      >
        <h2
          style={{
            fontFamily: "'Orbitron', sans-serif",
            fontSize: 20,
            fontWeight: 700,
            color: "#fff",
            letterSpacing: "0.04em",
            textAlign: "center",
            marginBottom: 8,
          }}
        >
          A palette for every mood
        </h2>
        <p
          style={{
            fontFamily: "'Share Tech Mono', monospace",
            fontSize: 12,
            color: "rgba(255,255,255,0.4)",
            textAlign: "center",
            marginBottom: 36,
          }}
        >
          From{" "}
          <span style={{ color: "#00f5d4" }}>dark terminal</span> to{" "}
          <span style={{ color: "#e879f9" }}>soft kawaii</span>,{" "}
          <span style={{ color: "#c9a84c" }}>gold luxury</span> to{" "}
          <span style={{ color: "#2d5a3d" }}>nordic calm</span>
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(120px, 1fr))",
            gap: 10,
          }}
        >
          {featuredPalettes.map((p) => {
            const isDark = p.text === "#1d1d1f" || p.text === "#3d1a4c" || p.text === "#1c2b1e";
            return (
              <Link
                key={p.id}
                to={`/explorer?palette=${p.id}`}
                style={{
                  background: p.bg,
                  borderRadius: 10,
                  padding: "16px 14px",
                  border: "1px solid rgba(255,255,255,0.06)",
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    fontFamily: "'Orbitron', sans-serif",
                    fontSize: 16,
                    fontWeight: 700,
                    color: p.accent,
                    letterSpacing: "0.04em",
                    marginBottom: 4,
                  }}
                >
                  {p.name}
                </div>
                <div
                  style={{
                    fontFamily: "'Share Tech Mono', monospace",
                    fontSize: 9,
                    color: p.text ? p.text : "rgba(255,255,255,0.4)",
                    opacity: 0.6,
                  }}
                >
                  {p.tagline}
                </div>
              </Link>
            );
          })}
        </div>

        <div style={{ textAlign: "center", marginTop: 32 }}>
          <Link
            to="/explorer"
            style={{
              fontFamily: "'Share Tech Mono', monospace",
              fontSize: 12,
              color: "#00f5d4",
              border: "1px solid rgba(0,245,212,0.3)",
              borderRadius: 4,
              padding: "10px 24px",
              display: "inline-block",
              transition: "all 0.2s",
            }}
          >
            Browse all 30 palettes →
          </Link>
        </div>
      </section>

      {/* ── CTA ── */}
      <section
        data-landing-section
        style={{
          padding: mobile ? "40px 16px" : "60px 24px",
          textAlign: "center",
          borderTop: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <div style={{ maxWidth: 480, margin: "0 auto" }}>
          <h2
            style={{
              fontFamily: "'Orbitron', sans-serif",
              fontSize: 22,
              fontWeight: 700,
              color: "#fff",
              letterSpacing: "0.03em",
              marginBottom: 12,
            }}
          >
            Start shipping in color
          </h2>
          <p
            style={{
              fontFamily: "'Share Tech Mono', monospace",
              fontSize: 12,
              color: "rgba(255,255,255,0.4)",
              lineHeight: 1.7,
              marginBottom: 28,
            }}
          >
            No signup. No pricing. Just 30 of the best design systems the web has ever seen.
            Free for every frontend engineer, vibe coder, and late-night builder.
          </p>
          <Link
            to="/explorer"
            style={{
              fontFamily: "'Share Tech Mono', monospace",
              fontSize: 13,
              fontWeight: 700,
              background: "#00f5d4",
              color: "#020408",
              border: "none",
              borderRadius: 4,
              padding: "12px 32px",
              letterSpacing: "0.04em",
              display: "inline-block",
            }}
          >
            Open the Explorer
          </Link>
        </div>
      </section>
    </main>
  );
}
