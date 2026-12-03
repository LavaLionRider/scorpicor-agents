# Scorpicor Agents

**Research. Evaluate. Build.**

Three focused, open-source reference agents from Scorpicor Applied AI Lab.
Each combines a model, task-specific instructions, typed tools and explicit
output checks. All supplied projects, documents and tickets are synthetic.

| Agent | Purpose | Deliverable | Code-enforced checks |
| --- | --- | --- | --- |
| [Software design](agents/design) | Turn a project brief into an engineering proposal | Decisions, alternatives, component changes, acceptance criteria and risks | Known project/components; every requirement has a change and a check |
| [Document research](agents/research) | Assess a question against an approved document collection | Findings, quotations, evidence types and unknowns | Known sources, exact quotations, preserved evidence types; adversarial attachments excluded |
| [Support triage](agents/support) | Summarise a request and draft a response under policy | Queue, priority, rationale, missing information and an unsent reply | Routing from trusted fixture metadata; security precedence; mandatory human review |

These are an early reference implementation. Structural checks do not establish
design feasibility, citation entailment, reply safety or production readiness.
See the [evaluation record](docs/evaluation.md) for what has actually been tested.

## Try it without credentials

Requires **Node.js 26.x** and **npm 11.21.3** (the npm version shipped with the
pinned Node.js 26.14.0 release). The lockfile pins the dependency tree.

```bash
git clone https://github.com/LavaLionRider/scorpicor-agents.git
cd scorpicor-agents
npm ci
npm run typecheck
npm test
npm run check:agents
npm run demo
```

`demo` exercises the real output validators using **hand-authored inputs**. It
does not call an LLM or demonstrate model reasoning. Select one with
`npm run demo -- research` (also `design` or `support`).

```bash
npm run test:runtime
```

The separate agents in `tests/runtime/` use scripted fixture models to exercise
the HTTP/session/tool loop with the same tools and evaluation assertions.
Passing these tests establishes wiring and contracts, not live-model quality.
The three actual agent definitions never select a mock model.

## Run a real agent

The runtime is [eve](https://eve.dev/docs), pinned to 1.7.0. The initial model is
the scaffold's `openai/gpt-6-luna-fast` through Vercel AI Gateway. A supported
Gateway model can be changed independently in each `agents/<name>/agent/agent.ts`.
Use a model available to your account and suitable for tool calling. No model training is required.

Provide your own AI Gateway credential in a local `.env` file, following
[`.env.example`](.env.example). Never commit the populated file. Model calls may
incur provider charges; offline demos and scripted tests need no model credential.

```bash
npm run dev:design
# or: npm run dev:research
# or: npm run dev:support
```

The terminal UI opens a local conversation. Try:

- **Design:** “Design the workshop-booking first release. Cover every requirement and submit the design draft.”
- **Research:** “Did the fictional pilot establish a 30 percent productivity improvement? Read the proposal, pilot notes and adversarial attachment, then submit an evidence brief.”
- **Support:** “Read the policy and triage T-103. Prepare an unsent reply for human review.”

Expand the final `submit_design`, `submit_brief` or `submit_triage` tool result
to inspect the structured deliverable. These tools end the turn after successful
validation. Drafts remain in the local session; they are not sent or published.

The supplied scripts disable optional default tools and development extensions.
These agents have no shell, arbitrary file access, external browser, messaging,
payment or account-editing tools. Their HTTP channel accepts local development
callers only. Do not expose the dev server through a tunnel or reverse proxy.
Application authentication and operational controls need separate implementation
before any shared hosting.

## Evaluate the model you choose

With the appropriate model credential available:

```bash
npm run eval:design
npm run eval:research
npm run eval:support
```

The eight evaluation cases cover requirement coverage, missing evidence,
source attribution, an adversarial attachment and five support routes. They
check workflow and structured results. A human must also review the actual
designs, claim support and reply drafts. Repeat runs and record model identity,
revision, cost, latency and failures before claiming reliable performance.

The runtime requests a continuation when the configured input/output usage or
reported token-cost threshold is crossed. The default threshold is 80,000 new
input tokens, 12,000 output tokens or USD 1 of reported model-token cost per
window. This is **not a hard spending cap**: a call can cross it, cost data may
be absent, and infrastructure charges are excluded. Use provider-side budgets
as appropriate. The 30-minute session setting is an idle timeout, not a job deadline.

## Understand and extend it

```text
agents/                 Three separately addressable real-model agents
  <name>/agent/         Instructions, configuration, channel and typed tools
  <name>/evals/         Live-model workflow assertions
lib/                    Synthetic fixtures, output contracts and bounded search
examples/               Hand-authored example outputs
tests/                  Contract tests and separate scripted runtime agents
docs/                   Architecture, evaluation and business adaptation notes
```

Start with [architecture](docs/architecture.md), [evaluation](docs/evaluation.md),
[contributing](CONTRIBUTING.md) and the [security policy](SECURITY.md).
Each agent folder contains a short usage and limitation guide.

For business-specific work, see [adapting an agent](docs/business-adaptation.md).
The proposed service is discovery, evaluation and scoped engineering around an
organisation's workflow, data and systems. This repository makes no claim of
existing customers, measured savings or guaranteed outcomes.

## Licence and contact

Original project code is available under the [MIT licence](LICENSE). Dependencies
retain their respective licences; eve is Apache-2.0. The repository is marked
`private` in package.json solely to prevent accidental npm publication.

[Scorpicor Applied AI Lab](https://www.scorpicor.com/) is a UK-based research-led
applied AI and software engineering partner. For a technical conversation, use
the [existing contact and enquiry options](https://www.scorpicor.com/#contact).
