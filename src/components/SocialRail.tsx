"use client";

import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon, InstagramIcon } from "./Icons";
import { socialLinks } from "@/lib/data";

type IconComponent =
  | React.ComponentType<{ size?: number; color?: string }>
  | React.ComponentType<{ size?: number; strokeWidth?: number }>;

const iconMap: Record<string, IconComponent> = {
  github: GithubIcon,
  linkedin: LinkedinIcon,
  mail: Mail as IconComponent,
  instagram: InstagramIcon,
};

interface SocialRailProps {
  variant?: "desktop" | "mobile";
}

export default function SocialRail({ variant = "desktop" }: SocialRailProps) {
  if (variant === "desktop") {
    return (
      <div
        role="complementary"
        aria-label="Social links"
        style={{
          position: "fixed",
          right: "32px",
          top: "50%",
          transform: "translateY(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "8px",
          zIndex: 40,
        }}>
        <span
          style={{
            fontSize: "9px",
            fontWeight: 600,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: "var(--text-tertiary)",
            marginBottom: "2px",
            writingMode: "vertical-rl",
            textOrientation: "mixed",
            transform: "rotate(180deg)",
          }}>
          Connect
        </span>
        {socialLinks.map((link) => {
          const Icon = iconMap[link.icon];
          return (
            <a
              key={link.label}
              href={link.href}
              aria-label={link.label}
              target={link.href.startsWith("mailto:") ? undefined : "_blank"}
              rel={
                link.href.startsWith("mailto:")
                  ? undefined
                  : "noopener noreferrer"
              }
              style={{
                width: "34px",
                height: "34px",
                borderRadius: "50%",
                background: "var(--bg-card)",
                border: "1px solid var(--border)",
                boxShadow: "var(--shadow-sm)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "var(--text-secondary)",
                textDecoration: "none",
                transition:
                  "color 150ms ease-out, box-shadow 150ms ease-out, border-color 150ms ease-out, transform 150ms ease-out",
                flexShrink: 0,
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget;
                el.style.color = "var(--text-primary)";
                el.style.boxShadow = "var(--shadow-md)";
                el.style.borderColor = "#cccccc";
                el.style.transform = "scale(1.06)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget;
                el.style.color = "var(--text-secondary)";
                el.style.boxShadow = "var(--shadow-sm)";
                el.style.borderColor = "var(--border)";
                el.style.transform = "scale(1)";
              }}>
              {Icon && <Icon size={14} />}
            </a>
          );
        })}
        <div
          style={{
            width: "1px",
            height: "40px",
            background: "var(--border)",
            marginTop: "4px",
          }}
        />
      </div>
    );
  }

  // Mobile: horizontal row
  return (
    <div
      role="complementary"
      aria-label="Social links"
      style={{
        display: "flex",
        alignItems: "center",
        gap: "8px",
        marginTop: "32px",
      }}>
      {socialLinks.map((link) => {
        const Icon = iconMap[link.icon];
        return (
          <a
            key={link.label}
            href={link.href}
            aria-label={link.label}
            target={link.href.startsWith("mailto:") ? undefined : "_blank"}
            rel={
              link.href.startsWith("mailto:")
                ? undefined
                : "noopener noreferrer"
            }
            style={{
              width: "34px",
              height: "34px",
              borderRadius: "50%",
              background: "var(--bg-card)",
              border: "1px solid var(--border)",
              boxShadow: "var(--shadow-sm)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "var(--text-secondary)",
              textDecoration: "none",
              transition: "color 150ms ease-out, box-shadow 150ms ease-out",
            }}>
            {Icon && <Icon size={14} />}
          </a>
        );
      })}
    </div>
  );
}
