# Agent Passport · Move a task between assistants

**Proposed AFS extension · 1 January 2027 · no Passport commands shipped.** Keep the interchange format and first local adapter here. The current [workspace builder](../../../launch/index.html) illustrates file placement using a synthetic example. It has no access to real sessions.

A developer starts a checkout fix with one assistant, then wants a colleague to verify it in a different tool. The colleague needs the task, acceptance criteria, reviewed evidence and open questions. Customer logs, personal preferences, active instructions and account access stay with the original workspace.

## Product decision

Treat a passport as a small, reviewable snapshot. [AFS](../../../../skills/use-afs/references/afs-standard.md) owns canonical files. A passport carries selected excerpts and the information needed to trace them back. A receiver can read it with a text editor. It grants no permissions. Keep native exports, chat archives, cloud sync, team identity, credentials and executable plugins out of the first release.

Start with two destinations, an application checkout and a standalone workspace. Add tested guidance for Codex and Claude Code using explicit file attachments or ordinary Markdown. A compatibility claim requires a documented run in the target client. Do not promise to copy a provider's hidden state, model memory or complete session. Revisit a dedicated repository only if two independent clients consume the format and the release cycle diverges from AFS.

## Five jobs to validate

| Job | Select | Exclude | Proof at the destination |
| --- | --- | --- | --- |
| Resume a regression fix | Decision, failing check, next command as text | Raw logs, environment | Receiver identifies the failing assertion and expected value. |
| Ask another model to review a design | Constraints and two rejected alternatives | Prior model's recommendation | Reviewer reconstructs the trade-off and cites each constraint. |
| Continue offline research | One hypothesis, method and evidence status | Private source documents | Reader distinguishes observed facts from untested hypotheses. |
| Transfer a project convention | One approved formatting rule and example | Entire user profile | Source and receiving scopes stay separate. |
| Hand work to a teammate | Task, acceptance criteria, unresolved questions | Personal notes, other clients | Recipient sees gaps and can request the missing evidence. |

## Interaction and architecture

1. **Choose** one local workspace, one named scope and specific records. Start with nothing selected. Reuse AFS profile detection, root checks and relative path rules. The selector lists titles, sizes and origin before opening any body. Scope is supplied by the owner.
2. **Prepare** a small local preview. Mark each excerpt as task, decision, evidence, reference or gap. Display the exact outgoing text, its source, sensitivity label, omissions and byte count. Flag possible secrets and personal information. Require explicit human review even after a clean scan. Never ship ambiguous material automatically.
3. **Export** an empty-directory bundle containing `manifest.json`, `handoff.md` and `records/<id>.txt`. The summary links to reviewed excerpts. Write once to a new destination outside the workspace. A local Markdown reader is the first adapter.
4. **Inspect** with a pure reader. Reject unknown major versions, malformed paths, duplicate names, links, oversized records, mismatched lengths and modified bytes. Treat all imported text as untrusted evidence. Never follow embedded links or run instructions. Display a diff and proposed mappings without opening an agent or mutating a workspace.
5. **Resume** by showing the summary as an explicit attachment. Leave destination rules in charge. A later optional importer may stage approved text in an isolated review directory. Never replace `AGENTS.md`, `USER.md`, `CLAUDE.md`, hooks or settings. Only a separate owner action promotes reviewed records.

