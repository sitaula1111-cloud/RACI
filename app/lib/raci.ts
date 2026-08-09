export type RaciLetter = "R" | "A" | "C" | "I";

export interface RaciDefinition {
  letter: RaciLetter;
  label: string;
  description: string;
  guidance: string;
  /** solid badge background */
  solid: string;
  /** soft chip background + text */
  soft: string;
  /** border/ring accent */
  ring: string;
  /** text accent */
  text: string;
  /** gradient stop for hero/decoration use */
  glow: string;
}

export const RACI_DEFINITIONS: RaciDefinition[] = [
  {
    letter: "R",
    label: "Responsible",
    description:
      "The person or people who actually do the work to get the task done.",
    guidance: "Every task needs at least one. It's fine to have several.",
    solid: "bg-sky-500",
    soft: "bg-sky-500/10 text-sky-600 dark:text-sky-400",
    ring: "ring-sky-500/40",
    text: "text-sky-600 dark:text-sky-400",
    glow: "#0ea5e9",
  },
  {
    letter: "A",
    label: "Accountable",
    description:
      "The person who owns the outcome, signs off on the work, and answers for it.",
    guidance: "Exactly one per task — never zero, never more than one.",
    solid: "bg-violet-500",
    soft: "bg-violet-500/10 text-violet-600 dark:text-violet-400",
    ring: "ring-violet-500/40",
    text: "text-violet-600 dark:text-violet-400",
    glow: "#8b5cf6",
  },
  {
    letter: "C",
    label: "Consulted",
    description:
      "People whose input is gathered before or during the work — a two-way conversation.",
    guidance: "Keep this group small so decisions don't stall.",
    solid: "bg-amber-500",
    soft: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
    ring: "ring-amber-500/40",
    text: "text-amber-600 dark:text-amber-400",
    glow: "#f59e0b",
  },
  {
    letter: "I",
    label: "Informed",
    description:
      "People kept up to date on progress or outcomes — a one-way update, no input needed.",
    guidance: "Update them after decisions are made, not before.",
    solid: "bg-emerald-500",
    soft: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    ring: "ring-emerald-500/40",
    text: "text-emerald-600 dark:text-emerald-400",
    glow: "#10b981",
  },
];

export const raciByLetter = (letter: RaciLetter) =>
  RACI_DEFINITIONS.find((d) => d.letter === letter)!;

export const CYCLE: (RaciLetter | null)[] = [null, "R", "A", "C", "I"];
