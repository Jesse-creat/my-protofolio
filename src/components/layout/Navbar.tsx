"use client";

import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Projects", href: "#projects" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#e5e5e5] bg-[#fafafa]/95">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-5 py-4 md:px-8"
      >
        <a
          href="#home"
          className="shrink-0 text-sm font-bold tracking-tight text-[#171717]"
        >
          anton.dwi<span className="text-[#2563eb]">/dev</span>
        </a>

        <p className="hidden text-[11px] text-[#666] lg:block">
          INFORMATICS ENGINEERING · SURABAYA, ID
        </p>

        <div className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="nav-link text-xs text-[#666] transition-colors duration-200 hover:text-[#171717]"
            >
              {link.name}
            </a>
          ))}
          <a
            href="/cv/Anton%20Dwi%20Atmoko%20-%20CV.pdf"
            download
            className="inline-flex items-center gap-1 text-xs text-[#171717] transition-colors hover:text-[#2563eb]"
          >
            CV <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>

        <button
          type="button"
          className="inline-flex h-9 w-9 items-center justify-center border border-[#e5e5e5] text-[#171717] md:hidden"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
        >
          {isOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      {isOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-[#e5e5e5] px-5 py-3 md:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="border-b border-[#e5e5e5] py-3 text-xs text-[#666] last:border-0"
              >
                {link.name}
              </a>
            ))}
            <a
              href="/cv/Anton%20Dwi%20Atmoko%20-%20CV.pdf"
              download
              className="py-3 text-xs text-[#2563eb]"
            >
              Download CV
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}