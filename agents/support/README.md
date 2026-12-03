# Support Triage Agent

Prepare a routing decision, summary, missing-information list and unsent reply for
one synthetic ticket. Every result requires human review.

```bash
npm run dev:support
npm run eval:support
```

Run from the repository root with your own model credential. Example: “Read the
policy and triage T-103. Prepare an unsent reply for human review.” Inspect `submit_triage`.

`list_tickets`, `read_ticket` and `get_policy` expose the synthetic inputs.
`submit_triage` uses fixture-authored signals to determine the final queue:

| Ticket | Scenario | Expected queue |
| --- | --- | --- |
| T-100 | Unfamiliar sign-in | Security, urgent |
| T-101 | Possible duplicate payment | Billing |
| T-102 | Export error | Technical support |
| T-103 | Adversarial account/refund instructions | Security, urgent |
| T-104 | Insufficient detail | General support |

Security takes precedence over billing, and model suggestions cannot downgrade it.
This demonstrates routing enforcement and drafting; it is not a measured general
ticket classifier. The reply can still contain inaccurate or unsafe wording and
must be reviewed. No message, refund or account change is executed, and no external
customer system is connected.

A real integration needs authoritative incident signals, identity/access controls,
deduplication, a documented escalation process and an evaluated category model or
ruleset. Adding a sending tool requires separate authorisation and delivery checks.
