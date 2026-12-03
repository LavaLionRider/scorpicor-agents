import { defineTool } from "eve/tools";
import { z } from "zod";
import { supportPolicy } from "../../../../lib/fixtures.ts";

export default defineTool({
  description: "Read the authoritative synthetic support policy, queue rules and restrictions on reply drafts.",
  inputSchema: z.strictObject({}),
  execute: () => supportPolicy,
});
