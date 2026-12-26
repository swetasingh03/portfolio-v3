// Dates are handled as plain YYYY-MM-DD strings so time zones cannot shift a deadline.
const pad = (n) => String(n).padStart(2, '0')
const utc = (iso) => Date.UTC(+iso.slice(0, 4), +iso.slice(5, 7) - 1, +iso.slice(8, 10))
const iso = (ms) => new Date(ms).toISOString().slice(0, 10)

export const today = () => { const d = new Date(); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}` }
export const addDays = (date, n) => iso(utc(date) + n * 864e5)
export const daysBetween = (from, to) => Math.round((utc(to) - utc(from)) / 864e5)
// 31 January plus one month is the last day of February, not 3 March.
export const addMonths = (date, n) => {
  const m = +date.slice(5, 7) - 1 + n
  const y = +date.slice(0, 4)
  const last = new Date(Date.UTC(y, m + 1, 0)).getUTCDate()
  return iso(Date.UTC(y, m, Math.min(+date.slice(8, 10), last)))
}
export const showDate = (date) => new Date(utc(date)).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })
export const showTime = (ms) => new Date(ms).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' })
export const rupees = (n) => '₹' + Math.round(n).toLocaleString('en-IN')
export const plural = (n, one, many = `${one}s`) => `${n.toLocaleString('en-IN')} ${n === 1 ? one : many}`
