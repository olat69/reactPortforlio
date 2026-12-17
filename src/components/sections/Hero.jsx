import { useEffect, useRef } from "react";
import { ExternalLink } from "lucide-react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { HERO_CONTENT, HERO_ROLE } from "../../content";

gsap.registerPlugin(SplitText);

const HERO_NAME = "Temitope Olaniyan";

export default function Hero() {
  const nameRef = useRef(null);
  const subtitleRef = useRef(null);
  const ctaRef = useRef(null);
  const bgRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    // The intro coordinates its own hero entrance with the owl's landing.
    if (prefersReduced || document.documentElement.hasAttribute("data-owl-intro")) return;

    const ctx = gsap.context(() => {
      /* Split name into words */
      const split = new SplitText(nameRef.current, { type: "words" });

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(split.words, {
        y: 48,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
      })
        .from(
          subtitleRef.current,
          { y: 20, opacity: 0, duration: 0.6 },
          "-=0.4",
        )
        .from(ctaRef.current, { y: 16, opacity: 0, duration: 0.5 }, "-=0.3")
        .from(
          imageRef.current,
          { scale: 0.92, opacity: 0, duration: 0.9, ease: "power2.out" },
          "-=0.9",
        );
    });

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      style={{
        minHeight: "100svh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
        paddingTop: "80px",
      }}
    >
      {/* Animated gradient background */}
      <div
        ref={bgRef}
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 0,
          background: "var(--color-bg-0)",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(ellipse 80% 60% at 20% 40%, color-mix(in srgb, var(--color-accent) 6%, transparent) 0%, transparent 70%)",
            animation: "heroGlow 10s ease-in-out infinite alternate",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(ellipse 60% 50% at 80% 70%, color-mix(in srgb, var(--color-bg-2) 60%, transparent) 0%, transparent 70%)",
            animation: "heroGlow2 10s ease-in-out infinite alternate",
          }}
        />
      </div>

      <div
        className="content-wrap hero-grid"
        style={{ position: "relative", zIndex: 1 }}
      >
        <div className="hero-text">
          {/* Eyebrow label */}
          <p
            className="type-label"
            style={{ marginBottom: "1.5rem", color: "var(--color-accent)" }}
          >
            {HERO_ROLE}
          </p>

          {/* Hero name */}
          <h1
            ref={nameRef}
            className="type-hero"
            style={{ marginBottom: "2rem", maxWidth: "14ch" }}
          >
            {HERO_NAME}
          </h1>

          {/* Subtitle */}
          <p
            ref={subtitleRef}
            className="type-subtitle"
            style={{ maxWidth: "42ch", marginBottom: "3rem" }}
          >
            {HERO_CONTENT}
          </p>

          {/* CTAs */}
          <div ref={ctaRef} className="hero-cta-row">
            <a
              href="https://docs.google.com/document/d/1UvCHLDr2m6x2w6MsHlWoMp9f56tgFgyBEmQDUHsPBOo/edit?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View CV"
              data-cursor="hover"
              className="hero-download-cta"
            >
              <span className="hero-download-icon" aria-hidden="true">
                <ExternalLink size={16} strokeWidth={2} />
              </span>
              <span>View CV</span>
            </a>
          </div>
        </div>

        {/* Hero portrait */}
        <div ref={imageRef} className="hero-image" aria-hidden="false">
          <img src="/hero.jpeg" alt="Temitope Olaniyan" width={1080} height={1080} loading="eager" />
        </div>
      </div>

      {/* Scroll hint */}
      <div
        style={{
          position: "absolute",
          bottom: "2.5rem",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "0.5rem",
          zIndex: 1,
        }}
      >
        <span
          className="type-label"
          style={{
            color:
              "color-mix(in srgb, var(--color-text-primary) 70%, var(--color-accent))",
            fontSize: "0.75rem",
            letterSpacing: "0.12em",
            opacity: 0.95,
            textShadow:
              "0 0 14px color-mix(in srgb, var(--color-accent) 20%, transparent)",
          }}
        >
          scroll
        </span>
        <div
          style={{
            width: "2px",
            height: "56px",
            borderRadius: "999px",
            background:
              "linear-gradient(to bottom, var(--color-accent), color-mix(in srgb, var(--color-text-primary) 40%, transparent), transparent)",
            boxShadow:
              "0 0 14px color-mix(in srgb, var(--color-accent) 35%, transparent)",
            animation: "scrollLine 2s ease-in-out infinite",
          }}
        />
      </div>
    </section>
  );
}
