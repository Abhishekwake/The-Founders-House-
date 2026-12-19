"use client";

import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

interface NavbarProps {
  whatsAppUrl: string;
}

const navLinks = [
  { name: "Onsite", href: "#onsite" },
  { name: "Products", href: "#platforms" },
  { name: "Services", href: "#capabilities" },
  { name: "Process", href: "#process" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar({ whatsAppUrl }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const sentinel = document.getElementById("scroll-sentinel");
    if (!sentinel) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setScrolled(!entry.isIntersecting);
        }
      },
      { threshold: 0 }
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileMenuOpen]);

  return (
    <>
      <header className={scrolled ? "site-header scrolled" : "site-header"}>
        <div className="nav-inner">
          <a href="#top" className="brand-link" aria-label="The Founder House home">
            <span className="brand-mark">
              <img src="/logo.png" alt="The Founder House logo" />
            </span>
            <span className="brand-name">The Founder House</span>
          </a>

          <nav className="nav-links" aria-label="Primary">
            {navLinks.map((item) => (
              <a key={item.name} href={item.href} className="nav-link">
                {item.name}
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <ThemeToggle />

            <a
              href={whatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary nav-desktop-cta"
            >
              <span>Start a Project</span>
              <ArrowUpRight size={15} />
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="mobile-menu-btn"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      <div
        className={mobileMenuOpen ? "mobile-drawer open" : "mobile-drawer"}
        role="dialog"
        aria-label="Mobile navigation"
        aria-hidden={!mobileMenuOpen}
      >
        {navLinks.map((item) => (
          <a
            key={item.name}
            href={item.href}
            className="mobile-drawer-link"
            tabIndex={mobileMenuOpen ? 0 : -1}
            onClick={() => setMobileMenuOpen(false)}
          >
            {item.name}
          </a>
        ))}
        <a
          href={whatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary btn-lg"
          tabIndex={mobileMenuOpen ? 0 : -1}
          style={{ marginTop: "18px", width: "100%" }}
          onClick={() => setMobileMenuOpen(false)}
        >
          <span>Start a Project</span>
          <ArrowUpRight size={16} />
        </a>
      </div>
    </>
  );
}
