# Software delivery labs

Three interactive TypeScript demonstrations by [Muhammad Usman](https://usman-devs.online/), freelance software developer. The core functions in this repository run in the live portfolio demos, so you can inspect the same logic locally.

## Bolt.new deployment debugger

[Try the interactive deployment debugger](https://usman-devs.online/demo/bolt-deployment-debugger).

Three independent problems in a fictional Vite-style deployment illustrate how to debug an exported AI-built app:

| Check | Broken fixture | Repaired fixture |
| --- | --- | --- |
| Public build configuration | Missing VITE_PUBLIC_API_URL exception | API origin available |
| Refresh a nested route | GET /dashboard returns 404 | Application shell returned |
| API response type | HTTP 200 HTML followed by SyntaxError | JSON response with one expected project |

The actual missing-variable and JSON parsing exceptions run in TypeScript. The route and HTTP responses are in-memory fixtures. The tests run without a Bolt account, Vercel project, API credentials, or external requests.

For an npm-based Vite export with a committed lockfile, run `npm ci`, `npm run build`, and `npm run preview` in the project root. Check the first error and try refreshing a nested route. Inspect the response status and Content-Type for unexpected API results. Keep private keys on the server and rebuild after changing public build variables.

[Full Bolt troubleshooting guide](https://usman-devs.online/blog/bolt-app-not-working) · [App repair and launch support](https://usman-devs.online/services/fix-lovable-bolt-replit-apps) · [Launch-readiness assessment](https://usman-devs.online/demo/app-launch-readiness-assessment)

## AI-built app rescue

[Try the interactive app rescue lab](https://usman-devs.online/demo/ai-built-app-rescue-lab).

Reproduce three launch failures using fictional invoices and events:

- A customer can read another tenant's invoice.
- A production authentication callback is missing from the allowlist.
- Repeated payment events lead to duplicate writes.

Enable each repair independently and rerun the checks. In production, tenant access must be enforced at the server and database, payment events must be authenticated, and event deduplication must use durable storage.

Related service: [Lovable, Bolt and Replit app rescue](https://usman-devs.online/services/fix-lovable-bolt-replit-apps).

## AI lead qualification and follow-up

[Try the interactive lead workflow](https://usman-devs.online/demo/ai-lead-qualification-workflow).

Process fictional inquiries through a structured extraction fixture, validation, qualification, duplicate detection and human approval. Review incomplete or untrusted extraction before preparing a reply. The model responses are predefined fixtures. The routing and approval logic execute for real, with a simulated outbox and no email delivery.

Related service: [AI automation for business workflows](https://usman-devs.online/services/ai-automation).

## Run the checks

Requires Node.js 24 or later. No external dependencies or credentials are needed.

```sh
npm test
```

The fourteen tests cover the broken and repaired baselines, independent repairs, public configuration, route handling, response validation, qualification, nurture, review, duplicate detection and output validation.

- `src/lib/developer-labs.ts` contains the reusable examples.
- `scripts/developer-labs.test.mjs` contains the automated checks.
- `src/lib/bolt-deployment.ts` contains the deployment debugger logic.
- `scripts/bolt-deployment.test.mjs` tests the three deployment failures and repairs.

These are self-initiated technical demonstrations with synthetic data. If you're planning a launch rescue or a custom workflow, you can [discuss your project with me](https://usman-devs.online/contact).
