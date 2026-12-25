import { createFileRoute } from "@tanstack/react-router";
import { MotionConfig } from "framer-motion";

import { IconGradientDefs } from "@/components/home-v2/GradientIcon";
import { PlaybackProvider } from "@/components/home-v2/playback";
import { FloatingActions } from "@/components/home/FloatingActions";
import { About } from "@/components/home-v6/About";
import { Contact } from "@/components/home-v6/Contact";
import { Faq } from "@/components/home-v6/Faq";
import { Footer } from "@/components/home-v6/Footer";
import { Header } from "@/components/home-v6/Header";
import { Hero } from "@/components/home-v6/Hero";
import { HeroImage } from "@/components/home-v6/HeroImage";
import { HeroMarquee } from "@/components/home-v6/HeroMarquee";
import { HeroVideo } from "@/components/home-v6/HeroVideo";
import { Problem } from "@/components/home-v6/Problem";
import { Process } from "@/components/home-v6/Process";
import { Receptionist } from "@/components/home-v6/Receptionist";
import { ReceptionistFlow } from "@/components/home-v6/ReceptionistFlow";
import { Services } from "@/components/home-v6/Services";
import { Tools } from "@/components/home-v6/Tools";
import { WorkflowShowcase } from "@/components/home-v6/WorkflowShowcase";
import { WorkStack } from "@/components/home-v6/WorkStack";
import { SmoothScroll } from "@/components/motion/SmoothScroll";

const TITLE = "Dovelt | AI Agents, Automation and Custom Software";
const DESCRIPTION =
  "Dovelt builds AI agents, workflow automation, SaaS products, custom software, mobile apps and websites that cut your costs and save your time.";

// Home v6: home-v5 with a full design pass (brand fonts, type scale, spacing, tinted neutrals, section backgrounds).
// Kept out of search results while the owner compares versions. To make it the homepage,
// move this component into src/routes/index.tsx.
export const Route = createFileRoute("/home-v6")({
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
  component: HomeV6,
});

function HomeV6() {
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll />
      <PlaybackProvider>
        <IconGradientDefs />
        <div id="top" className="home-v6 overflow-x-clip">
          <Header />
          <main>
            <Hero />
            {/* Heroes 2 to 4 are there to compare against the first. Keep one. */}
            <HeroImage />
            {/* Third hero: background video. */}
            <HeroVideo />
            {/* Fourth hero: two marquees of project mockups. */}
            <HeroMarquee />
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
