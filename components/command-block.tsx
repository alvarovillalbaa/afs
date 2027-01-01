"use client"

import { Check, Copy, MessageSquareText } from "lucide-react"
import { useEffect, useRef, useState } from "react"

function CopyButton({ text, prompt = false }: { text: string; prompt?: boolean }) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle")
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  useEffect(() => () => clearTimeout(timer.current), [])
  const label = prompt ? "Copy prompt" : "Copy command"

  async function copy() {
    clearTimeout(timer.current)
    try {
      await navigator.clipboard.writeText(text)
      setStatus("copied")
    } catch {
      setStatus("failed")
    }
    timer.current = setTimeout(() => setStatus("idle"), 3000)
  }

  return (
    <>
      <button type="button" onClick={copy} aria-label={label} title={label}
        className={`flex min-h-10 shrink-0 items-center justify-center gap-2 rounded-md px-2 text-sm text-[var(--ink)] hover:bg-white/10 ${prompt ? "min-w-22 min-[390px]:min-w-32" : "min-w-10"}`}>
        {status === "copied" ? <Check size={16} className="text-[var(--accent)]" /> : <Copy size={16} />}
        {prompt && (status === "copied" ? "Copied" : <span>Copy<span className="hidden min-[390px]:inline"> prompt</span></span>)}
      </button>
      <span role="status" className={status === "failed" ? "basis-full pb-2 text-sm text-[var(--ink)]" : "sr-only"}>
        {status === "failed" && "Select the text and copy it manually."}
        {status === "copied" && "Copied"}
      </span>
    </>
  )
}

export function CommandBlock({ command }: { command: string }) {
  return (
    <div className="flex flex-wrap items-start gap-2 rounded-lg border border-[var(--line)] bg-[#0a0a0b] px-3 py-2">
      <code className="min-w-0 flex-1 py-2 text-[13px] leading-6 whitespace-pre-wrap text-[#ffab80] [overflow-wrap:anywhere]">{command}</code>
      <CopyButton text={command} />
    </div>
  )
}

export function PromptBlock({ prompt, title }: { prompt: string; title: string }) {
  return (
    <div className="mt-4 rounded-lg border border-[var(--line)] bg-[#101011]">
      <div className="flex flex-wrap items-center justify-between gap-x-2 border-b border-[var(--line)] px-3 py-1">
        <span className="flex min-w-0 flex-1 items-center gap-2 py-2 text-sm font-medium text-[var(--accent)]">
          <MessageSquareText className="shrink-0" size={15} aria-hidden /> {title}
        </span>
        <CopyButton text={prompt} prompt />
      </div>
      <blockquote className="p-4 text-[15px] leading-6 whitespace-pre-line text-[#dddde0] [overflow-wrap:anywhere]">
        {prompt}
      </blockquote>
    </div>
  )
}
