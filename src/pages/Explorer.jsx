import { useState, useEffect, useRef } from "react";
import { useSearchParams, Link } from "react-router-dom";
import palettes, { CATEGORIES, loadFont } from "../data/palettes";
import ThemePreview from "../components/ThemePreview";
import TokenTable from "../components/TokenTable";
import CSSExport from "../components/CSSExport";
import PromptExport from "../components/PromptExport";
import useResponsive from "../hooks/useResponsive";

const TABS = ["preview", "tokens", "css", "prompt"];
const TAB_LABELS = { preview: "Preview", tokens: "Tokens", css: "CSS", prompt: "AI Prompt" };

function loadAllFonts() {
  palettes.forEach((p) => loadFont(p.fonts.displayUrl));
}

function PaletteSwatch({ vars }) {
  return (
    <div style={{ display: "flex", gap: 2, alignItems: "center" }}>
      {["--accent", "--accent2", "--text", "--bg2", "--surface"].map((k) => (
        <div
          key={k}
          style={{
            width: 8,
            height: 8,
            borderRadius: "50%",
            background: vars[k],
            border: "1px solid rgba(0,0,0,0.08)",
            flexShrink: 0,
          }}
        />
      ))}
    </div>
  );
}

export default function Explorer() {
  const { mobile, tablet } = useResponsive();
  const [searchParams, setSearchParams] = useSearchParams();
  const urlPalette = searchParams.get("palette");
  const [active, setActive] = useState(urlPalette || "void");
  const [tab, setTab] = useState("preview");
  const [catFilter, setCatFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const listRef = useRef(null);

  useEffect(() => {
    if (urlPalette && palettes.find((p) => p.id === urlPalette)) {
      setActive(urlPalette);
    }
  }, [urlPalette]);

  const handlePaletteChange = (id) => {
    setActive(id);
    setSearchParams({ palette: id });
    if (mobile) setSidebarOpen(false);
  };

  useEffect(() => {
    loadAllFonts();
  }, []);

  const palette = palettes.find((p) => p.id === active);
  if (!palette) return null;

  const v = palette.vars;
  const p = palette.preview;
  const isCompact = mobile || tablet;

  const filtered = palettes.filter((pl) => {
    const matchCat = catFilter === "All" || pl.category === catFilter;
    const q = search.toLowerCase();
    const matchSearch =
      !q ||
      pl.name.toLowerCase().includes(q) ||
      pl.tagline.toLowerCase().includes(q) ||
      pl.category.toLowerCase().includes(q);
    return matchCat && matchSearch;
  });

  return (
    <div
      style={{
        display: "flex",
        flex: 1,
        minHeight: 0,
        fontFamily: palette.fonts.body,
        background: v["--bg"],
        transition: "background 0.35s, color 0.35s",
        overflow: "hidden",
      }}
    >
      {/* Mobile sidebar backdrop */}
      {mobile && sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.6)",
            zIndex: 199,
            display: "block",
          }}
        />
      )}

      {/* ── SIDEBAR ── */}
      <div
        style={{
          width: isCompact ? 240 : 220,
          minWidth: isCompact ? 240 : 220,
          background: v["--bg2"],
          borderRight: `1px solid ${v["--border"]}`,
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
          ...(mobile
            ? {
                position: "fixed",
                top: 0,
                left: 0,
                height: "100vh",
                zIndex: 200,
                transform: sidebarOpen ? "translateX(0)" : "translateX(-100%)",
                transition: "transform 0.25s ease, box-shadow 0.25s ease",
                boxShadow: sidebarOpen ? "8px 0 32px rgba(0,0,0,0.5)" : "none",
              }
            : {}),
        }}
      >
        {/* Sidebar header */}
        <div
          style={{
            padding: "14px 14px 12px",
            borderBottom: `1px solid ${v["--border"]}`,
            flexShrink: 0,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 10,
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: palette.fonts.display,
                  fontSize: 13,
                  fontWeight: 700,
                  color: v["--text"],
                  letterSpacing: "0.06em",
                }}
              >
                PALETTES
              </div>
              <div
                style={{
                  fontSize: 9,
                  color: v["--text3"],
                  fontFamily: palette.fonts.body,
                  letterSpacing: "0.04em",
                  marginTop: 1,
                }}
              >
                {palettes.length} colorsystems
              </div>
            </div>
            {mobile && (
              <button
                onClick={() => setSidebarOpen(false)}
                style={{
                  background: "none",
                  border: "none",
                  color: v["--text3"],
                  fontSize: 18,
                  lineHeight: 1,
                  cursor: "pointer",
                  padding: "0 2px",
                }}
              >
                ✕
              </button>
            )}
          </div>

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search..."
            style={{
              width: "100%",
              background: v["--surface"],
              border: `1px solid ${v["--border"]}`,
              borderRadius: 6,
              padding: "6px 10px",
              fontFamily: palette.fonts.body,
              fontSize: 11,
              color: v["--text2"],
              outline: "none",
              boxSizing: "border-box",
            }}
          />

          <div
            style={{
              display: "flex",
              gap: 3,
              flexWrap: "wrap",
              marginTop: 8,
            }}
          >
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setCatFilter(cat)}
                style={{
                  fontFamily: palette.fonts.body,
                  fontSize: 9,
                  fontWeight: catFilter === cat ? 600 : 400,
                  background:
                    catFilter === cat ? p.btnPrimary.bg : "transparent",
                  color:
                    catFilter === cat ? p.btnPrimary.color : v["--text3"],
                  border: `1px solid ${
                    catFilter === cat ? v["--accent"] : v["--border"]
                  }`,
                  borderRadius: 4,
                  padding: "2px 7px",
                  cursor: "pointer",
                  transition: "all 0.15s",
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Palette list */}
        <div
          ref={listRef}
          style={{
            flex: 1,
            overflowY: "auto",
            padding: "6px 8px",
            display: "flex",
            flexDirection: "column",
            gap: 1,
          }}
        >
          {filtered.length === 0 && (
            <div
              style={{
                fontSize: 11,
                color: v["--text3"],
                fontFamily: palette.fonts.body,
                textAlign: "center",
                padding: "24px 0",
              }}
            >
              No palettes match
            </div>
          )}
          {filtered.map((pl) => {
            const isActive = pl.id === active;
            const pv = pl.vars;
            return (
              <button
                key={pl.id}
                onClick={() => handlePaletteChange(pl.id)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  background: isActive ? v["--surface"] : "transparent",
                  border: "none",
                  borderLeft: isActive
                    ? `2px solid ${v["--accent"]}`
                    : "2px solid transparent",
                  borderRadius: 0,
                  padding: "8px 10px",
                  cursor: "pointer",
                  textAlign: "left",
                  transition: "all 0.15s",
                  width: "100%",
                }}
              >
                <PaletteSwatch vars={pv} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div
                    style={{
                      fontFamily: palette.fonts.display,
                      fontSize: 11,
                      fontWeight: isActive ? 700 : 500,
                      color: isActive ? v["--accent"] : v["--text"],
                      letterSpacing: "0.04em",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {pl.name}
                  </div>
                </div>
                <div
                  style={{
                    fontSize: 8,
                    color: v["--text3"],
                    fontFamily: palette.fonts.body,
                    opacity: 0.5,
                  }}
                >
                  {pl.category}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── MAIN ── */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
          minWidth: 0,
        }}
      >
        {/* Topbar */}
        <div
          style={{
            padding: isCompact ? "10px 14px" : "0 24px",
            height: isCompact ? "auto" : 52,
            minHeight: isCompact ? "auto" : 52,
            background: v["--bg"],
            borderBottom: `1px solid ${v["--border"]}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexShrink: 0,
            flexWrap: isCompact ? "wrap" : "nowrap",
            gap: isCompact ? 8 : 0,
          }}
        >
          {/* Left: hamburger + nav + palette info */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: isCompact ? 8 : 14,
              minWidth: 0,
            }}
          >
            {mobile && (
              <button
                onClick={() => setSidebarOpen(true)}
                style={{
                  background: "none",
                  border: `1px solid ${v["--border"]}`,
                  borderRadius: 6,
                  color: v["--text2"],
                  padding: "4px 8px",
                  fontSize: 15,
                  lineHeight: 1,
                  cursor: "pointer",
                  flexShrink: 0,
                }}
              >
                ☰
              </button>
            )}
            {!mobile && (
              <>
                <Link
                  to="/"
                  style={{
                    fontFamily: "'Share Tech Mono', monospace",
                    fontSize: 11,
                    color: v["--text3"] || "rgba(255,255,255,0.4)",
                    opacity: 0.6,
                    textDecoration: "none",
                    whiteSpace: "nowrap",
                    transition: "opacity 0.2s",
                  }}
                >
                  ← Home
                </Link>
                <Link
                  to="/about"
                  style={{
                    fontFamily: "'Share Tech Mono', monospace",
                    fontSize: 11,
                    color: v["--text3"] || "rgba(255,255,255,0.4)",
                    opacity: 0.6,
                    textDecoration: "none",
                    whiteSpace: "nowrap",
                    transition: "opacity 0.2s",
                  }}
                >
                  About
                </Link>
                <span
                  style={{
                    width: 1,
                    height: 14,
                    background: v["--border"],
                    flexShrink: 0,
                  }}
                />
              </>
            )}
            <span
              style={{
                fontFamily: palette.fonts.display,
                fontSize: isCompact ? 15 : 17,
                fontWeight: 700,
                color: v["--text"],
                letterSpacing: "0.04em",
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}
            >
              {palette.name}
            </span>
            {!mobile && (
              <span
                style={{
                  fontFamily: palette.fonts.body,
                  fontSize: 11,
                  color: v["--text3"],
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}
              >
                {palette.tagline}
              </span>
            )}
            <span
              style={{
                fontFamily: palette.fonts.body,
                fontSize: 9,
                background: p.badge.bg,
                color: p.badge.color,
                border: `1px solid ${p.badge.border}`,
                borderRadius: 4,
                padding: "1px 7px",
                whiteSpace: "nowrap",
                flexShrink: 0,
              }}
            >
              {palette.category}
            </span>
          </div>

          {/* Right: tabs */}
          <div style={{ display: "flex", gap: 2 }}>
            {TABS.map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                style={{
                  fontFamily: palette.fonts.body,
                  fontSize: isCompact ? 10 : 11,
                  fontWeight: tab === t ? 600 : 400,
                  background: tab === t ? p.btnPrimary.bg : "transparent",
                  color: tab === t ? p.btnPrimary.color : v["--text2"],
                  border: tab === t ? "none" : `1px solid ${v["--border"]}`,
                  borderRadius: v["--radius"],
                  padding: isCompact ? "4px 10px" : "5px 14px",
                  cursor: "pointer",
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                  transition: "all 0.18s",
                  whiteSpace: "nowrap",
                  ...(t === "prompt" && tab !== "prompt"
                    ? { borderColor: v["--accent"], color: v["--accent"] }
                    : {}),
                }}
              >
                {isCompact
                  ? TAB_LABELS[t]
                  : t === "prompt"
                    ? "⬡ AI Prompt"
                    : t}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div
          style={{
            flex: 1,
            overflowY: "auto",
            padding: isCompact ? "14px" : "20px 24px",
          }}
        >
          <div style={{ maxWidth: 820, margin: "0 auto" }}>
            {tab === "preview" && <ThemePreview palette={palette} />}

            {tab === "tokens" && (
              <>
                <TokenTable palette={palette} />
                <div style={{ marginTop: 20 }}>
                  <div
                    style={{
                      fontFamily: palette.fonts.body,
                      fontSize: 10,
                      fontWeight: 600,
                      color: v["--text3"],
                      textTransform: "uppercase",
                      letterSpacing: "0.08em",
                      marginBottom: 10,
                    }}
                  >
                    Color System
                  </div>
                  <div
                    style={{
                      display: "flex",
                      gap: 7,
                      flexWrap: "wrap",
                      justifyContent: isCompact ? "center" : "flex-start",
                    }}
                  >
                    {[
                      ["BG", v["--bg"]],
                      ["BG2", v["--bg2"]],
                      ["BG3", v["--bg3"]],
                      ["Surface", v["--surface"]],
                      ["Surface2", v["--surface2"]],
                      ["Accent", v["--accent"]],
                      ["Accent2", v["--accent2"]],
                      ["Text", v["--text"]],
                      ["Text2", v["--text2"]],
                      ["Text3", v["--text3"]],
                      ["Border", v["--border"]],
                    ].map(([label, color]) => (
                      <div key={label} style={{ textAlign: "center" }}>
                        <div
                          style={{
                            width: isCompact ? 36 : 46,
                            height: isCompact ? 36 : 46,
                            borderRadius: 8,
                            background: color,
                            border: "1px solid rgba(0,0,0,0.1)",
                            marginBottom: 3,
                          }}
                        />
                        <div
                          style={{
                            fontSize: 8,
                            color: v["--text3"],
                            fontFamily: "monospace",
                          }}
                        >
                          {label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div style={{ marginTop: 20 }}>
                  <div
                    style={{
                      fontFamily: palette.fonts.body,
                      fontSize: 10,
                      fontWeight: 600,
                      color: v["--text3"],
                      textTransform: "uppercase",
                      letterSpacing: "0.08em",
                      marginBottom: 10,
                    }}
                  >
                    Typography
                  </div>
                  <div
                    style={{
                      background: v["--surface"],
                      border: `1px solid ${v["--border"]}`,
                      borderRadius: 10,
                      padding: isCompact ? "14px 16px" : "18px 22px",
                    }}
                  >
                    <div
                      style={{
                        fontFamily: palette.fonts.display,
                        fontSize: isCompact ? 24 : 32,
                        fontWeight: 700,
                        color: v["--text"],
                        lineHeight: 1.1,
                        marginBottom: 6,
                      }}
                    >
                      Display Heading Aa
                    </div>
                    <div
                      style={{
                        fontFamily: palette.fonts.display,
                        fontSize: isCompact ? 14 : 18,
                        color: v["--text2"],
                        marginBottom: 12,
                        fontStyle: "italic",
                      }}
                    >
                      Subheading in display face
                    </div>
                    <div
                      style={{
                        fontFamily: palette.fonts.body,
                        fontSize: isCompact ? 12 : 14,
                        color: v["--text2"],
                        lineHeight: 1.7,
                        maxWidth: 460,
                      }}
                    >
                      Body text in the secondary typeface — optimised for
                      reading at every size. 0123456789 @ &amp; % # — all render
                      with full fidelity.
                    </div>
                    <div
                      style={{
                        marginTop: 10,
                        display: "flex",
                        gap: 14,
                        flexWrap: "wrap",
                      }}
                    >
                      <span
                        style={{
                          fontFamily: palette.fonts.body,
                          fontSize: 11,
                          color: v["--text3"],
                        }}
                      >
                        Display:{" "}
                        {palette.fonts.display.split("'")[1] ||
                          palette.fonts.display.split(",")[0]}
                      </span>
                      <span
                        style={{
                          fontFamily: palette.fonts.body,
                          fontSize: 11,
                          color: v["--text3"],
                        }}
                      >
                        Body:{" "}
                        {palette.fonts.body.split("'")[1] ||
                          palette.fonts.body.split(",")[0]}
                      </span>
                    </div>
                  </div>
                </div>
              </>
            )}

            {tab === "css" && <CSSExport palette={palette} />}
            {tab === "prompt" && <PromptExport palette={palette} />}
          </div>
        </div>
      </div>
    </div>
  );
}
