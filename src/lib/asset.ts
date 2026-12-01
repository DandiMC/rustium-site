// Public files (screenshots, icons) are referenced relative to the build base,
// so the same output works at a project page (/Rustium/) and at a domain root.
export function asset(path: string): string {
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`
}
