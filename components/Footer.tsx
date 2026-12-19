import { ArrowUp } from "lucide-react";

const navLinks = [
  { name: "Products", href: "#platforms" },
  { name: "Services", href: "#capabilities" },
  { name: "Process", href: "#process" },
  { name: "Contact", href: "#contact" },
];

const productLinks = [
  { name: "ECBill POS", url: "https://ecbillpos.com/" },
  { name: "ECBill Salon", url: "https://ecbillsalon.in/" },
  { name: "JR Logistics TMS", url: "https://jrlogistics.in/" },
  { name: "GreenPad Solar", url: "#greenpad-solar" },
  { name: "PromptGuru", url: "#prompt-guru" },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <a href="#top" className="brand-link" style={{ marginBottom: "14px" }}>
              <span className="brand-mark">
                <img src="/logo.png" alt="The Founder House logo" />
              </span>
              <span className="brand-name">The Founder House</span>
            </a>
            <p className="product-desc" style={{ maxWidth: "36ch" }}>
              We build websites, mobile apps, and business software for growing companies.
            </p>
          </div>

          <div>
            <h3 className="footer-heading">Navigation</h3>
            <ul className="footer-list">
              {navLinks.map((item) => (
                <li key={item.name}>
                  <a href={item.href} className="footer-link">
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Our Products</h3>
            <ul className="footer-list">
              {productLinks.map((item) => {
                const isExternal = item.url.startsWith("http");
                return (
                  <li key={item.name}>
                    <a
                      href={item.url}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noopener noreferrer" : undefined}
                      className="footer-link"
                    >
                      {item.name}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>2026 The Founder House. All rights reserved.</span>
          <a href="#top" className="btn btn-secondary" style={{ minHeight: "38px", padding: "8px 16px", fontSize: "13px" }}>
            <span>Back to top</span>
            <ArrowUp size={14} />
          </a>
        </div>
      </div>
    </footer>
  );
}
