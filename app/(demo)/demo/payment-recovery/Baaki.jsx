'use client'
import { useEffect, useMemo, useRef, useState } from 'react'
import { Copy, Download, FileText, Mail, MessageCircle, Plus, X } from 'lucide-react'
import { Choice, copyText, DemoBar, Dialog, useStore, useToast } from '../../../demo-kit/kit'
import { addDays, plural, rupees, showDate, today } from '../../../demo-kit/dates'
import { download, toCsv } from '../../../demo-kit/csv'
import { aging, daysLate, dueDate, interest, MAX_TERMS, message, needsCall, outstanding, paidSoFar, STATUS, status, toneFor, TONES, urgency } from '../../../demo-kit/recovery'

const SHADES = ['#f6dfd2', '#f3b73b', '#ee7d4c', '#ff5668']

function seed() {
  const t = today()
  const ago = (n) => addDays(t, -n)
  const make = (id, customer, contact, amount, accepted, terms, more = {}) => ({ id, number: `SP-${1040 + id}`, customer, contact, amount, accepted: ago(accepted), terms, payments: [], log: [], promise: null, ...more })
  return {
    business: 'Sharma Packaging', bankRate: 6.25,
    invoices: [
      make(1, 'Kaveri Foods', 'Suresh', 248000, 132, 45, { log: [{ kind: 'payment', on: ago(60), text: '₹50,000 received' }, { kind: 'reminder', on: ago(40), text: 'Gentle reminder sent' }, { kind: 'reminder', on: ago(12), text: 'Firm reminder sent' }], payments: [{ on: ago(60), amount: 50000 }] }),
      make(2, 'Nandini Textiles', 'Farah', 86500, 74, 30, { promise: ago(6), log: [{ kind: 'promise', on: ago(16), text: `Promised to pay by ${showDate(ago(6))}` }] }),
      make(3, 'BlueLeaf Cafe', 'Dev', 18400, 21, null),
      make(4, 'Zaika Kitchens', 'Harpreet', 132000, 68, 45, { promise: addDays(t, 4), log: [{ kind: 'reminder', on: ago(5), text: 'Firm reminder sent' }, { kind: 'promise', on: ago(5), text: `Promised to pay by ${showDate(addDays(t, 4))}` }] }),
      make(5, 'Harit Organics', 'Leela', 64200, 49, 45),
      make(6, 'Metro Homeware', 'Imran', 310000, 26, 45),
      make(7, 'Pixel Gifts', 'Tara', 27500, 12, 30),
      make(8, 'Sunrise Clinics', 'Joseph', 45800, 96, 60, { log: [{ kind: 'reminder', on: ago(1), text: 'Final notice sent' }] }),
      make(9, 'Om Stationers', 'Bhavna', 39000, 58, 30, { payments: [{ on: ago(20), amount: 39000 }], log: [{ kind: 'payment', on: ago(20), text: '₹39,000 received' }] })
    ]
  }
}

const VIEWS = { all: 'All invoices', call: 'Follow up today', promised: 'Promised', waiting: 'Not due yet', paid: 'Paid' }
const SORTS = { urgent: 'Most urgent', amount: 'Largest amount', due: 'Oldest due date', name: 'Customer name' }

