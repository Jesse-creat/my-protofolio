"use client";

import { useEffect } from "react";
import {
  FileText,
  FolderKanban,
  House,
  Moon,
  Sun,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/SocialLinks";

const navigationLinks = [
  { name: "Home", href: "#home", icon: House },
  { name: "Projects", href: "#projects", icon: FolderKanban },
  {
    name: "View CV",
    href: "/cv/Anton%20Dwi%20Atmoko%20-%20CV.pdf",
    icon: FileText,
    external: true,
  },
];

const socialLinks = [
  {
    name: "GitHub",
    href: "https://github.com/Jesse-creat",
    icon: GithubIcon,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/anton-atmoko-ab8723398",
    icon: LinkedinIcon,
  },
];

export default function Navbar() {
  useEffect(() => {
    const savedTheme = window.localStorage.getItem("portfolio-theme");
    const initialTheme =
      savedTheme === "light" || savedTheme === "dark"
        ? savedTheme
        : window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light";

    document.documentElement.dataset.theme = initialTheme;
  }, []);

  function toggleTheme() {
    const nextTheme =
      document.documentElement.dataset.theme === "dark" ? "light" : "dark";

    document.documentElement.dataset.theme = nextTheme;
    window.localStorage.setItem("portfolio-theme", nextTheme);
  }

  return (
    <header className="fixed inset-x-0 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-50 px-3">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex w-fit max-w-full items-center gap-1 rounded-full border border-border/70 bg-background/75 p-1.5 shadow-lg shadow-black/10 backdrop-blur-xl"
      >
        <div className="flex items-center gap-1">
          {navigationLinks.map((link) => {
            const Icon = link.icon;

            return (
              <a
                key={link.name}
                href={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
                aria-label={link.name}
                className="dock-item group relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border text-muted transition duration-200 hover:scale-[1.15] hover:border-foreground hover:bg-secondary hover:text-foreground focus-visible:scale-[1.15] sm:h-11 sm:w-11"
              >
                <Icon size={19} strokeWidth={1.8} aria-hidden="true" />
                <span className="dock-tooltip" aria-hidden="true">
                  {link.name}
                </span>
              </a>
            );
          })}
        </div>

        <span className="mx-1 h-6 w-px shrink-0 bg-border" aria-hidden="true" />

        <div className="flex items-center gap-1">
          {socialLinks.map((social) => {
            const Icon = social.icon;

            return (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                className="dock-item group relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border text-muted transition duration-200 hover:scale-[1.15] hover:border-foreground hover:bg-secondary hover:text-foreground focus-visible:scale-[1.15] sm:h-11 sm:w-11"
              >
                <Icon size={19} />
                <span className="dock-tooltip" aria-hidden="true">
                  {social.name}
                </span>
              </a>
            );
          })}
        </div>

        <span className="mx-1 h-6 w-px shrink-0 bg-border" aria-hidden="true" />

        <button
          type="button"
          onClick={toggleTheme}
          aria-label="Toggle light and dark mode"
          title="Toggle light and dark mode"
          className="dock-item group relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border text-foreground transition duration-200 hover:scale-[1.15] hover:bg-secondary focus-visible:scale-[1.15] sm:h-11 sm:w-11"
        >
          <Sun
            className="theme-icon theme-icon-sun"
            size={20}
            strokeWidth={1.8}
            aria-hidden="true"
          />
          <Moon
            className="theme-icon theme-icon-moon"
            size={20}
            strokeWidth={1.8}
            aria-hidden="true"
          />
          <span className="dock-tooltip" aria-hidden="true">
            Toggle theme
          </span>
        </button>
      </nav>
    </header>
  );
}
