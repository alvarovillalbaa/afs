import { Terminal } from "lucide-react"
import { CommandBlock } from "./command-block"

export function QuickStart() {
  return (
    <div className="min-w-0 overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--panel)]">
      <div className="flex items-center gap-2 border-b border-[var(--line)] px-5 py-4 font-mono text-sm">
        <Terminal aria-hidden size={16} /> Quick start
      </div>
      <div className="space-y-3 p-4 text-sm text-[var(--muted)] sm:p-5">
        <p>Clone the AFS repository and enter it.</p>
        <CommandBlock command={"git clone https://github.com/alvarovillalbaa/afs.git\ncd afs"} />
        <p className="pt-2">Replace <code>../my-project</code> with the path to your workspace.</p>
        <CommandBlock command="npm run afs:create -- ../my-project" />
      </div>
    </div>
  )
}
