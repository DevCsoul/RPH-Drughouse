import { router } from '@inertiajs/react'
import { useState } from 'react'

interface Props {
  errors: Record<string, string>
}

export default function Login({ errors }: Props) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [submitting, setSubmitting] = useState(false)

  function submit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitting(true)
    router.post('/login', { email, password }, { onFinish: () => setSubmitting(false) })
  }

  return (
    <div style={{ maxWidth: 360, margin: '80px auto', fontFamily: 'system-ui, sans-serif' }}>
      <h1>RPh Drughouse — Login</h1>

      {errors.email && <p style={{ color: 'red' }}>{errors.email}</p>}

      <form onSubmit={submit}>
        <div>
          <label htmlFor="email">Email</label>
          <br />
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoFocus
            style={{ width: '100%', padding: 6 }}
          />
        </div>

        <div style={{ marginTop: 8 }}>
          <label htmlFor="password">Password</label>
          <br />
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={{ width: '100%', padding: 6 }}
          />
        </div>

        <button type="submit" disabled={submitting} style={{ marginTop: 12, width: '100%', padding: 6 }}>
          {submitting ? 'Logging in…' : 'Log in'}
        </button>
      </form>
    </div>
  )
}
