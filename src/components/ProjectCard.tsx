"use client";

import { ArrowUpRight } from "lucide-react";
import { Project } from "@/lib/data";

interface ProjectCardProps {
  project: Project;
  index: number;
}

function ProjectVideo({ src, alt }: { src: string; alt: string }) {
  return (
    <video
      src={src}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      aria-label={alt}
      style={{
        width: "100%",
        height: "100%",
        display: "block",
        objectFit: "contain",
        objectPosition: "center",
      }}
    />
  );
}

const videoMap: Record<string, string> = {
  freightos: "/projects/freightos.mp4",
  myroyal: "/projects/myroyal.mp4",
  "m-syariah": "/projects/msyariah.mp4",
};

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const videoSrc = videoMap[project.id];

  return (
    <article
      style={{
        display: "grid",
        gridTemplateColumns: index % 2 === 0 ? "1fr 1fr" : "1fr 1fr",
        gap: "0",
        borderRadius: "var(--radius-md)",
        border: "1px solid var(--border)",
        overflow: "hidden",
        background: "var(--bg-card)",
        transition: "box-shadow var(--transition), transform var(--transition)",
        cursor: "default",
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget;
        el.style.boxShadow = "var(--shadow-lg)";
        el.style.transform = "translateY(-2px)";
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget;
        el.style.boxShadow = "none";
        el.style.transform = "translateY(0)";
      }}
      className="project-card-grid">
      {/* Visual mockup */}
      <div
        style={{
          order: index % 2 === 0 ? 0 : 1,
          aspectRatio: "16/9",
          overflow: "hidden",
          borderRight: index % 2 === 0 ? "1px solid var(--border)" : "none",
          borderLeft: index % 2 === 1 ? "1px solid var(--border)" : "none",
          background: "#f5f5f5",
          transition: "transform 250ms ease-out",
        }}
        className="project-visual">
        {/* {Mockup && <Mockup />} */}
        {videoSrc && (
          <ProjectVideo src={videoSrc} alt={`${project.name} preview`} />
        )}
      </div>

      {/* Content */}
      <div
        style={{
          order: index % 2 === 0 ? 1 : 0,
          padding: "40px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
        className="project-content">
        {/* Meta */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            marginBottom: "16px",
          }}>
          <span
            style={{
              fontSize: "10px",
              fontWeight: 600,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "var(--text-tertiary)",
            }}>
            {project.year}
          </span>
          <span style={{ color: "var(--border)", fontSize: "10px" }}>·</span>
          <span
            style={{
              fontSize: "10px",
              fontWeight: 500,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              color: "var(--text-tertiary)",
              background: "var(--bg)",
              border: "1px solid var(--border)",
              padding: "2px 8px",
              borderRadius: "100px",
            }}>
            {project.status}
          </span>
        </div>

        {/* Name */}
        <h3
          style={{
            fontSize: "22px",
            fontWeight: 700,
            letterSpacing: "-0.02em",
            color: "var(--text-primary)",
            marginBottom: "12px",
            lineHeight: 1.2,
          }}>
          {project.name}
        </h3>

        {/* Description */}
        <p
          style={{
            fontSize: "14px",
            color: "var(--text-secondary)",
            lineHeight: 1.65,
            marginBottom: "24px",
            maxWidth: "400px",
          }}>
          {project.description}
        </p>

        {/* Tags */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "6px",
            marginBottom: "28px",
          }}>
          {project.tags.map((tag) => (
            <span
              key={tag}
              style={{
                fontSize: "11px",
                fontWeight: 500,
                color: "var(--text-secondary)",
                background: "var(--bg)",
                border: "1px solid var(--border)",
                padding: "3px 10px",
                borderRadius: "var(--radius-sm)",
                letterSpacing: "0.01em",
              }}>
              {tag}
            </span>
          ))}
        </div>

        {/* CTA */}
        <div>
          <a
            href="#"
            aria-label={`View ${project.name} project`}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              fontSize: "12px",
              fontWeight: 500,
              color: "var(--text-primary)",
              textDecoration: "none",
              letterSpacing: "0.01em",
              borderBottom: "1px solid var(--border)",
              paddingBottom: "2px",
              transition:
                "border-color var(--transition), color var(--transition)",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor =
                "var(--text-primary)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor =
                "var(--border)";
            }}>
            View project
            <ArrowUpRight size={12} strokeWidth={2} />
          </a>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .project-card-grid {
            grid-template-columns: 1fr !important;
          }
          .project-visual {
            order: 0 !important;
            border-right: none !important;
            border-left: none !important;
            border-bottom: 1px solid var(--border) !important;
          }
          .project-content {
            order: 1 !important;
            padding: 28px 24px !important;
          }
        }
      `}</style>
    </article>
  );
}
