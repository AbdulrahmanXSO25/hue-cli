import { Link, useLocation } from "react-router-dom";
import useResponsive from "../hooks/useResponsive";

const links = [
  { to: "/", label: "Home" },
  { to: "/explorer", label: "Explorer" },
  { to: "/about", label: "About" },
];

export default function Header() {
  const { mobile } = useResponsive();
  const { pathname } = useLocation();
  const isExplorer = pathname.startsWith("/explorer");

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 100,
        background: isExplorer ? "transparent" : "rgba(2,4,8,0.85)",
        backdropFilter: "blur(12px)",
        borderBottom: isExplorer ? "none" : "1px solid rgba(255,255,255,0.06)",
        padding: mobile ? "0 14px" : "0 24px",
        height: 54,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <Link
        to="/"
        style={{
          fontFamily: "'Orbitron', sans-serif",
          fontSize: mobile ? 14 : 16,
          fontWeight: 700,
          color: "#00f5d4",
          letterSpacing: "0.06em",
          display: "flex",
          alignItems: "center",
          gap: 6,
        }}
      >
        <svg width={mobile ? 16 : 20} height={mobile ? 16 : 20} viewBox="0 0 32 32" fill="none">
          <rect width="32" height="32" rx="4" fill="#00f5d4" fillOpacity="0.15"/>
          <path d="M8 20V12l8-4 8 4v8l-8 4-8-4z" fill="#00f5d4" opacity=".85"/>
          <circle cx="16" cy="16" r="3" fill="#0088ff"/>
        </svg>
        {!mobile && "HUE CLI"}
      </Link>

      <nav style={{ display: "flex", gap: 4 }}>
        {links.map((link) => {
          const active = pathname === link.to;
          return (
            <Link
              key={link.to}
              to={link.to}
              style={{
                fontFamily: "'Share Tech Mono', monospace",
                fontSize: mobile ? 10 : 12,
                fontWeight: active ? 700 : 400,
                color: active ? "#00f5d4" : "rgba(255,255,255,0.5)",
                padding: mobile ? "5px 8px" : "6px 14px",
                borderRadius: 4,
                background: active ? "rgba(0,245,212,0.08)" : "transparent",
                border: active ? "1px solid rgba(0,245,212,0.2)" : "1px solid transparent",
                transition: "all 0.2s",
                letterSpacing: "0.04em",
              }}
            >
              {mobile ? (link.label === "Explorer" ? "Palettes" : link.label) : link.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
