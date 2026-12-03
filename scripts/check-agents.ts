import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const cli = fileURLToPath(new URL("../node_modules/eve/bin/eve.js", import.meta.url));
const expected = {
  design: ["get_project", "submit_design"],
  research: ["list_documents", "read_document", "search_documents", "submit_brief"],
  support: ["get_policy", "list_tickets", "read_ticket", "submit_triage"],
};
for (const [agent, toolNames] of Object.entries(expected)) {
  const stdout = execFileSync(process.execPath, [cli, "info", "--agent", agent, "--json"], {
    cwd: root, encoding: "utf8", timeout: 90_000, maxBuffer: 4 * 1024 * 1024,
  });
  const info = JSON.parse(stdout) as { status: string; diagnostics: { errors: number; warnings: number }; tools: string[]; subagents: string[]; schedules: string[] };
  assert.equal(info.status, "ready");
  assert.equal(info.diagnostics.errors, 0);
  assert.deepEqual([...info.tools].sort(), [...toolNames].sort());
  assert.deepEqual(info.subagents, []);
  assert.deepEqual(info.schedules, []);
  console.log(`${agent}: ready; only the ${toolNames.length} intended authored tools discovered`);
}
