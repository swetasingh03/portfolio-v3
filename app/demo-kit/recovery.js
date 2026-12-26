import { addDays, addMonths, daysBetween, rupees, showDate } from './dates.js'

// MSMED Act 2006, sections 2(b), 15 and 16: agreed credit counts only up to 45 days, no written
// agreement means 15 days, then compound interest with monthly rests at three times the bank rate.
export const MAX_TERMS = 45
export const NO_TERMS = 15
const round = (n) => Math.round(n * 100) / 100

export const dueDate = (inv) => addDays(inv.accepted, inv.terms == null ? NO_TERMS : Math.min(inv.terms, MAX_TERMS))
export const paidSoFar = (inv) => round(inv.payments.reduce((s, p) => s + p.amount, 0))
export const outstanding = (inv) => round(Math.max(0, inv.amount - paidSoFar(inv)))
export const daysLate = (inv, asOf) => (outstanding(inv) > 0 ? Math.max(0, daysBetween(dueDate(inv), asOf)) : 0)

// Interest per month, as the statement prints it. Payments reduce the invoice amount first.
export function interest(inv, bankRate, asOf) {
  const due = dueDate(inv)
  const daily = (bankRate * 3) / 100 / 365
  const paidBy = (day) => inv.payments.reduce((s, p) => s + (p.on <= day ? p.amount : 0), 0)
  const rows = []
  let added = 0
  let start = due
  for (let month = 1; start < asOf; month++) {
    const rest = addMonths(due, month)
    const end = rest < asOf ? rest : asOf
    let accrued = 0
    let days = 0
    for (let day = start; day < end; day = addDays(day, 1)) {
      const principal = inv.amount - paidBy(day)
      if (principal <= 0) break
      accrued += (principal + added) * daily
      days++
    }
    if (!days) break
    accrued = round(accrued)
    rows.push({ from: addDays(start, 1), to: addDays(start, days), days, base: round(Math.max(0, inv.amount - paidBy(start)) + added), interest: accrued })
    added = round(added + accrued)
    start = end
  }
  return { rows, total: added }
}

export function status(inv, asOf) {
  if (outstanding(inv) === 0) return 'paid'
  if (inv.promise) return inv.promise >= asOf ? 'promised' : 'broken'
  return daysLate(inv, asOf) > 0 ? 'late' : 'waiting'
}
export const STATUS = { paid: 'Paid', promised: 'Promised', broken: 'Promise broken', late: 'Late', waiting: 'Not due yet' }

const lastContact = (inv) => inv.log.reduce((d, e) => (e.kind === 'reminder' && e.on > d ? e.on : d), '')
// Someone to chase today: late, no live promise, and not already reminded in the last three days.
export const needsCall = (inv, asOf) => {
  const s = status(inv, asOf)
  if (s !== 'late' && s !== 'broken') return false
  const last = lastContact(inv)
  return daysLate(inv, asOf) > 0 && (!last || daysBetween(last, asOf) >= 3)
}
export const urgency = (inv, asOf) => outstanding(inv) * daysLate(inv, asOf) * (status(inv, asOf) === 'broken' ? 2 : 1)

export const BUCKETS = [['Not due yet', -Infinity, 0], ['1 to 30 days late', 1, 30], ['31 to 60 days', 31, 60], ['Over 60 days', 61, Infinity]]
export const aging = (invoices, asOf) =>
  BUCKETS.map(([name, lo, hi]) => ({ name, total: invoices.reduce((s, i) => { const d = daysLate(i, asOf); return s + (d >= lo && d <= hi ? outstanding(i) : 0) }, 0) }))

export const TONES = { gentle: 'Gentle', firm: 'Firm', final: 'Final notice' }
export const toneFor = (inv, asOf) => { const d = daysLate(inv, asOf); return d <= 7 ? 'gentle' : d <= 30 ? 'firm' : 'final' }

export function message(inv, { tone, language, business, bankRate, asOf }) {
  const amt = rupees(outstanding(inv))
  const due = showDate(dueDate(inv))
  const late = daysLate(inv, asOf)
  const owed = rupees(interest(inv, bankRate, asOf).total)
  const n = inv.number
  const hi = {
    gentle: late
      ? `Namaste ${inv.contact} ji, invoice ${n} ka ${amt} payment ${due} ko due tha. Aap dekh kar bata dein ki payment kab tak ho jayega?`
      : `Namaste ${inv.contact} ji, yaad dilana tha ki invoice ${n} ka ${amt} payment ${due} ko due hai. Kuch chahiye ho to bata dein.`,
    firm: `Namaste ${inv.contact} ji, invoice ${n} ka ${amt} payment ${late} din late ho chuka hai. Due date ${due} thi. Kripya is hafte payment kar dein, ya ek pakki date bata dein.`,
    final: `Namaste ${inv.contact} ji, invoice ${n} ka ${amt} payment ${late} din se baaki hai. MSMED Act ki section 16 ke hisaab se aaj tak ${owed} byaaj banta hai. Kripya 7 din mein payment kar dein, warna hum MSME portal par claim daalenge.`
  }
  const en = {
    gentle: late
      ? `Hello ${inv.contact}, invoice ${n} for ${amt} was due on ${due}. Could you check and tell me when the payment will go out?`
      : `Hello ${inv.contact}, a quick note that invoice ${n} for ${amt} is due on ${due}. Tell me if you need anything from us.`,
    firm: `Hello ${inv.contact}, invoice ${n} for ${amt} is now ${late} days late. It was due on ${due}. Please pay this week, or send me a fixed payment date.`,
    final: `Hello ${inv.contact}, ${amt} on invoice ${n} has been unpaid for ${late} days past the due date. Under section 16 of the MSMED Act, interest to date comes to ${owed}. Please pay within 7 days. After that we will file a claim on the MSME portal.`
  }
  return `${(language === 'hinglish' ? hi : en)[tone]}\n\n${business}`
}
