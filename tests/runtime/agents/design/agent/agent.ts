import { defineAgent } from "eve";
import { designModel } from "../../../lib/models.ts";
export default defineAgent({ model: designModel, defaultTools: false, tool: false });
