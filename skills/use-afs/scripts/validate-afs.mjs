#!/usr/bin/env node
import { readdir, readFile } from "node:fs/promises"
import { existsSync } from "node:fs"
import path from "node:path"
import { removedDirs, removedRootFiles, resolveWorkspace, safePath, standardDirs } from "./standard.mjs"

function researchSections(markdown) {
  let fence
  let comment = false
  const lines = []
  for (let line of markdown.split(/\r?\n/)) {
    const marker = line.match(/^ {0,3}(`{3,}|~{3,})(.*)$/)
    if (fence) {
      if (marker && marker[1].startsWith(fence) && !marker[2].trim()) fence = undefined
      continue
    }
    if (comment) {
      const end = line.indexOf("-->")
      if (end < 0) continue
      comment = false
      line = line.slice(end + 3)
    } else if (marker) {
      fence = marker[1]
      continue
    } else if (/^(?: {4}|\t)/.test(line)) continue
    // A literal comment opener in inline code cannot hide later sections.
    line = line.replace(/(?<!`)(`+)(?!`).*?(?<!`)\1(?!`)|<!--.*?(-->|$)/g, (token, code, close) => {
      if (code) return token
      comment = !close
      return ""
    })
    if (!/^ {0,3}#{3,6}(?:\s|$)/.test(line)) lines.push(line)
  }
  const text = lines.join("\n")
  return text.split(/^ {0,3}##[ \t]+/m).slice(1)
}

function datedPrefix(year, day) {
  if (!/^\d{4}$/.test(year) || !/^\d{2}-\d{2}$/.test(day)) return false
  const iso = year + "-" + day
  const date = new Date(iso + "T00:00:00Z")
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(iso)
}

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
  async function checkHistory(dir, parts = []) {
    const directory = path.join(target, dir, ...parts)
    const domain = dir === "lessons" ? 1 : 0
    const owner = domain ? "lessons/<domain>" : dir
    for (const entry of await readdir(directory, { withFileTypes: true })) {
      if (entry.name.startsWith(".")) continue
      const next = [...parts, entry.name]
      if (entry.isDirectory()) {
        // Everything within a valid day belongs to the same evidence bundle.
        if (next.length === domain + 2 && datedPrefix(next[domain], next[domain + 1])) continue
        await checkHistory(dir, next)
      } else if (entry.isFile() && !/^(?:README|INDEX)\.md$/i.test(entry.name)) {
        warnings.push(`${dir}/${next.join("/")} should be under ${owner}/YYYY/MM-DD/.`)
      }
    }
  }
  for (const dir of standardDirs) {
    const info = await safePath(instructionRoot, path.join(target, dir))
    if (!info) warnings.push(`${dir}/ is recommended in a complete AFS shell.`)
    else if (!info.isDirectory()) errors.push(`${dir}/ must be a directory.`)
    else if (["lessons", "logs", "fixes", "audits", "plans", "results"].includes(dir)) await checkHistory(dir)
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
      const sections = researchSections(await readFile(definition, "utf8"))
      for (const heading of ["Questions and order", "Hypotheses", "Reasoning", "Method", "Evidence and status"]) {
        const section = sections.find((part) => part.split("\n", 1)[0].replace(/[ \t]+#+[ \t]*$/, "").trim() === heading)
        const body = section?.split("\n").slice(1).join("\n").trim()
        if (!body) {
          errors.push(`research/${entry.name}/README.md needs a nonempty ${heading} section.`)
        } else if (heading === "Questions and order" && !/^ {0,3}\d+[.)][ \t]+\S/m.test(body)) {
          errors.push(`research/${entry.name}/README.md needs numbered questions in investigation order.`)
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
