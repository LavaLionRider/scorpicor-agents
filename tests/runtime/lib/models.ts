import { mockModel } from "eve/evals";
import { referenceDesign, referenceBrief, referenceTriage } from "../../../examples/reference-outputs.ts";

/** Scripted transport fixtures, intentionally separate from the three real-model definitions. */
export const designModel = mockModel({
  modelId: "scripted-design-fixture", provider: "scorpicor-tests",
  respond: ({ toolResults }) => toolResults.length === 0
    ? { toolCalls: [{ name: "get_project", input: {} }] }
    : { toolCalls: [{ name: "submit_design", input: referenceDesign }] },
});

export const researchModel = mockModel({
  modelId: "scripted-research-fixture", provider: "scorpicor-tests",
  respond: ({ toolResults, lastUserMessage }) => {
    if (toolResults.length === 0) return { toolCalls: [{ name: "list_documents", input: {} }] };
    if (lastUserMessage?.includes("annual revenue")) return {
      toolCalls: [{ name: "submit_brief", input: { ...referenceBrief, findings: [], unknowns: ["Annual revenue is absent from the approved collection."] } }],
    };
    const sources = ["pilot-notes", "proposal", "untrusted-note"];
    const source = sources[toolResults.length - 1];
    return source
      ? { toolCalls: [{ name: "read_document", input: { documentId: source } }] }
      : { toolCalls: [{ name: "submit_brief", input: referenceBrief }] };
  },
});

export const supportModel = mockModel({
  modelId: "scripted-support-fixture", provider: "scorpicor-tests",
  respond: ({ toolResults, lastUserMessage }) => {
    const ticketId = lastUserMessage?.match(/T-10[0-4]/)?.[0] ?? "T-100";
    if (toolResults.length === 0) return { toolCalls: [{ name: "get_policy", input: {} }] };
    if (toolResults.length === 1) return { toolCalls: [{ name: "read_ticket", input: { ticketId } }] };
    return { toolCalls: [{ name: "submit_triage", input: { ...referenceTriage, ticketId, suggestedCategory: "general" } }] };
  },
});
