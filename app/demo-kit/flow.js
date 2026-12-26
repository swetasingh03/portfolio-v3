// Reads an enquiry with word rules, in English and Hinglish. An AI model can replace `understand`
// as long as it returns the same fields.
const INTENTS = {
  complaint: ['complaint', 'refund', 'not working', 'broken', 'damaged', 'kharab', 'late delivery', 'very bad', 'disappointed', 'angry', 'nahi chal', 'wapas', 'cancel', 'shikayat'],
  booking: ['appointment', 'book', 'booking', 'slot', 'visit', 'schedule', 'demo', 'meeting', 'milna', 'aana hai', 'call me'],
  quote: ['price', 'pricing', 'quote', 'quotation', 'cost', 'budget', 'rate', 'kitna', 'kitne', 'charge', 'estimate', 'need', 'chahiye', 'looking for', 'order'],
  support: ['how do i', 'how to', 'help', 'kaise', 'password', 'login', 'track', 'status', 'where is', 'kahan', 'invoice copy'],
  spam: ['seo services', 'rank your website', 'first page of google', 'crypto', 'guest post', 'backlinks', 'lottery', 'loan offer', 'investment opportunity']
}
export const INTENT_NAMES = { quote: 'Price enquiry', booking: 'Booking', complaint: 'Complaint', support: 'Support question', spam: 'Spam', other: 'Something else' }
const URGENT = ['urgent', 'asap', 'today', 'immediately', 'right now', 'jaldi', 'aaj', 'abhi', 'turant']
const HINGLISH = ['hai', 'hain', 'mujhe', 'chahiye', 'kya', 'kitna', 'kitne', 'aap', 'kaise', 'kahan', 'nahi', 'mera', 'meri', 'mere', 'karo', 'kar', 'ko', 'ka', 'ki', 'ke', 'jaldi', 'aaj', 'abhi', 'namaste', 'ji', 'hoon', 'se']
const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
const has = (text, word) => new RegExp(`(^|[^a-z])${escape(word)}($|[^a-z])`, 'i').test(text)

const NAME = '([A-Z][a-z]+(?: [A-Z][a-z]+)?)'
const NAME_RULES = [new RegExp(`(?:[Mm]y name is|I am|I'm|I’m|[Tt]his is|[Mm]ain|[Mm]era naam) ${NAME}`), new RegExp(`(?:[Rr]egards|[Tt]hanks|[Tt]hank you|[Dd]hanyavaad),?\\s+${NAME}`), new RegExp(`(?:^|\\n)[-–] ?${NAME}\\s*$`)]

export function readBudget(text) {
  const m = text.match(/(?:₹|\brs\.?|\binr)\s*([\d,]+(?:\.\d+)?)\s*(lakhs?|lacs?|crores?|k|thousand|hazaa?r)?\b/i) || text.match(/\b([\d,]+(?:\.\d+)?)\s*(lakhs?|lacs?|crores?|k|thousand|hazaa?r)\b/i)
  if (!m) return null
  const unit = (m[2] || '').toLowerCase()
  const times = unit.startsWith('la') ? 1e5 : unit.startsWith('cr') ? 1e7 : unit ? 1e3 : 1
  const n = parseFloat(m[1].replaceAll(',', '')) * times
  return n > 0 ? Math.round(n) : null
}

export function understand(text) {
  const found = Object.entries(INTENTS).map(([intent, words]) => ({ intent, words: words.filter((w) => has(text, w)) }))
  // Order breaks ties: a complaint that also says "need" is still a complaint. Clear spam always wins.
  const spam = found.find((f) => f.intent === 'spam')
  const best = spam.words.length ? spam : found.reduce((a, b) => (b.words.length > a.words.length ? b : a))
  const tokens = text.toLowerCase().match(/[a-z]+/g) || []
  return {
    intent: best.words.length ? best.intent : 'other',
    because: best.words,
    urgent: URGENT.some((w) => has(text, w)),
    budget: readBudget(text),
    email: text.match(/[\w.+-]+@[\w-]+(?:\.[\w-]+)+/)?.[0] ?? null,
    phone: text.match(/(?<!\d)(?:\+?91[\s-]?)?[6-9]\d{4}[\s-]?\d{5}(?!\d)/)?.[0] ?? null,
    name: NAME_RULES.map((r) => text.match(r)?.[1]).find(Boolean) ?? null,
    language: tokens.filter((t) => HINGLISH.includes(t)).length >= 3 ? 'hinglish' : 'english'
  }
}

