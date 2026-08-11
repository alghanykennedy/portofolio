"use client";

import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./Icons";

export default function Footer() {
  const year = new Date().getFullYear();

  const links = [
    { label: "GitHub", href: "https://github.com", Icon: GithubIcon },
    { label: "LinkedIn", href: "https://linkedin.com", Icon: LinkedinIcon },
    { label: "Email", href: "mailto:alghany@example.com", Icon: Mail },
  ];

  return (
    <footer
      style={{
        borderTop: "1px solid var(--border)",
        background: "var(--bg)",
      }}>
      <div
        className="container-main"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          paddingTop: "24px",
          paddingBottom: "24px",
          gap: "16px",
          flexWrap: "wrap",
        }}>
        {/* Links
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "4px",
          }}
        >
          {links.map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              target={href.startsWith("mailto:") ? undefined : "_blank"}
              rel={
                href.startsWith("mailto:") ? undefined : "noopener noreferrer"
              }
              style={{
                display: "flex",
                alignItems: "center",
                gap: "5px",
                padding: "4px 10px",
                fontSize: "12px",
                fontWeight: 400,
                color: "var(--text-tertiary)",
                textDecoration: "none",
                borderRadius: "var(--radius-sm)",
                transition:
                  "color var(--transition), background var(--transition)",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget;
                el.style.color = "var(--text-primary)";
                el.style.background = "rgba(0,0,0,0.04)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget;
                el.style.color = "var(--text-tertiary)";
                el.style.background = "transparent";
              }}
            >
              <Icon size={12} />
              {label}
            </a>
          ))}
        </div> */}

        {/* Copyright */}
        <p
          style={{
            fontSize: "12px",
            color: "var(--text-tertiary)",
            letterSpacing: "0.01em",
          }}>
          © {year} Alghany Kennedy Adam All rights reserved.
        </p>
      </div>
    </footer>
  );
}
