import useResponsive from "../hooks/useResponsive";

export default function PaletteCard({ palette, isActive, onClick }) {
  const { mobile } = useResponsive();
  const v = palette.vars;
  return (
    <button
      onClick={onClick}
      style={{
        background: isActive ? v["--surface"] : "transparent",
        border: isActive ? `2px solid ${v["--accent"]}` : "1.5px solid transparent",
        borderRadius: 10,
        padding: mobile ? "8px 10px" : "10px 12px",
        cursor: "pointer",
        textAlign: "left",
        transition: "all 0.18s",
        width: "100%",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          marginBottom: 6,
        }}
      >
        <div>
          <div
            style={{
              fontFamily: palette.fonts.display,
              fontSize: mobile ? 11 : 12,
              fontWeight: 700,
              color: v["--text"],
              letterSpacing: "0.05em",
            }}
          >
            {palette.name}
          </div>
          <div
            style={{
              fontSize: 9,
              color: v["--text3"],
              fontFamily: palette.fonts.body,
              marginTop: 1,
            }}
          >
            {palette.tagline}
          </div>
        </div>
        {isActive && (
          <div
            style={{
              width: 7,
              height: 7,
              borderRadius: "50%",
              background: v["--accent"],
              marginTop: 3,
            }}
          />
        )}
      </div>
      <div style={{ display: "flex", gap: 3 }}>
        {[v["--accent"], v["--accent2"], v["--text"], v["--bg2"], v["--surface"]].map(
          (c, i) => (
            <div
              key={i}
              style={{
                width: 12,
                height: 12,
                borderRadius: 2,
                background: c,
                border: "1px solid rgba(0,0,0,0.08)",
              }}
            />
          )
        )}
      </div>
    </button>
  );
}
