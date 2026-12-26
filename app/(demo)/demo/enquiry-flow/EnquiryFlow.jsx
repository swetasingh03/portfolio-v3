'use client'
import { Fragment, useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowUp, Bell, Check, MessageSquareText, Play, Reply, ShieldBan, Trash2, UserPlus, UsersRound, X } from 'lucide-react'
import { copyText, DemoBar, showBelow, useStore, useToast } from '../../../demo-kit/kit'
import { plural, rupees, showTime } from '../../../demo-kit/dates'
import { INTENT_NAMES, newStep, RULES, runFlow, runStep, STEP_TYPES, TEAM } from '../../../demo-kit/flow'

const LOOK = { read: [MessageSquareText, '#cfd6ff'], filter: [ShieldBan, '#ffd2c9'], route: [UsersRound, '#ffe2a3'], lead: [UserPlus, '#bfeed6'], reply: [Reply, '#d9e9ff'], remind: [Bell, '#f3d3f5'] }
const SAMPLES = [
  { title: 'Bulk order, Hinglish', text: 'Namaste, main Ravi Kumar. Mujhe office ke liye 40 chairs chahiye, budget 2.5 lakh hai. Kitna time lagega? Jaldi batana.\nravi@example.com' },
  { title: 'Damaged delivery', text: 'My table arrived broken and nobody answers the phone. I need a refund.\nRegards,\nNeha Shah\nneha@example.com' },
  { title: 'Showroom visit', text: 'Hello, this is Thomas. Can I book a visit to your showroom on Saturday? My number is 90000 00321.' },
  { title: 'No contact details', text: 'What is the price of the oak bookshelf?' },
  { title: 'Sales spam', text: 'We can rank your website on the first page of Google. Cheap backlinks, reply now!' }
]
const wait = (ms) => new Promise((r) => setTimeout(r, ms))

function seed() {
  const now = Date.now()
  const steps = ['read', 'filter', 'route', 'lead', 'reply', 'remind'].map((t, i) => newStep(t, i + 1))
  const base = { steps, runs: [], leads: [], replies: [], reminders: [], next: 100 }
  // Two earlier runs, produced by the same engine, so the other pages have something real in them.
  return [[SAMPLES[2], 26], [SAMPLES[1], 3]].reduce((d, [s, h]) => {
    const r = runFlow(steps, { text: s.text })
    return record(d, { text: s.text, ...r }, now - h * 36e5)
  }, base)
}

// Saves what a run produced. Pure, so the seed data and live runs go through the same code.
function record(d, run, at, replaces) {
  const id = replaces ?? d.next
  const out = run.data
  const finished = (type) => run.results.some((r) => r.type === type && r.status === 'done')
  let { leads, replies, reminders } = d
  if (finished('lead')) {
    const same = leads.find((l) => (out.email && l.email === out.email) || (out.phone && l.phone === out.phone))
    const lead = { name: out.name || same?.name || out.email || out.phone, email: out.email || same?.email || null, phone: out.phone || same?.phone || null, intent: out.intent, budget: out.budget ?? same?.budget ?? null, owner: out.owner || same?.owner || null, at }
    leads = same ? [{ ...same, ...lead, times: same.times + 1 }, ...leads.filter((l) => l !== same)] : [{ id, ...lead, times: 1 }, ...leads]
  }
  if (finished('reply')) replies = [{ id, to: out.email || out.phone, name: out.name, asked: run.text, text: out.reply, status: out.needsApproval ? 'waiting' : 'sent', at }, ...replies]
  if (finished('remind')) reminders = [{ id, owner: out.owner || 'Anyone', about: `${INTENT_NAMES[out.intent]} from ${out.name || out.email || out.phone || 'unknown sender'}`, due: at + out.remindHours * 36e5, done: false }, ...reminders]
  const entry = { id, at, text: run.text, results: run.results, status: run.status, data: out }
  return { ...d, leads, replies, reminders, next: Math.max(d.next, id) + 1, runs: [entry, ...d.runs.filter((r) => r.id !== id)].slice(0, 40) }
}

