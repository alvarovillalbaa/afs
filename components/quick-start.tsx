import Link from "next/link"
import { ArrowRight, MessageSquareText, Package, Terminal } from "lucide-react"
import { CommandBlock, PromptBlock } from "./command-block"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs"
import { installSkill, setupPrompt } from "@/lib/afs-content"

const methods = [
  { id: "agent", label: "Ask an agent", icon: MessageSquareText },
  { id: "terminal", label: "Terminal", icon: Terminal },
  { id: "skill", label: "skills.sh", icon: Package },
]

export function QuickStart() {
  return (
    <Tabs defaultValue="agent" className="min-w-0 gap-0 overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--panel)]">
      <TabsList aria-label="Quick start" variant="line" className="h-auto! w-full gap-0 border-b border-[var(--line)] p-0">
        {methods.map(({ id, label, icon: Icon }) => (
          <TabsTrigger key={id} value={id}
            className="h-auto min-h-12 flex-auto gap-2 rounded-none px-1 text-[13px] text-[var(--muted)] after:hidden hover:text-white focus-visible:outline-offset-[-4px] data-[state=active]:text-[var(--accent)] data-[state=active]:shadow-[inset_0_-2px_var(--accent)] sm:text-sm">
            <Icon className="hidden sm:block" size={16} aria-hidden /> {label}
          </TabsTrigger>
        ))}
      </TabsList>
      <TabsContent value="agent" className="p-3 text-[var(--muted)] sm:p-5">
        Paste this into an agent that can edit files and run commands in your project.
        <PromptBlock title="Set up AFS" prompt={setupPrompt} />
      </TabsContent>
      <TabsContent value="terminal" className="space-y-3 p-4 text-[var(--muted)] sm:p-5">
        <p>With Git, Node.js, and npm installed, clone AFS next to your project.</p>
        <CommandBlock command={"git clone https://github.com/alvarovillalbaa/afs.git\ncd afs"} />
        <p className="pt-2">Replace <code>../my-project</code> with the path to your workspace.</p>
        <CommandBlock command="npm run afs:create -- ../my-project" />
      </TabsContent>
      <TabsContent value="skill" className="space-y-4 p-4 text-[var(--muted)] sm:p-5">
        <p>Run this in your project and choose your agent. This installs the skill. Use the setup prompt to create the workspace.</p>
        <CommandBlock command={installSkill} />
        <Link className="inline-link" href="/docs#use-afs">More ways to install use-afs <ArrowRight size={16} aria-hidden /></Link>
      </TabsContent>
    </Tabs>
  )
}
