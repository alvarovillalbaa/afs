import {
  afsPathGroups,
  afsPrinciples,
  agentUsageGuides,
  compatibilityTargets,
  installationOptions,
  problemPoints,
  retrievalModes,
  rootFiles,
} from "@/lib/afs-content"
import { agentId, pathId } from "@/lib/docs-anchors"
import { DocsSearchDialog, type SearchEntry } from "./docs-search-dialog"

// Only serialize searchable text. The catalog also contains React icon components.
const entries: SearchEntry[] = [
  { id: "overview", title: "Overview", keywords: "AFS Agentic FileSystem standard" },
  {
    id: "installation",
    title: "Installation",
    keywords: installationOptions.map(({ title, command }) => `${title} ${command}`).join(" "),
  },
  { id: "usage", title: "Agent usage", keywords: "guides harnesses setup" },
  { id: "root-files", title: "Root files", keywords: "Markdown instructions" },
  {
    id: "compatibility",
    title: "Compatibility",
    keywords: compatibilityTargets.map(({ name, files }) => [name, ...files].join(" ")).join(" "),
  },
  {
    id: "problem",
    title: "Problem",
    keywords: problemPoints.map((point) => point.title).join(" "),
  },
  {
    id: "principles",
    title: "Core principles",
    keywords: afsPrinciples.map((principle) => principle.title).join(" "),
  },
  {
    id: "retrieval",
    title: "Retrieval",
    keywords: retrievalModes.map(({ title, description }) => `${title} ${description}`).join(" "),
  },
  ...afsPathGroups.map(({ id, title, summary }) => ({ id, title, keywords: summary })),
  ...afsPathGroups.flatMap((group) =>
    group.paths.map(({ path, label, description }) => ({
      id: pathId(group.id, label),
      title: path,
      category: group.title,
      keywords: `${label} ${description}`,
    }))
  ),
  ...rootFiles.map(({ file, label, description }) => ({
    id: `root-${file}`,
    title: file,
    category: "Root file",
    keywords: `${label} ${description}`,
  })),
  ...agentUsageGuides.map(({ agent, files, usage }) => ({
    id: agentId(agent),
    title: agent,
    category: "Agent guide",
    keywords: `${files.join(" ")} ${usage}`,
  })),
]

export function DocsSearch() {
  return <DocsSearchDialog entries={entries} />
}
