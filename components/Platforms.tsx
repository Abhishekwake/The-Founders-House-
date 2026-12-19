"use client";

import { useState } from "react";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import Reveal from "./Reveal";
import CardSpotlight from "./CardSpotlight";
import StickyStackEnhancer from "./StickyStackEnhancer";

interface ProductItem {
  id: string;
  name: string;
  summary: string;
  categoryLabel: string;
  category: "saas" | "ops";
  meta?: string;
  link: string;
  ctaLabel: string;
  visualType: "image" | "browser" | "phones";
  image?: string;
  imageAlt?: string;
  imagePosition?: string;
  imageBg?: string;
  phones?: { src: string; alt: string }[];
  domainLabel?: string;
}

const products: ProductItem[] = [
  {
    id: "ecbill-pos",
    name: "ECBill POS",
    summary: "QR ordering, POS billing, kitchen print, and daily sales.",
    categoryLabel: "Restaurants",
    category: "saas",
    meta: "From Rs 599/mo",
    link: "https://ecbillpos.com/",
    ctaLabel: "Visit ecbillpos.com",
    visualType: "image",
    image: "/products/ecbill-pos.jpg",
    imageAlt: "ECBill POS in a restaurant showing QR table ordering, waiter tablet, and thermal printer",
    imagePosition: "center",
  },
  {
    id: "ecbill-salon",
    name: "ECBill Salon",
    summary: "Online bookings, stylist slots, and WhatsApp alerts.",
    categoryLabel: "Salons and Spas",
    category: "saas",
    link: "https://ecbillsalon.in/",
    ctaLabel: "Visit ecbillsalon.in",
    visualType: "image",
    image: "/products/ecbill-salon.avif",
    imageAlt: "Stylist checking salon schedules and billing on a tablet with ECBill Salon",
    imagePosition: "center top",
  },
  {
    id: "jr-logistics",
    name: "JR Logistics TMS",
    summary: "Digital LRs, GST invoices, and trip tracking in one place.",
    categoryLabel: "Freight and Fleet",
    category: "ops",
    link: "https://jrlogistics.in/",
    ctaLabel: "Visit jrlogistics.in",
    visualType: "browser",
    image: "/products/jr-logistics.png",
    imageAlt: "JR Logistics freight platform website showing daily dispatch corridors",
    imagePosition: "center",
    domainLabel: "jrlogistics.in",
  },
  {
    id: "greenpad-solar",
    name: "GreenPad Solar",
    summary: "Install tracking, referral coins, and maintenance rewards.",
    categoryLabel: "Solar App",
    category: "ops",
    link: "#contact",
    ctaLabel: "Request Demo",
    visualType: "phones",
    phones: [
      { src: "/products/greenpad-rewards.jpg", alt: "GreenPad Solar rewards store mobile screen" },
      { src: "/products/greenpad-home.jpg", alt: "GreenPad Solar home dashboard mobile screen" },
      { src: "/products/greenpad-refer.jpg", alt: "GreenPad Solar referral screen" },
    ],
  },
  {
    id: "prompt-guru",
    name: "PromptGuru",
    summary: "Score any prompt and get better AI outputs in seconds.",
    categoryLabel: "AI Tool",
    category: "saas",
    link: "#contact",
    ctaLabel: "Request Demo",
    visualType: "image",
    image: "/products/prompt-guru.jpg",
    imageAlt: "PromptGuru mobile app screens showing AI prompt analysis and feedback",
    imagePosition: "center 92%",
    imageBg: "#140924",
  },
];

function ProductMedia({ product, priority = false }: { product: ProductItem; priority?: boolean }) {
  const frameClass = "visual-frame visual-frame-flagship";

  if (product.visualType === "phones" && product.phones) {
    return (
      <div className={`${frameClass} phone-stage`}>
        <div className="phone-fan">
          <div className="phone-device phone-side phone-left">
            <img src={product.phones[0].src} alt={product.phones[0].alt} loading="lazy" />
          </div>
          <div className="phone-device phone-center">
            <img src={product.phones[1].src} alt={product.phones[1].alt} loading="lazy" />
          </div>
          <div className="phone-device phone-side phone-right">
            <img src={product.phones[2].src} alt={product.phones[2].alt} loading="lazy" />
          </div>
        </div>
      </div>
    );
  }

  if (product.visualType === "browser") {
    return (
      <div className={frameClass}>
        <div className="browser-chrome">
          <div className="browser-toolbar" aria-hidden="true">
            <div className="browser-dots">
              <span />
              <span />
              <span />
            </div>
            <span className="browser-url">{product.domainLabel}</span>
          </div>
          <div style={{ position: "relative", flex: 1, minHeight: 0, overflow: "hidden" }}>
            <img
              src={product.image}
              alt={product.imageAlt || product.name}
              loading="lazy"
              style={{ objectPosition: product.imagePosition || "center" }}
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={frameClass} style={{ backgroundColor: product.imageBg || "var(--bg)" }}>
      <img
        src={product.image}
        alt={product.imageAlt || product.name}
        loading={priority ? "eager" : "lazy"}
        style={{ objectPosition: product.imagePosition || "center" }}
      />
    </div>
  );
}

export default function Platforms() {
  const [filter, setFilter] = useState<"all" | "saas" | "ops">("all");

  const filtered =
    filter === "all" ? products : products.filter((p) => p.category === filter);

  return (
    <section id="platforms" className="section">
      <CardSpotlight />
      <div className="container">
        <Reveal>
          <div>
            <h2 className="section-h2">Our products.</h2>
            <p className="section-lead">
              Software we designed, built, and run for growing businesses.
            </p>

            <div className="filter-row" role="group" aria-label="Filter products by category">
              {[
                { label: "All (5)", val: "all" as const },
                { label: "SaaS and AI", val: "saas" as const },
                { label: "Logistics and Solar", val: "ops" as const },
              ].map((btn) => (
                <button
                  key={btn.val}
                  type="button"
                  onClick={() => setFilter(btn.val)}
                  className={filter === btn.val ? "filter-pill active" : "filter-pill"}
                  aria-pressed={filter === btn.val}
                >
                  {btn.label}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        <StickyStackEnhancer containerId="products-stack" depsKey={filter} />

        <div id="products-stack" className="products-stack">
          {filtered.map((item, idx) => {
            const isExternal = item.link.startsWith("http");
            return (
              <div
                key={item.id}
                className="product-stack-slot"
                style={{ "--stack-idx": idx } as React.CSSProperties}
              >
                <article id={item.id} className="surface-card flagship-card">
                  <div className="flagship-copy">
                    <div className="product-meta-top">
                      <span className="product-industry">{item.categoryLabel}</span>
                      {item.meta && <span className="mono-label">{item.meta}</span>}
                    </div>

                    <h3 className="product-title" style={{ fontSize: "clamp(26px, 3vw, 36px)" }}>
                      {item.name}
                    </h3>

                    <p className="product-desc">{item.summary}</p>

                    <div className="flagship-cta" style={{ marginTop: "8px" }}>
                      <a
                        href={item.link}
                        target={isExternal ? "_blank" : undefined}
                        rel={isExternal ? "noopener noreferrer" : undefined}
                        className="btn btn-primary"
                      >
                        <span>{item.ctaLabel}</span>
                        {isExternal ? <ArrowUpRight size={15} /> : <ArrowRight size={15} />}
                      </a>
                    </div>
                  </div>

                  <div className="flagship-media">
                    <ProductMedia product={item} priority={idx === 0} />
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
