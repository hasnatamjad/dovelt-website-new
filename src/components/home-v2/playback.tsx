import { useInView } from "framer-motion";
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

const PlaybackContext = createContext({ playing: false });

/** Tells every looping widget whether to play. Off for visitors who prefer reduced motion. */
export function PlaybackProvider({ children }: { children: ReactNode }) {
  const [playing, setPlaying] = useState(false);

  // Decided after mount: the server cannot read the visitor's motion setting.
  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  const value = useMemo(() => ({ playing }), [playing]);
  return <PlaybackContext.Provider value={value}>{children}</PlaybackContext.Provider>;
}

export function usePlayback() {
  return useContext(PlaybackContext);
}

/**
 * Walks through a widget's steps while it is on screen and animations are playing.
 * Each entry is how long that step stays, in milliseconds. Until it starts (and whenever
 * motion is off) the widget rests on its last step, which is its finished state.
 */
export function useSteps(durations: readonly number[]) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const { playing } = usePlayback();
  const [step, setStep] = useState(durations.length - 1);
  const started = useRef(false);
  const active = playing && inView;

  useEffect(() => {
    if (!active) return;
    if (!started.current) {
      started.current = true;
      setStep(0);
      return;
    }
    const id = setTimeout(
      () => setStep((current) => (current + 1) % durations.length),
      durations[step] ?? 1500,
    );
    return () => clearTimeout(id);
  }, [active, step, durations]);

  return { ref, step, active };
}
