import { Bot, Braces, Plus, Webhook } from "lucide-react";
import {
  siAnthropic,
  siGmail,
  siMysql,
  siNodedotjs,
  siNotion,
  siPostgresql,
  siShopify,
} from "simple-icons";

import { Section } from "./Section";
import { Reveal } from "@/components/motion/Reveal";

import { workflowShowcase as copy } from "./content";
import {
  WorkflowCanvas,
  type WorkflowEdge,
  type WorkflowIcon,
  type WorkflowNode,
} from "./WorkflowCanvas";
import { gradientText } from "@/components/GradientText";

// Which step each part lights up on. The last step is the finished state it rests on.
const STEP = { trigger: 0, lookup: 1, agent: 2, tools: 3, parse: 4, notify: 5, end: 6 } as const;
const STEP_MS = [1000, 1100, 1000, 1500, 1000, 1000, 3200] as const;

const brand = (icon: { path: string; hex: string }): WorkflowIcon => ({
  path: icon.path,
  hex: icon.hex,
});

const toolIcons: WorkflowIcon[] = [
  brand(siAnthropic),
  brand(siNotion),
  brand(siShopify),
  brand(siMysql),
  brand(siNodedotjs),
];
const TOOL_X = [400, 510, 620, 730, 840];
const SOCKET_X = [540, 585, 630, 675, 720];

const nodes: WorkflowNode[] = [
  {
    at: STEP.trigger,
    x: 110,
    y: 200,
    icon: { lucide: Webhook },
    label: copy.trigger.label,
    note: copy.trigger.note,
  },
  { at: STEP.lookup, x: 330, y: 80, icon: brand(siPostgresql), label: copy.lookup.label },
  {
    at: STEP.agent,
    x: 620,
    y: 200,
    icon: { lucide: Bot },
    label: copy.agent.label,
    note: copy.agent.note,
    wide: true,
  },
  ...copy.tools.map((label, i) => ({
    at: STEP.tools,
    x: TOOL_X[i] ?? 0,
    y: 420,
    icon: toolIcons[i] ?? { lucide: Bot },
    label,
    delay: i * 120,
  })),
  { at: STEP.parse, x: 850, y: 200, icon: { lucide: Braces }, label: copy.parse.label },
  { at: STEP.notify, x: 1000, y: 200, icon: brand(siGmail), label: copy.notify.label },
  { at: STEP.end, x: 1130, y: 200, icon: { lucide: Plus }, label: "" },
];

const edges: WorkflowEdge[] = [
  { d: "M138 200 C 225 200, 215 80, 302 80", at: STEP.lookup },
  { d: "M358 80 C 445 80, 440 200, 505 200", at: STEP.agent },
  ...SOCKET_X.map((sx, i) => ({
    d: `M${sx} 244 C ${sx} 320, ${TOOL_X[i]} 300, ${TOOL_X[i]} 392`,
    at: STEP.tools,
    dashed: true,
    delay: i * 120,
  })),
  { d: "M735 200 L 822 200", at: STEP.parse },
  { d: "M878 200 L 972 200", at: STEP.notify },
  { d: "M1028 200 L 1102 200", at: STEP.end },
];

export function WorkflowShowcase() {
  return (
    <Section labelledBy="workflow-title" className="bg-white">
      <Reveal className="mx-auto max-w-2xl text-center">
        <h2
          id="workflow-title"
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