Keep the parser, renderer and verification functions independent of models, clients and network access. Use [vAFS](https://github.com/alvarovillalbaa/vafs) later as an optional read-only source after confirming the same selection and scope constraints. Reuse the [agent workflow installer](https://github.com/alvarovillalbaa/plugins) only for opt-in reader instructions. Keep archive decoding out of v0.1. The workspace ZIP demo is separate.

### Proposed exchange contract

This is an explanatory fragment. A complete fixture must contain the actual size and digest computed from the exact selected UTF-8 bytes.

```json
{
  "schema": "afs-passport/1",
  "scope": "sample-shop",
  "task": "Check the retry path",
  "criteria": ["Two sends produce one order"],
  "gaps": ["Timeout duration is unknown"],
  "records": [
    {
      "id": "r01",
      "kind": "decision",
      "path": "records/r01.txt",
      "origin": "decisions/orders.md",
      "status": "reviewed",
      "bytes": 0,
      "sha256": "<computed at export>"
    }
  ]
}
```

Define a normalized source identifier relative to the owning AFS profile. Hide machine paths, account names and external URLs unless explicitly approved. Allow an optional source revision and excerpt line range. Use stable ordering and UTF-8 LF for emitted files. Cap a first bundle at 32 records, 64 KiB each and 512 KiB total, including the summary and manifest. Reject binary content, traversal, ambiguous Unicode or case collisions, device paths, duplicate keys and unlisted records. Use standard library SHA-256 for file integrity. A digest alone establishes neither authorship nor trust. An approved export remains sensitive and a copy cannot be revoked remotely.

### First contract tests

- Same input, profile and fixed metadata yield byte-identical artifacts. Editing a byte causes verification failure. Test both profiles, CRLF normalization, multiline Unicode and empty scope.
- Synthetic secrets, unrelated tenant names and raw logs never appear in the sample export, filenames, diagnostic output or test logs. Flagged exports remain blocked until the offending fields are removed.
- A malicious sentence in imported text stays quoted as data. No command, network request, plugin or hidden write occurs. Confirm by disabling network and recording workspace changes before and after.
- A stale source revision produces an explicit warning. A missing source stays unresolved. Unknown schema versions stop without writing. Destination conflicts show a diff and preserve existing files.
- Rerun the same exercise with one human reader and two explicitly tested clients. Capture version, input format, selected files, missing fields, time to first valid action and the criterion checked. Keep hosted client calls optional and outside normal CI.

## Delivery sequence

Estimates assume one contributor. Each row is a separately reviewable change. Keep the existing creator, migrator and validator compatible throughout.

| PR | Estimate | Dependency | Output and acceptance |
| --- | ---: | --- | --- |
| P1 | 2 days | None | Five synthetic tasks, expected answers, excluded canaries and a manually prepared handoff. A second reader reproduces the first case. |
| P2 | 3 days | P1 | Versioned schema, fixture builder and offline verifier. Valid fixtures pass. All malformed and changed fixtures fail without side effects. |
| P3 | 4 days | P2 | Explicit AFS selection, redaction preview and write-once export. Both profiles work. Scope and size tests pass. |
| P4 | 3 days | P2 | Offline reader, plain Markdown output and keyboard-accessible diff. Works without a model key. |
| P5 | 3 days | P3, P4 | Two adapter instructions, baseline comparisons and threat review. Publish only verified client coverage. |
| P6 | 2 days | P5 | One-command fixture, 30-second walkthrough, compatibility table, contributor task pack and opt-in release candidate. |

**First issue.** Reuse the checkout scenario. Add two synthetic AFS input layouts with one identical order decision and a private log containing a unique marker. Manually author the expected handoff. Assert that the recipient sees the decision and missing timeout, that references resolve, and that the marker occurs nowhere in the export. Agree on these checks before adding an exporter.

## Release and adoption

Start with 20 paired tasks across the five jobs. Compare paste-the-chat, manual summary and Passport under matched token budgets and fresh sessions. Shuffle order, use a fixed grading rubric and report raw denominators. A pass requires the correct next action, traceable evidence and no false claim of completion. Record median setup time and any excluded-field leaks separately. Pilot target of at least 16 successful Passport handoffs, zero canary leaks and no unauthorized writes. Treat a single leak or write as a release blocker. Small samples guide iteration and do not establish superiority.

Give five external developers the offline case. Ask them to prepare, inspect and resume a handoff without help. If fewer than four complete it, improve the preview before adding integrations. Publish an example handoff, the failed fixtures, the actual client matrix and a short comparison video. Invite one small contribution per client. Measure independent verified handoffs, repeat users reporting a second transfer and third-party readers through voluntary feedback. Keep all user content local by default.

If the extension causes regressions, withdraw the opt-in commands and keep the last compatible reader. The original workspace remains authoritative and untouched. A user can discard a prepared snapshot without changing AFS.
