// Named fragments keep shared links valid when catalog entries are reordered.
function slug(name: string) {
  return name.toLowerCase().replaceAll(" ", "-")
}

export function pathId(group: string, label: string) {
  return `path-${group}-${slug(label)}`
}

export function agentId(name: string) {
  return `agent-${slug(name)}`
}
