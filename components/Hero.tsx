import { ArrowRight, ArrowDownRight } from "lucide-react";
import Hero3DScene from "./Hero3DScene";
import { HeroSpotlight, MagneticButton } from "./HeroMotion";

interface HeroProps {
  whatsAppUrl: string;
}

export default function Hero({ whatsAppUrl }: HeroProps) {
  return (
    <section id="top" className="hero-section">
      {/* Lightweight procedural 3D geometric background (< 2 MB RAM, auto-pauses offscreen) */}
      <Hero3DScene />
      {/* Dynamic pointer-tracking warm spotlight */}
      <div className="hero-ambient" aria-hidden="true" />
      {/* Soft center scrim so headline contrast stays AAA over 3D geometry */}
      <div className="hero-scrim" aria-hidden="true" />
      <HeroSpotlight targetId="top" />

      <div className="container">
        <div className="hero-inner">
          <span className="eyebrow hero-eyebrow-kinetic hero-enter">
            Software and Product Studio
          </span>

          <h1 className="hero-h1">
            <span className="line-mask">
              <span className="line-rise line-delay-1">Custom software built to</span>
            </span>
            <span className="line-mask">
              <span className="line-rise line-delay-2 hero-h1-accent">grow your business.</span>
            </span>
          </h1>

          <p className="hero-lead hero-enter hero-enter-delay-2" style={{ marginTop: "24px" }}>
            We turn your ideas into websites, mobile apps, and business software so you can focus on customers and profit.
          </p>

          <div className="hero-cta-row hero-enter hero-enter-delay-3">
            <MagneticButton
              href={whatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-lg"
            >
              <span>Start a Project</span>
              <ArrowRight size={16} />
            </MagneticButton>

            <a href="#platforms" className="btn btn-secondary btn-lg hero-secondary-glass">
              <span>See Our Products</span>
              <ArrowDownRight size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
