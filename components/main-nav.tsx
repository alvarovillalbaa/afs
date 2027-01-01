"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import { Menu, X } from "lucide-react"

const links = [
  ["Overview", "/"],
  ["The standard", "/#standard"],
  ["Docs", "/docs"],
  ["Agent guides", "/docs#usage"],
]

export function MainNav() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const nav = useRef<HTMLElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    function dismiss(event: Event) {
      if (!nav.current?.contains(event.target as Node)) setOpen(false)
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false)
        trigger.current?.focus()
      }
    }
    document.addEventListener("pointerdown", dismiss)
    document.addEventListener("focusin", dismiss)
    document.addEventListener("keydown", escape)
    return () => {
      document.removeEventListener("pointerdown", dismiss)
      document.removeEventListener("focusin", dismiss)
      document.removeEventListener("keydown", escape)
    }
  }, [open])

  return (
    <nav ref={nav} aria-label="Main" className="main-nav">
      <button ref={trigger} aria-label="Navigation" aria-expanded={open} aria-controls="main-links"
        onClick={() => setOpen(!open)}>
        {open ? <X size={21} /> : <Menu size={21} />}
      </button>
      <div id="main-links" data-open={open}>
        {links.map(([label, href]) => (
          <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}
            onClick={() => setOpen(false)}>
            {label}
          </Link>
        ))}
      </div>
    </nav>
  )
}
