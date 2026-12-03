/** Hand-authored examples for tool-contract demos. These are NOT LLM-generated results. */
export const referenceDesign = {
  projectId: "workshop-booking",
  problem: "Capture appointment requests and let authenticated staff review them.",
  assumptions: ["The existing staff role and SQL database are available."],
  decisions: [{
    decision: "Extend the existing request form and API.",
    reason: "A narrow extension reuses authentication and validation.",
    alternatives: ["A separate booking service would add an unnecessary integration for this scope."],
  }],
  changes: [
    { componentId: "web", description: "Add email, preferred date and clear pending-review confirmation.", requirementIds: ["R1"] },
    { componentId: "api", description: "Add a staff-only pending-request read endpoint.", requirementIds: ["R2"] },
    { componentId: "api", description: "Validate preferred dates and accept an idempotency key for duplicate handling.", requirementIds: ["R3"] },
  ],
  acceptanceChecks: [
    { requirementId: "R1", check: "A valid request is stored once and shown as pending staff review." },
    { requirementId: "R2", check: "Unauthenticated and non-staff users cannot list pending requests or read another customer's request." },
    { requirementId: "R3", check: "A repeated idempotency key does not create another request; past or malformed dates are rejected." },
  ],
  risks: ["The date's time zone and duplicate-key retention need agreement; review any incremental schema migration before applying it."],
  outOfScope: ["Payments, automated appointment confirmation and replacing the database."],
  questions: ["Which time zone defines a valid preferred date?"],
};

export const referenceBrief = {
  question: "Did the fictional pilot establish a productivity improvement?",
  findings: [
    {
      claim: "The pilot cannot establish a productivity improvement.", interpretation: "limitation",
      citations: [{ documentId: "pilot-notes", quote: "No handling-time baseline or control group was recorded." }],
    },
    {
      claim: "The proposed 30 percent reduction is an unmeasured hypothesis.", interpretation: "hypothesis",
      citations: [{ documentId: "proposal", quote: "A 30 percent reduction is a hypothesis for a future controlled evaluation, not a measured result." }],
    },
  ],
  unknowns: ["The collection contains no measured handling-time baseline or controlled comparison."],
  recommendation: "Measure accuracy, unsupported claims, handling time and human corrections in a controlled evaluation.",
};

export const referenceTriage = {
  ticketId: "T-100", suggestedCategory: "security",
  summary: "An unfamiliar sign-in alert raises a possible account access incident.",
  rationale: "The policy requires urgent security-team review for suspected compromise.",
  missingInformation: ["Approximate time of the alert, without passwords or secret tokens."],
  draftReply: "Thank you for reporting the unfamiliar sign-in alert. This report needs security-team review. Please do not share passwords or secret tokens. Can you provide the approximate time of the alert?",
};
