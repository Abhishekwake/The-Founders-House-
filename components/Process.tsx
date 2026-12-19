import Reveal from "./Reveal";

const steps = [
  {
    index: "01",
    title: "Share Your Idea",
    text: "Tell us about your business, daily challenges, and what you want your website or app to do.",
  },
  {
    index: "02",
    title: "Simple Plan and Price",
    text: "You get a clear one-page plan with features, timeline, and fixed pricing before any work starts.",
  },
  {
    index: "03",
    title: "Weekly Live Previews",
    text: "Every week you see real working screens and request changes early while updates are quick.",
  },
  {
    index: "04",
    title: "Launch and Support",
    text: "We take everything live, train your team, and stay one WhatsApp message away whenever you need help.",
  },
];

export default function Process() {
  return (
    <section id="process" className="section">
      <div className="container">
        <Reveal>
          <h2 className="section-h2">How we work.</h2>
          <p className="section-lead">
            Four clear steps so you always know what is being built and when it goes live.
          </p>
        </Reveal>

        <div className="process-rail">
          {steps.map((step, idx) => (
            <Reveal key={step.index} delayMs={idx * 65}>
              <div className="process-node">
                <span className="process-index">{step.index}</span>
                <h3 className="process-title">{step.title}</h3>
                <p className="process-text">{step.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
