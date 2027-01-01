# Five ways to use AFS

These are reproducible workflows with illustrative data. Use a checkout, Node 24 and npm. Run each command from the AFS repository in a disposable parent directory. Choose fresh paths and inspect generated instructions before giving an agent access.

## 1. Hand a checkout regression to the next engineer

Open [the standalone HTML demo](index.html) locally. Click **Prevent a duplicate order**, add a line about testing a delayed response, and uncheck the activity log. Download the ZIP. Extract it into an empty folder named `../handoff`.

```sh
npm run afs:validate -- ../handoff
```

The application profile should pass. Open `../handoff/REFERENCES.md` and follow both links. The dated fix should include your edit and the stable order decision should still be intact. Check that the log entry is absent. This validates placement. Run a real checkout test separately before relying on its outcome.

## 2. Add agent context to an existing application

A repository already has build scripts and instructions. Create a test application with a custom instruction before installing AFS.

```sh
mkdir ../sample-shop
printf '%s\n' '# Shop rules' 'Use sandbox payments only.' > ../sample-shop/AGENTS.md
npm run afs:create -- ../sample-shop --mode docs --no-git
npm run afs:validate -- ../sample-shop
```

Check the exact contents of `AGENTS.md`. It should be unchanged. The application gets `docs/decisions/` while `SOURCES.md` stays at the root. Manually point your existing instructions at the new folders if useful.

## 3. Preserve a source before a research session ends

Suppose an engineer has located a specification but has not reviewed it. Register a placeholder URL, then repeat the command.

```sh
npm run afs:create -- ../source-notes --mode root --no-git https://example.com/spec
npm run afs:create -- ../source-notes --mode root --no-git https://example.com/spec
```

Inspect `../source-notes/SOURCES.md`. Expect one installation entry marking the link as recorded. Reading and synthesizing the actual document is a later task. Record its origin and reviewed status there before linking the synthesis in `knowledge/`.

## 4. Use the same workspace from two file-based tools

An analyst wants to try different search or agent tools without duplicating decisions.

```sh
npm run afs:create -- ../shared-notes --mode standalone --no-git --compat gbrain,qmd
npm run afs:validate -- ../shared-notes
```

Inspect `GBRAIN.md` and `QMD.md` in the output directory. Both are navigation aids. Store the decision once in `decisions/` and point each tool at its entry file. Check the [compatibility notes](../../skills/use-afs/references/compatibility.md) before assuming a tool will automatically read the bridge.

## 5. Migrate one reviewed reference catalog

A team has a link list and other technical guides. Run this only on a fresh synthetic directory or a disposable copy. The migration writes to disk.

```sh
npm run afs:create -- ../legacy-notes --mode root --no-git
mkdir -p ../legacy-notes/references
printf '%s\n' '# Reviewed references' '[Rules](../AGENTS.md)' > ../legacy-notes/references/links.md
npm run afs:migrate -- ../legacy-notes --registry=references/links.md
npm run afs:validate -- ../legacy-notes
```

Open `../legacy-notes/REFERENCES.md` and follow the migrated Rules link. It should resolve to the root instructions. Review the migration report for blockers before copying anything back. Retain the untouched source until all owners and references have been verified.
