import { useState } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import MacBookIntro from "./components/MacBookIntro.jsx";
import TelefoanePage from "./pages/TelefoanePage.jsx";
import TelefonDetaliuPage from "./pages/TelefonDetaliuPage.jsx";
import DesprePage from "./pages/DesprePage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";

export default function App() {
  const location = useLocation();
  const [showIntro, setShowIntro] = useState(() => {
    try {
      return (
        location.pathname === "/" &&
        sessionStorage.getItem("phonestore_intro_seen") !== "1"
      );
    } catch {
      return false;
    }
  });

  return (
    <>
      {showIntro && <MacBookIntro onEnter={() => setShowIntro(false)} />}

      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<TelefoanePage />} />
          <Route path="/telefoane/:id" element={<TelefonDetaliuPage />} />
          <Route path="/despre" element={<DesprePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </>
  );
}
