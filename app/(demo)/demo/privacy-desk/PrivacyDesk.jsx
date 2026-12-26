'use client'
import { useEffect, useState } from 'react'
import { Check, Download } from 'lucide-react'
import { DemoBar, Dialog, showBelow, useStore, useToast } from '../../../demo-kit/kit'
import { addDays, plural, showDate, showTime, today } from '../../../demo-kit/dates'
import { download, toCsv } from '../../../demo-kit/csv'
import { BREACH_STEPS, breachLeft, clock, completeStep, daysLeft, FIELDS, GRIEVANCE_CAP, nextStep, PURPOSES, requestDue, setConsent, TYPES } from '../../../demo-kit/privacy'

function seed() {
  const t = today()
  const now = Date.now()
  const day = 864e5
  const person = (id, name, city, phone, on, erased) => ({
    id, name, email: `${name.split(' ')[0].toLowerCase()}@example.com`, phone, city, erased: !!erased,
    consent: Object.fromEntries(Object.keys(PURPOSES).map((k, i) => [k, !!on[i]])),
    history: Object.keys(PURPOSES).flatMap((k, i) => (on[i] ? [{ at: now - (90 - i) * day, purpose: k, on: true, who: 'Customer', notice: 'v2' }] : []))
  })
  const req = (id, p, type, ago, note, done = {}) => ({ id, person: p, type, received: addDays(t, -ago), note, done })
  return {
    settings: { target: 30, grievance: 45, notice: 'v3' },
    people: [
      person('C101', 'Ananya Rao', 'Mysuru', '90000 00101', [1, 1, 0, 1]), person('C102', 'Kabir Malik', 'Lucknow', '90000 00102', [1, 1, 1, 0]),
      person('C103', 'Divya Menon', 'Kochi', '90000 00103', [1, 0, 1, 0]), person('C104', 'Arjun Bose', 'Kolkata', '90000 00104', [1, 1, 0, 0]),
      person('C105', 'Sana Sheikh', 'Pune', '90000 00105', [1, 0, 0, 1]), person('C106', 'Rohit Yadav', 'Jaipur', '90000 00106', [1, 1, 1, 1]),
      person('C107', 'Mary Dkhar', 'Shillong', '90000 00107', [1, 0, 0, 0])
    ],
    requests: [
      req('R-214', 'C102', 'erase', 27, 'I closed my account in August. Please delete my details.', { verify: now - 20 * day }),
      req('R-215', 'C105', 'access', 32, 'What information do you hold about me?', { verify: now - 25 * day }),
      req('R-217', 'C101', 'grievance', 22, 'I said no to WhatsApp offers but I still got two last week.', { ack: now - 21 * day }),
      req('R-218', 'C104', 'correct', 14, 'I moved. My city should be Siliguri.'),
      req('R-219', 'C106', 'erase', 6, 'Please remove my data from your marketing lists and systems.'),
      req('R-220', 'C103', 'access', 1, 'Please send me a copy of my data.')
    ],
    breaches: [{ id: 'B-3', title: 'Order export sent to the wrong courier', aware: now - 41 * 36e5, affected: 312, data: 'Names, phone numbers and delivery addresses', done: { board: now - 38 * 36e5 } }],
    log: [
      { at: now - 38 * 36e5, who: 'You', what: 'Told the Data Protection Board what is known so far: breach B-3' },
      { at: now - 20 * day, who: 'You', what: 'Confirm who is asking: request R-214' },
      { at: now - 21 * day, who: 'You', what: 'Tell them you received it: request R-217' }
    ]
  }
}

const late = (n) => (n < 0 ? `${plural(-n, 'day')} late` : n === 0 ? 'Due today' : `${plural(n, 'day')} left`)

