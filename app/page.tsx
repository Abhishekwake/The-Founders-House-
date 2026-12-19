import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProofBar from "@/components/ProofBar";
import OnsiteSection from "@/components/OnsiteSection";
import Platforms from "@/components/Platforms";
import TechStack from "@/components/TechStack";
import Capabilities from "@/components/Capabilities";
import Process from "@/components/Process";
import ContactCta from "@/components/ContactCta";
import Footer from "@/components/Footer";

const WHATSAPP_NUMBER = "917887460029";
const DEFAULT_WA_MESSAGE = encodeURIComponent(
  "Hi, I want to start a project with The Founder House."
);
const WA_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${DEFAULT_WA_MESSAGE}`;

export default function Home() {
  return (
    <>
      <div id="scroll-sentinel" className="scroll-sentinel" aria-hidden="true" />
      <Navbar whatsAppUrl={WA_URL} />
      <main>
        <Hero whatsAppUrl={WA_URL} />
        <ProofBar />
        <OnsiteSection baseWhatsApp={WHATSAPP_NUMBER} />
        <Platforms />
        <TechStack />
        <Capabilities />
        <Process />
        <ContactCta baseWhatsApp={WHATSAPP_NUMBER} />
      </main>
      <Footer />
    </>
  );
}
