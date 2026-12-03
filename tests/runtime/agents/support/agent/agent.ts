import { defineAgent } from "eve";
import { supportModel } from "../../../lib/models.ts";
export default defineAgent({ model: supportModel, defaultTools: false, tool: false });
