# Architecture

The runtime handles model calls, sessions, tool dispatch and continuation.
Scorpicor's authored layer supplies three scoped behaviours, deterministic
tool implementations, output contracts, fixtures and evaluations.

```mermaid
flowchart LR
    U[Local user request] --> A[Selected agent and model]
    A --> T[Typed tools]
    T --> D[Approved synthetic data]
    T --> V[Output validator and policy rules]
    V --> R[Reviewable draft in session]
    D --> A
```

## Three independent agents

- **Design:** `get_project` → reasoning about the request → `submit_design`.
  The output maps requirements to component changes and proposed acceptance checks.
- **Research:** `list_documents` → optional `search_documents` → `read_document`
  → `submit_brief`. The validator checks quotations against the cited original text.
- **Support:** `get_policy` + `read_ticket` → `submit_triage`. Trusted, fixture-authored
  signals determine the final queue and priority. The model provides the summary,
  rationale, missing information and draft. This does not evaluate a general ticket classifier.

These are separately addressed root agents, not a team that delegates work.
They share pure data/validation modules but do not share conversations or customer data.

## Enforcement boundaries

Zod bounds inputs and rejects unknown object fields. ID lookups use a finite
collection; there is no path/URL reader, network tool, arbitrary code executor
or external action. `defaultTools: false`, `tool: false` and the documented dev
scripts keep optional default tools, delegation and development extensions out
of the supplied agent experience. The discovery check verifies authored tool lists.

The framework itself still provides its internal session/catalog machinery.
Tool discovery is not a full security audit. Authored tools execute in the app
runtime, so review any future connector or filesystem adapter as application code.
The sandbox is the framework's default development environment; this project
does not execute untrusted code or claim container isolation.

Instructions request reading evidence first and limiting repair attempts.
Those behavioural instructions are model guidance. Structural validation and
support routing are enforced in code. Tests assert the expected read/submit
workflow; they do not turn the prompt's repair limit into a hard execution limit.

## Known semantic gaps

Requirement coverage does not prove that a design is feasible, secure or consistent
with every constraint. An exact quote and matching evidence type do not prove the
claim follows from the source. An unsent reply can still contain a mistaken promise
or inappropriate wording. Human review remains necessary for all three outputs.

When no evidence is available, research can return an empty findings array with
explicit unknowns. Tools throw descriptive validation errors for malformed or
unsupported inputs. No catch block converts a failure into a successful draft.

## Models, state and privacy

Each real agent has its own model setting. Changing the provider/model does not
change the tool contracts. The initial Gateway model is the eve scaffold default,
not a model selected through comparative evaluation. Direct-provider configuration
is described in the installed eve docs; it has not been tested in this project.

Sessions and tool results are stored by the runtime locally under ignored `.eve`
directories. Real-model requests send prompts and selected tool results through
the configured model route. This demonstration includes no secret or customer data.
Do not substitute confidential data until its processing, access and retention
requirements are agreed and implemented.

## Technology and source

TypeScript, Node.js 26, eve 1.7.0 and Zod. The project was generated with `eve init`
and adapted to an agent workspace. Refer to the version-matched documentation in
`node_modules/eve/docs/README.md` before changing framework integration code.
Public reference: [eve project structure](https://eve.dev/docs/concepts/project-structure).