export function PrivacyDesk() {
  const [data, setData, reset] = useStore('demo-privacy', seed)
  const [toast, say] = useToast()
  const [view, setView] = useState('requests')
  const [settings, setSettings] = useState(false)
  if (!data) return <main className="app privacy"><DemoBar /><p className="loading">Opening the desk…</p></main>
  const open = data.requests.filter((r) => !r.closed)
  const live = data.breaches.filter((b) => BREACH_STEPS.some(([k]) => !b.done[k]))
  const views = { requests: `Requests (${open.length})`, consent: 'Consent', breaches: `Breaches (${live.length})`, customer: 'Customer page', log: 'Activity' }
  const props = { data, setData, say, setView }
  return (
    <main className="app privacy">
      <DemoBar onReset={() => { reset(); setView('requests'); say('Sample data is back') }} />
      <header className="p-head">
        <div className="p-top"><h1>Privacy Desk</h1><button type="button" className="link" onClick={() => setSettings(true)}>Deadlines and notice</button></div>
        <nav className="p-nav" aria-label="Privacy Desk">{Object.entries(views).map(([k, name]) => <button key={k} type="button" aria-current={view === k ? 'page' : undefined} onClick={() => setView(k)}>{name}</button>)}</nav>
      </header>
      <div className="p-main">
        {view === 'requests' && <Requests {...props} open={open} />}
        {view === 'consent' && <Consent {...props} />}
        {view === 'breaches' && <Breaches {...props} />}
        {view === 'customer' && <Customer {...props} />}
        {view === 'log' && <Activity {...props} />}
      </div>
      {settings && <Settings data={data} onClose={() => setSettings(false)} onSave={(s) => { setData((d) => ({ ...d, settings: s })); setSettings(false); say('Saved') }} />}
      {toast}
    </main>
  )
}

const SPAN = 45 // days shown on the line, starting a little before today
const BEFORE = 6
function Requests({ data, setData, say, open }) {
  const now = today()
  const [picked, setPicked] = useState(null)
  const [closed, setClosed] = useState(false)
  const rows = open.map((r) => ({ ...r, left: daysLeft(r, data.settings, now) })).sort((a, b) => a.left - b.left)
  const finished = data.requests.filter((r) => r.closed)
  const current = data.requests.find((r) => r.id === picked) ?? rows[0]
  const at = (d) => ((Math.min(SPAN - BEFORE, Math.max(-BEFORE, d)) + BEFORE) / SPAN) * 100
  const overdue = rows.filter((r) => r.left < 0).length
  const soon = rows.filter((r) => r.left >= 0 && r.left <= 7).length
  const names = (r) => data.people.find((p) => p.id === r.person)?.name
  const list = closed ? finished : rows
  const pick = (id) => { setPicked(id); showBelow('#request', 959) }
  return (
    <>
      <h2>{!rows.length ? 'Every request has been answered.' : overdue ? `${plural(overdue, 'request is', 'requests are')} past the deadline.` : soon ? `${plural(soon, 'request is', 'requests are')} due this week.` : 'Nothing is due this week.'}</h2>
      {rows.length > 0 && (
        <div className="line">
          <i className="soon" style={{ width: `${at(7)}%` }} /><i className="past" style={{ width: `${at(0)}%` }} /><i className="axis" />
          <span className="tick" style={{ left: `${at(0)}%` }}>Today</span>
          {[7, 14, 21, 28, 35].map((d) => <span key={d} className="tick" style={{ left: `${at(d)}%` }}>{d}{d === 7 ? " days" : ""}</span>)}
          {rows.map((r, i) => { const top = 0.6 + (i % 3) * 1.85; return <button type="button" key={r.id} className={r.left < 0 ? 'pin over' : 'pin'} aria-pressed={current?.id === r.id} aria-label={`${r.id}, ${TYPES[r.type].name}, ${late(r.left)}`} style={{ left: `clamp(1.8rem, ${at(r.left)}%, calc(100% - 1.8rem))`, top: `${top}rem`, '--drop': `${9.4 - 2 - top - 2.1}rem` }} onClick={() => pick(r.id)}>{r.id.slice(2)}</button> })}
        </div>
      )}
      <div className="split" style={rows.length ? undefined : { marginTop: '1.4rem' }}>
        <section className="box" aria-label="Request list">
          <div className="row" style={{ justifyContent: 'space-between', marginBottom: '0.6rem' }}><h3>{closed ? 'Answered' : 'Open requests'}</h3><button type="button" className="link" onClick={() => setClosed(!closed)}>{closed ? 'Show open' : `Show answered (${finished.length})`}</button></div>
          {list.map((r) => (
            <button type="button" key={r.id} className="req" aria-pressed={current?.id === r.id} onClick={() => pick(r.id)}>
              <span><strong>{TYPES[r.type].name}</strong><br /><span className="dim">{r.id}, {names(r)}</span></span>
              <span className={r.left < 0 ? 'left-days over' : 'left-days'}>{r.closed ? 'Answered' : late(r.left)}</span>
            </button>
          ))}
          {!list.length && <p className="empty">{closed ? 'Requests you finish will be listed here.' : 'New requests from the customer page appear here.'}</p>}
        </section>
        {current && <Request key={current.id} request={current} data={data} setData={setData} say={say} now={now} />}
      </div>
    </>
  )
}

