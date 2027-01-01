import Link from "next/link"
import { ArrowRight, ArrowUp, ArrowUpRight, FileText, Folder, Terminal, Workflow } from "lucide-react"

import { CommandBlock } from "@/components/command-block"
import { QuickStart } from "@/components/quick-start"
import {
  afsPathGroups,
  afsPrinciples,
  agentUsageGuides,
  compatibilityTargets,
  githubRepoExamples,
  installationOptions,
  installationProfiles,
  problemPoints,
  retrievalModes,
  rootFiles,
  type AfsInfoCard,
} from "@/lib/afs-content"
import { agentId, pathId } from "@/lib/docs-anchors"

import { Contents } from "./contents"
import styles from "./docs.module.css"

export const metadata = { title: "Documentation" }

export default function DocsPage() {
  return (
    <main id="main" className={`wrap ${styles.docs}`}>
      <Contents />
      <div className={styles.reader}>
        <section tabIndex={-1} id="overview">
          <p className="eyebrow">Documentation / v1 draft</p>
          <h1>Agentic FileSystem</h1>
          <p>
            AFS gives agents a shared place to read instructions, record work, and find
            verified knowledge. Everything lives in ordinary folders and Markdown files
            you can review in Git and search with grep.
          </p>
          <div className={styles.shortcuts}>
            <a href="#installation"><Terminal size={20} aria-hidden /> Installation <ArrowRight size={17} aria-hidden /></a>
            <a href="#usage"><Workflow size={20} aria-hidden /> Agent usage <ArrowRight size={17} aria-hidden /></a>
          </div>
          <a className="inline-link" href="https://github.com/alvarovillalbaa/afs/blob/main/skills/use-afs/references/afs-standard.md">
            View the standard on GitHub <ArrowUpRight size={16} aria-hidden />
          </a>
        </section>

        <section tabIndex={-1} id="problem">
          <h2>The problem</h2>
          <p>
            An agent fixes a build failure. A week later, a different agent hits the same error.
            If the fix only exists in a chat, the next agent starts from scratch.
          </p>
          <Notes items={problemPoints} />
        </section>

        <section tabIndex={-1} id="principles">
          <h2>Core principles</h2>
          <p>Keep a record of the fix in <code>fixes/</code>. If it becomes part of a routine deployment, update the procedure in <code>runbooks/</code>.</p>
          <Notes items={afsPrinciples} />
        </section>

        {afsPathGroups.map((group, i) => (
          <section tabIndex={-1} id={group.id} key={group.id}>
            <p className="eyebrow">Layer 0{i + 1} / {group.paths.length} paths</p>
            <h2>{group.title}</h2>
            <p>{group.summary}</p>
            {group.id === "memory" && <p>Existing <code>steers/</code> and <code>reflections/</code> folders can stay as optional history.</p>}
            <div className={styles.index}>
              {group.paths.map(({ path, label, description }) => (
                <Entry key={path} id={pathId(group.id, label)} name={path} label={label} description={description} />
              ))}
            </div>
          </section>
        ))}

        <section tabIndex={-1} id="root-files">
          <p className="eyebrow">Reference / {rootFiles.length} files</p>
          <h2>Root files</h2>
          <p>
            Start with <code>AGENTS.md</code> for operating rules. Keep instructions at the
            repository root even when the workspace folders live under <code>docs/</code>.
          </p>
          <p>LOOPS.md, MEMORY.md, PLAYBOOK.md, PLAN.md, and SPEC.md are optional supplements.</p>
          <div className={styles.index}>
            {rootFiles.map(({ file, label, description }) => (
              <Entry key={file} id={`root-${file}`} name={file} label={label} description={description} />
            ))}
          </div>
        </section>

        <Installation />

        <section tabIndex={-1} id="usage">
          <p className="eyebrow">Guides</p>
          <h2>Agent usage</h2>
          <p>Point each tool at the same AFS workspace. Keep tool-specific settings in the files each agent reads at startup.</p>
          {agentUsageGuides.map(({ agent, files, usage, setup }) => (
            <article key={agent} tabIndex={-1} id={agentId(agent)} className={styles.guide}>
              <h3>{agent}</h3>
              <p>{usage}</p>
              <p>{setup}</p>
              <Files files={files} />
            </article>
          ))}
        </section>

        <section tabIndex={-1} id="compatibility">
          <h2>Compatibility</h2>
          <p>AFS provides best-effort Markdown templates for Gbrain and QMD. These bridges point back to the same source files.</p>
          {compatibilityTargets.map(({ name, status, description, files }) => (
            <article key={name} className={styles.guide}>
              <h3>{name}</h3>
              <small>{status}</small>
              <p>{description}</p>
              <Files files={files} />
            </article>
          ))}
        </section>

        <section tabIndex={-1} id="retrieval">
          <h2>Retrieval</h2>
          <p>Agents can add indexes or embeddings while keeping the files as the source of truth.</p>
          <Notes items={retrievalModes} />
          <div className="mt-12 flex justify-between">
            <Link href="/" className="inline-link">Back to home <ArrowRight size={16} aria-hidden /></Link>
            <a href="#overview" className="inline-link">Back to top <ArrowUp size={16} aria-hidden /></a>
          </div>
        </section>
      </div>
    </main>
  )
}

function Entry({ id, name, label, description }: { id: string; name: string; label: string; description: string }) {
  const Icon = name.endsWith(".md") ? FileText : Folder
  return (
    <article tabIndex={-1} id={id}>
      <a href={`#${id}`}><Icon size={16} aria-hidden /><code>{name}</code></a>
      <div>
        <h3>{label}</h3>
        <p>{description}</p>
      </div>
    </article>
  )
}

function Files({ files }: { files: string[] }) {
  return (
    <ul className={styles.files}>
      {files.map((file) => <li key={file}><code>{file}</code></li>)}
    </ul>
  )
}

function Notes({ items }: { items: AfsInfoCard[] }) {
  return (
    <div className={styles.notes}>
      {items.map(({ title, description, icon: Icon }) => (
        <article key={title}>
          <Icon size={18} aria-hidden />
          <div>
            <h3>{title}</h3>
            <p>{description}</p>
          </div>
        </article>
      ))}
    </div>
  )
}

function Installation() {
  return (
    <section tabIndex={-1} id="installation">
      <p className="eyebrow">Guides / use-afs</p>
      <h2>Installation</h2>
      <p>
        You need Git, Node.js, and npm. Run the scripts from a clone of AFS and
        pass the workspace path as an argument. The installer preserves existing files.
      </p>
      <div className="mt-6"><QuickStart /></div>
      <h3 className={styles.subhead}>Where files go</h3>
      <div className={styles.index}>
        {installationProfiles.map(({ title, placement, description }) => (
          <article key={title}>
            <code>{placement}</code>
            <div>
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
          </article>
        ))}
      </div>
      <h3 className={styles.subhead}>Command reference</h3>
      <p>
        With no workspace argument, the scripts use the current directory.
        For another project, pass its path after <code>--</code> or replace the
        final <code>.</code> in validation and migration commands.
      </p>
      {installationOptions.map(({ title, description, command }) => (
        <article className={styles.guide} key={title}>
          <h3>{title}</h3>
          <p>{description}</p>
          <CommandBlock command={command} />
        </article>
      ))}
      <h3 className={styles.subhead}>Standalone repositories</h3>
      <p>For personal and company workspaces, keep context in a private GitHub repository named <code>agents-fs</code>.</p>
      <Notes items={githubRepoExamples} />
    </section>
  )
}
