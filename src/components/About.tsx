"use client";

import { useRef, useEffect } from "react";

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -48px 0px" },
    );

    sectionRef.current
      ?.querySelectorAll(".anim-target")
      .forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      className="section-spacing"
      style={{
        background: "var(--bg-subtle)",
        borderBottom: "1px solid var(--border)",
      }}>
      <div className="container-main" ref={sectionRef}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 340px",
            gap: "80px",
            alignItems: "center",
          }}
          className="about-grid">
          {/* Left: Large heading + text */}
          <div>
            <p
              className="text-eyebrow anim-target anim-fade-up anim-delay-0"
              style={{ marginBottom: "24px" }}>
              About
            </p>
            <h2
              className="anim-target anim-fade-up anim-delay-1"
              style={{
                fontSize: "clamp(28px, 4vw, 48px)",
                fontWeight: 700,
                letterSpacing: "-0.03em",
                color: "var(--text-primary)",
                lineHeight: 1.1,
                marginBottom: "32px",
              }}>
              Building software
              <br />
              where reliability
              <br />
              actually matters.
            </h2>
            <p
              className="anim-target anim-fade-up anim-delay-2"
              style={{
                fontSize: "15px",
                color: "var(--text-secondary)",
                lineHeight: 1.75,
                maxWidth: "500px",
                marginBottom: "32px",
              }}>
              My approach is simple: understand the problem deeply, design the
              right system, and obsess over the details. I believe great
              engineering is not just about shipping features, it&apos;s about
              building something that can be trusted.
            </p>

            {/* Key facts */}
            <div
              className="anim-target anim-fade-up anim-delay-3 about-stats"
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: "24px",
                borderTop: "1px solid var(--border)",
                paddingTop: "32px",
              }}>
              {[
                { value: "3+", label: "Years of experience" },
                { value: "10+", label: "Projects delivered" },
                { value: "3", label: "Stacks mastered" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  style={{
                    transition: "transform 200ms var(--ease-spring)",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.transform =
                      "translateY(-3px)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.transform =
                      "translateY(0)";
                  }}>
                  <p
                    style={{
                      fontSize: "28px",
                      fontWeight: 700,
                      letterSpacing: "-0.03em",
                      color: "var(--text-primary)",
                      marginBottom: "4px",
                    }}>
                    {stat.value}
                  </p>
                  <p
                    style={{
                      fontSize: "12px",
                      color: "var(--text-secondary)",
                      lineHeight: 1.4,
                    }}>
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .about-grid {
            grid-template-columns: 1fr !important;
            gap: 48px !important;
          }
          .about-grid > div:last-child {
            justify-content: flex-start !important;
          }
          .about-stats {
            grid-template-columns: repeat(3, 1fr) !important;
          }
        }
        @media (max-width: 480px) {
          .about-stats {
            grid-template-columns: 1fr 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
