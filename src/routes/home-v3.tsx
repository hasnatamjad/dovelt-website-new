import { createFileRoute } from "@tanstack/react-router";
import { MotionConfig } from "framer-motion";

import { FloatingActions } from "@/components/home/FloatingActions";
import { Tools } from "@/components/home/Tools";
import { About } from "@/components/home-v3/About";
import { Contact } from "@/components/home-v3/Contact";
import { Faq } from "@/components/home-v3/Faq";
import { Footer } from "@/components/home-v3/Footer";
import { Header } from "@/components/home-v3/Header";
import { Hero } from "@/components/home-v3/Hero";
import { Problem } from "@/components/home-v3/Problem";
import { Process } from "@/components/home-v3/Process";
import { Receptionist } from "@/components/home-v3/Receptionist";
import { Services } from "@/components/home-v3/Services";
import { Work } from "@/components/home-v3/Work";
import { SmoothScroll } from "@/components/motion/SmoothScroll";

const TITLE = "Dovelt | AI Agents, Automation and Custom Software";
const DESCRIPTION =
  "Dovelt is a software studio that builds AI agents, workflow automation, SaaS apps, custom software and websites that cut your costs and save your time.";

// A trial version of the homepage, kept out of search results while the owner compares versions.
// To make it the main homepage, move this route's component into src/routes/index.tsx.
export const Route = createFileRoute("/home-v3")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomeV3,
});

function HomeV3() {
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
          <Work />
          <Process />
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
