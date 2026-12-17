import { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "../components/layout/Navbar";
import CustomCursor from "../components/cursor/CustomCursor";
import IntroSplash from "../components/ui/IntroSplash";

export default function RootLayout() {
  const { pathname, hash } = useLocation();
  const [showIntro, setShowIntro] = useState(false);

  useEffect(() => {
    if (!hash) window.scrollTo({ top: 0, behavior: "instant" });
    if (pathname !== "/" || hash || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    try {
      if (!sessionStorage.getItem("portfolio_intro_seen_v1")) {
        sessionStorage.setItem("portfolio_intro_seen_v1", "true");
        setShowIntro(true);
      }
    } catch {
      // Keep the portfolio usable when storage is unavailable.
    }
  }, [pathname, hash]);

  return (
    <>
      {showIntro && pathname === "/" && <IntroSplash onComplete={() => setShowIntro(false)} />}
      <CustomCursor />
      <Navbar />
      <main>
        <Outlet />
      </main>
    </>
  );
}
