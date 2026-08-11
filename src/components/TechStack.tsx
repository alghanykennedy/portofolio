"use client";

import { useState } from "react";
import { TechIcon } from "./TechIcons";

interface FeaturedTech {
  id: string;
  name: string;
  rotation: number;
  offsetY: number;
}

const featuredTechs: FeaturedTech[] = [
  { id: "flutter", name: "Flutter", rotation: -8, offsetY: 20 },
  { id: "swift", name: "Swift", rotation: -6, offsetY: 5 },
  { id: "kotlin", name: "Kotlin", rotation: -4, offsetY: -5 },
  { id: "react", name: "React", rotation: 0, offsetY: -8 },
  { id: "express", name: "Express", rotation: 4, offsetY: -5 },
  { id: "mongo", name: "mongo", rotation: 6, offsetY: 5 },
  { id: "postgresql", name: "PostgreSQL", rotation: 8, offsetY: 20 },
];

// Programmer Language
const marqueeRow1 = [
  { name: "TypeScript", icon: "typescript" },
  { name: "JavaScript", icon: "javascript" },
  { name: "Dart", icon: "dart" },
  { name: "Java", icon: "java" },
  { name: "Python", icon: "python" },
  { name: "Golang", icon: "go" },
  { name: "PHP", icon: "php" },
];

const marqueeRow2 = [
  { name: "Android Studio", icon: "androidstudio" },
  { name: "AWS", icon: "aws" },
  { name: "Docker", icon: "docker" },
  { name: "Figma", icon: "figma" },
  { name: "Firebase", icon: "firebase" },
  { name: "GitHub", icon: "github" },
  { name: "Gitlab", icon: "gitlab" },
  { name: "Jira", icon: "jira" },
  { name: "Postman", icon: "postman" },
  { name: "Slack", icon: "slack" },
  { name: "Stack Overflow", icon: "stackoverflow" },
  { name: "Trello", icon: "trello" },
  { name: "Xcode", icon: "xcode" },
];

