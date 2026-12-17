import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { HERO_ROLE } from "../../content";

// The two halves follow the silhouette of the 160 × 160 navbar mark.
function Owl() {
  return (
    <svg className="intro-owl" viewBox="0 0 160 160" aria-hidden="true">
      <defs>
        <linearGradient id="owl-feathers" x2="0" y2="1">
          <stop stopColor="#40e1ce" />
          <stop offset="1" stopColor="#00958f" />
        </linearGradient>
        <mask id="owl-trace" maskUnits="userSpaceOnUse" x="0" y="0" width="160" height="160">
          {[0, 1].map((side) => (
            <g key={side} transform={side ? "translate(160 0) scale(-1 1)" : undefined}
              fill="none" stroke="white" strokeLinecap="round">
              <path className="intro-cheek" pathLength="1" strokeWidth="20"
                d="M80 144 C40 126 15 109 15 80 Q15 57 29 39" />
              <path className="intro-brow" pathLength="1" strokeWidth="32"
                d="M10 5 C13 42 57 29 81 70" />
            </g>
          ))}
        </mask>
      </defs>
      <path mask="url(#owl-trace)" fill="url(#owl-feathers)" fillRule="evenodd"
        d="M12 7 C14 29 60 29 80 59 C100 29 146 29 148 7
           Q160 29 140 44 Q151 60 151 80 C151 113 126 131 80 152
           C34 131 9 113 9 80 Q9 60 20 44 Q0 29 12 7 Z
           M33 49 Q22 62 22 80 C22 104 43 119 80 137
           C117 119 138 104 138 80 Q138 62 127 49 Q97 54 80 80 Q63 54 33 49 Z" />
      <path className="intro-beak" fill="#07b4aa" d="M70 90 Q80 82 90 90 L80 108 Z" />
      <g className="intro-eyes" fill="#ffab09">
        <circle cx="49" cy="75" r="6.5" />
        <circle cx="111" cy="75" r="6.5" />
      </g>
    </svg>
  );
}

export default function IntroSplash() {
  const intro = useRef(null);
  const [finished, setFinished] = useState(false);
  const finishIntro = useCallback(() => {
    delete document.documentElement.dataset.owlIntro;
    setFinished(true);
  }, []);

  useEffect(() => {
    if (finished) return;
    // The CSS clock starts before hydration, including on slow connections.
    if (!document.documentElement.hasAttribute("data-owl-intro") ||
        getComputedStyle(intro.current).visibility === "hidden") {
      finishIntro();
      return;
    }

    const scene = intro.current;
    const mark = scene.querySelector(".intro-mark");
    const logo = document.getElementById("nav-owl");
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");

    // Measure the stationary wrapper so a resize during flight doesn't shift the target.
    function positionOwl() {
      const start = mark.getBoundingClientRect();
      const end = logo.getBoundingClientRect();
      scene.style.setProperty("--dock-x", `${end.x + end.width / 2 - start.x - start.width / 2}px`);
      scene.style.setProperty("--dock-y", `${end.y + end.height / 2 - start.y - start.height / 2}px`);
      scene.style.setProperty("--dock-scale", end.width / start.width);
    }
    function handleKey(event) {
      if (event.key === "Escape") finishIntro();
    }
    const observer = new ResizeObserver(positionOwl);
    positionOwl();
    observer.observe(scene);
    observer.observe(mark.parentElement);
    window.addEventListener("keydown", handleKey);
    window.addEventListener("scroll", finishIntro, { passive: true });
    motion.addEventListener("change", finishIntro);
    return () => {
      observer.disconnect();
      window.removeEventListener("keydown", handleKey);
      window.removeEventListener("scroll", finishIntro);
      motion.removeEventListener("change", finishIntro);
    };
  }, [finished, finishIntro]);

  if (finished) return null;

  return (
    <div
      className="owl-intro"
      ref={intro}
      onAnimationEnd={(event) => {
        if (event.target === intro.current) finishIntro();
      }}
    >
      <div className="intro-night" aria-hidden="true">
        <div className="intro-sky" />
      </div>
      <div className="intro-signature" aria-hidden="true">
        <div className="intro-mark">
          <Owl />
        </div>
        <div className="intro-name">Temitope Olaniyan</div>
        <div className="intro-role">{HERO_ROLE}</div>
      </div>
      <button className="intro-skip" type="button" onClick={finishIntro}
        onBlur={finishIntro} aria-label="Skip intro">
        Skip <ArrowRight size={16} aria-hidden="true" />
      </button>
    </div>
  );
}
