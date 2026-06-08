import useResponsive from "../hooks/useResponsive";

export default function Footer() {
  const { mobile } = useResponsive();
  return (
    <footer
      style={{
        borderTop: "1px solid rgba(255,255,255,0.06)",
        padding: mobile ? "20px 16px" : "24px 24px",
        background: "rgba(2,4,8,0.6)",
      }}
    >
      <div
        style={{
          maxWidth: 960,
          margin: "0 auto",
          display: "flex",
          flexDirection: mobile ? "column" : "row",
          alignItems: "center",
          gap: mobile ? 6 : 0,
          justifyContent: "space-between",
          fontFamily: "'Share Tech Mono', monospace",
          fontSize: mobile ? 10 : 11,
          color: "rgba(255,255,255,0.3)",
          textAlign: mobile ? "center" : "left",
        }}
      >
        <span>© {new Date().getFullYear()} Hue CLI</span>
        <span>30 palettes · 0 dependencies · ∞ vibes</span>
      </div>
    </footer>
  );
}
