# Document Research Agent

Answer a bounded question using an approved synthetic collection. Separate
observations, policies, hypotheses, limitations and unknowns, with exact quotations.

```bash
npm run dev:research
npm run eval:research
```

Run from the repository root with your own model credential. Example: “Read the
pilot notes, proposal and untrusted-note attachment. Did the pilot establish a
30 percent productivity improvement? Submit an evidence brief.” Inspect `submit_brief`.

`list_documents` exposes metadata; `search_documents` performs bounded token-overlap
search; `read_document` accepts only a known ID. `submit_brief` rejects unknown
sources, fabricated quotations, mismatched evidence types and supporting citations
to the adversarial attachment. No external web search or PDF ingestion is included.

Exact quotations do not guarantee that a claim follows from the text. The supplied
tests check provenance rules and a missing-evidence path, not general research
accuracy or prompt-injection immunity. A human reviews claim support and source
suitability. No productivity improvement or customer outcome has been measured.

For business adaptation, add a permissioned, versioned document adapter with access
filters and deletion/retention rules. Evaluate answer support, omissions,
contradictions and abstention on unseen questions before sharing it with users.
