import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "../components/layout/Navbar";
import CustomCursor from "../components/cursor/CustomCursor";
import IntroSplash from "../components/ui/IntroSplash";

export default function RootLayout() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) window.scrollTo({ top: 0, behavior: "instant" });
    if (pathname !== "/" || hash) delete document.documentElement.dataset.owlIntro;
  }, [pathname, hash]);

  return (
    <>
      {pathname === "/" && <IntroSplash />}
      <CustomCursor />
      <Navbar />
      <main>
        <Outlet />
      </main>
    </>
  );
}