export default function TechStack() {
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  return (
    <section
      id="tech"
      className="section-spacing"
      style={{
        background: "var(--bg-subtle)",
        borderBottom: "1px solid var(--border)",
        overflow: "hidden",
        position: "relative",
      }}>
      <div className="container-main">
        {/* Section Header */}
        <div
          style={{
            textAlign: "center",
            marginBottom: "56px",
          }}>
          <h2
            style={{
              fontSize: "clamp(32px, 4.5vw, 44px)",
              fontWeight: 700,
              letterSpacing: "-0.03em",
              color: "var(--text-primary)",
              marginBottom: "12px",
              lineHeight: 1.1,
            }}>
            Technology Stack
          </h2>
          <p
            style={{
              fontSize: "15px",
              color: "var(--text-secondary)",
              maxWidth: "480px",
              margin: "0 auto",
              lineHeight: 1.6,
            }}>
            The stack I use to build, integrate, and ship production systems.
          </p>
        </div>

        {/* Top Featured Tech Arc Cards */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: "180px",
            marginBottom: "64px",
            position: "relative",
          }}>
          <div
            className="featured-tech-row"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
              position: "relative",
            }}>
            {featuredTechs.map((tech) => {
              const isHovered = hoveredCard === tech.id;
              return (
                <div
                  key={tech.id}
                  className="featured-tech-item"
                  style={{
                    position: "relative",
                    transform: isHovered
                      ? "translateY(-24px) scale(1.1) rotate(0deg)"
                      : `translateY(${tech.offsetY}px) rotate(${tech.rotation}deg)`,
                    transition:
                      "transform 250ms cubic-bezier(0.16, 1, 0.3, 1), box-shadow 250ms ease-out",
                    zIndex: isHovered ? 20 : 1,
                  }}
                  onMouseEnter={() => setHoveredCard(tech.id)}
                  onMouseLeave={() => setHoveredCard(null)}>
                  {/* Tooltip Pill */}
                  <div
                    style={{
                      position: "absolute",
                      top: "-42px",
                      left: "50%",
                      transform: isHovered
                        ? "translateX(-50%) translateY(0) scale(1)"
                        : "translateX(-50%) translateY(6px) scale(0.9)",
                      opacity: isHovered ? 1 : 0,
                      pointerEvents: "none",
                      transition:
                        "opacity 180ms ease-out, transform 180ms ease-out",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      zIndex: 30,
                    }}>
                    <div
                      style={{
                        background: "#0f172a",
                        color: "#ffffff",
                        fontSize: "12px",
                        fontWeight: 600,
                        padding: "6px 14px",
                        borderRadius: "8px",
                        whiteSpace: "nowrap",
                        boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
                        letterSpacing: "-0.01em",
                      }}>
                      {tech.name}
                    </div>
                    {/* Tooltip arrow caret */}
                    <div
                      style={{
                        width: 0,
                        height: 0,
                        borderLeft: "5px solid transparent",
                        borderRight: "5px solid transparent",
                        borderTop: "5px solid #0f172a",
                      }}
                    />
                  </div>

                  {/* White Card */}
                  <div
                    className="featured-tech-card"
                    style={{
                      width: "100px",
                      height: "100px",
                      background: "#ffffff",
                      borderRadius: "20px",
                      border: "1px solid rgba(0, 0, 0, 0.07)",
                      boxShadow: isHovered
                        ? "0 20px 40px rgba(0,0,0,0.12), 0 4px 10px rgba(0,0,0,0.06)"
                        : "0 10px 25px rgba(0,0,0,0.05), 0 2px 6px rgba(0,0,0,0.02)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      cursor: "pointer",
                      userSelect: "none",
                    }}>
                    <TechIcon name={tech.name} size={54} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Marquee Rows Container with Gradient Mask */}
        <div
          className="marquee-mask"
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "16px",
            padding: "8px 0",
            overflow: "hidden",
            width: "100%",
          }}>
          {/* Row 1 - Marquee Left */}
          <div className="marquee-track marquee-left">
            {[...marqueeRow1, ...marqueeRow1, ...marqueeRow1].map(
              (item, idx) => (
                <div key={`r1-${idx}`} className="tech-pill">
                  <TechIcon name={item.icon} size={18} />
                  <span>{item.name}</span>
                </div>
              ),
            )}
          </div>

          {/* Row 2 - Marquee Right */}
          <div className="marquee-track marquee-right">
            {[...marqueeRow2, ...marqueeRow2, ...marqueeRow2].map(
              (item, idx) => (
                <div key={`r2-${idx}`} className="tech-pill">
                  <TechIcon name={item.icon} size={18} />
                  <span>{item.name}</span>
                </div>
              ),
            )}
          </div>
        </div>
      </div>

      <style>{`
        /* Marquee tracks */
        .marquee-mask {
          mask-image: linear-gradient(to right, transparent 0%, black 15%, black 85%, transparent 100%);
          -webkit-mask-image: linear-gradient(to right, transparent 0%, black 15%, black 85%, transparent 100%);
        }

        .marquee-track {
          display: flex;
          align-items: center;
          gap: 16px;
          width: max-content;
          will-change: transform;
        }

        .marquee-left {
          animation: marqueeScrollLeft 32s linear infinite;
        }

        .marquee-right {
          animation: marqueeScrollRight 36s linear infinite;
        }

        .marquee-track:hover {
          animation-play-state: paused;
        }

        @keyframes marqueeScrollLeft {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.333%); }
        }

        @keyframes marqueeScrollRight {
          0% { transform: translateX(-33.333%); }
          100% { transform: translateX(0); }
        }

        /* Tech pill styling */
        .tech-pill {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px 20px;
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: 100px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.03);
          font-size: 14px;
          font-weight: 600;
          color: var(--text-primary);
          white-space: nowrap;
          cursor: pointer;
          transition: transform 150ms ease, box-shadow 150ms ease, border-color 150ms ease;
          user-select: none;
        }

        .tech-pill:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 16px rgba(0, 0, 0, 0.06);
          border-color: #c5c5c0;
        }

        @media (max-width: 768px) {
          .tech-pill {
            padding: 8px 14px;
            font-size: 13px;
          }
        }
      `}</style>
    </section>
  );
}
