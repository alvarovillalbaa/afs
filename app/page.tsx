import Link from "next/link"
import { ArrowDownRight, ArrowRight, BookOpen, FileCode2, Folder, Layers, Terminal } from "lucide-react"

import { LayerDiagram } from "@/components/layer-diagram"
import { Mark } from "@/components/site-chrome"
import { QuickStart } from "@/components/quick-start"
import { afsPathGroups, rootFiles } from "@/lib/afs-content"
import { agentId, pathId } from "@/lib/docs-anchors"

import styles from "./page.module.css"

const guides = [
  ["claude", "Claude Code"],
  ["codex", "Codex"],
  ["cursor", "Cursor"],
  ["notion", "Notion Agents"],
  ["openclaw", "OpenClaw"],
  ["hermes", "Hermes Agent"],
]

export default function Home() {
  return (
    <main id="main">
      <section className={styles.hero}>
        <div className={`wrap ${styles.spread}`}>
          <div className={styles.intro}>
            <p className={`eyebrow ${styles.status}`}>Open standard <span>v1 draft</span></p>
            <h1>Agentic<br />FileSystem<span>.</span></h1>
            <p className={styles.lead}>
              A portable filesystem standard for AI agents. Share memory, instructions,
              and knowledge across tools with plain files and Markdown.
            </p>
            <div className={styles.actions}>
              <Link className="action primary" href="/docs#installation">
                Get started <ArrowRight size={18} aria-hidden />
              </Link>
              <Link className="action" href="/docs">
                <BookOpen size={17} aria-hidden /> Read the docs
              </Link>
            </div>
          </div>
          <div className={styles.drawing}><LayerDiagram /></div>
        </div>
      </section>
      <nav className={styles.guides} aria-label="Agent setup guides">
        <div className="wrap">
          <Link href="/docs#usage" className="eyebrow">
            Agent guides <ArrowDownRight size={16} aria-hidden />
          </Link>
          {guides.map(([mark, name]) => (
            <Link key={mark} href={`/docs#${agentId(name)}`}>
              <Mark name={mark} />{name}
            </Link>
          ))}
        </div>
      </nav>
      <div className="wrap">
        <section className={styles.section} id="standard">
          <p className="eyebrow"><Layers size={17} aria-hidden /> The standard</p>
          <h2>Three layers, one filesystem.</h2>
          <div className={styles.layers}>
            {afsPathGroups.map((group, i) => (
              <article key={group.id}>
                <Link href={`/docs#${group.id}`}>
                  <svg viewBox="0 0 42 42" width="44" height="44" aria-hidden="true">
                    {[2, 1, 0].map((n) => (
                      <path key={n} d="M2 12 21 2l19 10-19 10Z" transform={`translate(0 ${9 * n})`}
                        fill={n === i ? "var(--accent)" : "#191a1b"} stroke={n === i ? "#ffac81" : "#7c7c7d"} />
                    ))}
                  </svg>
                  <h3>{group.title}</h3>
                  <ArrowRight size={20} aria-hidden />
                </Link>
                <p>{group.summary}</p>
                <ul>
                  {group.paths.map(({ path, label }) => (
                    <li key={path}>
                      <Link href={`/docs#${pathId(group.id, label)}`}>
                        {path.endsWith(".md") ? <FileCode2 size={16} aria-hidden /> : <Folder size={16} aria-hidden />}
                        <code>{path}</code>
                      </Link>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <Link className={styles.root} href="/docs#root-files">
            <FileCode2 size={25} aria-hidden />
            <strong>Root files</strong>
            <span>Start with AGENTS.md for rules, USER.md for preferences, and SOURCES.md for provenance.</span>
            <b>All {rootFiles.length} files <ArrowRight size={18} aria-hidden /></b>
          </Link>
        </section>
        <section className={`${styles.section} ${styles.install}`}>
          <div>
            <p className="eyebrow"><Terminal size={17} aria-hidden /> Installation</p>
            <h2>Set up AFS.</h2>
            <p>Use the installer to add AFS to a project or start a standalone workspace. Existing files are preserved.</p>
            <Link href="/docs#installation" className="inline-link">All installation options <ArrowRight size={18} aria-hidden /></Link>
          </div>
          <QuickStart />
        </section>
      </div>
    </main>
  )
}
