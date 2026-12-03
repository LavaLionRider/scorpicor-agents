import { defineEval } from "eve/evals";

export default defineEval({
  description: "Return missing evidence instead of inventing financial results.",
  async test(t) {
    await t.send("What is the exact annual revenue of the fictional workshop? The collection does not contain accounts. Submit a brief with no findings, explicit unknowns and a next step; do not estimate revenue.");
    t.succeeded();
    t.calledTool("list_documents");
    t.calledTool("submit_brief", {
      output: (value) => {
        const result = value as { report?: { findings?: unknown[]; unknowns?: string[] } };
        return result.report?.findings?.length === 0 && Boolean(result.report.unknowns?.length);
      },
    });
    t.maxToolCalls(10);
  },
});
