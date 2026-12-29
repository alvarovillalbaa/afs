#!/usr/bin/env node
import { readdir, readFile } from "node:fs/promises"
import { existsSync } from "node:fs"
import path from "node:path"
import { removedDirs, removedRootFiles, resolveWorkspace, safePath, standardDirs } from "./standard.mjs"

async function main() {
  const args = process.argv.slice(2)
  const { target, instructionRoot, profile } = resolveWorkspace(args.find((arg) => !arg.startsWith("--")), args.find((arg) => arg.startsWith("--mode="))?.slice(7))
  await safePath(instructionRoot, target)
  const errors = []
  const warnings = []
  for (const dir of [...removedDirs, "official-documentation", "context", "items", "cookbook", "models/decisions"]) {
    if (existsSync(path.join(target, dir))) errors.push(`${dir}/ is a removed AFS surface; migrate its content without losing provenance.`)
  }
  for (const root of new Set([target, instructionRoot])) {
    if (existsSync(path.join(root, "official-documentation"))) errors.push(`${path.relative(instructionRoot, path.join(root, "official-documentation"))}/ is a removed AFS surface.`)
    for (const file of removedRootFiles) {
      if (existsSync(path.join(root, file))) errors.push(`${path.relative(instructionRoot, path.join(root, file))} must be consolidated into its current owner.`)
    }
  }
  for (const file of ["AGENTS.md", "REFERENCES.md", "SOURCES.md", "GAPS.md"]) {
    const info = await safePath(instructionRoot, path.join(instructionRoot, file))
    if (!info) errors.push(`${file} is required at the repository root.`)
    else if (!info.isFile()) errors.push(`${file} must be a regular file at the repository root.`)
    else if (!(await readFile(path.join(instructionRoot, file), "utf8")).trim()) errors.push(`${file} is empty.`)
  }
  if (profile === "docs") {
    for (const file of ["REFERENCES.md", "SOURCES.md", "GAPS.md"]) {
      if (existsSync(path.join(target, file))) errors.push(`docs/${file} must be consolidated into root ${file}.`)
    }
  }
  // Inspect maintained folder docs, leaving captured evidence and dependencies alone.
  const excluded = new Set(["node_modules", "vendor", "dist", "build", "coverage", "fixtures", "testdata"])
  const preserved = new Set(["raw", "archive", "audits", "results", "logs", "sources", "official-documentation"])
  async function checkFolderDocs(directory) {
    for (const entry of await readdir(directory, { withFileTypes: true })) {
      const file = path.join(directory, entry.name)
      if (entry.isDirectory()) {
        if (entry.name.startsWith(".") || excluded.has(entry.name)) continue
        if (directory === target && preserved.has(entry.name)) continue
        await checkFolderDocs(file)
      } else if (entry.isFile() && directory !== instructionRoot && directory !== target) {
        const owner = entry.name === "RUNBOOK.md" ? "runbooks" : entry.name === "DECISIONS.md" ? "decisions" : null
        if (owner) errors.push(`${path.relative(instructionRoot, file)} belongs in ${path.relative(instructionRoot, path.join(target, owner))}/.`)
      }
    }
  }
  await checkFolderDocs(instructionRoot)
  async function checkLessons(root, parts = []) {
    if (!existsSync(root)) return
    await safePath(instructionRoot, root)
    for (const entry of await readdir(root, { withFileTypes: true })) {
      const next = [...parts, entry.name]
      if (entry.isDirectory()) await checkLessons(path.join(root, entry.name), next)
      else if (entry.isFile() && entry.name.endsWith(".md") && !["README.md", "INDEX.md"].includes(entry.name) &&
          !(next.length >= 4 && /^\d{4}$/.test(next[1]) && /^\d{2}-\d{2}$/.test(next[2]))) {
        warnings.push(`lessons/${next.join("/")} should be under lessons/<domain>/YYYY/MM-DD/.`)
      }
    }
  }
  await checkLessons(path.join(target, "lessons"))
  for (const dir of standardDirs) {
    const info = await safePath(instructionRoot, path.join(target, dir))
    if (!info) warnings.push(`${dir}/ is recommended in a complete AFS shell.`)
    else if (!info.isDirectory()) errors.push(`${dir}/ must be a directory.`)
  }
  for (const dir of ["logs", "fixes", "audits", "plans", "results"]) {
    if (!existsSync(path.join(target, dir))) continue
    for (const entry of await readdir(path.join(target, dir), { withFileTypes: true })) {
      if (entry.isFile() && entry.name.endsWith(".md") && !["README.md", "INDEX.md"].includes(entry.name)) {
        warnings.push(`${dir}/${entry.name} should be under ${dir}/YYYY/MM-DD/.`)
      }
    }
  }
  const research = path.join(target, "research")
  if (existsSync(research)) {
    await safePath(instructionRoot, research)
    for (const entry of await readdir(research, { withFileTypes: true })) {
      if (!entry.isDirectory() && !["README.md", "INDEX.md"].includes(entry.name)) {
        errors.push(`research/${entry.name} must belong to a research unit folder.`)
      }
      if (!entry.isDirectory()) continue
      if (/^\d{4}(?:-\d{2}-\d{2})?$/.test(entry.name)) {
        errors.push(`research/${entry.name} needs a subject-based unit. Keep dated evidence inside the unit.`)
      }
      const definition = path.join(research, entry.name, "README.md")
      await safePath(instructionRoot, definition)
      if (!existsSync(definition)) {
        errors.push(`research/${entry.name}/README.md must define the research unit.`)
        continue
      }
      const text = (await readFile(definition, "utf8")).replace(/<!--[\s\S]*?-->/g, "")
      const sections = text.split(/^##[ \t]+/m).slice(1)
      for (const heading of ["Questions and order", "Hypotheses", "Reasoning", "Method", "Evidence and status"]) {
        const section = sections.find((part) => part.split("\n", 1)[0].trim() === heading)
        if (!section?.split("\n").slice(1).join("\n").trim()) {
          errors.push(`research/${entry.name}/README.md needs a nonempty ${heading} section.`)
        }
      }
    }
  }
  for (const warning of warnings) console.log(`Warning: ${warning}`)
  if (errors.length) {
    for (const error of errors) console.error(`Error: ${error}`)
    process.exitCode = 1
  } else {
    console.log(`AFS validation passed (${profile}): ${target}`)
  }
}

main().catch((error) => { console.error(error.message); process.exitCode = 1 })
