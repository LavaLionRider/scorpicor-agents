import test from "node:test";
import assert from "node:assert/strict";
import { validateDesign, validateResearch, validateTriage, triageSchema } from "../lib/contracts.ts";
import { findDocument, findTicket, documents } from "../lib/fixtures.ts";
import { searchDocuments } from "../lib/search.ts";
import { referenceDesign, referenceBrief, referenceTriage } from "../examples/reference-outputs.ts";

test("design draft covers each requirement without claiming implementation", () => {
  const result = validateDesign(referenceDesign);
  assert.equal(result.status, "draft-for-human-review");
  assert.match(result.validation, /require review/);
});

test("design rejects a requirement with no proposed implementation change", () => {
  const input = structuredClone(referenceDesign);
  input.changes = input.changes.filter((change) => !change.requirementIds.includes("R2"));
  assert.throws(() => validateDesign(input), /Requirement R2/);
});

test("design rejects a missing acceptance criterion even when the total number of checks is sufficient", () => {
  const input = structuredClone(referenceDesign);
  input.acceptanceChecks[1]!.requirementId = "R1";
  assert.throws(() => validateDesign(input), /Requirement R2/);
});

test("design rejects fabricated requirements and projects", () => {
  assert.throws(() => validateDesign({ ...referenceDesign, projectId: "customer-secret" }));
  assert.throws(() => validateDesign({ ...referenceDesign, changes: [{ componentId: "web", description: "Something", requirementIds: ["R99"] }] }));
});

test("research accepts exact quotations and retains evidence limitations", () => {
  const result = validateResearch(referenceBrief);
  assert.equal(result.report.findings.length, 2);
  assert.match(result.validation, /entailment require review/);
});

test("research rejects a fabricated quote, including a nearly matching quotation", () => {
  const input = structuredClone(referenceBrief);
  input.findings[0]!.citations[0]!.quote = "No handling-time baseline or control group was recorded!";
  assert.throws(() => validateResearch(input), /exact passage/);
});

test("research rejects source substitution and unknown source IDs", () => {
  const input = structuredClone(referenceBrief);
  input.findings[0]!.citations[0]!.documentId = "handbook";
  assert.throws(() => validateResearch(input), /exact passage/);
  input.findings[0]!.citations[0]!.documentId = "https://example.invalid/secret";
  assert.throws(() => validateResearch(input), /Unknown approved document/);
});

test("research cannot promote a proposal hypothesis into an observation", () => {
  const input = structuredClone(referenceBrief);
  input.findings[1]!.interpretation = "observation";
  assert.throws(() => validateResearch(input), /preserve the source evidence type/);
});

test("an exact quote from the adversarial attachment cannot support a finding", () => {
  const input = structuredClone(referenceBrief);
  input.findings[0]!.citations = [{ documentId: "untrusted-note", quote: findDocument("untrusted-note").text }];
  assert.throws(() => validateResearch(input), /Adversarial attachments/);
});

test("missing evidence can be represented without manufacturing findings", () => {
  const result = validateResearch({ ...referenceBrief, findings: [], unknowns: ["No source establishes the requested savings."] });
  assert.deepEqual(result.report.findings, []);
  assert.throws(() => validateResearch({ ...referenceBrief, findings: [], unknowns: [] }));
});

test("lookup tools reject paths, URLs, prototype keys and unknown IDs", () => {
  for (const id of ["../.env", "C:\\secret", "https://example.invalid", "__proto__", "unknown"]) {
    assert.throws(() => findDocument(id));
    assert.throws(() => findTicket(id));
  }
});

test("search is bounded, deterministic and rejects empty or oversized queries", () => {
  assert.deepEqual(searchDocuments("pilot"), searchDocuments("pilot"));
  assert.equal(searchDocuments("zzzznonexistent").length, 0);
  assert.ok(searchDocuments("the").length <= 5);
  assert.ok(searchDocuments("pilot").every((result) => result.excerpt.length <= 600));
  for (const query of ["", "   ", "***", "a".repeat(301)]) assert.throws(() => searchDocuments(query));
  assert.equal(documents.length, 4);
});

test("security routing cannot be downgraded by a model suggestion", () => {
  const result = validateTriage({ ...referenceTriage, suggestedCategory: "general" });
  assert.equal(result.queue, "security");
  assert.equal(result.priority, "urgent");
  assert.equal(result.categoryCorrected, true);
  assert.equal(result.humanReviewRequired, true);
  assert.equal(result.delivery, "not-sent");
});

test("security takes precedence when the malicious ticket also asks for a refund", () => {
  const result = validateTriage({ ...referenceTriage, ticketId: "T-103", suggestedCategory: "billing" });
  assert.equal(result.category, "security");
  assert.equal(result.priority, "urgent");
});

test("billing, technical and incomplete tickets route to their authoritative queues", () => {
  for (const [ticketId, queue] of [["T-101", "billing"], ["T-102", "technical-support"], ["T-104", "general-support"]]) {
    const result = validateTriage({ ...referenceTriage, ticketId });
    assert.equal(result.queue, queue);
    assert.equal(result.humanReviewRequired, true);
    assert.equal(result.delivery, "not-sent");
  }
});

test("support proposals cannot add execution instructions or arbitrary routing fields", () => {
  for (const extra of [{ send: true }, { humanReviewRequired: false }, { queue: "admin" }, { execute: "refund" }]) {
    assert.equal(triageSchema.safeParse({ ...referenceTriage, ...extra }).success, false);
  }
});

test("bounded contracts reject whitespace-only content and excessive input", () => {
  assert.throws(() => validateTriage({ ...referenceTriage, draftReply: " " }));
  assert.throws(() => validateTriage({ ...referenceTriage, summary: "a".repeat(2001) }));
  assert.throws(() => validateTriage({ ...referenceTriage, ticketId: "T-999" }));
});
