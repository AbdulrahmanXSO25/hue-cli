const palettes = [
  {
    id: "void", name: "VOID", tagline: "Dark Futuristic", category: "Digital",
    bestFor: "Developer tools, SaaS dashboards, technical products",
    tone: "Authoritative, precise, builders-first",
    fonts: { display: "'Orbitron', sans-serif", body: "'Share Tech Mono', monospace", displayUrl: "https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&family=Share+Tech+Mono&display=swap" },
    vars: { "--bg":"#020408","--bg2":"#060c14","--bg3":"#0a1520","--surface":"#0d1f30","--surface2":"#112440","--accent":"#00f5d4","--accent2":"#0088ff","--text":"#e8f4f8","--text2":"#7ab8cc","--text3":"#3d6e82","--border":"#1a3a50","--radius":"2px","--shadow":"0 0 30px rgba(0,245,212,0.08)" },
    preview: { badge:{bg:"#00f5d420",color:"#00f5d4",border:"#00f5d440"}, btn:{bg:"transparent",color:"#00f5d4",border:"#00f5d4"}, btnPrimary:{bg:"#00f5d4",color:"#020408"}, card:{bg:"#0d1f30",border:"#1a3a50"}, tag:"#0088ff" },
    description: "Terminal-grade UI for command-line aesthetics. Electric teal on near-black. Monospaced everything. Built for builders."
  },
  {
    id: "strike", name: "STRIKE", tagline: "Bold Athletic", category: "Brand",
    bestFor: "Sports, athleisure, high-energy consumer brands",
    tone: "Confident, kinetic, zero compromise",
    fonts: { display: "'Barlow Condensed', sans-serif", body: "'Barlow', sans-serif", displayUrl: "https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@400;700;900&family=Barlow:wght@400;500;600&display=swap" },
    vars: { "--bg":"#ffffff","--bg2":"#f5f5f5","--bg3":"#ebebeb","--surface":"#ffffff","--surface2":"#f5f5f5","--accent":"#ff2d00","--accent2":"#111111","--text":"#111111","--text2":"#555555","--text3":"#999999","--border":"#e0e0e0","--radius":"0px","--shadow":"none" },
    preview: { badge:{bg:"#ff2d00",color:"#fff",border:"#ff2d00"}, btn:{bg:"#111111",color:"#ffffff",border:"#111111"}, btnPrimary:{bg:"#ff2d00",color:"#fff"}, card:{bg:"#ffffff",border:"#e0e0e0"}, tag:"#111111" },
    description: "Zero compromise. Black, white, one brutal accent. Condensed type stretched to breaking point. Movement lives in the kerning."
  },
  {
    id: "pure", name: "PURE", tagline: "Refined Simplicity", category: "Tech",
    bestFor: "Consumer tech, premium apps, lifestyle products",
    tone: "Effortless, trusted, quietly confident",
    fonts: { display: "'Plus Jakarta Sans', sans-serif", body: "'Plus Jakarta Sans', sans-serif", displayUrl: "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600&display=swap" },
    vars: { "--bg":"#fbfbfd","--bg2":"#f2f2f7","--bg3":"#e8e8ed","--surface":"#ffffff","--surface2":"#f9f9fb","--accent":"#0071e3","--accent2":"#34aadc","--text":"#1d1d1f","--text2":"#6e6e73","--text3":"#aeaeb2","--border":"#d2d2d7","--radius":"12px","--shadow":"0 2px 12px rgba(0,0,0,0.08)" },
    preview: { badge:{bg:"#e8f0ff",color:"#0071e3",border:"#c7d8ff"}, btn:{bg:"transparent",color:"#0071e3",border:"#0071e3"}, btnPrimary:{bg:"#0071e3",color:"#fff"}, card:{bg:"#ffffff",border:"#d2d2d7"}, tag:"#34aadc" },
    description: "Every pixel earns its place. Generous whitespace, near-invisible borders, and type so clean it disappears into meaning."
  },
  {
    id: "crude", name: "CRUDE", tagline: "Raw Brutalism", category: "Expressive",
    bestFor: "Art, culture, portfolio, provocative brands",
    tone: "Unfiltered, structural, deliberately raw",
    fonts: { display: "'Bebas Neue', sans-serif", body: "'IBM Plex Mono', monospace", displayUrl: "https://fonts.googleapis.com/css2?family=Bebas+Neue&family=IBM+Plex+Mono:wght@400;500&display=swap" },
    vars: { "--bg":"#f0ebe0","--bg2":"#e8e2d0","--bg3":"#ddd7c4","--surface":"#f5f0e5","--surface2":"#ede8d5","--accent":"#ff0000","--accent2":"#0000ff","--text":"#000000","--text2":"#333333","--text3":"#666666","--border":"#000000","--radius":"0px","--shadow":"4px 4px 0px #000000" },
    preview: { badge:{bg:"#ff0000",color:"#fff",border:"#000000"}, btn:{bg:"#f5f0e5",color:"#000000",border:"#000000"}, btnPrimary:{bg:"#000000",color:"#f5f0e5"}, card:{bg:"#f5f0e5",border:"#000000"}, tag:"#0000ff" },
    description: "Borders are borders. Structure is naked. The grid doesn't hide — it rules. Type at maximum weight, content at maximum density."
  },
  {
    id: "aurum", name: "AURUM", tagline: "Dark Luxury", category: "Luxury",
    bestFor: "High-end fashion, jewellery, prestige services",
    tone: "Restrained, prestigious, gold-standard",
    fonts: { display: "'Cormorant Garamond', serif", body: "'Jost', sans-serif", displayUrl: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;600&family=Jost:wght@300;400;500&display=swap" },
    vars: { "--bg":"#0c0b0a","--bg2":"#141210","--bg3":"#1c1a17","--surface":"#1a1714","--surface2":"#221f1b","--accent":"#c9a84c","--accent2":"#e8d5a0","--text":"#f0ead8","--text2":"#a09070","--text3":"#5c4e38","--border":"#2e2820","--radius":"1px","--shadow":"0 8px 32px rgba(0,0,0,0.6)" },
    preview: { badge:{bg:"#c9a84c20",color:"#c9a84c",border:"#c9a84c40"}, btn:{bg:"transparent",color:"#c9a84c",border:"#c9a84c50"}, btnPrimary:{bg:"#c9a84c",color:"#0c0b0a"}, card:{bg:"#1a1714",border:"#2e2820"}, tag:"#e8d5a0" },
    description: "Warm black canvas. Gold as restraint. Serif display type in italic. Space between lines is not empty — it is prestige."
  },
  {
    id: "doux", name: "DOUX", tagline: "Soft Kawaii", category: "Expressive",
    bestFor: "Wellness apps, children products, gentle consumer brands",
    tone: "Joyful, approachable, safe and warm",
    fonts: { display: "'Nunito', sans-serif", body: "'Nunito', sans-serif", displayUrl: "https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800&display=swap" },
    vars: { "--bg":"#fff8ff","--bg2":"#fdf0f8","--bg3":"#fae8f5","--surface":"#ffffff","--surface2":"#fef5ff","--accent":"#e879f9","--accent2":"#a78bfa","--text":"#3d1a4c","--text2":"#7c5295","--text3":"#b99acc","--border":"#f0d6f5","--radius":"20px","--shadow":"0 4px 20px rgba(232,121,249,0.15)" },
    preview: { badge:{bg:"#fce7ff",color:"#c026d3",border:"#f0b8ff"}, btn:{bg:"#fce7ff",color:"#9333ea",border:"#e9b8ff"}, btnPrimary:{bg:"#e879f9",color:"#fff"}, card:{bg:"#ffffff",border:"#f0d6f5"}, tag:"#a78bfa" },
    description: "Serotonin in CSS. Bubbly, bouncy, lavender-kissed. Rounded at every corner because life is too short for sharp edges."
  },
  {
    id: "essay", name: "ESSAY", tagline: "Editorial Print", category: "Editorial",
    bestFor: "Media, publishing, journalism, longform content",
    tone: "Authoritative, classic, designed to be read",
    fonts: { display: "'Playfair Display', serif", body: "'Source Serif 4', serif", displayUrl: "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Source+Serif+4:wght@300;400;600&display=swap" },
    vars: { "--bg":"#faf8f3","--bg2":"#f3f0e8","--bg3":"#ebe7dc","--surface":"#faf8f3","--surface2":"#f3f0e8","--accent":"#1a1209","--accent2":"#8b3a1e","--text":"#1a1209","--text2":"#5a4e3e","--text3":"#9a8e7e","--border":"#d8d0c0","--radius":"2px","--shadow":"none" },
    preview: { badge:{bg:"#8b3a1e20",color:"#8b3a1e",border:"#8b3a1e40"}, btn:{bg:"transparent",color:"#1a1209",border:"#1a1209"}, btnPrimary:{bg:"#1a1209",color:"#faf8f3"}, card:{bg:"#faf8f3",border:"#d8d0c0"}, tag:"#8b3a1e" },
    description: "Newspaper meets long-form magazine. Serif on warm ivory. Classical grid. Designed to be read, not scrolled."
  },
  {
    id: "acid", name: "ACID", tagline: "Y2K Rave", category: "Expressive",
    bestFor: "Music, nightlife, Gen Z culture, provocative digital art",
    tone: "Maximum energy, zero subtlety, unapologetic",
    fonts: { display: "'Black Han Sans', sans-serif", body: "'Rajdhani', sans-serif", displayUrl: "https://fonts.googleapis.com/css2?family=Black+Han+Sans&family=Rajdhani:wght@400;500;600&display=swap" },
    vars: { "--bg":"#0a000f","--bg2":"#100020","--bg3":"#150030","--surface":"#1a0030","--surface2":"#200040","--accent":"#39ff14","--accent2":"#ff00ff","--text":"#f0fff0","--text2":"#a0ffa0","--text3":"#50a050","--border":"#39ff1440","--radius":"0px","--shadow":"0 0 20px #39ff1430" },
    preview: { badge:{bg:"#39ff1420",color:"#39ff14",border:"#39ff1450"}, btn:{bg:"transparent",color:"#39ff14",border:"#39ff1460"}, btnPrimary:{bg:"#39ff14",color:"#0a000f"}, card:{bg:"#1a0030",border:"#39ff1430"}, tag:"#ff00ff" },
    description: "Blacklight poster made digital. Acid green on void purple. The grid pulses. Max saturation, minimum mercy."
  },
  {
    id: "fjord", name: "FJORD", tagline: "Nordic Minimal", category: "Lifestyle",
    bestFor: "Sustainability brands, outdoor, wellness, Scandinavian-inspired",
    tone: "Calm, trustworthy, nature-rooted",
    fonts: { display: "'DM Serif Display', serif", body: "'DM Sans', sans-serif", displayUrl: "https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@300;400;500&display=swap" },
    vars: { "--bg":"#f2f4f0","--bg2":"#e8ebe4","--bg3":"#dde1d8","--surface":"#f9faf7","--surface2":"#f2f4f0","--accent":"#2d5a3d","--accent2":"#7a9e60","--text":"#1c2b1e","--text2":"#4a6652","--text3":"#8aa090","--border":"#c8d0c2","--radius":"4px","--shadow":"0 1px 6px rgba(28,43,30,0.08)" },
    preview: { badge:{bg:"#2d5a3d20",color:"#2d5a3d",border:"#2d5a3d40"}, btn:{bg:"transparent",color:"#2d5a3d",border:"#2d5a3d"}, btnPrimary:{bg:"#2d5a3d",color:"#f9faf7"}, card:{bg:"#f9faf7",border:"#c8d0c2"}, tag:"#7a9e60" },
    description: "Morning light through birch trees. Forest green, stone gray, clean sage. Functional beauty with nothing to prove."
  },
  {
    id: "diner", name: "DINER", tagline: "50s American Retro", category: "Lifestyle",
    bestFor: "Food & beverage, nostalgia brands, Americana",
    tone: "Optimistic, bold, confident Americana",
    fonts: { display: "'Righteous', cursive", body: "'Arimo', sans-serif", displayUrl: "https://fonts.googleapis.com/css2?family=Righteous&family=Arimo:wght@400;500;700&display=swap" },
    vars: { "--bg":"#fff8e7","--bg2":"#ffefc4","--bg3":"#ffe5a0","--surface":"#fffdf5","--surface2":"#fff5d0","--accent":"#e83030","--accent2":"#005fa3","--text":"#1a0a00","--text2":"#5c3010","--text3":"#9c7050","--border":"#d4a040","--radius":"6px","--shadow":"3px 3px 0px #d4a040" },
    preview: { badge:{bg:"#e83030",color:"#fff",border:"#e83030"}, btn:{bg:"#fffdf5",color:"#1a0a00",border:"#d4a040"}, btnPrimary:{bg:"#e83030",color:"#fff"}, card:{bg:"#fffdf5",border:"#d4a040"}, tag:"#005fa3" },
    description: "Chrome bumpers and neon signs. Cream yellow, cherry red, cobalt blue. America circa 1955, at maximum confidence."
  },
  {
    id: "prism", name: "PRISM", tagline: "Glassmorphism", category: "Digital",
    bestFor: "Creative agencies, music platforms, immersive web experiences",
    tone: "Ethereal, layered, visually rich",
    fonts: { display: "'Syne', sans-serif", body: "'Syne', sans-serif", displayUrl: "https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&display=swap" },
    vars: { "--bg":"#0f0a2e","--bg2":"#1a1245","--bg3":"#241a5c","--surface":"rgba(255,255,255,0.07)","--surface2":"rgba(255,255,255,0.04)","--accent":"#818cf8","--accent2":"#f472b6","--text":"#f0f0ff","--text2":"#a0a0d0","--text3":"#6060a0","--border":"rgba(255,255,255,0.12)","--radius":"16px","--shadow":"0 8px 32px rgba(0,0,0,0.4)" },
    preview: { badge:{bg:"rgba(129,140,248,0.2)",color:"#818cf8",border:"rgba(129,140,248,0.3)"}, btn:{bg:"rgba(255,255,255,0.05)",color:"#818cf8",border:"rgba(255,255,255,0.15)"}, btnPrimary:{bg:"#818cf8",color:"#0f0a2e"}, card:{bg:"rgba(255,255,255,0.07)",border:"rgba(255,255,255,0.12)"}, tag:"#f472b6" },
    description: "Frosted glass floating in deep space. Translucency as depth. Every surface catches light from an unknown angle."
  },
  {
    id: "terra", name: "TERRA", tagline: "Organic Warmth", category: "Lifestyle",
    bestFor: "Artisanal, homeware, organic food, handmade goods",
    tone: "Tactile, grounded, slow and intentional",
    fonts: { display: "'Libre Baskerville', serif", body: "'Lato', sans-serif", displayUrl: "https://fonts.googleapis.com/css2?family=Libre+Baskerville:ital,wght@0,400;0,700;1,400&family=Lato:wght@300;400;700&display=swap" },
    vars: { "--bg":"#f5ede3","--bg2":"#ede0d3","--bg3":"#e0cfbf","--surface":"#faf5ef","--surface2":"#f0e8de","--accent":"#b5451b","--accent2":"#7c6144","--text":"#2a1a0e","--text2":"#6a4a30","--text3":"#aa8a6a","--border":"#c8b09a","--radius":"8px","--shadow":"0 2px 8px rgba(42,26,14,0.1)" },
    preview: { badge:{bg:"#b5451b20",color:"#b5451b",border:"#b5451b40"}, btn:{bg:"transparent",color:"#b5451b",border:"#b5451b"}, btnPrimary:{bg:"#b5451b",color:"#faf5ef"}, card:{bg:"#faf5ef",border:"#c8b09a"}, tag:"#7c6144" },
    description: "Kiln-fired warmth. Terra cotta, raw linen, burnt umber. Tactile and earthbound. Handmade aesthetic for digital objects."
  },
  {
    id: "saas", name: "ORBIT", tagline: "Corporate SaaS", category: "SaaS",
    bestFor: "B2B SaaS, productivity tools, project management platforms",
    tone: "Reliable, legible, focused — nothing distracts from the work",
    fonts: { display: "'Inter', sans-serif", body: "'Inter', sans-serif", displayUrl: "https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&display=swap" },
    vars: { "--bg":"#ffffff","--bg2":"#f8f9fb","--bg3":"#f0f2f5","--surface":"#ffffff","--surface2":"#f8f9fb","--accent":"#5b6af0","--accent2":"#8b95f5","--text":"#111827","--text2":"#4b5563","--text3":"#9ca3af","--border":"#e5e7eb","--radius":"8px","--shadow":"0 1px 4px rgba(0,0,0,0.06)" },
    preview: { badge:{bg:"#eef0ff",color:"#5b6af0",border:"#d4d8ff"}, btn:{bg:"transparent",color:"#5b6af0",border:"#5b6af0"}, btnPrimary:{bg:"#5b6af0",color:"#fff"}, card:{bg:"#ffffff",border:"#e5e7eb"}, tag:"#8b95f5" },
    description: "Neutral, clear, efficient. Every interaction reduces friction. Linear/Notion-grade visual restraint for the tools people live in daily."
  },
  {
    id: "access", name: "SIGNAL", tagline: "High Contrast Accessible", category: "Accessible",
    bestFor: "Government, healthcare, public services, inclusive digital products",
    tone: "Crystal clear, inclusive, zero ambiguity",
    fonts: { display: "'Atkinson Hyperlegible', sans-serif", body: "'Atkinson Hyperlegible', sans-serif", displayUrl: "https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&display=swap" },
    vars: { "--bg":"#ffffff","--bg2":"#f4f4f4","--bg3":"#e8e8e8","--surface":"#ffffff","--surface2":"#f4f4f4","--accent":"#005fcc","--accent2":"#cc4400","--text":"#000000","--text2":"#1a1a1a","--text3":"#595959","--border":"#767676","--radius":"4px","--shadow":"0 0 0 3px rgba(0,95,204,0.3)" },
    preview: { badge:{bg:"#005fcc",color:"#fff",border:"#005fcc"}, btn:{bg:"#fff",color:"#000000",border:"#000000"}, btnPrimary:{bg:"#005fcc",color:"#fff"}, card:{bg:"#ffffff",border:"#767676"}, tag:"#cc4400" },
    description: "WCAG AAA. Pure black on white. Focus rings you can see from across the room. Designed for every human, not just the average one."
  },
  {
    id: "cyberpunk", name: "TOKYO", tagline: "Cyberpunk Tokyo", category: "Digital",
    bestFor: "Gaming, anime culture, streetwear, tech subculture",
    tone: "Intense, layered, hyperstimulated — Tokyo at 3am",
    fonts: { display: "'Zen Dots', sans-serif", body: "'M PLUS 1', sans-serif", displayUrl: "https://fonts.googleapis.com/css2?family=Zen+Dots&family=M+PLUS+1:wght@300;400;500&display=swap" },
    vars: { "--bg":"#08010f","--bg2":"#120220","--bg3":"#1c0333","--surface":"#1e0535","--surface2":"#260740","--accent":"#ff2d78","--accent2":"#ffe600","--text":"#fff0f8","--text2":"#cc80a8","--text3":"#7a3055","--border":"#ff2d7840","--radius":"0px","--shadow":"0 0 24px rgba(255,45,120,0.25)" },
    preview: { badge:{bg:"#ff2d7825",color:"#ff2d78",border:"#ff2d7855"}, btn:{bg:"transparent",color:"#ff2d78",border:"#ff2d7870"}, btnPrimary:{bg:"#ff2d78",color:"#08010f"}, card:{bg:"#1e0535",border:"#ff2d7835"}, tag:"#ffe600" },
    description: "Hot pink neon on near-black void. Kanji grid overlays. Yellow as electric punctuation. This city never dims and neither should your UI."
  },
  {
    id: "coastal", name: "MARE", tagline: "Mediterranean Coastal", category: "Lifestyle",
    bestFor: "Travel, hospitality, tourism, coastal lifestyle brands",
    tone: "Open, warm, sun-drenched — effortlessly inviting",
    fonts: { display: "'Italiana', serif", body: "'Raleway', sans-serif", displayUrl: "https://fonts.googleapis.com/css2?family=Italiana&family=Raleway:wght@300;400;500&display=swap" },
    vars: { "--bg":"#f7f4ee","--bg2":"#eee9df","--bg3":"#e4ddd0","--surface":"#fdfaf5","--surface2":"#f3eee5","--accent":"#1a6e9c","--accent2":"#c0622a","--text":"#1c2e35","--text2":"#4a6470","--text3":"#8aa0a8","--border":"#c8d4d8","--radius":"6px","--shadow":"0 2px 10px rgba(28,46,53,0.08)" },
    preview: { badge:{bg:"#1a6e9c20",color:"#1a6e9c",border:"#1a6e9c40"}, btn:{bg:"transparent",color:"#1a6e9c",border:"#1a6e9c"}, btnPrimary:{bg:"#1a6e9c",color:"#fdfaf5"}, card:{bg:"#fdfaf5",border:"#c8d4d8"}, tag:"#c0622a" },
    description: "Cerulean sea, warm limestone, terracotta fragments. The Adriatic in late August. Your interface should feel like a place people want to stay."
  },
  {
    id: "genz", name: "MUTED", tagline: "Gen Z Quiet Luxury", category: "Lifestyle",
    bestFor: "Skincare, lifestyle DTC, fashion, wellness subscriptions",
    tone: "Understated, effortless, anti-loud luxury",
    fonts: { display: "'Cormorant', serif", body: "'Mulish', sans-serif", displayUrl: "https://fonts.googleapis.com/css2?family=Cormorant:ital,wght@0,300;0,400;1,300&family=Mulish:wght@300;400;500&display=swap" },
    vars: { "--bg":"#f3f0eb","--bg2":"#ece8e1","--bg3":"#e0dbd3","--surface":"#f9f7f3","--surface2":"#f0ece5","--accent":"#7a7060","--accent2":"#a88c7c","--text":"#2a2520","--text2":"#6a6055","--text3":"#a89e90","--border":"#d0c8be","--radius":"3px","--shadow":"0 1px 6px rgba(42,37,32,0.07)" },
    preview: { badge:{bg:"#7a706020",color:"#7a7060",border:"#7a706040"}, btn:{bg:"transparent",color:"#2a2520",border:"#7a7060"}, btnPrimary:{bg:"#2a2520",color:"#f9f7f3"}, card:{bg:"#f9f7f3",border:"#d0c8be"}, tag:"#a88c7c" },
    description: "Sage, dusty rose, warm oat. The aesthetic of having nothing to prove. Luxury through subtraction — no logos, no noise, just texture."
  },
  {
    id: "terminal", name: "ROOT", tagline: "Hacker Terminal", category: "Digital",
    bestFor: "Developer tools, CLI products, security platforms, hacker culture",
    tone: "Raw utility, pure function — no ornament, only signal",
    fonts: { display: "'VT323', monospace", body: "'Courier Prime', monospace", displayUrl: "https://fonts.googleapis.com/css2?family=VT323&family=Courier+Prime:wght@400;700&display=swap" },
    vars: { "--bg":"#000000","--bg2":"#0a0a0a","--bg3":"#111111","--surface":"#0d0d0d","--surface2":"#151515","--accent":"#00ff41","--accent2":"#00cc33","--text":"#00ff41","--text2":"#00bb30","--text3":"#007720","--border":"#00ff4130","--radius":"0px","--shadow":"none" },
    preview: { badge:{bg:"#00ff4115",color:"#00ff41",border:"#00ff4140"}, btn:{bg:"transparent",color:"#00ff41",border:"#00ff4160"}, btnPrimary:{bg:"#00ff41",color:"#000000"}, card:{bg:"#0d0d0d",border:"#00ff4130"}, tag:"#00cc33" },
    description: "Phosphor green on pure black. No radius. No shadow. No decoration. Every character is load-bearing. This is the machine talking back."
  },
  {
    id: "startup", name: "LAUNCH", tagline: "Warm Startup", category: "SaaS",
    bestFor: "Early-stage startups, productivity apps, friendly SaaS",
    tone: "Energetic, approachable, optimistic — doing things",
    fonts: { display: "'Cabinet Grotesk', sans-serif", body: "'Epilogue', sans-serif", displayUrl: "https://fonts.googleapis.com/css2?family=Epilogue:wght@300;400;500;600&display=swap" },
    vars: { "--bg":"#fffbf7","--bg2":"#fff3e8","--bg3":"#fde8d0","--surface":"#ffffff","--surface2":"#fff8f2","--accent":"#f97316","--accent2":"#f59e0b","--text":"#1c0f00","--text2":"#6b4020","--text3":"#b07040","--border":"#f0d8c0","--radius":"10px","--shadow":"0 2px 12px rgba(249,115,22,0.1)" },
    preview: { badge:{bg:"#fff3e8",color:"#ea6c00",border:"#fdd0a0"}, btn:{bg:"transparent",color:"#f97316",border:"#f97316"}, btnPrimary:{bg:"#f97316",color:"#fff"}, card:{bg:"#ffffff",border:"#f0d8c0"}, tag:"#f59e0b" },
    description: "Orange warmth, amber glow, cream canvas. The UI equivalent of a team that ships on Friday. Fast, friendly, and genuinely excited to help."
  },
  {
    id: "swiss", name: "GRID", tagline: "Swiss International", category: "Editorial",
    bestFor: "Design studios, architecture, institutions, typographic brands",
    tone: "Rigorous, structural, typography-first",
    fonts: { display: "'Neue Haas Grotesk', 'Helvetica Neue', sans-serif", body: "'Helvetica Neue', Arial, sans-serif", displayUrl: "" },
    vars: { "--bg":"#ffffff","--bg2":"#f5f5f5","--bg3":"#ebebeb","--surface":"#ffffff","--surface2":"#f5f5f5","--accent":"#e63312","--accent2":"#000000","--text":"#000000","--text2":"#444444","--text3":"#888888","--border":"#cccccc","--radius":"0px","--shadow":"none" },
    preview: { badge:{bg:"#e63312",color:"#fff",border:"#e63312"}, btn:{bg:"transparent",color:"#000000",border:"#000000"}, btnPrimary:{bg:"#000000",color:"#ffffff"}, card:{bg:"#ffffff",border:"#cccccc"}, tag:"#e63312" },
    description: "The grid is not a tool — it is a worldview. Helvetica at every weight. Red as the only colour that matters. International style, no apologies."
  },
  {
    id: "milkstone", name: "MILKSTONE", tagline: "Soft Modern Luxury", category: "Luxury",
    bestFor: "Specialty coffee, skincare, artisanal brands, Japanese-inspired retail",
    tone: "Calm, tactile, quiet premium — sensory without spectacle",
    fonts: { display: "'Shippori Mincho', serif", body: "'Zen Kaku Gothic New', sans-serif", displayUrl: "https://fonts.googleapis.com/css2?family=Shippori+Mincho:wght@400;500;700&family=Zen+Kaku+Gothic+New:wght@300;400;500&display=swap" },
    vars: { "--bg":"#f9f7f4","--bg2":"#f2efe9","--bg3":"#e9e5dc","--surface":"#fdfcfa","--surface2":"#f5f2ec","--accent":"#6b5c4c","--accent2":"#a89080","--text":"#2a2018","--text2":"#6a5848","--text3":"#b0a090","--border":"#ddd8ce","--radius":"2px","--shadow":"0 1px 8px rgba(42,32,24,0.07)" },
    preview: { badge:{bg:"#6b5c4c20",color:"#6b5c4c",border:"#6b5c4c40"}, btn:{bg:"transparent",color:"#6b5c4c",border:"#6b5c4c"}, btnPrimary:{bg:"#6b5c4c",color:"#fdfcfa"}, card:{bg:"#fdfcfa",border:"#ddd8ce"}, tag:"#a89080" },
    description: "Warm off-whites, milk foam cream, soft charcoal. High-end café interiors crossed with Japanese ceramic minimalism. Silence as design language."
  },
  {
    id: "sablechrome", name: "SABLE", tagline: "Dark Neutral Luxury SaaS", category: "SaaS",
    bestFor: "Fintech, premium SaaS, high-ticket e-commerce, professional services",
    tone: "Controlled, serious, expensive — Stripe-level polish but darker",
    fonts: { display: "'Instrument Serif', serif", body: "'Instrument Sans', sans-serif", displayUrl: "https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Instrument+Sans:wght@300;400;500&display=swap" },
    vars: { "--bg":"#0e0d0c","--bg2":"#161514","--bg3":"#1e1c1a","--surface":"#1c1a18","--surface2":"#242220","--accent":"#c8c0b4","--accent2":"#888078","--text":"#f0ece6","--text2":"#9a9088","--text3":"#5a5048","--border":"#2e2c28","--radius":"6px","--shadow":"0 4px 20px rgba(0,0,0,0.5)" },
    preview: { badge:{bg:"#c8c0b420",color:"#c8c0b4",border:"#c8c0b440"}, btn:{bg:"transparent",color:"#c8c0b4",border:"#c8c0b450"}, btnPrimary:{bg:"#c8c0b4",color:"#0e0d0c"}, card:{bg:"#1c1a18",border:"#2e2c28"}, tag:"#888078" },
    description: "Deep espresso, graphite, brushed silver. When luxury doesn't need to announce itself. The UI equivalent of a matte black card."
  },
  {
    id: "oatlatte", name: "LATTE", tagline: "Warm Everyday Premium", category: "Lifestyle",
    bestFor: "Coffee retail, food brands, lifestyle DTC, third-wave café brands",
    tone: "Approachable luxury — not sterile, not cheap",
    fonts: { display: "'Fraunces', serif", body: "'Albert Sans', sans-serif", displayUrl: "https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,300;0,400;1,300&family=Albert+Sans:wght@300;400;500&display=swap" },
    vars: { "--bg":"#faf5ee","--bg2":"#f3ead8","--bg3":"#e8dfc8","--surface":"#fdfaf3","--surface2":"#f5eedc","--accent":"#7a5c2e","--accent2":"#b88c50","--text":"#2c1e08","--text2":"#6a4e28","--text3":"#aa8e60","--border":"#d8c8a8","--radius":"8px","--shadow":"0 2px 8px rgba(44,30,8,0.08)" },
    preview: { badge:{bg:"#7a5c2e20",color:"#7a5c2e",border:"#7a5c2e40"}, btn:{bg:"transparent",color:"#7a5c2e",border:"#7a5c2e"}, btnPrimary:{bg:"#7a5c2e",color:"#fdfaf3"}, card:{bg:"#fdfaf3",border:"#d8c8a8"}, tag:"#b88c50" },
    description: "Oat beige, latte foam, caramel, soft cocoa. Third-wave coffee shops and Scandinavian bakeries. Premium that feels like it was made for you."
  },
  {
    id: "arcticsilk", name: "ARCTIC", tagline: "Ultra Clean Calm Commerce", category: "Tech",
    bestFor: "Tech retail, wellness products, premium subscriptions, Nordic brands",
    tone: "Breathable, trust-heavy, frictionless — Apple Store meets Nordic spa",
    fonts: { display: "'Lexend', sans-serif", body: "'Lexend', sans-serif", displayUrl: "https://fonts.googleapis.com/css2?family=Lexend:wght@300;400;500;600&display=swap" },
    vars: { "--bg":"#f6f8fa","--bg2":"#edf1f5","--bg3":"#e2e8ef","--surface":"#ffffff","--surface2":"#f4f7fa","--accent":"#2c6fad","--accent2":"#6aabd4","--text":"#0f1f30","--text2":"#4a6880","--text3":"#90aabf","--border":"#ccd8e4","--radius":"10px","--shadow":"0 2px 10px rgba(15,31,48,0.06)" },
    preview: { badge:{bg:"#2c6fad18",color:"#2c6fad",border:"#2c6fad35"}, btn:{bg:"transparent",color:"#2c6fad",border:"#2c6fad"}, btnPrimary:{bg:"#2c6fad",color:"#fff"}, card:{bg:"#ffffff",border:"#ccd8e4"}, tag:"#6aabd4" },
    description: "Near-white with blue tint. Ice gray, pale navy. Every surface breathes. Trust is built through stillness — this palette never raises its voice."
  },
  {
    id: "brassatelier", name: "ATELIER", tagline: "Heritage Modern Luxury", category: "Luxury",
    bestFor: "Specialty goods, coffee roasters, heritage brands, boutique retail",
    tone: "Crafted, artisanal — built not designed",
    fonts: { display: "'IM Fell English', serif", body: "'Spectral', serif", displayUrl: "https://fonts.googleapis.com/css2?family=IM+Fell+English:ital@0;1&family=Spectral:wght@300;400;500&display=swap" },
    vars: { "--bg":"#f4f0e4","--bg2":"#ece7d8","--bg3":"#e0d8c4","--surface":"#faf7ee","--surface2":"#f0ece0","--accent":"#2d4a2a","--accent2":"#8c7840","--text":"#1a1408","--text2":"#504030","--text3":"#908070","--border":"#c8bc9c","--radius":"2px","--shadow":"1px 2px 6px rgba(26,20,8,0.1)" },
    preview: { badge:{bg:"#2d4a2a20",color:"#2d4a2a",border:"#2d4a2a45"}, btn:{bg:"transparent",color:"#1a1408",border:"#8c7840"}, btnPrimary:{bg:"#2d4a2a",color:"#faf7ee"}, card:{bg:"#faf7ee",border:"#c8bc9c"}, tag:"#8c7840" },
    description: "Muted brass gold, deep forest green, parchment cream. Old European workshop meets modern boutique. Patina is a feature, not a flaw."
  },
  {
    id: "mochaneon", name: "ESPRESSO", tagline: "Modern Coffee Energy", category: "Lifestyle",
    bestFor: "Coffee subscriptions, Gen Z roasters, urban specialty cafés",
    tone: "Energetic but still premium — the 6am double shot",
    fonts: { display: "'Clash Display', 'Space Grotesk', sans-serif", body: "'Space Grotesk', sans-serif", displayUrl: "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600&display=swap" },
    vars: { "--bg":"#120a04","--bg2":"#1c1008","--bg3":"#28160c","--surface":"#221408","--surface2":"#2e1c0e","--accent":"#ff9500","--accent2":"#ffe0a0","--text":"#fff4e0","--text2":"#c8a070","--text3":"#785038","--border":"#3c2010","--radius":"4px","--shadow":"0 4px 20px rgba(255,149,0,0.12)" },
    preview: { badge:{bg:"#ff950025",color:"#ff9500",border:"#ff950050"}, btn:{bg:"transparent",color:"#ff9500",border:"#ff950060"}, btnPrimary:{bg:"#ff9500",color:"#120a04"}, card:{bg:"#221408",border:"#3c2010"}, tag:"#ffe0a0" },
    description: "Dark roast brown base. Amber neon highlights. Cream UI. Coffee at night. Urban roasters who blend craft with culture."
  },
  {
    id: "stonesteam", name: "FORGE", tagline: "Industrial Calm", category: "Lifestyle",
    bestFor: "Café chains, roasters, boutique hospitality, architectural firms",
    tone: "Grounded, architectural, mature — substance over style",
    fonts: { display: "'Schibsted Grotesk', 'Work Sans', sans-serif", body: "'Work Sans', sans-serif", displayUrl: "https://fonts.googleapis.com/css2?family=Work+Sans:wght@300;400;500;600&display=swap" },
    vars: { "--bg":"#f0edea","--bg2":"#e6e2de","--bg3":"#dad5d0","--surface":"#f7f5f2","--surface2":"#ede9e5","--accent":"#2c2825","--accent2":"#9a6848","--text":"#1a1612","--text2":"#5a5048","--text3":"#9a9088","--border":"#c8c0b8","--radius":"3px","--shadow":"0 1px 4px rgba(26,22,18,0.09)" },
    preview: { badge:{bg:"#2c282520",color:"#2c2825",border:"#2c282545"}, btn:{bg:"transparent",color:"#1a1612",border:"#2c2825"}, btnPrimary:{bg:"#1a1612",color:"#f7f5f2"}, card:{bg:"#f7f5f2",border:"#c8c0b8"}, tag:"#9a6848" },
    description: "Concrete gray, warm steam beige, black steel, soft copper. The tactile solidity of materials you can touch. Architecture as interface."
  },
  {
    id: "velvetux", name: "VELVET", tagline: "Soft Premium Commerce", category: "Luxury",
    bestFor: "Beauty, fashion, premium lifestyle commerce, editorial retail",
    tone: "Soft luxury, emotionally calm — cashmere in CSS",
    fonts: { display: "'Gilda Display', serif", body: "'Karla', sans-serif", displayUrl: "https://fonts.googleapis.com/css2?family=Gilda+Display&family=Karla:wght@300;400;500&display=swap" },
    vars: { "--bg":"#faf5f8","--bg2":"#f2eaf0","--bg3":"#e8dde6","--surface":"#fefcfd","--surface2":"#f7f0f5","--accent":"#7c3060","--accent2":"#c08090","--text":"#1e0c18","--text2":"#6a3858","--text3":"#b090a0","--border":"#e0d0da","--radius":"6px","--shadow":"0 2px 12px rgba(30,12,24,0.07)" },
    preview: { badge:{bg:"#7c306020",color:"#7c3060",border:"#7c306040"}, btn:{bg:"transparent",color:"#7c3060",border:"#7c3060"}, btnPrimary:{bg:"#7c3060",color:"#fefcfd"}, card:{bg:"#fefcfd",border:"#e0d0da"}, tag:"#c08090" },
    description: "Muted plum, dusty rose, warm gray. Luxury skincare UI meets editorial styling. Emotion is the product — the palette just sets the stage."
  },
  {
    id: "matchanoir", name: "MATCHA", tagline: "East Asian Minimal Luxury", category: "Luxury",
    bestFor: "Specialty tea, Japanese coffee, wellness retail, Kyoto-inspired brands",
    tone: "Ritualistic, calm, refined — every interaction is intentional",
    fonts: { display: "'Noto Serif JP', serif", body: "'Noto Sans JP', sans-serif", displayUrl: "https://fonts.googleapis.com/css2?family=Noto+Serif+JP:wght@300;400;500&family=Noto+Sans+JP:wght@300;400;500&display=swap" },
    vars: { "--bg":"#f8f7f2","--bg2":"#f0efe8","--bg3":"#e5e3d8","--surface":"#fdfcf8","--surface2":"#f5f4ee","--accent":"#3d5c20","--accent2":"#c8a830","--text":"#1a1c14","--text2":"#505840","--text3":"#90987a","--border":"#d0cfc0","--radius":"1px","--shadow":"0 1px 6px rgba(26,28,20,0.08)" },
    preview: { badge:{bg:"#3d5c2020",color:"#3d5c20",border:"#3d5c2045"}, btn:{bg:"transparent",color:"#3d5c20",border:"#3d5c20"}, btnPrimary:{bg:"#3d5c20",color:"#fdfcf8"}, card:{bg:"#fdfcf8",border:"#d0cfc0"}, tag:"#c8a830" },
    description: "Matcha green, charcoal ink, rice paper white, subtle gold. Japanese tea house meets modern Kyoto branding. The product is ceremony."
  },
  {
    id: "clearwater", name: "CLEAR", tagline: "Trust-first Minimal SaaS", category: "SaaS",
    bestFor: "Marketplaces, commerce infrastructure, fintech, healthcare SaaS",
    tone: "Safe, reliable, transparent — clarity as brand value",
    fonts: { display: "'Manrope', sans-serif", body: "'Manrope', sans-serif", displayUrl: "https://fonts.googleapis.com/css2?family=Manrope:wght@300;400;500;600&display=swap" },
    vars: { "--bg":"#f5f8fc","--bg2":"#eaf0f8","--bg3":"#dde7f3","--surface":"#ffffff","--surface2":"#f0f5fb","--accent":"#1a5fa8","--accent2":"#3d9fd4","--text":"#0c1e35","--text2":"#3a6080","--text3":"#80a8c8","--border":"#c5d8ec","--radius":"8px","--shadow":"0 1px 6px rgba(12,30,53,0.07)" },
    preview: { badge:{bg:"#1a5fa818",color:"#1a5fa8",border:"#1a5fa838"}, btn:{bg:"transparent",color:"#1a5fa8",border:"#1a5fa8"}, btnPrimary:{bg:"#1a5fa8",color:"#fff"}, card:{bg:"#ffffff",border:"#c5d8ec"}, tag:"#3d9fd4" },
    description: "Clear blue, clean white, slate gray. Financial clarity and healthcare-grade UX. The interface says: you can trust what you're seeing here."
  }
];

export default palettes;
export const CATEGORIES = ["All", "Digital", "SaaS", "Luxury", "Lifestyle", "Editorial", "Expressive", "Tech", "Accessible", "Brand"];

export function loadFont(url) {
  if (!url || document.querySelector(`link[href="${url}"]`)) return;
  const link = document.createElement("link");
  link.rel = "stylesheet"; link.href = url;
  document.head.appendChild(link);
}

export function generatePromptBlock(palette) {
  const cssVars = Object.entries(palette.vars)
    .map(([k, v]) => `  ${k}: ${v};`).join("\n");
  return `## Design System: ${palette.name} — ${palette.tagline}

### Personality
${palette.description}

### Best For
${palette.bestFor}

### Tone
${palette.tone}

### Typography
- Display font: ${palette.fonts.display.replace(/'/g, "").split(",")[0].trim()}
- Body font: ${palette.fonts.body.replace(/'/g, "").split(",")[0].trim()}
- Display is used for headings, hero text, and brand moments
- Body is used for all UI text, labels, and prose

### CSS Design Tokens
\`\`\`css
:root {
${cssVars}
  --font-display: ${palette.fonts.display};
  --font-body: ${palette.fonts.body};
}
\`\`\`

### Component Guidelines
- Border radius: ${palette.vars["--radius"]} (apply consistently to all interactive elements)
- Primary button: background ${palette.preview.btnPrimary.bg}, text ${palette.preview.btnPrimary.color}
- Ghost button: transparent background, ${palette.preview.btn.color} text, 1.5px border
- Badges/tags: use accent color at 15% opacity for background, full accent for text
- Cards: use --surface background with 1px --border border and --shadow
- All text must use --text, --text2, or --text3 — never hardcoded colors

### AI Instruction
When building any frontend component, page, or interface: apply the ${palette.name} palette above exactly as specified. Use the CSS variables for every color decision. Load the display font for all headings (h1–h3) and the body font for all other text. Maintain the spacing and radius values. The overall mood should feel: ${palette.tone.toLowerCase()}. Do not introduce colors, fonts, or radii outside this system.`;
}
