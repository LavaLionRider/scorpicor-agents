# Security

This repository contains local reference agents using synthetic data. It is not a
hosted service. There are no sending, payment, account-change, shell or arbitrary
file-access tools in the supplied agents. Draft content still needs human review.

Do not put real secrets, customer information or confidential code in fixtures,
issues, pull requests, screenshots or committed session logs. Local `.env` and
`.eve` files are ignored. Real-model runs send selected context to the configured
provider route. Review processing and retention before changing the data source.

The local-development authenticator is unsuitable for an exposed service. Never
publish a dev-server tunnel. Add and test application/session authorisation,
tenant isolation and abuse limits before hosting. New tools execute as application
code and require their own permission and data-boundary review.

For a suspected vulnerability, use GitHub private vulnerability reporting if it is
enabled for this repository, or contact Scorpicor through the existing direct
contact options at https://www.scorpicor.com/#contact. Send a minimal description
first; do not send passwords, tokens or customer data. There is no guaranteed
response time or security certification.
