"use client"

import { Command } from "cmdk"
import { CornerDownLeft, Search, X } from "lucide-react"
import { Dialog } from "radix-ui"
import { useEffect, useRef, useState } from "react"

import styles from "./docs-search.module.css"

export type SearchEntry = {
  id: string
  title: string
  category?: string
  keywords: string
}

// Prefer exact filenames and paths over mentions in other entries.
function rank(_id: string, search: string, [title = "", ...keywords]: string[] = []) {
  const query = search.trim().toLowerCase()
  const name = title.toLowerCase()
  if (name === query) return 1
  if (name.startsWith(query)) return 0.9
  if (name.includes(query)) return 0.8
  const text = [name, ...keywords].join(" ").toLowerCase()
  return query.split(/\s+/).every((word) => text.includes(word)) ? 0.5 : 0
}

export function DocsSearchDialog({ entries }: { entries: SearchEntry[] }) {
  const [open, setOpen] = useState(false)
  const previousFocus = useRef<HTMLElement | null>(null)
  const destination = useRef<string | null>(null)

  useEffect(() => {
    function shortcut(event: KeyboardEvent) {
      if (
        event.key.toLowerCase() !== "k" || !(event.ctrlKey || event.metaKey) ||
        event.altKey || event.shiftKey || event.isComposing || event.defaultPrevented
      ) return
      event.preventDefault()
      if (event.repeat) return
      const focused = document.activeElement
      if (!open && focused instanceof HTMLElement && focused !== document.body) {
        previousFocus.current = focused
      }
      setOpen(!open)
    }
    document.addEventListener("keydown", shortcut)
    return () => document.removeEventListener("keydown", shortcut)
  }, [open])

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger
        className={styles.trigger}
        aria-label="Search docs"
        aria-keyshortcuts="Meta+K Control+K"
      >
        <Search size={16} aria-hidden />
        <span>Search docs</span>
        <kbd aria-hidden>⌘ K</kbd>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className={styles.overlay} />
        <Dialog.Content
          className={styles.dialog}
          onCloseAutoFocus={(event) => {
            // Wait for the focus trap to release before following the fragment.
            if (destination.current) {
              event.preventDefault()
              window.location.assign(destination.current)
              destination.current = null
              previousFocus.current = null
            } else if (previousFocus.current) {
              event.preventDefault()
              previousFocus.current.focus({ preventScroll: true })
              previousFocus.current = null
            }
          }}
        >
          <Dialog.Title className="sr-only">Search docs</Dialog.Title>
          <Dialog.Description className="sr-only">
            Use the arrow keys to navigate and Enter to open a result.
          </Dialog.Description>
          <Command label="Search docs" filter={rank} loop vimBindings={false}>
            <div className={styles.field}>
              <Search size={18} aria-hidden />
              <Command.Input placeholder="Search paths, files, agents…" />
            </div>
            <Command.List className={styles.results} label="Documentation">
              <Command.Empty className={styles.empty}>
                No matches. Try a path, filename or agent name.
              </Command.Empty>
              {entries.map(({ id, title, category = "Section", keywords }) => (
                <Command.Item
                  key={id}
                  value={id}
                  keywords={[title, category, keywords]}
                  className={styles.result}
                  onSelect={() => {
                    destination.current = `/docs#${id}`
                    setOpen(false)
                  }}
                >
                  {title}
                  <small>{category}</small>
                  <CornerDownLeft size={15} aria-hidden />
                </Command.Item>
              ))}
            </Command.List>
          </Command>
          <Dialog.Close className={styles.close} aria-label="Close search">
            <X size={18} aria-hidden />
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
