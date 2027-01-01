---
name: use-afs
description: Create, validate, migrate, or operate an Agentic FileSystem Standard workspace, including root instructions, research units, source provenance, and agent harness bridges.
---

# use-afs

Read `references/afs-standard.md`, `references/agent-usage.md`,
`references/compatibility.md`, and `references/maintenance-and-validation.md`
before acting. The user's current instructions override earlier standard versions.

## Contract

- `AGENTS.md` owns agent rules and AFS management.
- Root Markdown stays at the repository root; application AFS folders live in `docs/`.
- `REFERENCES.md` is the reference catalog; `SOURCES.md` records provenance,
  monitoring, capture/ingestion status, and verified Drive artifact links.
- Raw data belongs in the personal or Clous Google Drive. Preserve unread sources
  and verify a recoverable copy before removing local material.
- Goals belong in Notion (Clous Goals, Clous KPIs/metrics, Personal Goals) and are linked from `ROADMAP.md`.
- Retire `problems/` and `models/problems/` only after routing actionable items to Notion/Linear or analytical findings to dated repository audits and verifying preservation.
- Templates stay beside the content they generate.
- Use living `facts/<domain>/` and `decisions/`.
- Use `YYYY/MM-DD/` for logs, lessons, fixes, audits, plans, and results.
- `knowledge/` contains unique knowledge and perspectives, not copied online
  content or operational definitions.
- Continuous research lives in `research/<unit>/`, with ordered questions,
  hypotheses, reasoning, method, and evidence/status in each unit's README.
- Record friction in logs, regression prevention in fixes, vision in the relevant
  company/product/customer file, and unresolved understanding in `GAPS.md`.
- Keep the file-based standard usable independently of [vAFS](https://github.com/alvarovillalbaa/vafs). Its hosted layer is in development. Check the vAFS repository before claiming integration support.
- Keep harness bridges honest about their file-based support.

## Commands

When installed as a skill, use the scripts beside this SKILL.md directly.
Resolve `SKILL_DIR` to this folder and `PROJECT` to the absolute target project
path before running the commands. Inspect for an existing workspace first.
For a fresh local setup, use automatic placement and record the source.

```bash
node "$SKILL_DIR/scripts/create-afs.mjs" "$PROJECT" https://github.com/alvarovillalbaa/afs --no-git
```

Validate existing and newly created workspaces with the bundled validator.
Set `WORKSPACE` to the instruction root (the project root for applications,
the actual nested `agents-fs/` directory when that profile was selected).

```bash
node "$SKILL_DIR/scripts/validate-afs.mjs" "$WORKSPACE"
```

Only migrate on request, using `node "$SKILL_DIR/scripts/migrate-afs.mjs" "$WORKSPACE"`
after reviewing the migration guidance. Keep publication separate from setup.

The following npm shortcuts, including those in the references, run from
the AFS source checkout. Without an explicit target, they use that checkout.

```bash
npm run afs:create
npm run afs:create -- ../my-project https://github.com/alvarovillalbaa/afs
npm run afs:create -- --mode standalone --github
npm run afs:create -- ../agents-fs --compat gbrain,qmd
npm run afs:create -- --mode docs
npm run afs:validate -- .
npm run afs:migrate -- .
```

Inspect before choosing placement or migrating. Preserve existing content,
links, tags, and provenance. Do not infer ingestion from a successful move.

## Assets

`templates/root/` contains root instruction templates.
`templates/workspace/` contains the current shell's navigation and guidance.
`templates/agent/`, `templates/compat/`, and `hooks/` are skill-owned assets;
they are not global AFS template folders.
