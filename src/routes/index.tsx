import { createFileRoute } from "@tanstack/react-router";
import { MotionConfig } from "framer-motion";

import { About } from "@/components/home/About";
import { Contact } from "@/components/home/Contact";
import { Faq } from "@/components/home/Faq";
import { Footer } from "@/components/home/Footer";
import { Header } from "@/components/home/Header";
import { FloatingActions } from "@/components/home/FloatingActions";
import { Hero } from "@/components/home/Hero";
import { Problem } from "@/components/home/Problem";
import { Process } from "@/components/home/Process";
import { Receptionist } from "@/components/home/Receptionist";
import { Services } from "@/components/home/Services";
import { Tools } from "@/components/home/Tools";
import { Work } from "@/components/home/Work";
import { SmoothScroll } from "@/components/motion/SmoothScroll";

const TITLE = "Dovelt | Websites & AI Automation";
const DESCRIPTION =
  "Dovelt builds fast websites and AI automation that help businesses get found, answer faster and never miss a lead.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll />
      <div id="top" className="overflow-x-clip">
        <Header />
        <main>
          <Hero />
          <Tools />
          <Problem />
          <Services />
          <Receptionist />
          <Process />
          <Work />
          <About />
          <Faq />
          <Contact />
        </main>
        <Footer />
        <FloatingActions />
      </div>
    </MotionConfig>
  );
}
