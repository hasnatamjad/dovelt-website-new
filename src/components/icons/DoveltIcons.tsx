// Dovelt icon set, drawn for this site (24px grid, 1.6 stroke, navy line with one teal dot from the logo).
// Stroke follows currentColor; the dot uses --icon-dot (default brand teal). Generated from a spec, keep them consistent if you add more.
import type { ReactElement, SVGProps } from "react";

export type DoveltIcon = (props: SVGProps<SVGSVGElement> & { strokeWidth?: number }) => ReactElement;

const TINT = { fill: "currentColor", fillOpacity: 0.12 } as const;

function Base({ children, strokeWidth = 1.6, ...props }: SVGProps<SVGSVGElement> & { strokeWidth?: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  );
}

function Dot({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  return <circle cx={cx} cy={cy} r={r} fill="var(--icon-dot, #14B8A6)" stroke="none" />;
}

export const RepeatWork: DoveltIcon = (props) => (
  <Base {...props}>
    <polyline points="8.5,6 8.5,4.5 10.5,2.5 17.5,2.5 19.5,4.5 19.5,15 17.5,17 15.5,17" />
    <rect x="4.5" y="6" width="11" height="15" rx="2" {...TINT} />
    <line x1="7.5" y1="11" x2="12.5" y2="11" />
    <line x1="7.5" y1="14.5" x2="12.5" y2="14.5" />
    <line x1="7.5" y1="18" x2="10" y2="18" />
    <Dot cx={12.5} cy={18} r={1.1} />
  </Base>
);

export const MissedCall: DoveltIcon = (props) => (
  <Base {...props}>
    <polygon points="5,3.5 8.5,3.5 10,7.5 8,9 9.2,11.6 12.4,14.8 15,16 16.5,14 20.5,15.5 20.5,19 18.5,21 15,20.6 10,18 6,14 3.4,9 3,6" {...TINT} />
    <line x1="15" y1="3.5" x2="20" y2="8.5" />
    <line x1="20" y1="3.5" x2="15" y2="8.5" />
    <Dot cx={17.5} cy={6} r={1.1} />
  </Base>
);

export const Scattered: DoveltIcon = (props) => (
  <Base {...props}>
    <rect x="3" y="3" width="7" height="7" rx="1.8" {...TINT} />
    <circle cx="17.5" cy="6.5" r="3.5" />
    <rect x="10.5" y="14" width="7" height="7" rx="1.8" />
    <line x1="11.5" y1="6.5" x2="12.5" y2="6.5" />
    <line x1="6.5" y1="11.5" x2="6.5" y2="12.8" />
    <line x1="8" y1="17.5" x2="9" y2="17.5" />
    <Dot cx={17.5} cy={6.5} r={1.1} />
  </Base>
);

export const TeamOutput: DoveltIcon = (props) => (
  <Base {...props}>
    <circle cx="7" cy="8" r="3.2" {...TINT} />
    <polyline points="1.36,18.95 1.69,18.2 2.12,17.51 2.64,16.88 3.23,16.33 3.9,15.86 4.62,15.49 5.39,15.22 6.19,15.06 7,15 7.81,15.06 8.61,15.22 9.38,15.49 10.1,15.86 10.77,16.33 11.36,16.88 11.88,17.51 12.31,18.2 12.64,18.95" />
    <circle cx="17.5" cy="10" r="2.4" />
    <polyline points="13.94,18.77 14.21,18.39 14.52,18.04 14.88,17.72 15.26,17.45 15.67,17.22 16.11,17.04 16.56,16.91 17.03,16.83 17.5,16.8 17.97,16.83 18.44,16.91 18.89,17.04 19.33,17.22 19.74,17.45 20.12,17.72 20.48,18.04 20.79,18.39 21.06,18.77" />
    <polyline points="17,3.5 21,3.5 21,7.5" />
    <line x1="21" y1="3.5" x2="18.8" y2="5.7" />
    <Dot cx={21} cy={3.5} r={1.1} />
  </Base>
);

export const FastStart: DoveltIcon = (props) => (
  <Base {...props}>
    <circle cx="12" cy="13.5" r="7.5" {...TINT} />
    <line x1="12" y1="13.5" x2="12" y2="9.5" />
    <line x1="12" y1="13.5" x2="15" y2="15" />
    <line x1="10" y1="2.5" x2="14" y2="2.5" />
    <line x1="12" y1="2.5" x2="12" y2="6" />
    <line x1="18.5" y1="6" x2="20" y2="4.5" />
    <Dot cx={12} cy={13.5} r={1.2} />
  </Base>
);

export const Prototype: DoveltIcon = (props) => (
  <Base {...props}>
    <rect x="2.5" y="4" width="19" height="13" rx="2" {...TINT} />
    <line x1="8" y1="21" x2="16" y2="21" />
    <line x1="12" y1="17" x2="12" y2="21" />
    <polyline points="6.5,13 10,9.5 12.5,12 17.5,7.5" />
    <Dot cx={17.5} cy={7.5} r={1.2} />
  </Base>
);

export const Industry: DoveltIcon = (props) => (
  <Base {...props}>
    <rect x="3" y="7.5" width="18" height="12.5" rx="2" {...TINT} />
    <polyline points="8.5,7.5 8.5,5 9.8,3.7 14.2,3.7 15.5,5 15.5,7.5" />
    <line x1="3" y1="12.5" x2="21" y2="12.5" />
    <Dot cx={12} cy={12.5} r={1.4} />
  </Base>
);

export const Discover: DoveltIcon = (props) => (
  <Base {...props}>
    <circle cx="10.5" cy="10.5" r="6.5" {...TINT} />
    <line x1="15.3" y1="15.3" x2="20.5" y2="20.5" />
    <Dot cx={10.5} cy={10.5} r={1.3} />
  </Base>
);

export const Design: DoveltIcon = (props) => (
  <Base {...props}>
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <polygon points="7,17 7,13.5 14.5,6 18,9.5 10.5,17" {...TINT} />
    <line x1="12.5" y1="8" x2="16" y2="11.5" />
    <Dot cx={7} cy={17} r={1.1} />
  </Base>
);

export const Build: DoveltIcon = (props) => (
  <Base {...props}>
    <polyline points="8,7 3.5,12 8,17" />
    <polyline points="16,7 20.5,12 16,17" />
    <line x1="13.5" y1="5" x2="10.5" y2="19" />
    <Dot cx={12} cy={12} r={1.1} />
  </Base>
);

export const Launch: DoveltIcon = (props) => (
  <Base {...props}>
    <polygon points="12,2.8 15.5,6.5 16,13 14,17 10,17 8,13 8.5,6.5" {...TINT} />
    <polyline points="8.3,11 5,14 5,18 8.6,16" />
    <polyline points="15.7,11 19,14 19,18 15.4,16" />
    <line x1="12" y1="19" x2="12" y2="21.5" />
    <Dot cx={12} cy={10} r={1.3} />
  </Base>
);

export const CallIn: DoveltIcon = (props) => (
  <Base {...props}>
    <polygon points="5,3.5 8.5,3.5 10,7.5 8,9 9.2,11.6 12.4,14.8 15,16 16.5,14 20.5,15.5 20.5,19 18.5,21 15,20.6 10,18 6,14 3.4,9 3,6" {...TINT} />
    <polyline points="14,6 14.78,6.08 15.53,6.3 16.22,6.67 16.83,7.17 17.33,7.78 17.7,8.47 17.92,9.22 18,10" />
    <polyline points="14,2.5 15.17,2.59 16.32,2.87 17.4,3.32 18.41,3.93 19.3,4.7 20.07,5.59 20.68,6.6 21.13,7.68 21.41,8.83 21.5,10" />
    <Dot cx={14} cy={10} r={1.1} />
  </Base>
);

export const AgentAnswers: DoveltIcon = (props) => (
  <Base {...props}>
    <rect x="4" y="7.5" width="16" height="12" rx="3" {...TINT} />
    <line x1="12" y1="7.5" x2="12" y2="4.5" />
    <line x1="2" y1="12" x2="2" y2="15" />
    <line x1="22" y1="12" x2="22" y2="15" />
    <circle cx="9" cy="13" r="0.4" />
    <circle cx="15" cy="13" r="0.4" />
    <line x1="10" y1="16.5" x2="14" y2="16.5" />
    <Dot cx={12} cy={3.5} r={1.2} />
  </Base>
);

export const Qualifies: DoveltIcon = (props) => (
  <Base {...props}>
    <rect x="4" y="3" width="16" height="18" rx="2" {...TINT} />
    <polyline points="7.5,8.5 9,10 11.5,7.5" />
    <line x1="13.5" y1="9" x2="16.5" y2="9" />
    <polyline points="7.5,14.5 9,16 11.5,13.5" />
    <line x1="13.5" y1="15" x2="16.5" y2="15" />
    <Dot cx={16.5} cy={9} r={1.1} />
  </Base>
);

export const Books: DoveltIcon = (props) => (
  <Base {...props}>
    <rect x="3" y="5" width="18" height="16" rx="2" {...TINT} />
    <line x1="3" y1="10" x2="21" y2="10" />
    <line x1="8" y1="3" x2="8" y2="7" />
    <line x1="16" y1="3" x2="16" y2="7" />
    <polyline points="9,15.5 11,17.5 15,13.5" />
    <Dot cx={15} cy={13.5} r={1.1} />
  </Base>
);

export const CrmUpdated: DoveltIcon = (props) => (
  <Base {...props}>
    <ellipse cx="12" cy="5.5" rx="8" ry="2.8" {...TINT} />
    <line x1="4" y1="5.5" x2="4" y2="18.5" />
    <line x1="20" y1="5.5" x2="20" y2="18.5" />
    <polyline points="20,12 19.88,12.49 19.52,12.96 18.93,13.4 18.13,13.8 17.14,14.14 16,14.42 14.74,14.63 13.39,14.76 12,14.8 10.61,14.76 9.26,14.63 8,14.42 6.86,14.14 5.87,13.8 5.07,13.4 4.48,12.96 4.12,12.49 4,12" />
    <polyline points="20,18.5 19.88,18.99 19.52,19.46 18.93,19.9 18.13,20.3 17.14,20.64 16,20.92 14.74,21.13 13.39,21.26 12,21.3 10.61,21.26 9.26,21.13 8,20.92 6.86,20.64 5.87,20.3 5.07,19.9 4.48,19.46 4.12,18.99 4,18.5" />
    <Dot cx={12} cy={5.5} r={1.1} />
  </Base>
);

export const FollowUp: DoveltIcon = (props) => (
  <Base {...props}>
    <polygon points="3,11 21,3 14,21 11,13.5" {...TINT} />
    <line x1="11" y1="13.5" x2="21" y2="3" />
    <Dot cx={11} cy={13.5} r={1.2} />
  </Base>
);
