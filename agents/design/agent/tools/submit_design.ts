import { defineTool } from "eve/tools";
import { designSchema, validateDesign } from "../../../../lib/contracts.ts";

export default defineTool({
  description: "Submit a software design draft after reading get_project. Checks structure and requirement coverage; semantic quality still needs human review. Success returns the deliverable and ends the turn.",
  inputSchema: designSchema,
  execute: validateDesign,
  endsTurn: true,
});