export function EnquiryFlow() {
  const [data, setData, reset] = useStore('demo-flow', seed)
  const [toast, say] = useToast()
  const [view, setView] = useState('build')
  if (!data) return <main className="app flow"><DemoBar /><p className="loading">Opening the workflow…</p></main>
  const waiting = data.replies.filter((r) => r.status === 'waiting').length
  const due = data.reminders.filter((r) => !r.done).length
  const views = { build: 'Workflow', replies: `Replies (${waiting})`, leads: `Leads (${data.leads.length})`, reminders: `Reminders (${due})`, runs: 'Run history' }
  return (
    <main className="app flow">
      <DemoBar onReset={() => { reset(); setView('build'); say('Sample data is back') }} />
      <header className="f-head"><h1>Enquiry Flow</h1><nav className="f-nav" aria-label="Enquiry Flow">{Object.entries(views).map(([k, n]) => <button key={k} type="button" aria-current={view === k ? 'page' : undefined} onClick={() => setView(k)}>{n}</button>)}</nav></header>
      {view === 'build' && <Builder data={data} setData={setData} say={say} setView={setView} />}
      {view === 'replies' && <Replies data={data} setData={setData} say={say} />}
      {view === 'leads' && <Leads data={data} />}
      {view === 'reminders' && <Reminders data={data} setData={setData} />}
      {view === 'runs' && <Runs data={data} />}
      {toast}
    </main>
  )
}

