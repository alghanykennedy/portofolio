"use client";

import { useRef, useEffect } from "react";
import { ArrowUpRight } from "lucide-react";
import { LinkedinIcon, InstagramIcon, gmailIcon } from "./Icons";
import { contactLinks } from "@/lib/data";

type IconComp =
  | React.ComponentType<{ size?: number; color?: string }>
  | React.ComponentType<{ size?: number; strokeWidth?: number }>;

const iconMap: Record<string, IconComp> = {
  linkedin: LinkedinIcon,
  mail: gmailIcon,
  instagram: InstagramIcon,
};

export default function Contact() {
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
      { threshold: 0.1, rootMargin: "0px 0px -48px 0px" },
    );

    sectionRef.current
      ?.querySelectorAll(".anim-target")
      .forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="contact"
      className="section-spacing grid-bg"
      style={{ borderBottom: "1px solid var(--border)" }}>
      <div className="container-main" ref={sectionRef}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "80px",
            alignItems: "flex-start",
          }}
          className="contact-grid">
          {/* Left: Heading */}
          <div>
            <p
              className="text-eyebrow anim-target anim-fade-up anim-delay-0"
              style={{ marginBottom: "10px" }}>
              Contact
            </p>
            <h2
              className="anim-target anim-fade-up anim-delay-1"
              style={{
                fontSize: "clamp(28px, 4vw, 44px)",
                fontWeight: 700,
                letterSpacing: "-0.03em",
                color: "var(--text-primary)",
                lineHeight: 1.1,
                marginBottom: "20px",
              }}>
              Let&apos;s build something that matters.
            </h2>
            <p
              className="anim-target anim-fade-up anim-delay-2"
              style={{
                fontSize: "14px",
                color: "var(--text-secondary)",
                lineHeight: 1.75,
                maxWidth: "380px",
              }}>
              If you&apos;re building something ambitious, let&apos;s talk.
              <br />
              I&apos;m always open to discussing interesting engineering
              challenges and exploring how we can solve them together.
            </p>
          </div>

          {/* Right: Contact cards */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "8px",
            }}>
            {contactLinks.map((link, i) => {
              const Icon = iconMap[link.icon];
              return (
                <a
                  key={link.label}
                  href={link.href}
                  aria-label={`Contact via ${link.label}`}
                  target={
                    link.href.startsWith("mailto:") ? undefined : "_blank"
                  }
                  rel={
                    link.href.startsWith("mailto:")
                      ? undefined
                      : "noopener noreferrer"
                  }
                  className={`anim-target anim-slide-right anim-delay-${Math.min(i + 1, 4)}`}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "14px",
                    padding: "16px 20px",
                    background: "var(--bg-card)",
                    border: "1px solid var(--border)",
                    borderRadius: "var(--radius-md)",
                    textDecoration: "none",
                    transition:
                      "box-shadow 200ms ease-out, border-color 200ms ease-out, transform 250ms var(--ease-spring)",
                    cursor: "pointer",
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget;
                    el.style.boxShadow = "0 8px 24px rgba(0,0,0,0.08)";
                    el.style.borderColor = "#d0d0d0";
                    el.style.transform = "translateY(-2px) translateX(-2px)";
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget;
                    el.style.boxShadow = "none";
                    el.style.borderColor = "var(--border)";
                    el.style.transform = "translateY(0) translateX(0)";
                  }}>
                  {/* Icon container */}
                  <div
                    style={{
                      width: "32px",
                      height: "32px",
                      borderRadius: "var(--radius-sm)",
                      background: `${link.color}15`,
                      border: `1px solid ${link.color}30`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                      color: link.color,
                    }}>
                    {Icon && <Icon size={14} />}
                  </div>

                  {/* Text */}
                  <div style={{ flex: 1 }}>
                    <p
                      style={{
                        fontSize: "13px",
                        fontWeight: 600,
                        color: "var(--text-primary)",
                        marginBottom: "2px",
                        letterSpacing: "-0.01em",
                      }}>
                      {link.label}
                    </p>
                    <p
                      style={{
                        fontSize: "12px",
                        color: "var(--text-secondary)",
                      }}>
                      {link.description}
                    </p>
                  </div>

                  {/* Arrow */}
                  <ArrowUpRight
                    size={14}
                    strokeWidth={1.5}
                    style={
                      {
                        color: "var(--text-tertiary)",
                        flexShrink: 0,
                        transition: "transform 200ms var(--ease-spring)",
                      } as React.CSSProperties
                    }
                  />
                </a>
              );
            })}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .contact-grid {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
        }
      `}</style>
    </section>
  );
}
