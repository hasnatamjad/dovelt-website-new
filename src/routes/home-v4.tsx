import { createFileRoute } from "@tanstack/react-router";
import { MotionConfig } from "framer-motion";

import { IconGradientDefs } from "@/components/home-v2/GradientIcon";
import { PlaybackProvider } from "@/components/home-v2/playback";
import { FloatingActions } from "@/components/home/FloatingActions";
import { About } from "@/components/home-v4/About";
import { Contact } from "@/components/home-v4/Contact";
import { Faq } from "@/components/home-v4/Faq";
import { Footer } from "@/components/home-v4/Footer";
import { Header } from "@/components/home-v4/Header";
import { Hero } from "@/components/home-v4/Hero";
import { Problem } from "@/components/home-v4/Problem";
import { Process } from "@/components/home-v4/Process";
import { Receptionist } from "@/components/home-v4/Receptionist";
import { ReceptionistFlow } from "@/components/home-v4/ReceptionistFlow";
import { Services } from "@/components/home-v4/Services";
import { Tools } from "@/components/home-v4/Tools";
import { WorkflowShowcase } from "@/components/home-v4/WorkflowShowcase";
import { WorkStack } from "@/components/home-v4/WorkStack";
import { SmoothScroll } from "@/components/motion/SmoothScroll";

const TITLE = "Dovelt | AI Agents, Automation and Custom Software";
const DESCRIPTION =
  "Dovelt is a software studio building AI agents, workflow automation, SaaS apps, custom software and websites that cut your costs and save your time.";

// Home v4: home-v2's layout and demo widgets, with the copy and the conversion path rebuilt.
// Kept out of search results while the owner compares versions. To make it the homepage,
// move this component into src/routes/index.tsx.
export const Route = createFileRoute("/home-v4")({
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
  component: HomeV4,
});

function HomeV4() {
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll />
      <PlaybackProvider>
        <IconGradientDefs />
        <div id="top" className="overflow-x-clip">
          <Header />
          <main>
            <Hero />
            <Tools />
            <Problem />
            <Services />
            <Receptionist />
            <ReceptionistFlow />
            <WorkStack />
            <Process />
            <About />
            <Faq />
            <Contact />
            <WorkflowShowcase />
          </main>
          <Footer />
          {/* Phones: no floating WhatsApp button or bottom "Book a free call" bar on this page. */}
          <div className="hidden md:block">
            <FloatingActions />
          </div>
        </div>
      </PlaybackProvider>
    </MotionConfig>
  );
}
