/**
 * Resolves files from `public/` for dev, preview, and `file://` when `base` is `./`.
 */
export function publicUrl(path: string): string {
  const p = path.replace(/^\//, '')
  const base = import.meta.env.BASE_URL
  if (base.endsWith('/')) return `${base}${p}`
  return `${base}/${p}`
}
