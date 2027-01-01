"use client"

import { ChevronDown, List } from "lucide-react"
import { useEffect, useState } from "react"
import styles from "./docs.module.css"

const contents = [
  { title: "Introduction", links: [
    ["overview", "Overview"], ["problem", "The problem"], ["principles", "Core principles"],
  ] },
  { title: "Reference", links: [
    ["memory", "Memory"], ["operational", "Operational"], ["truth", "Source of truth"], ["root-files", "Root files"],
  ] },
  { title: "Guides", links: [
    ["installation", "Installation"], ["use-afs", "Install use-afs"],
    ["usage", "Agent usage"], ["compatibility", "Compatibility"], ["retrieval", "Retrieval"],
  ] },
]

export function Contents() {
  const [active, setActive] = useState("overview")

  useEffect(() => {
    const sections = document.querySelectorAll("main section[id]")
    function update() {
      const bottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
      let current = "overview"
      for (const section of sections) {
        if (!bottom && section.getBoundingClientRect().top > 160) break
        current = section.id
      }
      setActive(current)
    }
    update()
    window.addEventListener("scroll", update, { passive: true })
    window.addEventListener("resize", update)
    return () => {
      window.removeEventListener("scroll", update)
      window.removeEventListener("resize", update)
    }
  }, [])

  return (
    <nav aria-label="On this page" className={styles.nav}>
      <div className={styles.desktop}>
        {contents.map(({ title, links }) => (
          <div key={title}>
            <p>{title}</p>
            {links.map(([id, name]) => (
              <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined}>{name}</a>
            ))}
          </div>
        ))}
      </div>
      <label className={styles.mobile}>
        <List aria-hidden size={18} />
        <select aria-label="Jump to section" value={active} onChange={(e) => { window.location.hash = e.target.value }}>
          {contents.map(({ title, links }) => (
            <optgroup key={title} label={title}>
              {links.map(([id, name]) => <option key={id} value={id}>{name}</option>)}
            </optgroup>
          ))}
        </select>
        <ChevronDown aria-hidden size={16} />
      </label>
    </nav>
  )
}
