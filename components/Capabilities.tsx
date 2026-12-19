import {
  Smartphone,
  Globe,
  Palette,
  Sparkles,
  Cloud,
  Cpu,
  ShieldCheck,
  Layers,
  ArrowRight,
} from "lucide-react";
import Reveal from "./Reveal";

const services = [
  {
    icon: Smartphone,
    title: "App Development",
    description:
      "Android and iOS mobile apps built for bookings, live tracking, rewards, and smooth daily customer use.",
    tags: ["Native Apps", "Cross-Platform", "App Testing", "Play Store Launch"],
  },
  {
    icon: Globe,
    title: "Web Development",
    description:
      "Fast, mobile-friendly websites, billing software, and customer portals that help bring in more orders.",
    tags: ["Business Sites", "Web Apps", "QR Ordering", "SEO Ready"],
  },
  {
    icon: Palette,
    title: "UI / UX Design",
    description:
      "Clear screens, clickable prototypes, and simple user flows so your customers and staff need zero training.",
    tags: ["Wireframes", "Prototypes", "Visual Design", "Responsive UI"],
  },
  {
    icon: Sparkles,
    title: "Data and AI Solutions",
    description:
      "Smart dashboards, AI assistants, and clear sales reports that turn daily numbers into better decisions.",
    tags: ["Analytics", "AI Workflows", "Sales Reports", "Forecasting"],
  },
  {
    icon: Cloud,
    title: "Cloud and DevOps",
    description:
      "Reliable cloud hosting, automated updates, and uptime monitoring so your product stays fast as you grow.",
    tags: ["Cloud Setup", "CI/CD Pipelines", "Migrations", "Monitoring"],
  },
  {
    icon: Cpu,
    title: "Automation and IoT",
    description:
      "Connect receipt printers, WhatsApp alerts, PDF invoices, and smart devices to cut repetitive manual work.",
    tags: ["WhatsApp API", "Thermal Print", "Auto PDFs", "Smart Devices"],
  },
  {
    icon: ShieldCheck,
    title: "Cyber Security",
    description:
      "Role-based access, encrypted customer records, activity logs, and safe backups to protect your business data.",
    tags: ["Staff Roles", "Encryption", "Audit Logs", "Data Backups"],
  },
  {
    icon: Layers,
    title: "System Design",
    description:
      "Clean databases, fast APIs, and multi-branch architectures built to handle real customers and scale cleanly.",
    tags: ["API Design", "Multi-Tenant", "Performance", "Scalability"],
  },
];

export default function Capabilities() {
  return (
    <section id="capabilities" className="section">
      <div className="container">
        <Reveal>
          <h2 className="section-h2">Our services.</h2>
          <p className="section-lead">
            Everything you need to go from idea to live software, designed, built, and supported under one roof.
          </p>
        </Reveal>

        <div className="capabilities-list">
          {services.map((service, idx) => {
            const Icon = service.icon;
            return (
              <Reveal key={service.title} delayMs={(idx % 2) * 55}>
                <div className="capability-row">
                  <div className="capability-icon" aria-hidden="true">
                    <Icon size={19} strokeWidth={1.75} />
                  </div>
                  <div className="capability-body">
                    <h3 className="capability-title">{service.title}</h3>
                    <p className="capability-desc">{service.description}</p>
                    <div className="capability-tags">
                      {service.tags.map((tag) => (
                        <span key={tag} className="service-tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <a href="#contact" className="inline-link service-link">
                      <span>Discuss</span>
                      <ArrowRight size={14} />
                    </a>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
