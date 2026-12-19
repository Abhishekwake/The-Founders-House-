import { ArrowUpRight } from "lucide-react";

const liveSystems = [
  { name: "ECBill POS", url: "https://ecbillpos.com/" },
  { name: "ECBill Salon", url: "https://ecbillsalon.in/" },
  { name: "JR Logistics", url: "https://jrlogistics.in/" },
  { name: "GreenPad Solar", url: "#greenpad-solar" },
  { name: "PromptGuru", url: "#prompt-guru" },
];

export default function ProofBar() {
  return (
    <section id="proof" className="proof-section" aria-label="Our live products">
      <div className="container">
        <div className="proof-inner">
          <div className="proof-label">
            <span className="proof-dot" aria-hidden="true" />
            <span>Our Live Products</span>
          </div>

          <div className="proof-links">
            {liveSystems.map((site) => {
              const isExternal = site.url.startsWith("http");
              return (
                <a
                  key={site.name}
                  href={site.url}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                  className="proof-link"
                >
                  <span>{site.name}</span>
                  {isExternal && <ArrowUpRight size={14} />}
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
