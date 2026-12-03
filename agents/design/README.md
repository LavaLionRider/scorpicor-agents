# Software Design Agent

Turn the synthetic workshop-booking brief into a reviewable design that preserves
the existing stack and maps each requirement to a component change and acceptance
check. It reads approved project context and returns a structured proposal.

```bash
npm run dev:design
npm run eval:design
```

Run these from the repository root. Model runs require your own configured credential.

Example: “Design the workshop-booking first release. Cover every requirement and
submit the design draft.” Inspect the final `submit_design` tool result.

The `get_project` tool returns only the synthetic project in `lib/fixtures.ts`.
`submit_design` rejects unknown projects, components and requirements, and rejects
missing requirement coverage. It does not verify feasibility, semantic constraint
compliance or security. The agent does not inspect a real repository, write code,
run proposed tests, apply migrations or deploy. Its output is a draft for review.

To adapt it, introduce a reviewed project-context adapter, revise the contracts,
add representative acceptance cases and run live-model evaluations. Coding tools
and execution isolation would be a separate extension with their own tests.
