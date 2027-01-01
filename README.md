# AFS

<!-- project-family:start -->
> **Project family:** [Agent Infrastructure](https://github.com/alvarovillalbaa#agent-infrastructure) · **Area:** Context standards
<!-- project-family:end -->

AFS is the Agentic FileSystem Standard: portable instructions, unique knowledge,
work history, and source provenance shared across agent harnesses.

The [standard](skills/use-afs/references/afs-standard.md) defines the current
contract. Root instructions stay at the repository root; an application's AFS
folders live in `docs/`.

- Memory: logs, domain facts and lessons, fixes, and living decisions.
- Operational: audits, plans, specs, generated libraries, objects, and results.
- Source of truth: cookbooks, unique knowledge, runbooks, and continuous research units.
- References: one `REFERENCES.md`; source provenance: one `SOURCES.md`.
- Raw material: the correct personal or Clous Google Drive.
- Goals: Notion (Clous Goals, Clous KPIs/metrics, Personal Goals), guided by `ROADMAP.md`.
- Problems: Notion or Linear tasks and dated repository audits, not `problems/`.
- Templates: beside the content they generate.

`AGENTS.md` owns AFS management. Company/product/customer vision belongs in
the matching root file. Friction goes into logs; regression prevention into fixes.

## Install the use-afs skill

From your project, install just [use-afs](skills/use-afs/SKILL.md) with the
[skills.sh CLI](https://www.skills.sh/docs/cli).

```bash
npx skills add alvarovillalbaa/afs --skill use-afs
```

Append `-g` for a user-wide installation. If you already have this repo
checked out next to your project, run `npx skills add ../afs/skills/use-afs --copy`
from the project instead. For a manual install, copy the complete
[`skills/use-afs/`](skills/use-afs/) folder into your agent’s skills directory.

## Start with an agent

Paste this into an agent that can run commands in your project.

> Inspect this project with the use-afs skill from https://github.com/alvarovillalbaa/afs.
> If AFS exists, validate it. Otherwise, create a local workspace
> with automatic placement, preserve existing content, record the source
> URL in SOURCES.md, and validate the result. Show the paths and warnings.
> Do not migrate, commit, or publish anything.

See [agent guidance](skills/use-afs/references/agent-usage.md) for tool-specific setup.

## Commands

Run these npm scripts from the AFS checkout. To target a sibling project,
use `npm run afs:create -- ../my-project` and `npm run afs:validate -- ../my-project`.
Installing the skill alone does not add npm scripts to your project.

```bash
npm run afs:create
npm run afs:create -- ../my-project https://github.com/alvarovillalbaa/afs
npm run afs:create -- --mode standalone --github
npm run afs:create -- ../agents-fs --compat gbrain,qmd
npm run afs:create -- --mode docs
npm run afs:validate -- .
npm run afs:migrate -- .
```

The creator selects root, application `docs/`, or standalone `agents-fs/`
placement and preserves existing files. Migration preserves source content and
reports material requiring verified Drive export or a content-specific owner.
Only reviewed registry files explicitly selected with `--registry=...` are
consolidated; technical guides and source snapshots remain in place otherwise.
See [migration and validation](skills/use-afs/references/maintenance-and-validation.md).

## Website

The website's catalog is maintained in `lib/afs-content.ts`.
Use `npm run dev`, `npm run lint`, and `npm run build` when explicitly
requested. Structural script checks use Node without application dependencies.
