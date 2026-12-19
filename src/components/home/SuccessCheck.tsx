import { motion, useReducedMotion } from "framer-motion";
import { Check } from "lucide-react";
import { lazy, Suspense } from "react";

import checkAnimation from "@/assets/lottie/success-check.json";

// lottie-react is browser-only, so it loads on demand after the form is sent.
const Lottie = lazy(() => import("lottie-react").then((m) => ({ default: m.Lottie })));

export function SuccessCheck() {
  const reduced = useReducedMotion();

  return (
    <motion.span
      aria-hidden="true"
      className="relative grid size-20 place-items-center rounded-full bg-brand-gradient text-foreground"
      initial={{ scale: 0.6, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 260, damping: 18 }}
    >
      {reduced ? (
        <Check className="size-9" strokeWidth={2.5} />
      ) : (
        <Suspense fallback={null}>
          <Lottie src={checkAnimation} autoplay loop={false} className="size-20" />
        </Suspense>
      )}
    </motion.span>
  );
}
