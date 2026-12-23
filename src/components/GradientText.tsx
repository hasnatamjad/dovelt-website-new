import { Fragment, type ReactNode } from "react";

/**
 * Renders a heading string where the keyword between *asterisks* gets the Dovelt brand gradient,
 * and a "\n" becomes a line break. Example: "*Services* we offer".
 * `light` is for white or pale sections (deeper teal end so it stays readable),
 * `dark` is for navy sections (starts from the brand mint).
 */
const tones = {
  light: "bg-[linear-gradient(135deg,#2DD4BF_0%,#14B8A6_45%,#0E9F90_100%)]",
  dark: "bg-[linear-gradient(135deg,#7DF3DF_0%,#2DD4BF_50%,#0E9F90_100%)]",
} as const;

export function gradientText(text: string, tone: keyof typeof tones = "light"): ReactNode {
  return text.split("\n").map((line, li) => (
    <Fragment key={li}>
      {li > 0 && <br />}
      {line.split("*").map((part, i) =>
        i % 2 === 1 ? (
          <span
            key={i}
            className={`${tones[tone]} bg-clip-text text-transparent [-webkit-box-decoration-break:clone] [box-decoration-break:clone]`}
          >
            {part}
          </span>
        ) : (
          part
        ),
      )}
    </Fragment>
  ));
}

/** The heading text with the markers removed, for aria labels and the like. */
export function plainText(text: string) {
  return text.replace(/\*/g, "").replace(/\n/g, " ");
}
