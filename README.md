# Software delivery labs

Two interactive TypeScript demonstrations by [Muhammad Usman](https://usman-devs.online/), freelance software developer. The core functions in this repository run in the live portfolio demos, so you can inspect the same logic locally.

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

The eight tests cover the broken and repaired baselines, independent repairs, qualification, nurture, review, duplicate detection and output validation.

- `src/lib/developer-labs.ts` contains the reusable examples.
- `scripts/developer-labs.test.mjs` contains the automated checks.

These are self-initiated technical demonstrations with synthetic data. If you're planning a launch rescue or a custom workflow, you can [discuss your project with me](https://usman-devs.online/contact).
