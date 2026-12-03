import { defineTool } from "eve/tools";
import { researchSchema, validateResearch } from "../../../../lib/contracts.ts";

export default defineTool({
  description: "Submit an evidence brief with exact source quotations, evidence types and explicit unknowns. Checks provenance, not claim entailment. Success returns the deliverable and ends the turn.",
  inputSchema: researchSchema,
  execute: validateResearch,
  endsTurn: true,
});
