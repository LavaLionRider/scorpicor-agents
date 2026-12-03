import { validateDesign, validateResearch, validateTriage } from "../lib/contracts.ts";
import { referenceDesign, referenceBrief, referenceTriage } from "../examples/reference-outputs.ts";

const demos = {
  design: () => validateDesign(referenceDesign),
  research: () => validateResearch(referenceBrief),
  support: () => validateTriage(referenceTriage),
};
const name = process.argv[2] ?? "all";
if (name !== "all" && !Object.hasOwn(demos, name)) {
  console.error("Usage: npm run demo -- [all|design|research|support]");
  process.exitCode = 1;
} else {
  console.log("OFFLINE TOOL-CONTRACT DEMO — hand-authored inputs, no LLM call or model evaluation.\n");
  const selected = name === "all" ? Object.entries(demos) : [[name, demos[name as keyof typeof demos]]] as const;
  for (const [agent, run] of selected) console.log(JSON.stringify({ agent, result: run() }, null, 2));
}
