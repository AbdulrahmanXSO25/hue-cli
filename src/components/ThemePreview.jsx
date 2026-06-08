import useResponsive from "../hooks/useResponsive";

export default function ThemePreview({ palette }) {
  const { mobile } = useResponsive();
  const v = palette.vars;
  const p = palette.preview;
  return (
    <div
      data-theme-preview
      style={{
        background: v["--bg"],
        borderRadius: 14,
        overflow: "hidden",
        border: `1px solid ${v["--border"]}`,
        transition: "all 0.35s",
      }}
    >
      {/* Nav */}
      <div
        style={{
          background: v["--bg2"],
          padding: mobile ? "0 14px" : "0 24px",
          height: 50,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderBottom: `1px solid ${v["--border"]}`,
        }}
      >
        <span
          style={{
            fontFamily: palette.fonts.display,
            fontSize: mobile ? 13 : 16,
            fontWeight: 700,
            color: v["--text"],
            letterSpacing: "0.04em",
          }}
        >
          {palette.name}
        </span>
        <div style={{ display: "flex", gap: mobile ? 10 : 18, alignItems: "center" }}>
          {!mobile && ["Product", "About", "Pricing"].map((i) => (
            <span
              key={i}
              style={{
                fontFamily: palette.fonts.body,
                fontSize: 12,
                color: v["--text2"],
              }}
            >
              {i}
            </span>
          ))}
          <button
            style={{
              fontFamily: palette.fonts.body,
              fontSize: mobile ? 10 : 11,
              fontWeight: 600,
              background: p.btnPrimary.bg,
              color: p.btnPrimary.color,
              border: "none",
              borderRadius: v["--radius"],
              padding: mobile ? "5px 10px" : "6px 14px",
              cursor: "pointer",
            }}
          >
            Sign Up
          </button>
        </div>
      </div>
      {/* Hero */}
      <div style={{ padding: mobile ? "28px 16px 20px" : "40px 28px 28px", background: v["--bg"] }}>
        <div
          style={{
            display: "inline-block",
            background: p.badge.bg,
            color: p.badge.color,
            border: `1px solid ${p.badge.border}`,
            borderRadius: v["--radius"],
            fontSize: 10,
            fontWeight: 600,
            padding: "3px 10px",
            letterSpacing: "0.08em",
            marginBottom: 16,
            fontFamily: palette.fonts.body,
            textTransform: "uppercase",
          }}
        >
          {palette.tagline}
        </div>
        <h1
          style={{
            fontFamily: palette.fonts.display,
            fontSize: "clamp(24px, 2.5vw, 36px)",
            fontWeight: 700,
            color: v["--text"],
            lineHeight: 1.15,
            marginBottom: 12,
            letterSpacing: "-0.01em",
          }}
        >
          {palette.description.split(".")[0]}.
        </h1>
        <p
          style={{
            fontFamily: palette.fonts.body,
            fontSize: 13,
            color: v["--text2"],
            lineHeight: 1.7,
            marginBottom: 22,
            maxWidth: 420,
          }}
        >
          {palette.description}
        </p>
        <div style={{ display: "flex", gap: 10 }}>
          <button
            style={{
              background: p.btnPrimary.bg,
              color: p.btnPrimary.color,
              fontFamily: palette.fonts.body,
              fontSize: 13,
              fontWeight: 600,
              border: "none",
              borderRadius: v["--radius"],
              padding: "9px 20px",
              cursor: "pointer",
              boxShadow: v["--shadow"],
            }}
          >
            Get Started
          </button>
          <button
            style={{
              background: p.btn.bg,
              color: p.btn.color,
              fontFamily: palette.fonts.body,
              fontSize: 13,
              border: `1.5px solid ${p.btn.border}`,
              borderRadius: v["--radius"],
              padding: "9px 20px",
              cursor: "pointer",
            }}
          >
            Learn More
          </button>
        </div>
      </div>
      {/* Cards */}
      <div
        style={{
          padding: mobile ? "16px 16px" : "20px 28px",
          background: v["--bg2"],
          borderTop: `1px solid ${v["--border"]}`,
          display: "grid",
          gridTemplateColumns: mobile ? "1fr" : "1fr 1fr 1fr",
          gap: 12,
        }}
      >
        {[
          { title: "Typography", val: palette.fonts.display.split("'")[1] || "System" },
          { title: "Accent", val: v["--accent"] },
          { title: "Radius", val: v["--radius"] || "4px" },
        ].map((c, i) => (
          <div
            key={i}
            style={{
              background: p.card.bg,
              border: `1px solid ${p.card.border}`,
              borderRadius: `calc(${v["--radius"]} + 2px)`,
              padding: "12px 14px",
              boxShadow: v["--shadow"],
            }}
          >
            <div
              style={{
                fontSize: 10,
                color: p.tag,
                fontWeight: 600,
                fontFamily: palette.fonts.body,
                textTransform: "uppercase",
                letterSpacing: "0.07em",
                marginBottom: 4,
              }}
            >
              {c.title}
            </div>
            <div
              style={{
                fontSize: 12,
                color: v["--text"],
                fontFamily: palette.fonts.body,
                fontWeight: 500,
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}
            >
              {c.val}
            </div>
          </div>
        ))}
      </div>
      {/* Input row */}
      <div
        style={{
          padding: mobile ? "14px 16px" : "16px 28px",
          background: v["--bg"],
          borderTop: `1px solid ${v["--border"]}`,
          display: "flex",
          gap: 10,
          alignItems: "center",
          flexWrap: mobile ? "wrap" : "nowrap",
        }}
      >
        <input
          readOnly
          value="hello@example.com"
          style={{
            flex: 1,
            minWidth: mobile ? "100%" : "auto",
            background: v["--surface"],
            border: `1px solid ${v["--border"]}`,
            borderRadius: v["--radius"],
            padding: "7px 12px",
            fontFamily: palette.fonts.body,
            fontSize: 12,
            color: v["--text2"],
            outline: "none",
          }}
        />
        <button
          style={{
            background: p.btnPrimary.bg,
            color: p.btnPrimary.color,
            fontFamily: palette.fonts.body,
            fontSize: 12,
            fontWeight: 600,
            border: "none",
            borderRadius: v["--radius"],
            padding: "7px 16px",
            cursor: "pointer",
            whiteSpace: "nowrap",
          }}
        >
          Subscribe →
        </button>
        {!mobile && (
          <div style={{ display: "flex", gap: 5 }}>
            {["All", "Pro", "Team"].map((t) => (
              <span
                key={t}
                style={{
                  background: p.badge.bg,
                  color: p.badge.color,
                  border: `1px solid ${p.badge.border}`,
                  borderRadius: v["--radius"],
                  fontSize: 10,
                  padding: "3px 7px",
                  fontFamily: palette.fonts.body,
                }}
              >
                {t}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
