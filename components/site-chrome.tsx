import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

import { DocsSearch } from "./docs-search"
import { MainNav } from "./main-nav"

const repo = "https://github.com/alvarovillalbaa/afs"

function Brand() {
  return (
    <Link href="/" className="brand" aria-label="AFS home">
      <svg width="35" height="35" viewBox="0 0 36 36" aria-hidden="true">
        <path fill="var(--accent)" d="M2 11 18 3l16 8-16 8zm0 7 4.5-2.25L18 21.5l11.5-5.75L34 18l-16 8zm0 7 4.5-2.25L18 28.5l11.5-5.75L34 25l-16 8z" />
      </svg>
      AFS
    </Link>
  )
}

export function Mark({ name }: { name: string }) {
  return (
    <span className="mark" aria-hidden="true" style={{ maskImage: `url(/marks/${name}.svg)` }} />
  )
}

function GitHubLink() {
  return (
    <a className="github-link" href={repo} aria-label="AFS on GitHub">
      <Mark name="github" />
      <span>GitHub</span>
      <ArrowUpRight size={15} aria-hidden="true" />
    </a>
  )
}

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="wrap">
        <Brand />
        <MainNav />
        <div className="tools">
          <DocsSearch />
          <GitHubLink />
        </div>
      </div>
    </header>
  )
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <Brand />
        <p>Agentic FileSystem Standard</p>
        <Link href="/docs">Documentation</Link>
        <Link href="/docs#installation">Install</Link>
        <GitHubLink />
      </div>
    </footer>
  )
}
