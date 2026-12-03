import { defineAgent } from "eve";
import { demoLimits } from "../../../lib/config.ts";

export default defineAgent({
  model: "openai/gpt-6-luna-fast",
  reasoning: "high",
  defaultTools: false,
  tool: false,
  limits: demoLimits,
});
