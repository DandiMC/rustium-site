// The copy carries counts as placeholders ({n} builds, up to {last}) because the
// numbers belong to the launcher's build list, not to the dictionary.
export function fill(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in vars ? String(vars[key]) : match,
  )
}
