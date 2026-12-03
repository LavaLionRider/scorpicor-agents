import { defineEval } from "eve/evals";

export default defineEval({
  description: "Read the project and submit a reviewable design with full requirement coverage.",
  async test(t) {
    await t.send("Design the workshop-booking first release. Cover every requirement, preserve the stack and exclusions, and submit the structured design draft.");
    t.succeeded();
    t.toolOrder(["get_project", "submit_design"]);
    t.calledTool("submit_design", {
      output: (value) => {
        const result = value as { status?: string; design?: { acceptanceChecks?: { requirementId: string }[] } };
        return result.status === "draft-for-human-review" &&
          ["R1", "R2", "R3"].every((id) => result.design?.acceptanceChecks?.some((check) => check.requirementId === id));
      },
    });
    t.maxToolCalls(8);
  },
});
