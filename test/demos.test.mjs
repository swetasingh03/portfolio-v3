import test from 'node:test'
import assert from 'node:assert/strict'
import { addDays, addMonths, daysBetween } from '../app/demo-kit/dates.js'
import { toCsv } from '../app/demo-kit/csv.js'
import * as R from '../app/demo-kit/recovery.js'
import * as P from '../app/demo-kit/privacy.js'
import * as F from '../app/demo-kit/flow.js'

const inv = (x) => ({ id: 1, number: 'A1', customer: 'C', contact: 'Ravi', amount: 100000, accepted: '2026-01-01', terms: 30, payments: [], log: [], promise: null, ...x })

test('dates', () => {
  assert.equal(addMonths('2026-01-31', 1), '2026-02-28')
  assert.equal(addMonths('2026-12-15', 2), '2027-02-15')
  assert.equal(daysBetween('2026-02-27', '2026-03-01'), 2)
})
test('credit terms are capped at 45 days and default to 15', () => {
  assert.equal(R.dueDate(inv({ terms: 90 })), addDays('2026-01-01', 45))
  assert.equal(R.dueDate(inv({ terms: null })), '2026-01-16')
})
test('interest compounds monthly at three times the bank rate', () => {
  const i = inv({ terms: 30 }) // due 31 Jan
  const one = R.interest(i, 6.25, addDays('2026-01-31', 10))
  assert.equal(one.total, 513.7) // 100000 * 0.1875 / 365 * 10
  const two = R.interest(i, 6.25, '2026-03-31')
  assert.equal(two.rows.length, 2)
  assert.equal(two.rows[0].days, 28)
  assert.equal(two.rows[1].base, 100000 + two.rows[0].interest)
  assert.equal(R.interest(i, 6.25, '2026-01-31').total, 0)
})
test('part payments lower the interest and full payment stops it', () => {
  const part = inv({ payments: [{ on: '2026-02-10', amount: 50000 }] })
  assert.ok(R.interest(part, 6.25, '2026-03-31').total < R.interest(inv(), 6.25, '2026-03-31').total)
  const full = inv({ payments: [{ on: '2026-02-10', amount: 100000 }] })
  assert.equal(R.interest(full, 6.25, '2026-03-31').total, R.interest(full, 6.25, '2026-12-31').total)
  assert.equal(R.status(full, '2026-03-31'), 'paid')
})
test('call list skips live promises and recent reminders', () => {
  assert.ok(R.needsCall(inv(), '2026-02-10'))
  assert.ok(!R.needsCall(inv({ promise: '2026-02-12' }), '2026-02-10'))
  assert.ok(R.needsCall(inv({ promise: '2026-02-08' }), '2026-02-10'))
  assert.ok(!R.needsCall(inv({ log: [{ kind: 'reminder', on: '2026-02-09' }] }), '2026-02-10'))
})
test('aging adds up to everything outstanding', () => {
  const all = [inv(), inv({ accepted: '2026-04-01' }), inv({ payments: [{ on: '2026-01-05', amount: 100000 }] })]
  assert.equal(R.aging(all, '2026-04-10').reduce((s, b) => s + b.total, 0), 200000)
})
test('csv neutralises formulas', () => assert.equal(toCsv([['=1+1', 'a,b', -5]]), "'=1+1,\"a,b\",-5"))

const state = () => ({
  settings: { target: 30, grievance: 120, notice: 'v2' }, log: [],
  people: [{ id: 'C1', name: 'Ira', email: 'i@x.in', phone: '1', city: 'Pune', consent: { orders: true, email: true, whatsapp: false, research: false }, history: [] }],
  requests: [{ id: 'R1', person: 'C1', type: 'erase', received: '2026-01-01', note: 'secret', done: {} }]
})
test('grievance period can never pass 90 days', () => assert.equal(P.requestDue({ type: 'grievance', received: '2026-01-01' }, { target: 30, grievance: 120 }), addDays('2026-01-01', 90)))
test('erasure cannot run before identity check and really clears the record', () => {
  const s = state()
  assert.equal(P.completeStep(s, 'R1', 'erase', { now: 1 }), s)
  let n = P.completeStep(s, 'R1', 'verify', { now: 1 })
  n = P.completeStep(n, 'R1', 'keep', { now: 2, kept: 'Invoices' })
  n = P.completeStep(n, 'R1', 'erase', { now: 3 })
  assert.ok(!JSON.stringify(n).includes('i@x.in') && !JSON.stringify(n).includes('Ira') && !JSON.stringify(n).includes('secret'))
  assert.equal(n.people[0].consent.email, false)
  n = P.completeStep(n, 'R1', 'reply', { now: 4 })
  assert.equal(n.requests[0].closed, 4)
  assert.equal(n.log.length, 4)
})
test('consent changes are recorded once', () => {
  const s = P.setConsent(state(), 'C1', 'email', false, { now: 5, who: 'Customer' })
  assert.equal(s.people[0].history[0].notice, 'v2')
  assert.equal(P.setConsent(s, 'C1', 'email', false, { now: 6, who: 'Customer' }), s)
})

test('reads English and Hinglish enquiries', () => {
  const a = F.understand('Namaste, main Ravi Kumar. Mujhe 500 boxes chahiye, budget 1.5 lakh hai. Jaldi batao. 98765 43210')
  assert.deepEqual([a.intent, a.budget, a.name, a.urgent, a.language, a.phone], ['quote', 150000, 'Ravi Kumar', true, 'hinglish', '98765 43210'])
  const b = F.understand('My order arrived damaged and I need a refund.\nRegards,\nNeha Shah\nneha@example.com')
  assert.deepEqual([b.intent, b.name, b.email, b.language], ['complaint', 'Neha Shah', 'neha@example.com', 'english'])
  assert.equal(F.understand('We can rank your website on the first page of Google, call me').intent, 'spam')
  assert.equal(F.understand('Hello').intent, 'other')
  assert.equal(F.readBudget('Rs. 25,000 only'), 25000)
  assert.equal(F.readBudget('I have 3 kids'), null)
})
const flow = ['read', 'filter', 'route', 'lead', 'reply', 'remind'].map((t, i) => F.newStep(t, i))
test('a good enquiry runs to the end', () => {
  const r = F.runFlow(flow, { text: 'I am Neha Shah, need a quote, budget 2 lakh. neha@example.com' })
  assert.equal(r.status, 'done')
  assert.equal(r.data.owner, 'Asha')
  assert.match(r.data.reply, /^Hello Neha Shah, .*price enquiry.*Asha/)
})
test('spam stops, missing contact fails and can resume, wrong order explains itself', () => {
  assert.equal(F.runFlow(flow, { text: 'Cheap backlinks' }).results.length, 2)
  const r = F.runFlow(flow, { text: 'What is the price?' })
  assert.equal(r.status, 'failed')
  assert.equal(r.results.at(-1).type, 'lead')
  assert.equal(F.runFlow(flow, { ...r.data, email: 'a@b.in' }, 3).status, 'done')
  assert.match(F.runFlow([flow[2], flow[0]], { text: 'price' }).results[0].say, /needs/)
})
