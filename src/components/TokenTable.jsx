const rows = [
  { name: "Background", key: "--bg", type: "color" },
  { name: "Background 2", key: "--bg2", type: "color" },
  { name: "Surface", key: "--surface", type: "color" },
  { name: "Accent Primary", key: "--accent", type: "color" },
  { name: "Accent Secondary", key: "--accent2", type: "color" },
  { name: "Text Primary", key: "--text", type: "color" },
  { name: "Text Secondary", key: "--text2", type: "color" },
  { name: "Text Tertiary", key: "--text3", type: "color" },
  { name: "Border", key: "--border", type: "color" },
  { name: "Border Radius", key: "--radius", type: "text" },
  { name: "Box Shadow", key: "--shadow", type: "text" },
];

import useResponsive from "../hooks/useResponsive";

export default function TokenTable({ palette }) {
  const { mobile } = useResponsive();
  const v = palette.vars;
  return (
    <div
      style={{
        background: v["--surface"],
        border: `1px solid ${v["--border"]}`,
        borderRadius: 10,
        overflow: "hidden",
      }}
    >
      {rows.map((row, i) => (
        <div
          key={row.key}
          style={{
            display: "flex",
            alignItems: "center",
            gap: mobile ? 6 : 12,
            padding: mobile ? "6px 10px" : "8px 14px",
            borderBottom: i < rows.length - 1 ? `1px solid ${v["--border"]}` : "none",
            background: i % 2 === 0 ? v["--surface"] : v["--surface2"],
          }}
        >
          <span
            style={{
              fontFamily: "monospace",
              fontSize: 9,
              color: v["--accent"],
              minWidth: mobile ? 70 : 120,
              flexShrink: 0,
            }}
          >
            {row.key}
          </span>
          <span
            style={{
              fontFamily: palette.fonts.body,
              fontSize: mobile ? 11 : 12,
              color: v["--text2"],
              flex: 1,
            }}
          >
            {row.name}
          </span>
          {row.type === "color" ? (
            <div style={{ display: "flex", alignItems: "center", gap: mobile ? 4 : 7, flexShrink: 0 }}>
              <div
                style={{
                  width: mobile ? 14 : 18,
                  height: mobile ? 14 : 18,
                  borderRadius: 3,
                  background: v[row.key],
                  border: "1px solid rgba(0,0,0,0.12)",
                }}
              />
              <span style={{ fontFamily: "monospace", fontSize: mobile ? 8 : 10, color: v["--text3"] }}>
                {v[row.key]}
              </span>
            </div>
          ) : (
            <span style={{ fontFamily: "monospace", fontSize: mobile ? 8 : 10, color: v["--text3"] }}>
              {v[row.key]}
            </span>
          )}
        </div>
      ))}
    </div>
  );
}
