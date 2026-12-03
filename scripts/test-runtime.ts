import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const cwd = fileURLToPath(new URL("../tests/runtime/", import.meta.url));
const cli = fileURLToPath(new URL("../node_modules/eve/bin/eve.js", import.meta.url));
for (const agent of ["design", "research", "support"]) {
  console.log(`\nSCRIPTED RUNTIME TEST: ${agent}; no live model or quality claim`);
  const result = spawnSync(process.execPath, [cli, "eval", "--agent", agent, "--strict"], {
    cwd, stdio: "inherit", timeout: 240_000,
  });
  if (result.error) throw result.error;
  if (result.status !== 0) {
    process.exitCode = result.status ?? 1;
    break;
  }
}
