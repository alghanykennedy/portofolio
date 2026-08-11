"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const navItems = [
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const HEADER_OFFSET = 88;

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10);

      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;

      if (atBottom) {
        setActiveSection(navItems[navItems.length - 1].href.replace("#", ""));
        return;
      }

      // Detect active section
      const sections = navItems.map((item) => item.href.replace("#", ""));
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActiveSection(id);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll(); // run once on mount too, in case page loads already scrolled
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) {
      const top =
        el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        backgroundColor: scrolled
          ? "rgba(250, 250, 250, 0.95)"
          : "rgba(250, 250, 250, 1)",
        backdropFilter: scrolled ? "blur(8px)" : "none",
        borderBottom: "1px solid var(--border)",
        transition:
          "background-color 200ms ease-out, box-shadow 200ms ease-out",
        boxShadow: scrolled ? "0 1px 8px rgba(0,0,0,0.05)" : "none",
      }}>
      <div
        className="container-main"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: "56px",
          gap: "24px",
        }}>
        {/* Left: Avatar + Name */}
        <Link
          href="/"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            textDecoration: "none",
            flexShrink: 0,
          }}>
          <div
            aria-hidden="true"
            style={{
              width: "28px",
              height: "28px",
              borderRadius: "50%",
              background: "linear-gradient(135deg, #1a1a1a 0%, #444 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
              border: "1px solid var(--border)",
            }}>
            {/* <span
              style={{
                color: "#ffffff",
                fontSize: "10px",
                fontWeight: 600,
                letterSpacing: "0.02em",
              }}>
              AKA
            </span> */}
          </div>
          <span
            style={{
              fontSize: "13px",
              fontWeight: 500,
              color: "var(--text-primary)",
              letterSpacing: "-0.01em",
            }}>
            Alghany Kennedy Adam
          </span>
        </Link>

        {/* Center: Nav links (desktop) */}
        <nav
          aria-label="Main navigation"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "4px",
          }}
          className="hidden-mobile">
          {navItems.map((item) => {
            const id = item.href.replace("#", "");
            const isActive = activeSection === id;
            return (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                style={{
                  fontSize: "13px",
                  fontWeight: isActive ? 500 : 400,
                  color: isActive
                    ? "var(--text-primary)"
                    : "var(--text-secondary)",
                  textDecoration: "none",
                  padding: "4px 12px",
                  borderRadius: "var(--radius-sm)",
                  transition: "color 150ms ease-out, background 150ms ease-out",
                  backgroundColor: isActive
                    ? "rgba(0,0,0,0.05)"
                    : "transparent",
                }}
                onMouseEnter={(e) => {
                  if (!isActive) {
                    (e.target as HTMLElement).style.color =
                      "var(--text-primary)";
                    (e.target as HTMLElement).style.backgroundColor =
                      "rgba(0,0,0,0.04)";
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActive) {
                    (e.target as HTMLElement).style.color =
                      "var(--text-secondary)";
                    (e.target as HTMLElement).style.backgroundColor =
                      "transparent";
                  }
                }}>
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right: Status pill */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            flexShrink: 0,
          }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "6px",
              padding: "4px 10px",
              background: "var(--bg-card)",
              border: "1px solid var(--border)",
              borderRadius: "100px",
              fontSize: "11px",
              fontWeight: 500,
              color: "var(--text-secondary)",
              letterSpacing: "0.01em",
            }}
            className="hidden-mobile">
            <span
              style={{
                width: "6px",
                height: "6px",
                borderRadius: "50%",
                background: "#22c55e",
                flexShrink: 0,
              }}
            />
            Available for work
          </div>

          {/* Mobile hamburger */}
          <button
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{
              display: "none",
              alignItems: "center",
              justifyContent: "center",
              width: "32px",
              height: "32px",
              background: "transparent",
              border: "1px solid var(--border)",
              borderRadius: "var(--radius-sm)",
              cursor: "pointer",
              flexDirection: "column",
              gap: "4px",
            }}
            className="show-mobile">
            <span
              style={{
                display: "block",
                width: "14px",
                height: "1.5px",
                background: "var(--text-primary)",
                transition: "transform 200ms, opacity 200ms",
                transform: mobileMenuOpen
                  ? "rotate(45deg) translateY(5px)"
                  : "none",
              }}
            />
            <span
              style={{
                display: "block",
                width: "14px",
                height: "1.5px",
                background: "var(--text-primary)",
                transition: "opacity 200ms",
                opacity: mobileMenuOpen ? 0 : 1,
              }}
            />
            <span
              style={{
                display: "block",
                width: "14px",
                height: "1.5px",
                background: "var(--text-primary)",
                transition: "transform 200ms, opacity 200ms",
                transform: mobileMenuOpen
                  ? "rotate(-45deg) translateY(-5px)"
                  : "none",
              }}
            />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div
          style={{
            borderTop: "1px solid var(--border)",
            background: "var(--bg)",
            padding: "16px 20px 20px",
          }}
          className="show-mobile">
          <nav
            aria-label="Mobile navigation"
            style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                style={{
                  fontSize: "14px",
                  fontWeight: 400,
                  color: "var(--text-primary)",
                  textDecoration: "none",
                  padding: "10px 12px",
                  borderRadius: "var(--radius-sm)",
                  display: "block",
                }}>
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: flex !important; }
        }
        @media (min-width: 769px) {
          .show-mobile { display: none !important; }
        }
      `}</style>
    </header>
  );
}
