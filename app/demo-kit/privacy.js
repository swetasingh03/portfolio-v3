import { addDays, daysBetween } from './dates.js'

// DPDP Rules 2025. Rule 14(3) caps grievance replies at 90 days. Access, correction and erasure have
// no fixed limit in the rules, so the business sets its own target. Rule 7: breach report in 72 hours.
export const GRIEVANCE_CAP = 90
export const BREACH_HOURS = 72

export const TYPES = {
  access: { name: 'See my data', steps: [['verify', 'Confirm who is asking'], ['collect', 'Download everything held on them'], ['reply', 'Send it to them']] },
  correct: { name: 'Correct my data', steps: [['verify', 'Confirm who is asking'], ['fix', 'Change the record'], ['reply', 'Tell them it is done']] },
  erase: { name: 'Delete my data', steps: [['verify', 'Confirm who is asking'], ['keep', 'Decide what the law makes you keep'], ['erase', 'Delete the rest'], ['reply', 'Tell them what was deleted and kept']] },
  grievance: { name: 'Complaint', steps: [['ack', 'Tell them you received it'], ['look', 'Find out what happened'], ['reply', 'Send your answer']] }
}
export const PURPOSES = { orders: 'Order updates', email: 'Offers by email', whatsapp: 'Offers on WhatsApp', research: 'Product research' }
export const FIELDS = { name: 'Name', email: 'Email', phone: 'Phone', city: 'City' }

export const requestDue = (r, settings) => addDays(r.received, r.type === 'grievance' ? Math.min(settings.grievance, GRIEVANCE_CAP) : settings.target)
export const daysLeft = (r, settings, asOf) => daysBetween(asOf, requestDue(r, settings))
export const nextStep = (r) => TYPES[r.type].steps.find(([id]) => !r.done[id])?.[0] ?? null

export const erasePerson = (p) => ({ ...p, name: 'Deleted customer', email: '', phone: '', city: '', erased: true, consent: Object.fromEntries(Object.keys(PURPOSES).map((k) => [k, false])) })

// Ticks a step in order. Skipping ahead is refused, so nobody deletes before checking identity.
export function completeStep(state, id, step, { now, field, value, kept } = {}) {
  const r = state.requests.find((x) => x.id === id)
  if (!r || r.closed || nextStep(r) !== step) return state
  const person = state.people.find((p) => p.id === r.person)
  const label = TYPES[r.type].steps.find(([s]) => s === step)[1]
  let people = state.people
  let what = `${label}: request ${r.id}`
  if (step === 'fix') {
    if (!FIELDS[field] || !value?.trim()) return state
    people = people.map((p) => (p.id === person.id ? { ...p, [field]: value.trim() } : p))
    what = `Changed ${FIELDS[field].toLowerCase()} for customer ${person.id}: request ${r.id}`
  }
  if (step === 'erase') {
    people = people.map((p) => (p.id === person.id ? erasePerson(p) : p))
    what = `Deleted personal data for customer ${person.id}: request ${r.id}${r.kept ? `. Kept: ${r.kept}` : ''}`
  }
  const next = { ...r, done: { ...r.done, [step]: now }, ...(step === 'keep' ? { kept: kept?.trim() || '' } : {}) }
  if (!nextStep(next)) next.closed = now
  // The request must not keep a copy of what was just deleted.
  if (step === 'erase') next.note = ''
  return { ...state, people, requests: state.requests.map((x) => (x.id === id ? next : x)), log: [{ at: now, who: 'You', what }, ...state.log] }
}

export function setConsent(state, personId, purpose, on, { now, who }) {
  const p = state.people.find((x) => x.id === personId)
  if (!p || p.erased || p.consent[purpose] === on) return state
  return {
    ...state,
    people: state.people.map((x) => (x.id === personId ? { ...x, consent: { ...x.consent, [purpose]: on }, history: [{ at: now, purpose, on, who, notice: state.settings.notice }, ...x.history] } : x)),
    log: [{ at: now, who, what: `${on ? 'Allowed' : 'Withdrew'} "${PURPOSES[purpose]}" for customer ${personId}` }, ...state.log]
  }
}

export const breachLeft = (b, now) => b.aware + BREACH_HOURS * 36e5 - now
export const clock = (ms) => { const m = Math.floor(Math.abs(ms) / 6e4); return `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, '0')} min` }
export const BREACH_STEPS = [['board', 'Tell the Data Protection Board what is known so far'], ['people', 'Tell the affected customers'], ['report', 'Send the Board the detailed report']]
