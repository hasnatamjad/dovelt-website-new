import { GitBranch, Headset, Phone } from "lucide-react";
import {
  siAnthropic,
  siElevenlabs,
  siGooglecalendar,
  siGooglemeet,
  siGooglesheets,
  siHubspot,
  siNotion,
  siWhatsapp,
} from "simple-icons";

import { Section } from "./Section";
import { Reveal } from "@/components/motion/Reveal";

import { receptionistFlow as copy } from "./content";
import {
  WorkflowCanvas,
  type WorkflowEdge,
  type WorkflowIcon,
  type WorkflowNode,
} from "./WorkflowCanvas";
import { gradientText } from "@/components/GradientText";

/*
 * The call comes in on the left and steps up to a record lookup before it reaches the agent.
 * The agent's tools hang below it on one side only. After it the call splits two ways and joins
 * again at the confirmation. Every x and y is on the 1200 x 500 grid shared with the lines.
 */

// Which step each part lights up on. The last step is the finished state it rests on.
const STEP = {
  trigger: 0,
  records: 1,
  agent: 2,
  tools: 3,
  route: 4,
  split: 5,
  meeting: 6,
  confirm: 7,
} as const;
const STEP_MS = [1000, 1000, 1100, 1500, 1000, 1100, 1000, 1100, 3200] as const;

const brand = (icon: { path: string; hex: string }): WorkflowIcon => ({
  path: icon.path,
  hex: icon.hex,
});

// Speech and voice, AI model, services and prices. Spaced unevenly on purpose.
const toolIcons = [brand(siElevenlabs), brand(siAnthropic), brand(siNotion)];
const TOOL_X = [380, 500, 640];
const SOCKET_X = [450, 500, 550];

const nodes: WorkflowNode[] = [
  {
    at: STEP.trigger,
    x: 90,
    y: 250,
    icon: { lucide: Phone },
    label: copy.trigger.label,
    note: copy.trigger.note,
  },
  {
    at: STEP.records,
    x: 250,
    y: 100,
    icon: brand(siGooglesheets),
    label: copy.records.label,
    note: copy.records.note,
  },
  {
    at: STEP.agent,
    x: 500,
    y: 250,
    icon: { lucide: Headset },
    label: copy.agent.label,
    note: copy.agent.note,
    wide: true,
  },
  ...copy.tools.map((label, i) => ({
    at: STEP.tools,
    x: TOOL_X[i] ?? 0,
    y: 430,
    icon: toolIcons[i] ?? { lucide: Headset },
    label,
    delay: i * 150,
  })),
  { at: STEP.route, x: 700, y: 250, icon: { lucide: GitBranch }, label: copy.route.label },
  { at: STEP.split, x: 840, y: 110, icon: brand(siGooglecalendar), label: copy.calendar.label },
  { at: STEP.split, x: 840, y: 390, icon: brand(siHubspot), label: copy.crm.label },
  {
    at: STEP.meeting,
    x: 960,
    y: 110,
    icon: brand(siGooglemeet),
    label: copy.meeting.label,
    note: copy.meeting.note,
  },
  { at: STEP.confirm, x: 1100, y: 250, icon: brand(siWhatsapp), label: copy.confirm.label },
];

const edges: WorkflowEdge[] = [
  // The call steps up to the record lookup, then drops into the agent.
  { d: "M118 250 C 185 250, 180 100, 222 100", at: STEP.records },
  { d: "M278 100 C 350 100, 340 250, 404 250", at: STEP.agent },
  // The agent reaches down to its tools, which are spaced unevenly like a real canvas.
  ...SOCKET_X.map((sx, i) => ({
    d: `M${sx} 294 C ${sx} 350, ${TOOL_X[i]} 360, ${TOOL_X[i]} 402`,
    at: STEP.tools,
    dashed: true,
    pulse: true,
    delay: i * 150,
  })),
  { d: "M596 250 L 672 250", at: STEP.route },
  // The call splits: a booking goes to the calendar, every call is logged in the CRM.
  {
    d: "M728 250 C 775 250, 770 110, 812 110",
    at: STEP.split,
    label: { text: copy.branches.booking, x: 772, y: 172 },
  },
  {
    d: "M728 250 C 775 250, 770 390, 812 390",
    at: STEP.split,
    label: { text: copy.branches.every, x: 772, y: 328 },
  },
  { d: "M868 110 L 932 110", at: STEP.meeting },
  // Both branches join again at the confirmation.
  { d: "M988 110 C 1040 110, 1030 250, 1072 250", at: STEP.confirm },
  { d: "M868 390 C 980 390, 990 250, 1072 250", at: STEP.confirm },
];

export function ReceptionistFlow() {
  return (
    <Section labelledBy="receptionist-flow-title" className="bg-white">
      <Reveal className="mx-auto max-w-2xl text-center">
        <h2
          id="receptionist-flow-title"
          className="font-display text-[1.75rem] font-semibold leading-[2.125rem] tracking-[-0.02em] sm:text-[2.25rem] sm:leading-[2.75rem] lg:text-[2.75rem] lg:leading-[3.25rem] text-pretty"
        >
          {gradientText(copy.heading)}
        </h2>
        <p className="mt-5 text-[17px] leading-7">{copy.text}</p>
      </Reveal>

      <Reveal delay={0.1} className="mt-12 lg:mt-14">
        <WorkflowCanvas nodes={nodes} edges={edges} stepMs={STEP_MS} alt={copy.alt} />
      </Reveal>
    </Section>
  );
}
