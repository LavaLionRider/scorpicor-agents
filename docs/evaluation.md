# Evaluation record

Date: **3 December 2026**. Scope: initial local reference implementation.
Environment: Windows x64, Node.js **26.14.0**, eve **1.7.0**.

## What the checks establish

| Layer | Method | Result | Interpretation |
| --- | --- | --- | --- |
| Tool contracts | Node test runner | 17 tests passed | Checks requirement coverage, citation provenance/type boundaries, bounded lookup/search and routing enforcement |
| Scripted end-to-end workflow | Separate eve fixture-model agents; real local HTTP/session/tool execution | 8 cases passed; 40 gates passed | Confirms runtime wiring and structured results using hand-authored model responses |
| GitHub CI | Node.js 26.14.0 / npm 11.21.3 on ubuntu-latest and windows-latest | Both jobs passed on revision `4aae83c09364db113bbc671533846982a84c2203` | Clean install, type checking, all contract tests, tool discovery, offline demos and all scripted runtime cases |
| Real-model behaviour | The same eight eval cases against the three actual agents | Not run: no model API credential available in the implementation session | No model quality, injection-resistance or reliability claim |
| Business outcomes | Controlled comparison with a real workflow | Not performed | No measured time saving, revenue benefit or commercial customer claim |

Tested source revisions are recorded below; documentation-only follow-ups do not
change the tested agent code.
The initial scripted run exposed a missing optional sandbox dependency. `just-bash`
is now explicitly pinned in development dependencies so requests need not install it.
The corrected scripted suite passed. Any subsequent clean-checkout or CI results
are recorded below or in the linked repository's Actions runs; they are distinct
from live-model evaluation.

A fresh local clone of commit `0fb2f3dba58032f6ad89509ed6c4f308118642fb` also
passed `npm ci`, type checking, all 17 contract tests, discovery of the intended
tools for all three agents, all offline output demos, and all eight scripted
runtime cases (40 gates). The install reported zero dependency vulnerabilities
at that time. No local environment file or pre-existing node_modules directory
was copied into that checkout.

The [first GitHub CI run](https://github.com/LavaLionRider/scorpicor-agents/actions/runs/47132164539)
failed at `npm ci` on both platforms: npm 11.21.3 required two optional emnapi
entries omitted by the lockfile generated with local npm 11.6.2. The lockfile was
regenerated with npm 11.21.3, and that npm version is now recorded in package.json
and the setup instructions. The checks were retained unchanged.

The corrected [second CI run](https://github.com/LavaLionRider/scorpicor-agents/actions/runs/47133096482)
passed on **both Linux and Windows**. A separate local clean-install check with
npm 11.21.3 also passed all 17 contract tests, all three discovery checks and
all eight scripted runtime cases. No real model was called in these checks.

## Reproduce

```bash
npm ci
npm run typecheck
npm test
npm run check:agents
npm run demo
npm run test:runtime
```

No model credential is required for these checks. `demo` uses hand-authored inputs.
Scripted fixture models live only under `tests/runtime/`; the three actual agents
use their configured Gateway model. No customer data, live email, deployment,
production database or Scorpicor research-publication endpoint is used.

## Live-model evaluation protocol

Provide your own model credential and run `eval:design`, `eval:research` and
`eval:support`. Run each case repeatedly and record:

- Source revision, date, environment, provider route, model identity and settings.
- Attempts, passes, failures, blocked runs and corrections.
- Reported token use/cost, elapsed time and any costs not included by the provider.
- Human review of constraint compliance, source entailment, omissions and reply wording.

Use a held-out task set before presenting a success rate. Compare meaningful
alternatives, including the current manual workflow or simpler automation. Prompt
changes motivated by a failure must be reported with a new evaluation revision.

## Limits of the supplied assertions

The live-model suite checks that tools are used and structured outputs satisfy
selected expectations. It does not grade every sentence. A passing design can still
be flawed. A quotation can be authentic but irrelevant. A support draft can be
inappropriate even though its routing and delivery status are correct.

The adversarial examples exercise specific failure modes; they do not establish
general resistance to prompt injection. Budget thresholds are continuation checks,
not hard per-request spending ceilings. Synthetic routing signals are trusted
fixture metadata, not evidence of classification performance on real requests.
