"use client"

import { Check, Copy } from "lucide-react"
import { useEffect, useRef, useState } from "react"

export function CommandBlock({ command }: { command: string }) {
  const [status, setStatus] = useState("")
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  useEffect(() => () => clearTimeout(timer.current), [])

  async function copy() {
    clearTimeout(timer.current)
    try {
      await navigator.clipboard.writeText(command)
      setStatus("Copied")
    } catch {
      setStatus("Select and copy the command manually.")
    }
    timer.current = setTimeout(() => setStatus(""), 3000)
  }

  return (
    <div className="rounded-lg border border-[var(--line)] bg-[#0a0a0b]">
      <div className="flex items-start gap-2 px-3 py-2">
        <code className="min-w-0 flex-1 py-2 text-[13px] leading-6 whitespace-pre-wrap text-[#ffab80] [overflow-wrap:anywhere]">{command}</code>
        <button type="button" className="grid size-10 shrink-0 place-items-center rounded-md text-[var(--muted)] hover:bg-white/10 hover:text-white"
          onClick={copy} aria-label="Copy command" title="Copy command">
          {status === "Copied" ? <Check size={17} className="text-[var(--accent)]" /> : <Copy size={16} />}
        </button>
      </div>
      <span role="status" className={status === "Copied" ? "sr-only" : "block px-3 text-xs text-white not-empty:pb-3"}>{status}</span>
    </div>
  )
}
