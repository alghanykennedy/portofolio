"use client";

import { useRef, useEffect } from "react";
import { experiences } from "@/lib/data";

export default function Experience() {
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
      id="experience"
      className="section-spacing grid-bg"
      style={{ borderBottom: "1px solid var(--border)" }}>
      <div className="container-main" ref={sectionRef}>
        {/* Header */}
        <div style={{ marginBottom: "48px" }}>
          <p
            className="text-eyebrow anim-target anim-fade-up anim-delay-0"
            style={{ marginBottom: "8px" }}>
            Career
          </p>
          <h2
            className="anim-target anim-fade-up anim-delay-1"
            style={{
              fontSize: "clamp(24px, 3vw, 32px)",
              fontWeight: 700,
              letterSpacing: "-0.02em",
              color: "var(--text-primary)",
              marginBottom: "12px",
              lineHeight: 1.2,
            }}>
            Work Experience
          </h2>
          <p
            className="anim-target anim-fade-up anim-delay-2"
            style={{
              fontSize: "14px",
              color: "var(--text-secondary)",
              maxWidth: "480px",
              lineHeight: 1.65,
            }}>
            Skilled in modernizing legacy codebases, automating workflows, and
            collaborating with cross-functional teams to deliver scalable,
            high-quality digital products.
          </p>
        </div>

        {/* Experience list */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            borderTop: "1px solid var(--border)",
          }}>
          {experiences.map((exp, index) => (
            <article
              key={index}
              className={`experience-item anim-target anim-fade-up anim-delay-${Math.min(index + 1, 5)}`}
              style={{
                display: "grid",
                gridTemplateColumns: "200px 1fr",
                gap: "32px",
                padding: "32px 0",
                borderBottom: "1px solid var(--border)",
                transition:
                  "background 200ms ease-out, transform 250ms var(--ease-spring)",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.background = "rgba(0,0,0,0.015)";
                el.style.paddingLeft = "8px";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.background = "transparent";
                el.style.paddingLeft = "0";
              }}>
              {/* Date */}
              <div style={{ flexShrink: 0 }}>
                <span
                  style={{
                    fontSize: "11px",
                    fontWeight: 600,
                    letterSpacing: "0.06em",
                    color: "var(--text-tertiary)",
                    display: "block",
                    marginTop: "2px",
                  }}>
                  {exp.dateRange}
                </span>
              </div>

              {/* Content */}
              <div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "baseline",
                    gap: "10px",
                    marginBottom: "4px",
                    flexWrap: "wrap",
                  }}>
                  <h3
                    style={{
                      fontSize: "15px",
                      fontWeight: 600,
                      color: "var(--text-primary)",
                      letterSpacing: "-0.01em",
                      lineHeight: 1.3,
                    }}>
                    {exp.company}
                  </h3>
                  <span
                    style={{
                      fontSize: "11px",
                      color: "var(--text-tertiary)",
                      fontWeight: 400,
                    }}>
                    ·
                  </span>
                  <span
                    style={{
                      fontSize: "13px",
                      color: "var(--text-secondary)",
                      fontWeight: 400,
                    }}>
                    {exp.role}
                  </span>
                </div>
                <p
                  style={{
                    fontSize: "14px",
                    color: "var(--text-secondary)",
                    lineHeight: 1.65,
                    maxWidth: "560px",
                  }}>
                  {exp.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          .experience-item {
            grid-template-columns: 1fr !important;
            gap: 8px !important;
            padding: 24px 0 !important;
          }
        }
        .experience-item {
          transition: background 200ms ease-out, padding-left 250ms var(--ease-spring) !important;
        }
      `}</style>
    </section>
  );
}
