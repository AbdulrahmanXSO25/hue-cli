import { Routes, Route, useLocation } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Landing from "./pages/Landing";
import Explorer from "./pages/Explorer";
import About from "./pages/About";

export default function App() {
  const { pathname } = useLocation();
  const isExplorer = pathname.startsWith("/explorer");

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        minHeight: "100vh",
        background: "#020408",
      }}
    >
      {!isExplorer && <Header />}

      <main style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/explorer" element={<Explorer />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>

      {!isExplorer && <Footer />}
    </div>
  );
}
