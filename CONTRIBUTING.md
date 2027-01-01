# Contributing to AFS

Start with a small example of the workflow you want to improve. State the expected path, the observed behavior and what information might be lost. Use synthetic data for issues, screenshots and tests. Keep private user workspaces, credentials, personal transcripts and production records out of public reports.

## Where to make a change

| Change | Start here |
| --- | --- |
| Placement or ownership rule | [AFS standard](skills/use-afs/references/afs-standard.md) and [shared paths](skills/use-afs/scripts/standard.mjs) |
| Workspace creation | [Creator](skills/use-afs/scripts/create-afs.mjs) and [templates](skills/use-afs/templates/) |
| Migration or validation | [Maintenance guide](skills/use-afs/references/maintenance-and-validation.md) and [contract tests](tests/afs-contract.test.mjs) |
| Website catalog | [Content model](lib/afs-content.ts) and [project instructions](AGENTS.md) |
| Offline example | [Workspace builder](docs/launch/index.html) and [five walkthroughs](docs/launch/use-cases.md) |

## Work locally

Create a topic branch from the latest default branch. The structural test suite runs with Node.js alone. Use Node 24 to reproduce the current checks.

```sh
node --test tests/afs-contract.test.mjs
```

For changes to placement, create both layouts in fresh temporary destinations. Validate each, rerun the creator, and verify an existing instruction remains byte-identical. Add a regression test covering changed behavior and the relevant failure case. For migrations, test on disposable fixtures, preserve unrelated content and check retries after interruption.

For the offline example, open the HTML file directly in a browser with networking disabled. Edit a record, toggle the log and test both layouts. Unzip each download into a separate empty directory and run `npm run afs:validate -- /path/to/extracted-folder` from the checkout. Inspect the paths in `REFERENCES.md`, the profile marker, UTF-8 edits and the presence or absence of the log. Verify keyboard operation and a narrow viewport.

For a requested website change, install the locked dependencies with `npm ci`, read the relevant guide under `node_modules/next/dist/docs/`, and use the repository’s `npm run dev`, `npm run lint` and `npm run build` scripts as applicable. A docs-only change needs no Next.js install.

## Send a focused PR

1. Describe the affected workflow and link the issue if one exists.
2. Explain any compatibility impact on existing workspaces. Include a safe migration and rollback path when the structure changes.
3. List the exact checks you ran, outcomes and remaining gaps. Add before/after screenshots for interface changes.
4. Include source and license information for any imported assets. Preserve [third-party notices](THIRD_PARTY_NOTICES.md).

An implementation plan describes proposed work. Update user-facing commands when they actually run.
