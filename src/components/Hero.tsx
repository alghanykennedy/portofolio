"use client";

import { ArrowRight } from "lucide-react";
import SocialRail from "./SocialRail";
import Image from "next/image";
import authorPic from "../../public/profile-img.png";

function PortraitIllustration() {
  return (
    <div
      style={{
        width: "360px",
        height: "426px",
        // background: "#fff",
        // border: "1px solid var(--border)",
        // borderRadius: "var(--radius-md)",
        overflow: "hidden",
        position: "relative",
        flexShrink: 0,
        transition:
          "box-shadow 300ms ease-out, transform 300ms var(--ease-spring)",
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget;
        el.style.boxShadow = "0 16px 40px rgba(0,0,0,0.1)";
        el.style.transform = "translateY(-4px)";
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget;
        el.style.boxShadow = "none";
        el.style.transform = "translateY(0)";
      }}>
      {/* Background pattern */}
      {/* <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(to right, rgba(0,0,0,0.025) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,0.025) 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }}
      /> */}

      {/* Portrait */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}>
        <div
          className="author-image-wrapper"
          style={{
            position: "absolute",
            inset: "0 24px",
            overflow: "hidden",
          }}
          aria-hidden="true">
          <Image
            src={authorPic}
            alt="Alghany Kennedy Adam"
            fill
            priority
            sizes="360px"
            style={{
              objectFit: "contain",
              objectPosition: "center",
            }}
          />
        </div>
        {/* <svg
          viewBox="0 0 200 280"
          width="200"
          height="280"
          style={{
            opacity: 1,
            display: "block",
          }}
          aria-hidden="true">
          <ellipse cx="100" cy="80" rx="38" ry="44" fill="#111" />
          <rect x="88" y="118" width="24" height="20" rx="4" fill="#111" />
          <path d="M30 280 C30 180 170 180 170 280Z" fill="#111" />
        </svg> */}
      </div>

      {/* Label */}
      {/* <div
        style={{
          position: "absolute",
          bottom: "16px",
          left: "16px",
          right: "16px",
          background: "rgba(255,255,255,0.92)",
          border: "1px solid var(--border)",
          borderRadius: "var(--radius-sm)",
          padding: "10px 14px",
        }}>
        <p
          style={{
            fontSize: "12px",
            fontWeight: 600,
            color: "var(--text-primary)",
            marginBottom: "2px",
          }}>
          Alghany Kennedy Adam
        </p>

        <p
          style={{
            fontSize: "11px",
            color: "var(--text-secondary)",
          }}>
          Software Engineer · Bandung
        </p>
      </div> */}
    </div>
  );
}

export default function Hero() {
  const handleScroll = (href: string) => {
    const id = href.replace("#", "");
    const el = document.getElementById(id);

    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      aria-label="Hero"
      className="grid-bg"
      style={{
        minHeight: "calc(100vh - 56px)",
        display: "flex",
        alignItems: "center",
        borderBottom: "1px solid var(--border)",
        position: "relative",
        overflow: "hidden",
      }}>
      <div
        className="container-main"
        style={{
          width: "100%",
          paddingTop: "80px",
          paddingBottom: "80px",
        }}>
        {/* Hero grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(0, 1fr) 320px",
            alignItems: "center",
            gap: "80px",
          }}
          className="hero-grid">
          {/* LEFT CONTENT */}
          <div style={{ minWidth: 0 }}>
            {/* Identity */}
            <div
              className="reveal reveal-delay-1"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                marginBottom: "40px",
              }}>
              {/* Subtitle */}
              <p
                className="text-eyebrow anim-target"
                style={{
                  fontSize: "11px",
                  fontWeight: 400,
                  color: "var(--text-secondary)",
                  letterSpacing: "-0.01em",
                  marginBottom: "40px",
                }}>
                Welcome to my Portofolio
              </p>
            </div>

            {/* Headline */}
            <h1
              className="reveal reveal-delay-2"
              style={{
                fontSize: "clamp(36px, 5.5vw, 68px)",
                fontWeight: 700,
                lineHeight: 1.1,
                letterSpacing: "-0.03em",
                color: "var(--text-primary)",
                maxWidth: "700px",
                marginBottom: "20px",
              }}>
              Engineering reliable systems for
              <br />
              real-world scale.
            </h1>

            {/* Subtitle */}
            <p
              className="reveal reveal-delay-3"
              style={{
                fontSize: "15px",
                fontWeight: 400,
                color: "var(--text-secondary)",
                letterSpacing: "-0.01em",
                marginBottom: "40px",
                lineHeight: 1.5,
              }}>
              From enterprise platforms to operational tools and infrastructure,
              I design and build software that handles real-world complexity at
              scale. I care deeply about architecture, performance, reliability,
              and the details that turn good products into dependable systems.
            </p>

            {/* CTA */}
            <div
              className="reveal reveal-delay-4"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                flexWrap: "wrap",
              }}>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  handleScroll("#contact");
                }}
                className="btn-primary">
                Discuss a project
                <ArrowRight size={13} strokeWidth={2} />
              </a>

              {/* <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  handleScroll("#projects");
                }}
                className="btn-secondary">
                See selected work
              </a> */}
            </div>

            {/* Mobile social */}
            <div className="hero-social-mobile">
              <SocialRail variant="mobile" />
            </div>
          </div>

          {/* RIGHT PORTRAIT */}
          <div
            style={{
              display: "flex",
              justifyContent: "flex-end",
              opacity: 1,
            }}>
            <PortraitIllustration />
          </div>
        </div>
      </div>

      {/* Decorative corner mark */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          bottom: "32px",
          right: "40px",
          fontSize: "11px",
          color: "var(--text-tertiary)",
          fontWeight: 400,
          letterSpacing: "0.06em",
          display: "flex",
          alignItems: "center",
          gap: "8px",
        }}
        className="hero-meta">
        <span>Bandung, Indonesia</span>
        <span style={{ opacity: 0.4 }}>·</span>
        <span>UTC+7</span>
      </div>

      <style>{`
        .hero-grid {
          width: 100%;
        }

        @media (max-width: 900px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
            gap: 48px !important;
          }

          .hero-grid > div:last-child {
            justify-content: flex-start !important;
          }
        }

        @media (max-width: 768px) {
          .hero-meta {
            display: none !important;
          }

          .hero-grid > div:last-child {
            justify-content: center !important;
          }
        }

        @media (min-width: 769px) {
          .hero-social-mobile {
            display: none !important;
          }
        }

        @media (max-width: 480px) {
          .hero-grid > div:last-child > div {
            width: 100% !important;
            height: auto !important;
            aspect-ratio: 3 / 4;
          }
        }
      `}</style>
    </section>
  );
}
