import {
  Database,
  Globe,
  Smartphone,
  CreditCard,
  FileText,
  BarChart3,
} from "lucide-react";
import Reveal from "./Reveal";

const capabilities = [
  {
    icon: Database,
    title: "Custom Business Software",
    description:
      "Admin panels, billing tools, and internal dashboards built around how your team works every day.",
    tags: ["Staff Roles", "Inventory", "Multi-Branch", "Activity Logs"],
  },
  {
    icon: Globe,
    title: "Websites and Web Apps",
    description:
      "Fast, mobile-friendly websites, booking pages, and customer portals that help bring in more orders.",
    tags: ["Company Sites", "Booking Pages", "QR Menus", "SEO Friendly"],
  },
  {
    icon: Smartphone,
    title: "Mobile App Development",
    description:
      "Easy-to-use Android and iOS apps for customer bookings, order tracking, rewards, and field teams.",
    tags: ["Android", "iOS", "Loyalty Points", "Live Tracking"],
  },
  {
    icon: CreditCard,
    title: "Payments and WhatsApp Alerts",
    description:
      "Smooth online checkout, instant WhatsApp confirmations, thermal receipt printing, and GST-ready bills.",
    tags: ["Razorpay", "WhatsApp Updates", "Receipt Printers", "GST Billing"],
  },
  {
    icon: FileText,
    title: "Paperwork Automation",
    description:
      "Enter details once and automatically create PDF invoices, lorry receipts, quotes, and approval slips.",
    tags: ["PDF Invoices", "Lorry Receipts", "Quotations", "Auto Alerts"],
  },
  {
    icon: BarChart3,
    title: "Sales and Profit Reports",
    description:
      "See daily sales, pending payments, and branch profits clearly without spending hours in Excel.",
    tags: ["Daily Sales", "Pending Dues", "Branch Profit", "Excel Export"],
  },
];

export default function Capabilities() {
  return (
    <section id="capabilities" className="section">
      <div className="container">
        <Reveal>
          <h2 className="section-h2">Our services.</h2>
          <p className="section-lead">
            We handle the design, coding, and launch so you get reliable software that works from day one.
          </p>
        </Reveal>

        <div className="capabilities-list">
          {capabilities.map((cap, idx) => {
            const Icon = cap.icon;
            return (
              <Reveal key={cap.title} delayMs={(idx % 2) * 70}>
                <div className="capability-row">
                  <div className="capability-icon" aria-hidden="true">
                    <Icon size={19} strokeWidth={1.75} />
                  </div>
                  <div>
                    <h3 className="capability-title">{cap.title}</h3>
                    <p className="capability-desc">{cap.description}</p>
                    <div className="capability-tags">
                      {cap.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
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
