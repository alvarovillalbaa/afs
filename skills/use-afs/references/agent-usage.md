# Agent Usage

AFS should work across harnesses by keeping durable context in plain files.

## URL or GitHub Installation Prompt

Paste this into a coding agent with access to the project.

> Set up AFS locally in this project using the use-afs skill from
> https://github.com/alvarovillalbaa/afs. Inspect the existing layout first.
> Validate an existing workspace or create one with automatic placement.
> Preserve existing content, record the source URL for new installs, and
> report the paths, validation result, and warnings. Do not migrate or publish.

If a user tells an agent to implement the AFS standard from a URL or GitHub
repository, the agent should:

1. Inspect the current folder.
2. Record the URL in root `SOURCES.md`.
3. Choose the install profile automatically.
4. Prefer a private standalone `agents-fs` repository for personal or company workspaces.
   Only publish to GitHub when explicitly authorized.
5. Use `docs/` for AFS folders in an application, keeping instruction files at the repository root.
6. Run the [bundled validator](../SKILL.md#commands) on the instruction root.

## Notion Agents

- Paste `templates/agent/notion-agent-instructions.md` into the Custom Agent
  instructions.
- Mirror root files as Notion pages when working primarily in Notion.
- Mirror `GAPS.md` as a page for unresolved knowledge or understanding gaps.
- Export or sync durable decisions into the AFS repository.
- Use Notion activity logs to inspect agent actions, but keep canonical
  long-lived context in AFS.

## Claude Code

- Keep `CLAUDE.md` short and import `AGENTS.md`.
- Use the installed `use-afs` skill and its bundled templates.
- Use `hooks/claude-settings.example.json` as the starting point for validation
  hooks when the project wants automatic checks around file writes.
- Store persistent rules in AFS root files, not only Claude-specific settings.
- Check `GAPS.md` before research, implementation planning, or knowledge
  synthesis work.

## Codex

- Use root and nested `AGENTS.md` files for repo instructions.
- Locate the installed skill, normally `.agents/skills/use-afs/` for a project install.
- Use `hooks/codex-hooks.example.json` as an adapter example for Codex-compatible
  hook runners.
- Run the [bundled validator](../SKILL.md#commands) before finalizing structural changes.
- Add unresolved gaps in understanding to `GAPS.md` instead of leaving them only
  in chat.

## Cursor

- Use `AGENTS.md` for shared agent policy.
- Copy `templates/agent/cursor-rule.mdc` to `.cursor/rules/use-afs.mdc`.
- Keep Cursor-specific rules focused on editor behavior while durable context
  stays in AFS.

## OpenClaw

- Use `templates/agent/openclaw-skill.md` as a bridge skill.
- Point OpenClaw at root files first, then folders.
- Use `GAPS.md` to keep unresolved knowledge gaps visible across runs.
- Treat OpenClaw compatibility as file-based adapter guidance unless native AFS
  support is published.

## Hermes Agent

- Use the generic AFS contract:
  - read root intent first;
  - write trace history to memory folders;
  - keep external artifacts in Google Drive and provenance in `SOURCES.md`;
  - promote stable truth into `knowledge/`, `cookbooks/`, `runbooks/`, or root
    files;
  - record unresolved knowledge gaps in `GAPS.md`.
- Attach `AGENTS.md`, `REFERENCES.md`, `SOURCES.md`, and `GAPS.md` templates until a Hermes-native
  adapter is available.
