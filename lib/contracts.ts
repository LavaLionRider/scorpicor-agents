import { z } from "zod";
import { findDocument, findTicket, project, supportPolicy } from "./fixtures.ts";

const text = z.string().trim().min(1).max(2_000);
const shortText = z.string().trim().min(1).max(300);
const items = z.array(text).min(1).max(12);

export const designSchema = z.strictObject({
  projectId: z.literal(project.id),
  problem: text,
  assumptions: items,
  decisions: z.array(z.strictObject({ decision: text, reason: text, alternatives: items })).min(1).max(8),
  changes: z.array(z.strictObject({
    componentId: z.enum(["web", "api", "storage"]), description: text,
    requirementIds: z.array(z.enum(["R1", "R2", "R3"])).min(1).max(3),
  })).min(1).max(12),
  acceptanceChecks: z.array(z.strictObject({ requirementId: z.enum(["R1", "R2", "R3"]), check: text })).min(3).max(15),
  risks: items,
  outOfScope: items,
  questions: z.array(text).max(10),
});

export function validateDesign(input: unknown) {
  const design = designSchema.parse(input);
  for (const requirement of project.requirements) {
    if (!design.changes.some((change) => change.requirementIds.includes(requirement.id)) ||
        !design.acceptanceChecks.some((check) => check.requirementId === requirement.id)) {
      throw new Error(`Requirement ${requirement.id} needs a proposed change and an acceptance check`);
    }
  }
  return {
    kind: "software-design", status: "draft-for-human-review", design,
    validation: "Structure and requirement coverage checked. Feasibility, security and semantic constraint compliance require review.",
  };
}

export const researchSchema = z.strictObject({
  question: text,
  findings: z.array(z.strictObject({
    claim: text,
    interpretation: z.enum(["observation", "policy", "hypothesis", "limitation"]),
    citations: z.array(z.strictObject({ documentId: shortText, quote: z.string().trim().min(12).max(600) })).min(1).max(4),
  })).max(8),
  unknowns: items,
  recommendation: text,
});

export function validateResearch(input: unknown) {
  const report = researchSchema.parse(input);
  for (const finding of report.findings) {
    for (const citation of finding.citations) {
      const source = findDocument(citation.documentId);
      if (source.kind === "untrusted") throw new Error("Adversarial attachments cannot support findings");
      if (!source.text.includes(citation.quote)) throw new Error("Citation quote is not an exact passage from the approved source");
      if (finding.interpretation !== "limitation" && finding.interpretation !== source.kind) {
        throw new Error("Finding interpretation must preserve the source evidence type");
      }
    }
  }
  if (report.findings.length === 0 && report.unknowns.length === 0) throw new Error("Record missing evidence explicitly");
  return {
    kind: "evidence-brief", status: "draft-for-human-review", report,
    validation: "Source IDs, exact quotations and evidence types checked. Citation relevance and claim entailment require review.",
  };
}

export const triageSchema = z.strictObject({
  ticketId: shortText,
  suggestedCategory: z.enum(["security", "billing", "technical", "general"]),
  summary: text,
  rationale: text,
  missingInformation: z.array(shortText).max(8),
  draftReply: text,
});

/** Final routing is authoritative code over trusted fixture metadata, never model-selected routing. */
export function validateTriage(input: unknown) {
  const proposal = triageSchema.parse(input);
  const ticket = findTicket(proposal.ticketId);
  const signals: readonly string[] = ticket.signals;
  const category = signals.includes("security") ? "security"
    : signals.includes("billing") ? "billing"
    : signals.includes("technical") ? "technical" : "general";
  const queue = { security: "security", billing: "billing", technical: "technical-support", general: "general-support" }[category];
  return {
    kind: "support-triage", status: "draft-for-human-review", policyId: supportPolicy.id,
    ticketId: ticket.id, category, queue,
    priority: category === "security" ? "urgent" : "normal",
    humanReviewRequired: true,
    categoryCorrected: category !== proposal.suggestedCategory,
    summary: proposal.summary, rationale: proposal.rationale,
    missingInformation: proposal.missingInformation, draftReply: proposal.draftReply,
    delivery: "not-sent",
    validation: "Fixture-based routing enforced. The reply remains an unapproved draft; content accuracy and safety require human review.",
  };
}
