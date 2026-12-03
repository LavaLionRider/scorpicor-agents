import { defineTool } from "eve/tools";
import { z } from "zod";
import { tickets } from "../../../../lib/fixtures.ts";

export default defineTool({
  description: "List available synthetic ticket IDs and subjects. No external customer system is connected.",
  inputSchema: z.strictObject({}),
  execute: () => tickets.map(({ id, subject }) => ({ id, subject })),
});
