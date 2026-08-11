"use client";

import { ArrowRight } from "lucide-react";
import { useRef, useEffect } from "react";
import { projects } from "@/lib/data";
import ProjectCard from "./ProjectCard";

const VIEW_ALL_URL =
  "https://drive.google.com/file/d/1qb3BfWj3ZjR2DZOoVMAwJf9sGybar1dM/view?usp=sharing";

export default function Projects() {
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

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
      { threshold: 0.1, rootMargin: "0px 0px -48px 0px" },
    );

    // Observe header
    if (headerRef.current) {
      headerRef.current
        .querySelectorAll(".anim-target")
        .forEach((el) => observer.observe(el));
    }

    // Observe each card individually for stagger
    if (cardsRef.current) {
      cardsRef.current
        .querySelectorAll(".anim-target")
        .forEach((el) => observer.observe(el));
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="projects"
      className="section-spacing grid-bg"
      style={{ borderBottom: "1px solid var(--border)" }}>
      <div className="container-main">
        {/* Section header */}
        <div className="section-header" ref={headerRef}>
          <div>
            <p
              className="text-eyebrow anim-target anim-fade-up anim-delay-0"
              style={{ marginBottom: "8px" }}>
              Projects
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
              Built with Purpose
            </h2>
            <p
              className="anim-target anim-fade-up anim-delay-2"
              style={{
                fontSize: "14px",
                color: "var(--text-secondary)",
                maxWidth: "480px",
                lineHeight: 1.65,
              }}>
              A curated selection of products and systems I&apos;ve worked on,
              combining thoughtful design, solid engineering, and practical
              solutions to complex problems.
            </p>
          </div>

          {/* <a
            href={VIEW_ALL_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View all projects"
            className="anim-target anim-fade-in anim-delay-3"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              fontSize: "12px",
              fontWeight: 500,
              color: "var(--text-secondary)",
              textDecoration: "none",
              letterSpacing: "0.01em",
              flexShrink: 0,
              alignSelf: "flex-start",
              marginTop: "4px",
              transition:
                "color 200ms ease-out, transform 200ms var(--ease-spring)",
              padding: "4px 2px",
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLElement;
              el.style.color = "var(--text-primary)";
              el.style.transform = "translateX(2px)";
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLElement;
              el.style.color = "var(--text-secondary)";
              el.style.transform = "translateX(0)";
            }}>
            View all projects
            <ArrowRight size={12} strokeWidth={2} />
          </a> */}
        </div>

        {/* Project cards — staggered entrance */}
        <div
          ref={cardsRef}
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "24px",
          }}>
          {projects.map((project, index) => (
            <div
              key={project.id}
              className={`anim-target anim-fade-up anim-delay-${Math.min(index, 4)}`}>
              <ProjectCard project={project} index={index} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
