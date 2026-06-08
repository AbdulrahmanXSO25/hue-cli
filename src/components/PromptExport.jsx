import { useState } from "react";
import { generatePromptBlock } from "../data/palettes";
import useResponsive from "../hooks/useResponsive";

export default function PromptExport({ palette }) {
  const { mobile } = useResponsive();
  const [copied, setCopied] = useState(false);
  const v = palette.vars;
  const p = palette.preview;
  const block = generatePromptBlock(palette);

  return (
    <div>
      {/* Header card */}
      <div
        style={{
          background: v["--surface"],
          border: `1px solid ${v["--border"]}`,
          borderRadius: 12,
          padding: mobile ? "16px 14px" : "20px 22px",
          marginBottom: 14,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "space-between",
            marginBottom: 12,
          }}
        >
          <div>
            <div
              style={{
              fontFamily: palette.fonts.display,
              fontSize: mobile ? 18 : 22,
              fontWeight: 700,
              color: v["--text"],
              letterSpacing: "0.03em",
              }}
            >
              {palette.name}
            </div>
            <div
              style={{
                fontFamily: palette.fonts.body,
                fontSize: 12,
                color: v["--text3"],
                marginTop: 2,
              }}
            >
              {palette.tagline} · {palette.category}
            </div>
          </div>
          {!mobile && (
            <div style={{ display: "flex", gap: 5 }}>
              {[v["--accent"], v["--accent2"], v["--text"], v["--bg2"]].map(
                (c, i) => (
                  <div
                    key={i}
                    style={{
                      width: 20,
                      height: 20,
                      borderRadius: 4,
                      background: c,
                      border: "1px solid rgba(0,0,0,0.1)",
                    }}
                  />
                )
              )}
            </div>
          )}
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: mobile ? "1fr" : "1fr 1fr",
            gap: 10,
            marginBottom: 12,
          }}
        >
          <div>
            <div
              style={{
                fontSize: 10,
                fontWeight: 600,
                color: v["--text3"],
                textTransform: "uppercase",
                letterSpacing: "0.07em",
                fontFamily: palette.fonts.body,
                marginBottom: 4,
              }}
            >
              Best For
            </div>
            <div
              style={{
                fontSize: 12,
                color: v["--text2"],
                fontFamily: palette.fonts.body,
                lineHeight: 1.5,
              }}
            >
              {palette.bestFor}
            </div>
          </div>
          <div>
            <div
              style={{
                fontSize: 10,
                fontWeight: 600,
                color: v["--text3"],
                textTransform: "uppercase",
                letterSpacing: "0.07em",
                fontFamily: palette.fonts.body,
                marginBottom: 4,
              }}
            >
              Tone
            </div>
            <div
              style={{
                fontSize: 12,
                color: v["--text2"],
                fontFamily: palette.fonts.body,
                lineHeight: 1.5,
              }}
            >
              {palette.tone}
            </div>
          </div>
        </div>
        <div
          style={{
            padding: "10px 14px",
            background: v["--bg2"],
            borderRadius: 8,
            border: `1px solid ${v["--border"]}`,
          }}
        >
          <div
            style={{
              fontSize: 10,
              fontWeight: 600,
              color: v["--text3"],
              textTransform: "uppercase",
              letterSpacing: "0.07em",
              fontFamily: palette.fonts.body,
              marginBottom: 5,
            }}
          >
            AI Instruction Preview
          </div>
          <div
            style={{
              fontSize: 12,
              color: v["--text2"],
              fontFamily: "monospace",
              lineHeight: 1.6,
            }}
          >
            "When building any frontend: apply the{" "}
            <strong style={{ color: v["--accent"] }}>{palette.name}</strong> palette.
            Use CSS variables for all colors. Display font:{" "}
            <em>{palette.fonts.display.split("'")[1] || palette.fonts.display.split(",")[0]}</em>{" "}
            for headings. Body font:{" "}
            <em>{palette.fonts.body.split("'")[1] || palette.fonts.body.split(",")[0]}</em>{" "}
            for all UI text. Mood:{" "}
            {palette.tone.split("—")[0].trim().toLowerCase()}."
          </div>
        </div>
      </div>

      {/* How to use */}
      <div
        style={{
          background: v["--bg2"],
          borderRadius: 10,
          padding: mobile ? "12px 14px" : "14px 18px",
          marginBottom: 14,
          border: `1px solid ${v["--border"]}`,
        }}
      >
        <div
          style={{
            fontSize: 11,
            fontWeight: 600,
            color: v["--text3"],
            textTransform: "uppercase",
            letterSpacing: "0.07em",
            fontFamily: palette.fonts.body,
            marginBottom: 8,
          }}
        >
          How to use this export
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          {[
            { step: "1", text: "Copy the full block below" },
            { step: "2", text: "Paste it at the end of any prompt to Claude (or any AI)" },
            {
              step: "3",
              text: `Append: "Use this palette for this interface" or "Apply this design system to the above"`,
            },
            {
              step: "4",
              text: "The AI will use exact colors, fonts, radius, and mood for every component it generates",
            },
          ].map((s) => (
            <div
              key={s.step}
              style={{ display: "flex", gap: 10, alignItems: "flex-start" }}
            >
              <div
                style={{
                  width: 18,
                  height: 18,
                  borderRadius: "50%",
                  background: p.btnPrimary.bg,
                  color: p.btnPrimary.color,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 10,
                  fontWeight: 700,
                  flexShrink: 0,
                  marginTop: 1,
                }}
              >
                {s.step}
              </div>
              <div
                style={{
                  fontSize: 12,
                  color: v["--text2"],
                  fontFamily: palette.fonts.body,
                  lineHeight: 1.5,
                }}
              >
                {s.text}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Full block */}
      <div
        style={{
          display: "flex",
          flexDirection: mobile ? "column" : "row",
          justifyContent: "space-between",
          alignItems: mobile ? "flex-start" : "center",
          gap: mobile ? 8 : 0,
          marginBottom: 8,
        }}
      >
        <div
          style={{
            fontSize: 11,
            fontWeight: 600,
            color: v["--text3"],
            textTransform: "uppercase",
            letterSpacing: "0.07em",
            fontFamily: palette.fonts.body,
          }}
        >
          Full Prompt Block
        </div>
        <button
          onClick={() => {
            navigator.clipboard?.writeText(block).catch(() => {});
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
          }}
          style={{
            fontFamily: palette.fonts.body,
            fontSize: mobile ? 11 : 12,
            fontWeight: 600,
            background: copied ? p.btnPrimary.bg : v["--surface"],
            color: copied ? p.btnPrimary.color : v["--accent"],
            border: `1.5px solid ${v["--accent"]}`,
            borderRadius: v["--radius"],
            padding: mobile ? "5px 14px" : "6px 18px",
            cursor: "pointer",
            transition: "all 0.2s",
            display: "flex",
            alignItems: "center",
            gap: 6,
            width: mobile ? "100%" : "auto",
            justifyContent: "center",
          }}
        >
          {copied ? "✓ Copied to clipboard!" : "Copy Full Block"}
        </button>
      </div>
      <pre
        style={{
          background: v["--surface"],
          border: `1px solid ${v["--border"]}`,
          borderRadius: 10,
          padding: "16px 18px",
          fontFamily: "monospace",
          fontSize: 10.5,
          color: v["--text2"],
          lineHeight: 1.75,
          overflowX: "auto",
          overflowY: "auto",
          maxHeight: 380,
          margin: 0,
          whiteSpace: "pre-wrap",
          wordBreak: "break-word",
        }}
      >
        {block}
      </pre>
    </div>
  );
}
