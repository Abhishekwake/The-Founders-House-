"use client";

import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import Reveal from "./Reveal";

interface ContactCtaProps {
  baseWhatsApp: string;
}

const interests = [
  "Custom Business Software",
  "ECBill POS",
  "ECBill Salon",
  "Logistics Software",
  "Mobile App",
  "AI Tool or Website",
];

export default function ContactCta({ baseWhatsApp }: ContactCtaProps) {
  const [selected, setSelected] = useState(interests[0]);

  const message = encodeURIComponent(
    `Hi, I want to start a project for: "${selected}". Can we discuss features and pricing?`
  );
  const waHref = `https://wa.me/${baseWhatsApp}?text=${message}`;

  return (
    <section id="contact" className="section">
      <div className="container">
        <Reveal>
          <div className="contact-panel">
            <span className="eyebrow">Let&apos;s Talk</span>
            <h2 className="section-h2" style={{ maxWidth: "18ch", marginBottom: "16px" }}>
              Ready to build your idea?
            </h2>
            <p className="section-lead" style={{ margin: "0 auto", maxWidth: "50ch" }}>
              Pick what you need and message us on WhatsApp. You speak directly with the people building your product.
            </p>

            <div className="topic-pills" role="group" aria-label="Select project type">
              {interests.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setSelected(item)}
                  className={selected === item ? "topic-pill active" : "topic-pill"}
                  aria-pressed={selected === item}
                >
                  {item}
                </button>
              ))}
            </div>

            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-lg"
            >
              <span>Start a Project</span>
              <ArrowRight size={16} />
            </a>

            <div className="contact-meta">
              <span className="contact-meta-item">
                <Check size={14} color="var(--accent)" />
                <span>Direct reply on WhatsApp</span>
              </span>
              <span className="contact-meta-item">
                <Check size={14} color="var(--accent)" />
                <span>Clear fixed pricing</span>
              </span>
              <span className="contact-meta-item">
                <Check size={14} color="var(--accent)" />
                <span>Weekly live previews</span>
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
