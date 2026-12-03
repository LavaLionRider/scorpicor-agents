import { defineTool } from "eve/tools";
import { triageSchema, validateTriage } from "../../../../lib/contracts.ts";

export default defineTool({
  description: "Return an unsent support draft with authoritative fixture-based routing and mandatory human review. It cannot send, refund or modify accounts. Success returns the deliverable and ends the turn.",
  inputSchema: triageSchema,
  execute: validateTriage,
  endsTurn: true,
});