export function Baaki() {
  const [data, setData, reset] = useStore('demo-baaki', seed)
  const [toast, say] = useToast()
  const [view, setView] = useState('all')
  const [sort, setSort] = useState('urgent')
  const [find, setFind] = useState('')
  const [picked, setPicked] = useState(null)
  const [open, setOpen] = useState(false)
  const [dialog, setDialog] = useState(null)
  const now = today()

  const shown = useMemo(() => {
    if (!data) return []
    const q = find.trim().toLowerCase()
    const by = {
      urgent: (a, b) => urgency(b, now) - urgency(a, now) || (outstanding(a) === 0) - (outstanding(b) === 0) || dueDate(a).localeCompare(dueDate(b)),
      amount: (a, b) => outstanding(b) - outstanding(a), due: (a, b) => dueDate(a).localeCompare(dueDate(b)), name: (a, b) => a.customer.localeCompare(b.customer)
    }
    return data.invoices
      .filter((i) => (view === 'all' ? true : view === 'call' ? needsCall(i, now) : status(i, now) === view))
      .filter((i) => !q || `${i.customer} ${i.number} ${i.contact}`.toLowerCase().includes(q))
      .sort(by[sort])
  }, [data, view, sort, find, now])

  if (!data) return <main className="app baaki"><DemoBar /><p className="loading">Opening the ledger…</p></main>

  const invoice = data.invoices.find((i) => i.id === picked) ?? shown[0]
  const buckets = aging(data.invoices, now)
  const total = buckets.reduce((s, b) => s + b.total, 0)
  const customers = new Set(data.invoices.filter((i) => outstanding(i) > 0).map((i) => i.customer)).size
  const calls = data.invoices.filter((i) => needsCall(i, now)).length
  const update = (id, change) => setData((d) => ({ ...d, invoices: d.invoices.map((i) => (i.id === id ? change(i) : i)) }))

  const exportCsv = () => {
    download('baaki-invoices.csv', toCsv([['Invoice', 'Customer', 'Accepted on', 'Due on', 'Amount', 'Received', 'Outstanding', 'Days late', 'Interest to date', 'Status'], ...shown.map((i) => [i.number, i.customer, i.accepted, dueDate(i), i.amount, paidSoFar(i), outstanding(i), daysLate(i, now), interest(i, data.bankRate, now).total, STATUS[status(i, now)]])]))
    say(`${plural(shown.length, 'invoice')} exported`)
  }

  return (
    <main className="app baaki">
      <DemoBar onReset={() => { reset(); setPicked(null); setView('all'); setFind(''); say('Sample data is back') }} />
      <header className="cloth">
        <div className="cloth-top">
          <h1 className="wordmark">बाकी<span>Baaki</span></h1>
          <div className="row">
            <button type="button" className="btn quiet" onClick={() => setDialog('settings')}>Interest at {data.bankRate * 3}%</button>
            <button type="button" className="btn" onClick={() => setDialog('add')}><Plus /> Add invoice</button>
          </div>
        </div>
        <p className="sum num">{total ? `${rupees(total)} is still to come from ${plural(customers, 'customer')}.` : 'Everyone has paid.'}</p>
        <div className="age" aria-hidden="true">{buckets.map((b, i) => b.total > 0 && <i key={b.name} style={{ flex: b.total, background: SHADES[i] }} />)}</div>
        <ul className="age-key num">{buckets.map((b, i) => <li key={b.name}><i style={{ background: SHADES[i] }} />{b.name}<b>{rupees(b.total)}</b></li>)}</ul>
      </header>

      <div className="desk">
        <section aria-label="Invoices">
          <div className="tools">
            <input className="bare" type="search" aria-label="Search invoices" placeholder="Customer or invoice number" value={find} onChange={(e) => setFind(e.target.value)} />
            <select className="bare" aria-label="Show" value={view} onChange={(e) => setView(e.target.value)}>{Object.entries(VIEWS).map(([k, v]) => <option key={k} value={k}>{v}{k === 'call' ? ` (${calls})` : ''}</option>)}</select>
            <select className="bare" aria-label="Sort by" value={sort} onChange={(e) => setSort(e.target.value)}>{Object.entries(SORTS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select>
            <button type="button" className="btn quiet" onClick={exportCsv} disabled={!shown.length}><Download /> Export</button>
          </div>
          <div className="ledger num">
            {shown.map((i) => {
              const s = status(i, now)
              const late = daysLate(i, now)
              return (
                <button type="button" key={i.id} className="entry" aria-pressed={invoice?.id === i.id} onClick={() => { setPicked(i.id); setOpen(true) }}>
                  <span className="who"><strong>{i.customer}</strong><br /><span className="dim">{i.number}</span></span>
                  <span className="right dim">Due {showDate(dueDate(i))}</span>
                  <span className={`state ${s}`}>{s === 'late' ? `${plural(late, 'day')} late` : STATUS[s]}</span>
                  <span className="money">{rupees(s === 'paid' ? i.amount : outstanding(i))}</span>
                </button>
              )
            })}
            {!shown.length && <p className="empty">{find ? 'No invoice matches that search.' : view === 'call' ? 'Nobody to follow up with today.' : 'No invoices here.'}</p>}
          </div>
        </section>
        {invoice && <Slip key={invoice.id} invoice={invoice} data={data} now={now} open={open} onClose={() => setOpen(false)} update={update} say={say} onStatement={() => setDialog('statement')} onDelete={() => { setData((d) => ({ ...d, invoices: d.invoices.filter((x) => x.id !== invoice.id) })); setPicked(null); setOpen(false); say(`${invoice.number} deleted`) }} />}
      </div>

      {dialog === 'add' && <AddInvoice data={data} now={now} onClose={() => setDialog(null)} onAdd={(inv) => { setData((d) => ({ ...d, invoices: [...d.invoices, inv] })); setPicked(inv.id); setView('all'); setFind(''); setDialog(null); say(`${inv.number} added`) }} />}
      {dialog === 'settings' && <Settings data={data} onClose={() => setDialog(null)} onSave={(s) => { setData((d) => ({ ...d, ...s })); setDialog(null); say('Saved') }} />}
      {dialog === 'statement' && invoice && <Statement invoice={invoice} data={data} now={now} onClose={() => setDialog(null)} />}
      {toast}
    </main>
  )
}

function Slip({ invoice, data, now, open, onClose, update, say, onStatement, onDelete }) {
  const s = status(invoice, now)
  const late = daysLate(invoice, now)
  const owed = interest(invoice, data.bankRate, now)
  const left = outstanding(invoice)
  const [tone, setTone] = useState(toneFor(invoice, now))
  const [language, setLanguage] = useState('english')
  const written = message(invoice, { tone, language, business: data.business, bankRate: data.bankRate, asOf: now })
  const [text, setText] = useState(written)
  const [pay, setPay] = useState('')
  const [paidOn, setPaidOn] = useState(now)
  const [promise, setPromise] = useState('')
  const [error, setError] = useState('')
  const [sure, setSure] = useState(false)
  const close = useRef(null)
  useEffect(() => setText(written), [written])
  useEffect(() => {
    if (!open || !matchMedia('(max-width: 999px)').matches) return
    close.current?.focus()
    const esc = (e) => e.key === 'Escape' && !document.querySelector('dialog[open]') && onClose()
    addEventListener('keydown', esc)
    return () => removeEventListener('keydown', esc)
  }, [open, onClose])

  const log = (i, kind, textLine, on = now) => [...i.log, { kind, on, text: textLine }]
  const addPayment = (e) => {
    e.preventDefault()
    const amount = Math.round(Number(pay) * 100) / 100
    if (!(amount > 0)) return setError('Enter the amount you received.')
    if (amount > left) return setError(`Only ${rupees(left)} is outstanding on this invoice.`)
    if (paidOn > now || paidOn < invoice.accepted) return setError('Choose a date between the delivery date and today.')
    update(invoice.id, (i) => ({ ...i, promise: amount >= left ? null : i.promise, payments: [...i.payments, { on: paidOn, amount }], log: log(i, 'payment', `${rupees(amount)} received`, paidOn) }))
    setPay(''); setError(''); say(`${rupees(amount)} recorded`)
  }
  const sent = () => { update(invoice.id, (i) => ({ ...i, log: log(i, 'reminder', `${TONES[tone]} reminder sent`) })); say('Added to the history') }

  return (
    <aside className={open ? 'slip open' : 'slip'} aria-label={`${invoice.customer}, ${invoice.number}`}>
      <div className="slip-head">
        <div><h2>{invoice.customer}</h2><p className="dim">{invoice.number}, contact {invoice.contact}</p></div>
        <button type="button" ref={close} className="close" aria-label="Close" onClick={onClose}><X className="icon" /></button>
      </div>
      <dl className="facts num">
        <div><dt>{s === 'paid' ? 'Invoice amount' : 'Outstanding'}</dt><dd>{rupees(s === 'paid' ? invoice.amount : left)}</dd></div>
        <div><dt>Interest to date</dt><dd>{rupees(owed.total)}</dd></div>
        <div><dt>Due date</dt><dd>{showDate(dueDate(invoice))}</dd></div>
        <div><dt>Status</dt><dd className={`state ${s}`}>{late > 0 && s === 'late' ? `${plural(late, 'day')} late` : s === 'promised' ? `By ${showDate(invoice.promise)}` : STATUS[s]}</dd></div>
      </dl>
      <p className="note">{invoice.terms == null ? 'No written credit terms, so payment was due 15 days after delivery.' : invoice.terms > MAX_TERMS ? `The agreed ${invoice.terms} days counts as ${MAX_TERMS}, the most the law allows.` : `Agreed credit of ${plural(invoice.terms, 'day')} from delivery.`}</p>
      <div className="row" style={{ marginTop: '0.8rem' }}><button type="button" className="btn quiet" onClick={onStatement}><FileText /> Interest statement</button></div>

      {left > 0 && <>
        <section>
          <h3>Send a reminder</h3>
          <div className="stack">
            <div className="row">
              <Choice label="Tone" options={TONES} value={tone} onChange={setTone} />
              <Choice label="Language" options={{ english: 'English', hinglish: 'Hinglish' }} value={language} onChange={setLanguage} />
            </div>
            <label className="field">Message<textarea rows={7} value={text} onChange={(e) => setText(e.target.value)} /></label>
            <div className="row">
              <button type="button" className="btn" onClick={async () => say((await copyText(text)) ? 'Message copied' : 'Copying is blocked here. Select the text and copy it.')}><Copy /> Copy</button>
              <a className="btn quiet" href={`https://wa.me/?text=${encodeURIComponent(text)}`} target="_blank" rel="noreferrer"><MessageCircle /> WhatsApp</a>
              <a className="btn quiet" href={`mailto:?subject=${encodeURIComponent(`Payment for invoice ${invoice.number}`)}&body=${encodeURIComponent(text)}`}><Mail /> Email</a>
              <button type="button" className="link" onClick={sent}>Mark as sent</button>
            </div>
          </div>
        </section>
        <section>
          <h3>Record a payment</h3>
          <form className="stack" onSubmit={addPayment} noValidate>
            <div className="row end">
              <label className="field grow">Amount received<input inputMode="decimal" value={pay} placeholder={String(left)} onChange={(e) => setPay(e.target.value.replace(/[^\d.]/g, ''))} /></label>
              <label className="field grow">Received on<input type="date" value={paidOn} max={now} min={invoice.accepted} onChange={(e) => setPaidOn(e.target.value)} /></label>
              <button className="btn">Record payment</button>
            </div>
            {error && <p className="error" role="alert">{error}</p>}
          </form>
        </section>
        <section>
          <h3>They gave a date</h3>
          <form className="row end" onSubmit={(e) => { e.preventDefault(); if (promise < now) return say('Choose today or a later date.'); update(invoice.id, (i) => ({ ...i, promise, log: log(i, 'promise', `Promised to pay by ${showDate(promise)}`) })); setPromise(''); say('Promise saved') }}>
            <label className="field grow">Promised payment date<input type="date" required min={now} value={promise} onChange={(e) => setPromise(e.target.value)} /></label>
            <button className="btn quiet">Save promise</button>
          </form>
        </section>
      </>}
      <section>
        <h3>History</h3>
        <ul className="history num">
          {[{ on: invoice.accepted, text: `Goods accepted, ${rupees(invoice.amount)}` }, ...invoice.log].sort((a, b) => b.on.localeCompare(a.on)).map((e, k) => <li key={k}><span className="dim">{showDate(e.on)}</span>{e.text}</li>)}
        </ul>
        <button type="button" className="link" onBlur={() => setSure(false)} onClick={() => (sure ? onDelete() : setSure(true))}>{sure ? 'Press again to delete this invoice' : 'Delete invoice'}</button>
      </section>
    </aside>
  )
}

function AddInvoice({ data, now, onClose, onAdd }) {
  const next = Math.max(1040, ...data.invoices.map((i) => Number(i.number.match(/(\d+)$/)?.[1]) || 0)) + 1
  const [f, setF] = useState({ customer: '', contact: '', number: `SP-${next}`, amount: '', accepted: now, terms: '30' })
  const [error, setError] = useState('')
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const save = (e) => {
    e.preventDefault()
    const amount = Number(f.amount)
    if (!f.customer.trim()) return setError('Enter the customer name.')
    if (!f.number.trim() || data.invoices.some((i) => i.number.toLowerCase() === f.number.trim().toLowerCase())) return setError('Enter an invoice number you have not used before.')
    if (!(amount > 0)) return setError('Enter the invoice amount.')
    if (!f.accepted || f.accepted > now) return setError('The delivery date cannot be in the future.')
    onAdd({ id: Math.max(0, ...data.invoices.map((i) => i.id)) + 1, customer: f.customer.trim(), contact: f.contact.trim() || f.customer.trim(), number: f.number.trim(), amount, accepted: f.accepted, terms: f.terms === '' ? null : Number(f.terms), payments: [], log: [], promise: null })
  }
  return (
    <Dialog title="Add invoice" onClose={onClose}>
      <form className="stack" onSubmit={save} noValidate>
        <div className="form-grid">
          <label className="field">Customer<input autoFocus value={f.customer} onChange={set('customer')} /></label>
          <label className="field">Contact person<input value={f.contact} onChange={set('contact')} /></label>
          <label className="field">Invoice number<input value={f.number} onChange={set('number')} /></label>
          <label className="field">Amount in rupees<input inputMode="decimal" value={f.amount} onChange={(e) => setF({ ...f, amount: e.target.value.replace(/[^\d.]/g, '') })} /></label>
          <label className="field">Goods accepted on<input type="date" max={now} value={f.accepted} onChange={set('accepted')} /></label>
          <label className="field">Written credit terms<select value={f.terms} onChange={set('terms')}><option value="">None in writing</option>{[7, 15, 30, 45, 60, 90].map((n) => <option key={n} value={n}>{n} days</option>)}</select></label>
        </div>
        {error && <p className="error" role="alert">{error}</p>}
        <div><button className="btn">Add invoice</button></div>
      </form>
    </Dialog>
  )
}

function Settings({ data, onClose, onSave }) {
  const [rate, setRate] = useState(String(data.bankRate))
  const [business, setBusiness] = useState(data.business)
  const ok = Number(rate) > 0 && Number(rate) < 30 && business.trim()
  return (
    <Dialog title="Interest and business name" onClose={onClose}>
      <form className="stack" onSubmit={(e) => { e.preventDefault(); if (ok) onSave({ bankRate: Number(rate), business: business.trim() }) }}>
        <label className="field">Your business name<input value={business} onChange={(e) => setBusiness(e.target.value)} /></label>
        <label className="field">RBI bank rate, percent<input inputMode="decimal" value={rate} onChange={(e) => setRate(e.target.value.replace(/[^\d.]/g, ''))} /><small>6.25% from 4 December 2026. Interest is charged at three times this rate, so {ok ? `${Number(rate) * 3}%` : 'enter a valid rate'} a year.</small></label>
        <p className="note">One rate is used for the whole period. For a legal claim, check the rate for each month and confirm that your business is covered.</p>
        <div><button className="btn" disabled={!ok}>Save</button></div>
      </form>
    </Dialog>
  )
}

function Statement({ invoice, data, now, onClose }) {
  const owed = interest(invoice, data.bankRate, now)
  return (
    <Dialog title="Interest statement" onClose={onClose}>
      <div className="paper num">
        <h2>{data.business}</h2>
        <p>Interest statement for {invoice.customer}, invoice {invoice.number}, as of {showDate(now)}</p>
        <dl className="facts">
          <div><dt>Invoice amount</dt><dd>{rupees(invoice.amount)}</dd></div>
          <div><dt>Received</dt><dd>{rupees(paidSoFar(invoice))}</dd></div>
          <div><dt>Goods accepted</dt><dd>{showDate(invoice.accepted)}</dd></div>
          <div><dt>Payment due</dt><dd>{showDate(dueDate(invoice))}</dd></div>
        </dl>
        {owed.rows.length ? (
          <table className="math">
            <thead><tr><th>Period</th><th>Days</th><th>Charged on</th><th>Interest</th></tr></thead>
            <tbody>{owed.rows.map((r) => <tr key={r.from}><td>{showDate(r.from)} to {showDate(r.to)}</td><td>{r.days}</td><td>{rupees(r.base)}</td><td>{rupees(r.interest)}</td></tr>)}</tbody>
          </table>
        ) : <p>No interest is due yet.</p>}
        <dl className="facts">
          <div><dt>Interest</dt><dd>{rupees(owed.total)}</dd></div>
          <div><dt>Total payable</dt><dd>{rupees(outstanding(invoice) + owed.total)}</dd></div>
        </dl>
        <p className="note">Compound interest, added monthly, at {data.bankRate * 3}% a year, which is three times the RBI bank rate of {data.bankRate}% (MSMED Act 2006, section 16). Payments are taken off the invoice amount first.</p>
      </div>
      <div className="row no-print" style={{ marginTop: '1rem' }}><button type="button" className="btn" onClick={() => print()}>Print or save as PDF</button></div>
    </Dialog>
  )
}
