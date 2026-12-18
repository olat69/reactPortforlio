import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import profilePic from "../../assets/me-2.jpg";
import { ABOUT_TEXT } from "../../content";

gsap.registerPlugin(ScrollTrigger);

const ABOUT_PARAGRAPHS = [
  ABOUT_TEXT,
  "An interest in building solutions took shape while studying computer science, where exposure to software development showed how an idea could become something people use. That interest grew into a focus on shaping products that make a meaningful difference in everyday activities.",
  "That focus carries through the entire process, from understanding the problem and collaborating on decisions to designing, building and improving the software. Clear interfaces and dependable systems matter because the experience should remain useful long after the first prototype.",
  "AI is an important part of that perspective. Its value extends beyond helping build software or adding visible features: thoughtfully integrated into a system’s architecture, it can help software work more intelligently and efficiently.",
];

export default function About() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-about-anim]", {
        y: 30,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      style={{ paddingBlock: "var(--spacing-section)" }}
    >
      <div className="content-wrap">
        {/* Section label */}
        <p
          className="type-label"
          data-about-anim
          style={{ marginBottom: "1rem", color: "var(--color-accent)" }}
        >
          About
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "4rem",
          }}
          className="md-grid-2"
        >
          {/* Photo on the left */}
          <div
            data-about-anim
            style={{
              position: "relative",
              alignSelf: "start",
            }}
            data-cursor="hover"
          >
            <div
              style={{
                overflow: "hidden",
                borderRadius: "4px",
                border: "1px solid var(--color-border)",
              }}
            >
              <img
                src={profilePic}
                loading="lazy"
                width={810}
                height={1080}
                alt="Temitope Olaniyan"
                style={{
                  width: "100%",
                  height: "auto",
                  display: "block",
                  transition: "transform 0.5s ease-out",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.transform = "scale(1.03)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.transform = "scale(1)")
                }
              />
            </div>
            {/* Offset accent border */}
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                inset: 0,
                border: "1px solid var(--color-accent)",
                borderRadius: "4px",
                transform: "translate(-10px, 10px)",
                zIndex: -1,
                opacity: 0.35,
              }}
            />
          </div>

          {/* Text on the right */}
          <div>
            <h2
              className="type-section"
              data-about-anim
              style={{ marginBottom: "2rem" }}
            >
              From idea to useful software
            </h2>

            {ABOUT_PARAGRAPHS.map((p, i) => (
              <p
                key={i}
                className="type-body"
                data-about-anim
                style={{ marginBottom: "1.25rem" }}
              >
                {p}
              </p>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 768px) {
          .md-grid-2 {
            grid-template-columns: 1fr 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
