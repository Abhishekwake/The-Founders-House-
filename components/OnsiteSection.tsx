"use client";

import { useEffect, useRef, useState } from "react";
import { MapPin, Clock, ShieldCheck, ArrowRight } from "lucide-react";
import Reveal from "./Reveal";

interface OnsiteSectionProps {
  baseWhatsApp: string;
}

const photos = [
  {
    src: "/onsite/onsite-team.jpg",
    alt: "Engineers working side by side at an office desk building software",
    label: "Onsite Engineering",
    slot: "top-left",
  },
  {
    src: "/onsite/onsite-docs.jpg",
    alt: "Developer reviewing written project agreement and specs beside a laptop",
    label: "Written Agreement",
    slot: "bottom-left",
  },
  {
    src: "/onsite/onsite-pair.jpg",
    alt: "Team members reviewing application code and notes together",
    label: "Live Collaboration",
    slot: "tall-right",
  },
];

const pillars = [
  {
    icon: MapPin,
    title: "Onsite Availability",
    text: "Our engineers come to your office in Pune, Nagpur, and across India.",
  },
  {
    icon: Clock,
    title: "Hourly or Fixed Pricing",
    text: "Pay by the hour for ongoing work or agree on one fixed project cost.",
  },
  {
    icon: ShieldCheck,
    title: "Written Agreement and Guarantee",
    text: "Clear milestones, timelines, full code ownership, and delivery guarantee on paper.",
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
      { threshold: 0.15 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView || paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(() => {
      setActive((prev) => (prev + 1) % photos.length);
    }, 3600);

    return () => window.clearInterval(timer);
  }, [inView, paused]);

  const onsiteWaHref = `https://wa.me/${baseWhatsApp}?text=${encodeURIComponent(
    "Hi, I want to book an onsite developer visit (Pune / Nagpur) with The Founder House."
  )}`;

  return (
    <section id="onsite" ref={sectionRef} className="section">
      <div className="container">
        <div className="onsite-grid">
          {/* Left Copy Column */}
          <Reveal>
            <div className="onsite-copy">
              <div className="location-pill">
                <MapPin size={14} strokeWidth={2.2} className="location-pin-icon" aria-hidden="true" />
                <span>Pune - Nagpur, India</span>
              </div>

              <h2 className="section-h2" style={{ marginTop: "18px" }}>
                We come to your office and build it with you.
              </h2>

              <p className="section-lead" style={{ maxWidth: "46ch" }}>
                Most agencies only send updates over email. Our team sits with you onsite to build your app, backed by a signed agreement and clear delivery guarantee.
              </p>

              <div className="onsite-pillars">
                {pillars.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.title} className="onsite-pillar">
                      <span className="onsite-pillar-icon" aria-hidden="true">
                        <Icon size={17} strokeWidth={2} />
                      </span>
                      <div>
                        <h3 className="onsite-pillar-title">{item.title}</h3>
                        <p className="onsite-pillar-text">{item.text}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div style={{ marginTop: "28px" }}>
                <a
                  href={onsiteWaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  <span>Book Onsite Visit</span>
                  <ArrowRight size={15} />
                </a>
              </div>
            </div>
          </Reveal>

          {/* Right Animated 3-Photo Editorial Collage */}
          <Reveal delayMs={80}>
            <div
              className="onsite-collage-wrap"
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
            >
              <div className="onsite-collage">
                {photos.map((photo, idx) => {
                  const isActive = active === idx;
                  return (
                    <button
                      key={photo.src}
                      type="button"
                      onClick={() => setActive(idx)}
                      className={`onsite-photo-tile onsite-slot-${photo.slot} ${
                        isActive ? "is-active" : ""
                      }`}
                      aria-label={`Highlight photo: ${photo.label}`}
                      aria-pressed={isActive}
                    >
                      <img src={photo.src} alt={photo.alt} loading="lazy" />
                    </button>
                  );
                })}
              </div>

              {/* Clean external caption & animated progress switcher (no overlays on photos) */}
              <div className="onsite-caption-bar">
                <div className="onsite-caption-label">
                  <MapPin size={13} strokeWidth={2} aria-hidden="true" />
                  <span>{photos[active].label}</span>
                </div>
                <div className="onsite-progress-dots" role="tablist" aria-label="Onsite photo slides">
                  {photos.map((photo, idx) => (
                    <button
                      key={photo.label}
                      type="button"
                      role="tab"
                      aria-selected={active === idx}
                      aria-label={photo.label}
                      onClick={() => setActive(idx)}
                      className={active === idx ? "onsite-dot active" : "onsite-dot"}
                    />
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
