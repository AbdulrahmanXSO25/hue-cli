import { Link } from "react-router-dom";
import useResponsive from "../hooks/useResponsive";

const values = [
  {
    title: "Design systems are hard",
    body: "Every new project needs a palette. Most of us pick something passable and move on. Hue CLI makes the 'pick something beautiful' part frictionless — 30 options, zero setup.",
  },
  {
    title: "AI needs a hand",
    body: "LLMs are incredible at generating UI, but they default to generic blues and grays. A Hue prompt block gives the AI exact colors, fonts, and mood — so your output matches your intent.",
  },
  {
    title: "Free is a feature",
    body: "There's no freemium, no trial, no 'upgrade to unlock'. 30 palettes. Every export. All free. Good tools should be accessible to everyone who builds for the web.",
  },
  {
    title: "Vibes are valid",
    body: "Frontend engineering is part logic, part feeling. A color palette sets the emotional tone of your product. Taking that seriously isn't frivolous — it's craftsmanship.",
  },
];

export default function About() {
  const { mobile } = useResponsive();
  return (
    <main style={{ minHeight: "100vh" }}>
      {/* ── HERO ── */}
      <section
        style={{
          padding: mobile ? "40px 16px 32px" : "64px 24px 48px",
          maxWidth: 680,
          margin: "0 auto",
          textAlign: "center",
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            background: "rgba(0,245,212,0.08)",
            border: "1px solid rgba(0,245,212,0.2)",
            borderRadius: 100,
            padding: "4px 16px 4px 4px",
            marginBottom: 28,
            fontFamily: "'Share Tech Mono', monospace",
            fontSize: 10,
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
            }}
          >
            About
          </span>
          The story
        </div>

        <h1
          style={{
            fontFamily: "'Orbitron', sans-serif",
            fontSize: "clamp(28px, 4vw, 42px)",
            fontWeight: 900,
            color: "#fff",
            lineHeight: 1.15,
            letterSpacing: "-0.02em",
            marginBottom: 20,
          }}
        >
          Every great UI starts with a{" "}
          <span style={{ color: "#00f5d4" }}>palette</span>.
        </h1>

        <p
          style={{
            fontFamily: "'Share Tech Mono', monospace",
            fontSize: 13,
            color: "rgba(255,255,255,0.5)",
            lineHeight: 1.8,
          }}
        >
          We made 30 of them so you don't have to.
        </p>
      </section>

      {/* ── STORY ── */}
      <section
        style={{
          padding: mobile ? "0 16px 40px" : "0 24px 60px",
          maxWidth: 640,
          margin: "0 auto",
        }}
      >
        <div
          style={{
            background: "rgba(255,255,255,0.02)",
            border: "1px solid rgba(255,255,255,0.06)",
            borderRadius: 12,
            padding: mobile ? "20px 16px" : "28px 24px",
            marginBottom: 16,
          }}
        >
          <p
            style={{
              fontFamily: "'Share Tech Mono', monospace",
              fontSize: 12,
              color: "rgba(255,255,255,0.55)",
              lineHeight: 1.9,
            }}
          >
            Hue CLI started the way most good things do — frustration.
          </p>
          <p
            style={{
              fontFamily: "'Share Tech Mono', monospace",
              fontSize: 12,
              color: "rgba(255,255,255,0.55)",
              lineHeight: 1.9,
              marginTop: 14,
            }}
          >
            Every time we started a new project, we'd spend 20 minutes picking colors.
            Then another 10 minutes tuning them. Then an hour making sure they worked
            together. Then we'd open a new tab, see a beautiful Dribbble shot, and
            wish our app looked that good.
          </p>
          <p
            style={{
              fontFamily: "'Share Tech Mono', monospace",
              fontSize: 12,
              color: "rgba(255,255,255,0.55)",
              lineHeight: 1.9,
              marginTop: 14,
            }}
          >
            So we built <strong style={{ color: "#00f5d4" }}>Hue CLI</strong> — a
            collection of 30 battle-tested color design systems. Each one comes with
            exact CSS tokens, paired typography, and a ready-to-paste AI prompt block.
            Use them as-is, remix them, or just browse for inspiration.
          </p>
          <p
            style={{
              fontFamily: "'Share Tech Mono', monospace",
              fontSize: 12,
              color: "rgba(255,255,255,0.55)",
              lineHeight: 1.9,
              marginTop: 14,
            }}
          >
            No login. No pricing. No npm install. Just good palettes, well documented,
            and free — because great design should be a shortcut, not a barrier.
          </p>
        </div>

        <div
          style={{
            background: "rgba(0,245,212,0.04)",
            border: "1px solid rgba(0,245,212,0.12)",
            borderRadius: 12,
            padding: mobile ? "18px 16px" : "24px",
            textAlign: "center",
          }}
        >
          <div
            style={{
              fontFamily: "'Orbitron', sans-serif",
              fontSize: 14,
              fontWeight: 700,
              color: "#00f5d4",
              letterSpacing: "0.04em",
              marginBottom: 6,
            }}
          >
            hue-cli
          </div>
          <div
            style={{
              fontFamily: "'Share Tech Mono', monospace",
              fontSize: 11,
              color: "rgba(255,255,255,0.4)",
            }}
          >
            Built by frontend engineers, for frontend engineers.
            <br />
            And yes, we know there's no actual CLI. The name just sounded cool.
          </div>
        </div>
      </section>

      {/* ── VALUES ── */}
      <section
        style={{
          padding: mobile ? "0 16px 60px" : "0 24px 80px",
          maxWidth: 800,
          margin: "0 auto",
        }}
      >
        <h2
          style={{
            fontFamily: "'Orbitron', sans-serif",
            fontSize: 18,
            fontWeight: 700,
            color: "#fff",
            letterSpacing: "0.04em",
            textAlign: "center",
            marginBottom: 28,
          }}
        >
          Why Hue CLI exists
        </h2>

        <div style={{ display: "grid", gap: 14 }}>
          {values.map((v) => (
            <div
              key={v.title}
              style={{
                background: "rgba(255,255,255,0.02)",
                border: "1px solid rgba(255,255,255,0.06)",
                borderRadius: 10,
                padding: mobile ? "16px 16px" : "20px 22px",
              }}
            >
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
                {v.title}
              </h3>
              <p
                style={{
                  fontFamily: "'Share Tech Mono', monospace",
                  fontSize: 11,
                  color: "rgba(255,255,255,0.5)",
                  lineHeight: 1.8,
                }}
              >
                {v.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section
        style={{
          padding: mobile ? "32px 16px 48px" : "40px 24px 60px",
          textAlign: "center",
          borderTop: "1px solid rgba(255,255,255,0.06)",
        }}
      >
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
          Browse the palettes
        </Link>
      </section>
    </main>
  );
}
