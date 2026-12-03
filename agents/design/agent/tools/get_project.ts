import { defineTool } from "eve/tools";
import { z } from "zod";
import { project } from "../../../../lib/fixtures.ts";

export default defineTool({
  description: "Read the approved synthetic project brief, requirements, constraints and existing components. No arbitrary repository or filesystem access.",
  inputSchema: z.strictObject({}),
  execute: () => project,
});