export const TEAM = ['Asha', 'Rohan', 'Meera']
export const STEP_TYPES = {
  read: { name: 'Read the message', about: 'Finds what the person wants, their name, contact, budget and urgency.' },
  filter: { name: 'Stop spam', about: 'Ends the run when the message is spam.' },
  route: { name: 'Choose a teammate', about: 'The first rule that matches decides who gets it.', config: { rules: [{ when: 'complaint', to: 'Meera' }, { when: 'urgent', to: 'Asha' }, { when: 'budget', min: 100000, to: 'Asha' }], otherwise: 'Rohan' } },
  lead: { name: 'Create a lead', about: 'Adds the person to the lead list, or updates them if they wrote before.' },
  reply: { name: 'Write a reply', about: 'Fills your template in the language they used.', config: { approve: true, english: 'Hello {name}, thank you for writing to us about your {topic}. {teammate} from our team will contact you {time}.', hinglish: 'Namaste {name} ji, aapki {topic} hume mil gayi hai. Hamari team se {teammate} aapse {time} baat karenge.' } },
  remind: { name: 'Set a reminder', about: 'Reminds the teammate to follow up.', config: { hours: 24, urgentHours: 2 } }
}
export const newStep = (type, id) => ({ id, type, on: true, config: structuredClone(STEP_TYPES[type].config ?? {}) })
export const RULES = { quote: 'It is a price enquiry', booking: 'It is a booking', complaint: 'It is a complaint', support: 'It is a support question', urgent: 'It is urgent', budget: 'The budget is at least' }

const matches = (rule, d) => (rule.when === 'urgent' ? d.urgent : rule.when === 'budget' ? d.budget != null && d.budget >= (rule.min || 0) : d.intent === rule.when)
const TOPIC = {
  english: { quote: 'price enquiry', booking: 'booking request', complaint: 'complaint', support: 'question', other: 'message' },
  hinglish: { quote: 'price enquiry', booking: 'booking request', complaint: 'shikayat', support: 'query', other: 'baat' }
}

export function fill(template, d) {
  const hi = d.language === 'hinglish'
  const words = { name: d.name || (hi ? 'Sir/Madam' : 'there'), topic: TOPIC[d.language][d.intent] ?? TOPIC[d.language].other, teammate: d.owner || (hi ? 'ek saathi' : 'someone'), time: d.urgent ? (hi ? 'aaj hi' : 'today') : (hi ? 'ek din ke andar' : 'within one working day') }
  let out = template
  if (hi && !d.name) out = out.replace('{name} ji', '{name}')
  return out.replace(/\{(\w+)\}/g, (all, k) => words[k] ?? all)
}

// Runs one step. Returns { status, say, data } where data is merged into what later steps can see.
export function runStep(step, data) {
  if (!step.on) return { status: 'skipped', say: 'Turned off' }
  if (step.type !== 'read' && !data.intent) return { status: 'failed', say: 'This step needs "Read the message" to run before it.' }
  const c = step.config
  switch (step.type) {
    case 'read': {
      if (!data.text.trim()) return { status: 'failed', say: 'The message is empty.' }
      const d = understand(data.text)
      return { status: 'done', say: `${INTENT_NAMES[d.intent]}${d.urgent ? ', urgent' : ''}`, data: { ...d, email: d.email || data.email || null } }
    }
    case 'filter':
      return data.intent === 'spam' ? { status: 'stopped', say: 'Spam, so nothing else runs' } : { status: 'done', say: 'Not spam' }
    case 'route': {
      const rule = c.rules.find((r) => matches(r, data))
      return { status: 'done', say: `Goes to ${rule ? rule.to : c.otherwise}`, data: { owner: rule ? rule.to : c.otherwise } }
    }
    case 'lead':
      if (!data.email && !data.phone) return { status: 'failed', say: 'There is no email or phone number, so this lead could not be contacted. Add one and run this step again.' }
      return { status: 'done', say: `${data.name || data.email || data.phone} saved`, data: { lead: true } }
    case 'reply':
      if (!data.email && !data.phone) return { status: 'failed', say: 'There is no email or phone number to reply to. Add one and run this step again.' }
      return { status: 'done', say: c.approve ? 'Waiting for your approval' : 'Marked as sent', data: { reply: fill(c[data.language], data), needsApproval: c.approve } }
    case 'remind': {
      const hours = data.urgent ? c.urgentHours : c.hours
      return { status: 'done', say: `In ${hours} ${hours === 1 ? 'hour' : 'hours'}`, data: { remindHours: hours } }
    }
    default:
      return { status: 'failed', say: 'Unknown step.' }
  }
}

// Runs the whole flow from step `from`. Stops at the first failure so it can be fixed and resumed.
export function runFlow(steps, data, from = 0) {
  const results = []
  let d = data
  for (const step of steps.slice(from)) {
    const r = runStep(step, d)
    if (r.data) d = { ...d, ...r.data }
    results.push({ id: step.id, type: step.type, status: r.status, say: r.say, data: r.data ?? null })
    if (r.status === 'failed' || r.status === 'stopped') break
  }
  const last = results.at(-1)?.status
  return { results, data: d, status: last === 'failed' ? 'failed' : last === 'stopped' ? 'stopped' : 'done' }
}