function Request({ request: r, data, setData, say, now }) {
  const person = data.people.find((p) => p.id === r.person)
  const step = nextStep(r)
  const left = daysLeft(r, data.settings, now)
  const [field, setField] = useState('city')
  const [value, setValue] = useState('')
  const [kept, setKept] = useState('Invoices, because tax law requires them')
  const finish = (extra) => { const at = Date.now(); setData((d) => completeStep(d, r.id, step, { now: at, ...extra })); say(TYPES[r.type].steps.at(-1)[0] === step ? `${r.id} is finished` : 'Step done') }
  const action = {
    verify: ['They are who they say', 'Compare the email or phone number on the request with the record below.'],
    reply: ['Reply sent'], ack: ['Told them'], look: ['I know what happened', 'Check the consent history for this customer, then write down the cause.'],
    collect: ['Download their data', 'Creates a file with the record and the full consent history.'],
    keep: ['Continue', 'Some records must stay, such as invoices for tax. Write what you are keeping and why.'],
    erase: ['Delete personal data', 'This clears the name, contact details and consents. It cannot be undone.'],
    fix: ['Change the record']
  }[step]
  const collect = () => {
    download(`${person.id}-data.json`, JSON.stringify({ customer: { id: person.id, name: person.name, email: person.email, phone: person.phone, city: person.city }, consent: Object.fromEntries(Object.entries(PURPOSES).map(([k, n]) => [n, person.consent[k]])), consentHistory: person.history.map((h) => ({ on: new Date(h.at).toISOString(), purpose: PURPOSES[h.purpose], allowed: h.on, by: h.who, notice: h.notice })) }, null, 2), 'application/json')
    finish()
  }
  return (
    <section className="box" id="request" aria-label={`Request ${r.id}`}>
      <div className="row" style={{ justifyContent: 'space-between' }}><h3>{TYPES[r.type].name}, {r.id}</h3><span className={!r.closed && left < 0 ? 'left-days over' : 'left-days'}>{r.closed ? `Answered ${showTime(r.closed)}` : late(left)}</span></div>
      <p className="dim">Received {showDate(r.received)}. Answer by {showDate(requestDue(r, data.settings))}{r.type === 'grievance' ? '.' : ', your own target.'}</p>
      {r.note && <p className="said">{r.note}</p>}
      <dl className="held">{person.erased ? <><dt>Customer</dt><dd>{person.id}, personal data deleted</dd></> : Object.entries(FIELDS).map(([k, n]) => <div key={k} style={{ display: 'contents' }}><dt>{n}</dt><dd>{person[k]}</dd></div>)}{r.kept && <><dt>Kept</dt><dd>{r.kept}</dd></>}</dl>
      <ol className="steps">
        {TYPES[r.type].steps.map(([id, name]) => (
          <li key={id} className={r.done[id] ? 'done' : id === step ? 'now' : 'later'}>
            <span className="dot">{r.done[id] && <Check className="icon" aria-label="Done" />}</span>
            <div>
              <strong>{name}</strong>
              {r.done[id] && <span className="dim">{showTime(r.done[id])}</span>}
              {id === step && (
                <form className="do" onSubmit={(e) => { e.preventDefault(); if (step === 'collect') return collect(); if (step === 'fix' && !value.trim()) return say('Enter the correct value first.'); finish({ field, value, kept }) }}>
                  {action[1] && <p className="dim">{action[1]}</p>}
                  {step === 'fix' && <div className="row" style={{ width: '100%' }}><label className="field grow">What to change<select value={field} onChange={(e) => setField(e.target.value)}>{Object.entries(FIELDS).map(([k, n]) => <option key={k} value={k}>{n}</option>)}</select></label><label className="field grow">Correct value<input value={value} onChange={(e) => setValue(e.target.value)} /></label></div>}
                  {step === 'keep' && <label className="field">What you are keeping<input value={kept} onChange={(e) => setKept(e.target.value)} /><small>Leave empty if you are keeping nothing.</small></label>}
                  <button className="btn">{action[0]}</button>
                </form>
              )}
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}

function Consent({ data }) {
  const [who, setWho] = useState(null)
  const person = data.people.find((p) => p.id === who)
  const active = data.people.filter((p) => !p.erased)
  return (
    <>
      <h2>Who allowed what</h2>
      <p className="dim">Check this before sending a campaign. A customer who has not allowed a purpose must not be contacted for it.</p>
      <div className="scroll">
        <table className="grid-table">
          <thead><tr><th>Customer</th>{Object.values(PURPOSES).map((n) => <th key={n}>{n}</th>)}<th>History</th></tr></thead>
          <tbody>
            {data.people.map((p) => <tr key={p.id}><td>{p.name}<br /><span className="dim">{p.id}</span></td>{Object.keys(PURPOSES).map((k) => <td key={k}>{p.consent[k] ? <span className="yes">Allowed</span> : <span className="dim">No</span>}</td>)}<td><button type="button" className="link" onClick={() => setWho(p.id)} aria-label={`History for ${p.name}`}>View</button></td></tr>)}
            <tr><td><strong>Can be contacted</strong></td>{Object.keys(PURPOSES).map((k) => <td key={k} className="num"><strong>{active.filter((p) => p.consent[k]).length} of {active.length}</strong></td>)}<td /></tr>
          </tbody>
        </table>
      </div>
      {person && <Dialog title={`Consent history, ${person.name}`} onClose={() => setWho(null)}><ul className="trail">{person.history.map((h, i) => <li key={i}><span className="dim">{showTime(h.at)}</span><strong>{h.on ? 'Allowed' : 'Withdrew'}</strong><span>{PURPOSES[h.purpose]}, privacy notice {h.notice}</span></li>)}{!person.history.length && <li>No choices recorded.</li>}</ul></Dialog>}
    </>
  )
}

function Breaches({ data, setData, say }) {
  const [now, setNow] = useState(Date.now())
  const [adding, setAdding] = useState(false)
  const [f, setF] = useState({ title: '', affected: '', data: '' })
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 15000); return () => clearInterval(t) }, [])
  const tick = (b, [k, name]) => { const at = Date.now(); setData((d) => ({ ...d, breaches: d.breaches.map((x) => (x.id === b.id ? { ...x, done: { ...x.done, [k]: at } } : x)), log: [{ at, who: 'You', what: `${name}: breach ${b.id}` }, ...d.log] })); say('Recorded') }
  const add = (e) => {
    e.preventDefault()
    if (!f.title.trim()) return say('Describe what happened first.')
    const at = Date.now()
    const id = `B-${Math.max(0, ...data.breaches.map((b) => +b.id.slice(2))) + 1}`
    setData((d) => ({ ...d, breaches: [{ id, title: f.title.trim(), aware: at, affected: Number(f.affected) || 0, data: f.data.trim() || 'Not known yet', done: {} }, ...d.breaches], log: [{ at, who: 'You', what: `Reported breach ${id}` }, ...d.log] }))
    setNow(at); setAdding(false); setF({ title: '', affected: '', data: '' }); say('The 72-hour clock has started')
  }
  return (
    <>
      <h2>Breach reports</h2>
      <p className="dim">Tell the Board and the affected customers without delay. The detailed report to the Board is due within 72 hours of finding out.</p>
      <div className="row" style={{ margin: '1rem 0' }}><button type="button" className="btn" onClick={() => setAdding(true)}>Report a breach</button></div>
      <div className="stack">
        {data.breaches.map((b) => {
          const left = breachLeft(b, now)
          return (
            <article className="box" key={b.id}>
              <h3>{b.title}</h3>
              <p className={!b.done.report && left < 0 ? 'big-clock num over' : 'big-clock num'}>{b.done.report ? 'Report sent' : left < 0 ? `${clock(left)} late` : `${clock(left)} left`}</p>
              <p className="dim">{b.id}, found {showTime(b.aware)}. {b.affected ? `${plural(b.affected, 'customer')} affected` : 'Number affected not known yet'}. {b.data}.</p>
              <ol className="steps">{BREACH_STEPS.map((s) => <li key={s[0]} className={b.done[s[0]] ? 'done' : 'now'}><span className="dot">{b.done[s[0]] && <Check className="icon" aria-label="Done" />}</span><div className="row"><strong className="grow" style={{ flexBasis: '14rem' }}>{s[1]}</strong>{b.done[s[0]] ? <span className="dim">{showTime(b.done[s[0]])}</span> : <button type="button" className="btn quiet" onClick={() => tick(b, s)}>Mark as done</button>}</div></li>)}</ol>
            </article>
          )
        })}
      </div>
      {adding && <Dialog title="Report a breach" onClose={() => setAdding(false)}><form className="stack" onSubmit={add} noValidate>
        <label className="field">What happened<input autoFocus value={f.title} onChange={(e) => setF({ ...f, title: e.target.value })} /></label>
        <label className="field">Customers affected, if known<input inputMode="numeric" value={f.affected} onChange={(e) => setF({ ...f, affected: e.target.value.replace(/\D/g, '') })} /></label>
        <label className="field">What data was involved<input value={f.data} onChange={(e) => setF({ ...f, data: e.target.value })} /></label>
        <div><button className="btn">Start the clock</button></div></form></Dialog>}
    </>
  )
}

function Customer({ data, setData, say, setView }) {
  const active = data.people.filter((p) => !p.erased)
  const [id, setId] = useState(active[0]?.id)
  const [type, setType] = useState('access')
  const [note, setNote] = useState('')
  const person = active.find((p) => p.id === id) ?? active[0]
  if (!person) return <p className="empty">Every sample customer has been deleted. Reset the sample data to start again.</p>
  const send = (e) => {
    e.preventDefault()
    const at = Date.now()
    const rid = `R-${Math.max(...data.requests.map((r) => +r.id.slice(2)), 213) + 1}`
    setData((d) => ({ ...d, requests: [...d.requests, { id: rid, person: person.id, type, received: today(), note: note.trim(), done: {} }], log: [{ at, who: 'Customer', what: `Sent request ${rid}: ${TYPES[type].name}` }, ...d.log] }))
    setNote(''); say(`Request ${rid} sent`); setView('requests')
  }
  return (
    <>
      <h2>What your customer sees</h2>
      <p className="dim">Changes made here reach the desk straight away.</p>
      <label className="field" style={{ margin: '1rem 0', maxWidth: '18rem' }}>Signed in as<select value={person.id} onChange={(e) => setId(e.target.value)}>{active.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</select></label>
      <div className="split">
        <section className="box"><h3>Your choices</h3><p className="dim">Turn anything off at any time.</p>
          {Object.entries(PURPOSES).map(([k, n]) => <label key={k} className="switch"><span>{n}</span><input type="checkbox" role="switch" checked={person.consent[k]} onChange={(e) => { const on = e.target.checked; const now = Date.now(); setData((d) => setConsent(d, person.id, k, on, { now, who: 'Customer' })); say(on ? `${n} turned on` : `${n} turned off`) }} /></label>)}
        </section>
        <section className="box"><h3>Ask about your data</h3>
          <form className="stack" style={{ marginTop: '0.8rem' }} onSubmit={send}>
            <label className="field">What do you want?<select value={type} onChange={(e) => setType(e.target.value)}>{Object.entries(TYPES).map(([k, t]) => <option key={k} value={k}>{t.name}</option>)}</select></label>
            <label className="field">Anything we should know?<textarea rows={4} value={note} onChange={(e) => setNote(e.target.value)} /></label>
            <p className="dim">We answer within {plural(type === 'grievance' ? Math.min(data.settings.grievance, GRIEVANCE_CAP) : data.settings.target, 'day')}.</p>
            <div><button className="btn">Send request</button></div>
          </form>
        </section>
      </div>
    </>
  )
}

function Activity({ data, say }) {
  return (
    <>
      <h2>Everything that was done, and when</h2>
      <p className="dim">Entries cannot be edited. Keep this record for at least a year.</p>
      <div className="row" style={{ margin: '1rem 0' }}><button type="button" className="btn quiet" onClick={() => { download('privacy-activity.csv', toCsv([['When', 'Who', 'What'], ...data.log.map((l) => [new Date(l.at).toISOString(), l.who, l.what])])); say('Activity exported') }}><Download /> Export</button></div>
      <ul className="box trail">{data.log.map((l, i) => <li key={i}><span className="dim">{showTime(l.at)}</span><strong>{l.who}</strong><span>{l.what}</span></li>)}</ul>
    </>
  )
}

function Settings({ data, onClose, onSave }) {
  const [s, setS] = useState({ ...data.settings, target: String(data.settings.target), grievance: String(data.settings.grievance) })
  const ok = +s.target >= 1 && +s.target <= 90 && +s.grievance >= 1 && +s.grievance <= GRIEVANCE_CAP && s.notice.trim()
  const digits = (k) => (e) => setS({ ...s, [k]: e.target.value.replace(/\D/g, '') })
  return (
    <Dialog title="Deadlines and notice" onClose={onClose}>
      <form className="stack" onSubmit={(e) => { e.preventDefault(); if (ok) onSave({ target: +s.target, grievance: +s.grievance, notice: s.notice.trim() }) }}>
        <label className="field">Days to answer a complaint<input inputMode="numeric" value={s.grievance} onChange={digits('grievance')} /><small>The DPDP rules allow at most {GRIEVANCE_CAP} days.</small></label>
        <label className="field">Days to answer other requests<input inputMode="numeric" value={s.target} onChange={digits('target')} /><small>The rules set no fixed number, so this is your own promise.</small></label>
        <label className="field">Current privacy notice version<input value={s.notice} onChange={(e) => setS({ ...s, notice: e.target.value })} /><small>Saved with every consent from now on.</small></label>
        <p className="dim">Most DPDP duties start on 13 May 2027. This demo organises the work. It is not legal advice.</p>
        <div><button className="btn" disabled={!ok}>Save</button></div>
      </form>
    </Dialog>
  )
}
