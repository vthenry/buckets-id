export const compact = (n = 0) => Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 }).format(n)
export const bytes = (n = 0) => {
  const units = ['B','KB','MB','GB','TB']; let i = 0; let v = n
  while (v >= 1024 && i < units.length - 1) { v /= 1024; i++ }
  return `${v >= 10 || i === 0 ? v.toFixed(0) : v.toFixed(1)} ${units[i]}`
}
export const date = (value?: string) => value ? new Date(value).toLocaleString() : '—'
export const shortId = (value?: string) => value ? `${value.slice(0, 8)}…` : '—'
