"use client";

import { useEffect, useRef, useState } from "react";
import { MapPin, Clock, ShieldCheck, ArrowRight } from "lucide-react";

interface OnsiteSectionProps {
  baseWhatsApp: string;
}

const slides = [
  {
    src: "/onsite/onsite-team.jpg",
    alt: "Engineers working side by side at an office desk building software",
    label: "Onsite Team",
    position: "center 35%",
  },
  {
    src: "/onsite/onsite-docs.jpg",
    alt: "Developer reviewing written project agreement and specs beside a laptop",
    label: "Agreement",
    position: "center 28%",
  },
  {
    src: "/onsite/onsite-pair.jpg",
    alt: "Team members reviewing application code and notes together",
    label: "Collaboration",
    position: "center 32%",
  },
];

const highlights = [
  {
    icon: MapPin,
    title: "Pune and Nagpur",
    text: "Onsite across India",
  },
  {
    icon: Clock,
    title: "Hourly or Fixed",
    text: "Flexible billing",
  },
  {
    icon: ShieldCheck,
    title: "Written Guarantee",
    text: "Signed agreement",
  },
];

export default function OnsiteSection({ baseWhatsApp }: OnsiteSectionProps) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        setInView(entries.some((e) => e.isIntersecting));
      },
      { threshold: 0.1 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView || paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(() => {
      setActive((prev) => (prev + 1) % slides.length);
    }, 4500);

    return () => window.clearInterval(timer);
  }, [inView, paused]);

  const onsiteWaHref = `https://wa.me/${baseWhatsApp}?text=${encodeURIComponent(
    "Hi, I want to book an onsite developer visit (Pune / Nagpur) with The Founder House."
  )}`;

  return (
    <section
      id="onsite"
      ref={sectionRef}
      className="onsite-banner"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-label="Onsite development in Pune and Nagpur"
    >
      {/* Full-bleed crossfading background photos */}
      <div className="onsite-bg-stack" aria-hidden="true">
        {slides.map((slide, idx) => (
          <img
            key={slide.src}
            src={slide.src}
            alt=""
            className={active === idx ? "onsite-bg-img active" : "onsite-bg-img"}
            style={{ objectPosition: slide.position }}
            loading={idx === 0 ? "eager" : "lazy"}
          />
        ))}
      </div>

      {/* Directional dark scrim for sharp white text contrast in both themes */}
      <div className="onsite-scrim" aria-hidden="true" />

      <div className="container onsite-banner-inner">
        <div className="onsite-banner-content">
          <div className="onsite-location-chip">
            <MapPin size={14} strokeWidth={2.2} aria-hidden="true" />
            <span>Pune - Nagpur, India</span>
          </div>

          <h2 className="onsite-banner-title">
            Our engineers come to your office.
          </h2>

          <p className="onsite-banner-lead">
            Skip endless emails. We work onsite alongside your team, backed by a signed agreement and delivery guarantee.
          </p>

          <div className="onsite-strip">
            {highlights.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="onsite-strip-item">
                  <span className="onsite-strip-icon" aria-hidden="true">
                    <Icon size={16} strokeWidth={2} />
                  </span>
                  <div>
                    <div className="onsite-strip-title">{item.title}</div>
                    <div className="onsite-strip-text">{item.text}</div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="onsite-banner-footer">
            <a
              href={onsiteWaHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-lg onsite-cta-btn"
            >
              <span>Book Onsite Visit</span>
              <ArrowRight size={16} />
            </a>

            <div className="onsite-switcher" role="tablist" aria-label="Background photo slides">
              {slides.map((slide, idx) => (
                <button
                  key={slide.label}
                  type="button"
                  role="tab"
                  aria-selected={active === idx}
                  aria-label={`Show ${slide.label} photo`}
                  onClick={() => setActive(idx)}
                  className={active === idx ? "onsite-switch-tab active" : "onsite-switch-tab"}
                >
                  <span className="onsite-switch-bar" aria-hidden="true" />
                  <span className="onsite-switch-label">{slide.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
