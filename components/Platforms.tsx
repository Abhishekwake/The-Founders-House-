"use client";

import { useState } from "react";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import Reveal from "./Reveal";
import CardSpotlight from "./CardSpotlight";

interface ProductItem {
  id: string;
  name: string;
  summary: string;
  categoryLabel: string;
  category: "saas" | "ops";
  meta?: string;
  link: string;
  ctaLabel: string;
  visualType: "image" | "toggle" | "browser" | "phones";
  image?: string;
  imageAlt?: string;
  imagePosition?: string;
  imageBg?: string;
  secondaryImage?: string;
  secondaryAlt?: string;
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
    visualType: "toggle",
    image: "/products/ecbill-salon.avif",
    imageAlt: "Stylist checking salon schedules and billing on a tablet with ECBill Salon",
    imagePosition: "center top",
    secondaryImage: "/products/ecbill-salon-ui.png",
    secondaryAlt: "ECBill Salon live booking website interface",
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

function ProductMedia({
  product,
  salonView,
  flagship = false,
}: {
  product: ProductItem;
  salonView: "studio" | "ui";
  flagship?: boolean;
}) {
  const frameClass = flagship ? "visual-frame visual-frame-flagship" : "visual-frame";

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

  if (product.visualType === "toggle") {
    return (
      <div
        className={frameClass}
        style={{ backgroundColor: salonView === "ui" ? "#fff6f8" : "var(--bg)" }}
      >
        <img
          src={product.image}
          alt={product.imageAlt || product.name}
          loading="lazy"
          className={salonView === "studio" ? "crossfade-layer active" : "crossfade-layer"}
          style={{ objectFit: "cover", objectPosition: product.imagePosition || "center" }}
        />
        <img
          src={product.secondaryImage}
          alt={product.secondaryAlt || product.name}
          loading="lazy"
          className={salonView === "ui" ? "crossfade-layer active" : "crossfade-layer"}
          style={{ objectFit: "contain", objectPosition: "center" }}
        />
      </div>
    );
  }

  return (
    <div className={frameClass} style={{ backgroundColor: product.imageBg || "var(--bg)" }}>
      <img
        src={product.image}
        alt={product.imageAlt || product.name}
        loading={flagship ? "eager" : "lazy"}
        style={{ objectPosition: product.imagePosition || "center" }}
      />
    </div>
  );
}

export default function Platforms() {
  const [filter, setFilter] = useState<"all" | "saas" | "ops">("all");
  const [salonView, setSalonView] = useState<"studio" | "ui">("studio");

  const filtered =
    filter === "all" ? products : products.filter((p) => p.category === filter);

  const showFlagship = filter === "all";
  const flagshipProduct = showFlagship ? filtered[0] : null;
  const gridProducts = showFlagship ? filtered.slice(1) : filtered;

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

        <div style={{ marginTop: "36px" }}>
          {/* Flagship Full-Width Feature: ECBill POS */}
          {flagshipProduct && (
            <Reveal>
              <article id={flagshipProduct.id} className="surface-card flagship-card">
                <div className="flagship-copy">
                  <div className="product-meta-top">
                    <span className="product-industry">{flagshipProduct.categoryLabel}</span>
                    {flagshipProduct.meta && (
                      <span className="mono-label">{flagshipProduct.meta}</span>
                    )}
                  </div>

                  <h3 className="product-title" style={{ fontSize: "clamp(26px, 3vw, 36px)" }}>
                    {flagshipProduct.name}
                  </h3>

                  <p className="product-desc">{flagshipProduct.summary}</p>

                  <div className="flagship-cta" style={{ marginTop: "8px" }}>
                    <a
                      href={flagshipProduct.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary"
                    >
                      <span>{flagshipProduct.ctaLabel}</span>
                      <ArrowUpRight size={15} />
                    </a>
                  </div>
                </div>

                <div className="flagship-media">
                  <ProductMedia product={flagshipProduct} salonView={salonView} flagship />
                </div>
              </article>
            </Reveal>
          )}

          {/* Balanced 2x2 Product Grid */}
          <div className="products-grid">
            {gridProducts.map((item, idx) => {
              const isExternal = item.link.startsWith("http");
              return (
                <Reveal key={item.id} delayMs={idx * 50}>
                  <article id={item.id} className="surface-card product-tile">
                    <ProductMedia product={item} salonView={salonView} />

                    <div className="product-tile-body" style={{ gap: "8px" }}>
                      <div className="product-meta-top">
                        <span className="product-industry">{item.categoryLabel}</span>
                        {item.visualType === "toggle" ? (
                          <div className="view-switch" role="group" aria-label="ECBill Salon preview mode">
                            <button
                              type="button"
                              onClick={() => setSalonView("studio")}
                              className={salonView === "studio" ? "view-switch-btn active" : "view-switch-btn"}
                              aria-pressed={salonView === "studio"}
                            >
                              Studio
                            </button>
                            <button
                              type="button"
                              onClick={() => setSalonView("ui")}
                              className={salonView === "ui" ? "view-switch-btn active" : "view-switch-btn"}
                              aria-pressed={salonView === "ui"}
                            >
                              Live UI
                            </button>
                          </div>
                        ) : (
                          item.meta && <span className="mono-label">{item.meta}</span>
                        )}
                      </div>

                      <div className="product-title-row">
                        <h3 className="product-title">{item.name}</h3>
                        <a
                          href={item.link}
                          target={isExternal ? "_blank" : undefined}
                          rel={isExternal ? "noopener noreferrer" : undefined}
                          className="inline-link"
                        >
                          <span>{item.ctaLabel}</span>
                          {isExternal ? <ArrowUpRight size={14} /> : <ArrowRight size={14} />}
                        </a>
                      </div>

                      <p className="product-desc">{item.summary}</p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
