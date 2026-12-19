import { createFileRoute } from "@tanstack/react-router";
import { MotionConfig } from "framer-motion";

import { Faq } from "@/components/home/Faq";
import { FloatingActions } from "@/components/home/FloatingActions";
import { About } from "@/components/home-v2/About";
import { Contact } from "@/components/home-v2/Contact";
import { Footer } from "@/components/home-v2/Footer";
import { IconGradientDefs } from "@/components/home-v2/GradientIcon";
import { Header } from "@/components/home-v2/Header";
import { Hero } from "@/components/home-v2/Hero";
import { PlaybackProvider } from "@/components/home-v2/playback";
import { Problem } from "@/components/home-v2/Problem";
import { Process } from "@/components/home-v2/Process";
import { Receptionist } from "@/components/home-v2/Receptionist";
import { Services } from "@/components/home-v2/Services";
import { Tools } from "@/components/home-v2/Tools";
import { WorkStack } from "@/components/home-v2/WorkStack";
import { SmoothScroll } from "@/components/motion/SmoothScroll";

const TITLE = "Dovelt | Websites & AI Automation (Home v2)";
const DESCRIPTION =
  "A second version of the Dovelt homepage: fast websites and AI automation that help businesses get found, answer faster and never miss a lead.";

// A trial version of the homepage, kept out of search results while the owner compares the two.
export const Route = createFileRoute("/home-v2")({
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
  component: HomeV2,
});

function HomeV2() {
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
            <Process />
            <WorkStack />
            <About />
            <Faq />
            <Contact />
          </main>
          <Footer />
          <FloatingActions />
        </div>
      </PlaybackProvider>
    </MotionConfig>
  );
}
