import { useState } from "react";
import useResponsive from "../hooks/useResponsive";

export default function CSSExport({ palette }) {
  const { mobile } = useResponsive();
  const [copied, setCopied] = useState(false);
  const css = `:root {\n${Object.entries(palette.vars)
    .map(([k, v]) => `  ${k}: ${v};`)
    .join("\n")}\n  --font-display: ${palette.fonts.display};\n  --font-body: ${palette.fonts.body};\n}`;

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 8 }}>
        <button
          onClick={() => {
            navigator.clipboard?.writeText(css).catch(() => {});
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
          }}
          style={{
            fontFamily: palette.fonts.body,
            fontSize: 11,
            background: copied ? palette.vars["--accent"] : "transparent",
            color: copied
              ? palette.preview.btnPrimary.color
              : palette.vars["--accent"],
            border: `1px solid ${palette.vars["--accent"]}`,
            borderRadius: palette.vars["--radius"],
            padding: mobile ? "6px 8px" : "4px 12px",
            cursor: "pointer",
            transition: "all 0.2s",
          }}
        >
          {copied ? "Copied!" : "Copy CSS"}
        </button>
      </div>
      <pre
        style={{
          background: palette.vars["--surface"],
          border: `1px solid ${palette.vars["--border"]}`,
          borderRadius: 10,
          padding: mobile ? 12 : 16,
          fontFamily: "monospace",
          fontSize: mobile ? 10 : 11,
          color: palette.vars["--text2"],
          lineHeight: 1.8,
          overflowX: "auto",
          margin: 0,
          whiteSpace: "pre-wrap",
          wordBreak: "break-word",
        }}
      >
        {css}
      </pre>
    </div>
  );
}
