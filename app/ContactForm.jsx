'use client'
import { useState } from 'react'
import { email } from './content'

export function ContactForm() {
  const [state, setState] = useState('idle')

  async function submit(e) {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form))
    setState('sending')
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${email}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...data, _replyto: data.email, _subject: `Portfolio message from ${data.name}` }),
        signal: AbortSignal.timeout(15000)
      })
      const reply = await res.json()
      if (!res.ok || String(reply.success) !== 'true') throw new Error('not sent')
      form.reset()
      setState('sent')
    } catch {
      setState('failed')
    }
  }

  return (
    <form onSubmit={submit}>
      <label>Name<input name="name" required maxLength={100} autoComplete="name" /></label>
      <label>Email<input name="email" type="email" required maxLength={255} autoComplete="email" /></label>
      <label>Message<textarea name="message" required minLength={5} maxLength={4000} rows={5} /></label>
      <button className="button" disabled={state === 'sending'}>{state === 'sending' ? 'Sending' : 'Send message'}</button>
      <p role="status">
        {state === 'sent' && 'Message sent. I’ll reply by email.'}
        {state === 'failed' && <>The message wasn’t sent. Your text is still here, or email me at <a href={`mailto:${email}`}>{email}</a>.</>}
      </p>
    </form>
  )
}
