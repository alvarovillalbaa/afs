# AFS · The Agentic FileSystem Standard

<!-- project-family:start -->
> **Project family:** [Agent Infrastructure](https://github.com/alvarovillalbaa#agent-infrastructure) · **Area:** Context standards
<!-- project-family:end -->

**Give the next agent a starting point.** Keep operating rules, decisions, fixes and evidence in a portable Markdown workspace. A teammate can inspect the same files in an editor, diff them in Git or point a new assistant at the relevant folder.

[**Try the offline demo**](docs/launch/index.html) · [Watch the 30-second walkthrough](docs/launch/demo.mp4) · [Five practical examples](docs/launch/use-cases.md) · [Read the standard](skills/use-afs/references/afs-standard.md)

[![AFS workspace builder showing the decision behind a checkout retry, its Markdown file and the ZIP export](docs/launch/preview.png)](docs/launch/index.html)

**Try the checkout handoff.** Download [index.html](docs/launch/index.html) using GitHub’s download button and open it locally. Edit a fix, switch layouts, leave out the sample log, then download the ZIP. It contains a small working example with an explicit placement marker. Everything runs in the browser without an account, API key or external requests. Extract into a fresh directory and inspect instructions before using them with an agent.

## Install a workspace in one command

From a checkout, use Node.js and npm. The structural tools run directly from source without application dependencies. Node 24 is a tested choice. Pick a fresh destination outside this repository.

```sh
npm run afs:create -- ../my-workspace --mode root --no-git
```

Starting from scratch with Git, Node and npm installed? This shell command downloads the repository and creates the same workspace. Use a directory where neither destination exists.

```sh
git clone --depth 1 https://github.com/alvarovillalbaa/afs.git && cd afs && npm run afs:create -- ../my-workspace --mode root --no-git
```

Check the output from the AFS checkout.

```sh
npm run afs:validate -- ../my-workspace
```

Expect `AFS validation passed (root)`. Check any warnings. The creator preserves existing files and skips Git initialization with `--no-git`. For an application, replace `--mode root` with `--mode docs`. Review placement before running it against a real project.

## One incident, four places to look

An order request times out. The payment team needs to know what a retry should do. In the application layout, the next engineer can open these files.

| Question | File | What belongs there |
| --- | --- | --- |
| What can I do? | `AGENTS.md` | Work only with the synthetic cart fixture. |
| Why reuse the ID? | `docs/decisions/orders.md` | A retry must return the original order. |
| What broke? | `docs/fixes/2027/01-01/retry.md` | The old client used a new ID. Submit twice and check for one order. |
| Where did this come from? | `SOURCES.md` | Origin and capture status of the example. |

The standalone layout drops the `docs/` prefix. The four required files at the root are `AGENTS.md`, `GAPS.md`, `REFERENCES.md` and `SOURCES.md`.

<details>
<summary><strong>Choose a layout, import a registry or add a bridge</strong></summary>

The default creator chooses the root, application `docs/` or a standalone workspace from the target. An explicit URL adds a provenance entry without ingesting the source. Gbrain and QMD bridges are optional files. Review generated instructions in your own context.

```sh
npm run afs:create -- ../my-app --mode docs --no-git
npm run afs:create -- ../my-workspace --compat gbrain,qmd --no-git
npm run afs:create -- ../my-workspace https://example.com/afs-standard --no-git
```

Migration writes files. Use a disposable copy first. Select only reviewed registries with `--registry=...`. The migration report calls out records that need an external owner. Read [migration and validation](skills/use-afs/references/maintenance-and-validation.md) before acting. Creation with `--github` is a separate, explicit publication step.

</details>

<details>
<summary><strong>Understand ownership and the project’s reference workflow</strong></summary>

- Memory includes brief logs, facts, lessons, fixes and living decisions. Keep friction in logs and prevention in fixes.
- Operational records include audits, plans, specs, generated libraries, objects and results.
- Cookbooks, original knowledge, recurring runbooks and research units have separate homes. Place templates beside the content they generate.
- `AGENTS.md` owns workspace management. Keep company, product and customer intent in the matching root files. Keep links in `REFERENCES.md` and capture history in `SOURCES.md`.
- In the reference workflow, raw material stays in the corresponding personal or company Google Drive, goals live in Notion, and `ROADMAP.md` links to their canonical records. Track actionable problems in Notion or Linear and analysis in dated audits. These owner conventions do not require a login to try the local tools.

</details>

## Build on AFS

- [Agent usage](skills/use-afs/references/agent-usage.md) and [file-based compatibility](skills/use-afs/references/compatibility.md)
- [Agent Passport proposal](docs/plans/2027/01-01/agent-passport.md) · design for moving a reviewed subset of context between tools. The demo only exports the example workspace.
- [Contribute](CONTRIBUTING.md) · [MIT license for original work](LICENSE) · [Third-party notices](THIRD_PARTY_NOTICES.md)
