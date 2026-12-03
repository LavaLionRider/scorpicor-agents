import { defineAgent } from "eve";
import { researchModel } from "../../../lib/models.ts";
export default defineAgent({ model: researchModel, defaultTools: false, tool: false });