function Builder({ data, setData, say, setView }) {
  const [text, setText] = useState(SAMPLES[0].text)
  const [picked, setPicked] = useState(data.steps[0]?.id)
  const [run, setRun] = useState(null) // { results, active, status, data, id }
  const [contact, setContact] = useState('')
  const alive = useRef(true)
  const canvas = useRef(null)
  useEffect(() => { alive.current = true; return () => { alive.current = false } }, [])
  const steps = data.steps
  const step = steps.find((s) => s.id === picked)
  const busy = run?.active != null
  const resultOf = (id) => run?.results.find((r) => r.id === id)

  // Steps through the same engine the tests cover, pausing so each result can be read.
  async function start(from = 0, before = null, input = { text }) {
    const pause = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 480
    let results = before?.results.slice(0, from) ?? []
    let d = input
    let status = 'done'
    if (matchMedia('(max-width: 1059px)').matches) canvas.current?.scrollIntoView({ behavior: pause ? 'smooth' : 'auto' })
    for (const s of steps.slice(from)) {
      setRun({ results, active: s.id, status: null, data: d })
      await wait(s.on ? pause : 0)
      if (!alive.current) return
      const r = runStep(s, d)
      if (r.data) d = { ...d, ...r.data }
      results = [...results, { id: s.id, type: s.type, status: r.status, say: r.say, data: r.data ?? null }]
      if (r.status === 'failed' || r.status === 'stopped') { status = r.status; break }
    }
    const id = before?.id ?? data.next
    setRun({ results, active: null, status, data: d, id })
    setPicked(results.at(-1)?.status === 'failed' ? results.at(-1).id : picked)
    // Resumed runs replace the failed one, so record only what the resumed part produced.
    const at = Date.now()
    setData((x) => {
      const fresh = record(x, { text: d.text, results: results.slice(from), status, data: d }, at, before?.id)
      return { ...fresh, runs: fresh.runs.map((r) => (r.id === id ? { ...r, results } : r)) }
    })
  }
  const failedAt = run?.status === 'failed' ? steps.findIndex((s) => s.id === run.results.at(-1).id) : -1
  const needsContact = failedAt >= 0 && !run.data.email && !run.data.phone && ['lead', 'reply'].includes(run.results.at(-1).type)

  const edit = (fn) => { setRun(null); setData((d) => ({ ...d, steps: fn(d.steps) })) }
  const config = (change) => edit((all) => all.map((s) => (s.id === picked ? { ...s, config: { ...s.config, ...change } } : s)))
  const move = (by) => edit((all) => { const i = all.findIndex((s) => s.id === picked); const j = i + by; if (j < 0 || j >= all.length) return all; const next = [...all];[next[i], next[j]] = [next[j], next[i]]; return next })
  const missing = Object.keys(STEP_TYPES).filter((t) => !steps.some((s) => s.type === t))
  const add = (type) => { const id = Math.max(0, ...steps.map((s) => s.id)) + 1; edit((all) => [...all, newStep(type, id)]); setPicked(id) }
  const lit = (i) => !!run && run.results.length > i

  return (
    <div className="bench">
      <section className="side in" aria-label="Enquiry">
        <h2>Try an enquiry</h2>
        <div className="samples">{SAMPLES.map((s) => <button key={s.title} type="button" disabled={busy} aria-pressed={text === s.text} onClick={() => { setText(s.text); setRun(null) }}><strong>{s.title}</strong><span>{s.text}</span></button>)}</div>
        <label className="field">Message<textarea rows={7} value={text} disabled={busy} onChange={(e) => { setText(e.target.value); setRun(null) }} /><small>Edit it or write your own, in English or Hinglish.</small></label>
        <div className="row" style={{ marginTop: '0.9rem' }}><button type="button" className="btn" disabled={busy || !steps.length} onClick={() => start()}><Play /> {busy ? 'Running…' : 'Run workflow'}</button></div>
      </section>

      <section className="canvas" ref={canvas} aria-label="Workflow">
        <div className="chain">
          <p className="start">New enquiry arrives</p>
          {steps.map((s, i) => {
            const [Icon, tint] = LOOK[s.type]
            const r = resultOf(s.id)
            const cls = ['node', !s.on && 'off', run?.active === s.id && 'running', r?.status === 'failed' && 'failed'].filter(Boolean).join(' ')
            const fanned = steps[i - 1]?.type === 'route'
            return (
              <Fragment key={s.id}>
                {!fanned && <i className={lit(i) || run?.active === s.id ? 'wire lit' : 'wire'} />}
                <button type="button" className={cls} aria-pressed={picked === s.id} onClick={() => { setPicked(s.id); showBelow('#step', 1059) }}>
                  <span className="face" style={{ '--tint': tint }}><Icon className="icon" aria-hidden="true" /></span>
                  <span><strong>{STEP_TYPES[s.type].name}</strong><span className="said">{r ? r.say : s.on ? hint(s) : 'Turned off'}</span></span>
                  {r && r.status !== 'skipped' && <span className={`mark ${r.status}`}>{r.status === 'done' ? <Check className="icon" aria-label="Done" /> : <X className="icon" aria-label={r.status === 'failed' ? 'Failed' : 'Stopped'} />}</span>}
                </button>
                {s.type === 'route' && <Fan owner={r?.status === 'done' ? run.data.owner : null} last={i === steps.length - 1} />}
              </Fragment>
            )
          })}
          {!steps.length && <p className="empty">The workflow is empty. Add a step to begin.</p>}
          {missing.length > 0 && <div className="add"><select className="bare" aria-label="Add a step" value="" disabled={busy} onChange={(e) => add(e.target.value)}><option value="" disabled>Add a step</option>{missing.map((t) => <option key={t} value={t}>{STEP_TYPES[t].name}</option>)}</select></div>}
          <div aria-live="polite">
            {run?.status && (
              <div className="verdict">
                <strong>{run.status === 'done' ? 'Finished' : run.status === 'stopped' ? 'Stopped at the spam check' : 'One step needs your help'}</strong>
                {needsContact ? (
                  <form className="row end" style={{ marginTop: '0.6rem' }} onSubmit={(e) => { e.preventDefault(); const c = contact.trim(); const mail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c); const tel = c.replace(/\D/g, '').length >= 10; if (!mail && !tel) return say('Enter an email address or a 10-digit phone number.'); setContact(''); start(failedAt, run, { ...run.data, ...(mail ? { email: c } : { phone: c }) }) }}>
                    <label className="field grow">Email or phone<input value={contact} onChange={(e) => setContact(e.target.value)} /></label><button className="btn">Continue the run</button>
                  </form>
                ) : run.status === 'done' && run.data.reply ? <p><button type="button" className="link" onClick={() => setView('replies')}>{run.data.needsApproval ? 'Check the reply' : 'See the reply'}</button></p> : null}
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="side about" id="step" aria-label="Step details">
        {step ? <>
          <h2>{STEP_TYPES[step.type].name}</h2>
          <p className="dim">{STEP_TYPES[step.type].about}</p>
          {resultOf(step.id)?.data && <section><h3>What it found</h3><Found type={step.type} data={resultOf(step.id).data} /></section>}
          {resultOf(step.id)?.status === 'failed' && <p className="error" style={{ marginTop: '0.8rem' }}>{resultOf(step.id).say}</p>}
          <section>
            <h3>Settings</h3>
            <fieldset disabled={busy} style={{ border: 0, padding: 0, minWidth: 0 }} className="stack">
              <StepSettings step={step} config={config} />
              <label className="check"><input type="checkbox" checked={step.on} onChange={(e) => { const on = e.target.checked; edit((all) => all.map((s) => (s.id === step.id ? { ...s, on } : s))) }} /> Step is on</label>
              <div className="row">
                <button type="button" className="btn quiet" disabled={steps[0].id === step.id} onClick={() => move(-1)}><ArrowUp /> Up</button>
                <button type="button" className="btn quiet" disabled={steps.at(-1).id === step.id} onClick={() => move(1)}><ArrowDown /> Down</button>
                <button type="button" className="btn quiet" onClick={() => edit((all) => all.filter((s) => s.id !== step.id))}><Trash2 /> Remove</button>
              </div>
            </fieldset>
          </section>
        </> : <p className="empty">Choose a step to see its settings.</p>}
      </section>
    </div>
  )
}

const hint = (s) => ({ read: 'Name, need, budget, urgency', filter: 'Ends the run', route: `${plural(s.config.rules?.length ?? 0, 'rule')}, otherwise ${s.config.otherwise}`, lead: 'Adds to the lead list', reply: s.config.approve ? 'You approve before it goes' : 'Goes without approval', remind: `After ${s.config.hours} hours, urgent after ${s.config.urgentHours}` })[s.type]

const X_AT = [16.67, 50, 83.33]
const Fan = ({ owner, last }) => (
  <>
    <div className="fan">
      <svg viewBox="0 0 100 20" preserveAspectRatio="none" aria-hidden="true">{TEAM.map((t, i) => <path key={t} className={owner === t ? 'lit' : undefined} d={`M50 0 C50 12 ${X_AT[i]} 8 ${X_AT[i]} 20`} />)}</svg>
      {TEAM.map((t) => <span key={t} className={owner === t ? 'lit' : undefined}>{t}</span>)}
    </div>
    {!last && <svg className="join" viewBox="0 0 100 20" preserveAspectRatio="none" aria-hidden="true">{TEAM.map((t, i) => <path key={t} className={owner === t ? 'lit' : undefined} d={`M${X_AT[i]} 0 C${X_AT[i]} 12 50 8 50 20`} />)}</svg>}
  </>
)

function Found({ type, data: d }) {
  if (type === 'read') return <dl className="out"><dt>Wants</dt><dd>{INTENT_NAMES[d.intent]}</dd><dt>Because of</dt><dd>{d.because.length ? d.because.join(', ') : 'No known words'}</dd><dt>Name</dt><dd>{d.name || 'Not given'}</dd><dt>Email</dt><dd>{d.email || 'Not given'}</dd><dt>Phone</dt><dd>{d.phone || 'Not given'}</dd><dt>Budget</dt><dd>{d.budget ? rupees(d.budget) : 'Not given'}</dd><dt>Urgent</dt><dd>{d.urgent ? 'Yes' : 'No'}</dd><dt>Language</dt><dd>{d.language === 'hinglish' ? 'Hinglish' : 'English'}</dd></dl>
  if (type === 'route') return <p>{d.owner} will handle this.</p>
  if (type === 'reply') return <p style={{ whiteSpace: 'pre-wrap' }}>{d.reply}</p>
  if (type === 'remind') return <p>Reminder in {plural(d.remindHours, 'hour')}.</p>
  return <p>Saved to the lead list.</p>
}

function StepSettings({ step, config }) {
  const c = step.config
  if (step.type === 'route') {
    const set = (i, change) => config({ rules: c.rules.map((r, k) => (k === i ? { ...r, ...change } : r)) })
    return <>
      {c.rules.map((r, i) => (
        <div className="rule" key={i}>
          <select className="bare" aria-label={`Rule ${i + 1}: when`} value={r.when} onChange={(e) => set(i, { when: e.target.value })}>{Object.entries(RULES).map(([k, n]) => <option key={k} value={k}>{n}</option>)}</select>
          <button type="button" className="close" aria-label={`Remove rule ${i + 1}`} onClick={() => config({ rules: c.rules.filter((_, k) => k !== i) })}><X className="icon" /></button>
          <div className="row">
            {r.when === 'budget' && <label className="field grow">Rupees<input inputMode="numeric" value={r.min ?? ''} onChange={(e) => set(i, { min: Number(e.target.value.replace(/\D/g, '')) })} /></label>}
            <label className="field grow">Send to<select value={r.to} onChange={(e) => set(i, { to: e.target.value })}>{TEAM.map((t) => <option key={t}>{t}</option>)}</select></label>
          </div>
        </div>
      ))}
      <div><button type="button" className="btn quiet" onClick={() => config({ rules: [...c.rules, { when: 'booking', to: TEAM[0] }] })}>Add a rule</button></div>
      <label className="field">Everyone else goes to<select value={c.otherwise} onChange={(e) => config({ otherwise: e.target.value })}>{TEAM.map((t) => <option key={t}>{t}</option>)}</select></label>
    </>
  }
  if (step.type === 'reply') return <>
    <label className="field">English reply<textarea rows={4} value={c.english} onChange={(e) => config({ english: e.target.value })} /></label>
    <label className="field">Hinglish reply<textarea rows={4} value={c.hinglish} onChange={(e) => config({ hinglish: e.target.value })} /><small>{'{name}, {topic}, {teammate} and {time} are filled in for you.'}</small></label>
    <label className="check"><input type="checkbox" checked={c.approve} onChange={(e) => config({ approve: e.target.checked })} /> Ask me before it goes</label>
  </>
  if (step.type === 'remind') return <div className="row">
    <label className="field grow">Hours, normal<input inputMode="numeric" value={c.hours} onChange={(e) => config({ hours: Number(e.target.value.replace(/\D/g, '')) || 1 })} /></label>
    <label className="field grow">Hours, urgent<input inputMode="numeric" value={c.urgentHours} onChange={(e) => config({ urgentHours: Number(e.target.value.replace(/\D/g, '')) || 1 })} /></label>
  </div>
  if (step.type === 'read') return <p className="dim">This demo reads messages with word rules. An AI model can take over this one step without changing the others.</p>
  return <p className="dim">Nothing to set up.</p>
}

function Replies({ data, setData, say }) {
  const change = (id, x) => setData((d) => ({ ...d, replies: d.replies.map((r) => (r.id === id ? { ...r, ...x } : r)) }))
  const sorted = [...data.replies].sort((a, b) => (a.status !== 'waiting') - (b.status !== 'waiting'))
  return (
    <div className="list-page">
      <h2>Replies</h2>
      <p className="dim" style={{ marginBottom: '1rem' }}>This demo does not send anything. Approving a reply only marks it as sent.</p>
      {sorted.map((r) => (
        <article className="sheet" key={r.id}>
          <h3>To {r.name ? `${r.name}, ${r.to}` : r.to}</h3>
          <p className="quote">{r.asked}</p>
          {r.status === 'waiting' ? <>
            <label className="field">Reply<textarea rows={4} value={r.text} onChange={(e) => change(r.id, { text: e.target.value })} /></label>
            <div className="row" style={{ marginTop: '0.8rem' }}>
              <button type="button" className="btn" disabled={!r.text.trim()} onClick={() => { change(r.id, { status: 'sent' }); say('Reply approved') }}>Approve</button>
              <button type="button" className="btn quiet" onClick={async () => say((await copyText(r.text)) ? 'Reply copied' : 'Copying is blocked here. Select the text and copy it.')}>Copy</button>
              <button type="button" className="btn quiet" onClick={() => { change(r.id, { status: 'rejected' }); say('Reply rejected') }}>Reject</button>
            </div>
          </> : <><p style={{ whiteSpace: 'pre-wrap' }}>{r.text}</p><p className={r.status === 'sent' ? 'result done' : 'result failed'}>{r.status === 'sent' ? 'Approved' : 'Rejected'}</p></>}
        </article>
      ))}
      {!sorted.length && <p className="sheet empty">Run the workflow and the reply will wait here.</p>}
    </div>
  )
}

const Leads = ({ data }) => (
  <div className="list-page">
    <h2>Leads</h2>
    {data.leads.map((l) => (
      <article className="sheet lead" key={l.id}>
        <div><h3>{l.name}</h3><span className="dim">{[l.email, l.phone].filter(Boolean).join(', ')}</span></div>
        <span>{INTENT_NAMES[l.intent]}{l.budget ? `, budget ${rupees(l.budget)}` : ''}</span>
        <span>{l.owner ? `With ${l.owner}` : 'No teammate yet'}</span>
        <span className="dim">{l.times > 1 ? `Wrote ${l.times} times` : showTime(l.at)}</span>
      </article>
    ))}
    {!data.leads.length && <p className="sheet empty">Leads appear here when a run reaches "Create a lead".</p>}
  </div>
)

const Reminders = ({ data, setData }) => (
  <div className="list-page">
    <h2>Reminders</h2>
    {[...data.reminders].sort((a, b) => a.done - b.done || a.due - b.due).map((r) => (
      <article className="sheet row" key={r.id} style={{ justifyContent: 'space-between' }}>
        <div><h3>{r.about}</h3><span className="dim">{r.owner}, {!r.done && r.due < Date.now() ? <span className="error">was due {showTime(r.due)}</span> : `due ${showTime(r.due)}`}</span></div>
        <label className="check"><input type="checkbox" checked={r.done} onChange={(e) => { const done = e.target.checked; setData((d) => ({ ...d, reminders: d.reminders.map((x) => (x.id === r.id ? { ...x, done } : x)) })) }} /> Done</label>
      </article>
    ))}
    {!data.reminders.length && <p className="sheet empty">Reminders set by the workflow appear here.</p>}
  </div>
)

const WORDS = { done: 'Finished', failed: 'Needs help', stopped: 'Stopped as spam' }
const Runs = ({ data }) => (
  <div className="list-page">
    <h2>Run history</h2>
    {data.runs.map((r) => (
      <details className="sheet" key={r.id}>
        <summary><span className={`result ${r.status}`}>{WORDS[r.status]}</span>, {showTime(r.at)}: {r.text.split('\n')[0].slice(0, 70)}</summary>
        <p className="quote" style={{ marginTop: '0.8rem' }}>{r.text}</p>
        <dl className="out">{r.results.map((x) => <Fragment key={x.id}><dt>{STEP_TYPES[x.type].name}</dt><dd>{x.say}</dd></Fragment>)}</dl>
      </details>
    ))}
    {!data.runs.length && <p className="sheet empty">Every run is saved here with the result of each step.</p>}
  </div>
)
