# Contributing

Use Node.js 26.14.0, npm 11.21.3 and `npm ci`. Keep a change focused on one behaviour or failure mode.
Use synthetic or explicitly publishable data; never add customer documents, private
repository content, secrets or model-session transcripts containing personal data.

Before proposing a change, run:

```bash
npm run typecheck
npm test
npm run check:agents
npm run test:runtime
```

Update the relevant agent guide and evaluations when behaviour changes. Framework
APIs must follow the installed version's docs. Preserve explicit missing evidence,
human review and the boundary between drafts and executed actions. Do not weaken
tests or validation just to make an example pass.

If you run live-model evaluations, record the exact model, configuration, revision,
method, date, number of attempts, costs, timings and failures. Mark scripted results
clearly. Do not claim a reliability rate from one successful prompt or publish a
business outcome that the experiment did not measure.

Contributions are accepted under the repository's MIT licence.
