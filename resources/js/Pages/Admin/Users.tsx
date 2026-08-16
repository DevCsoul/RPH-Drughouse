import { Link, router } from '@inertiajs/react'
import { useState } from 'react'

interface User {
  id: number
  name: string
  email: string
  role: string
  created_at: string | null
}

interface Props {
  users: User[]
  errors: Record<string, string>
  flash: { success?: string }
}

export default function Users({ users, errors, flash }: Props) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    password_confirmation: '',
    role: 'staff',
  })

  function update(field: keyof typeof form, value: string) {
    setForm({ ...form, [field]: value })
  }

  function submit(e: React.FormEvent) {
    e.preventDefault()
    router.post('/admin/users', form)
  }

  return (
    <div style={{ maxWidth: 600, margin: '40px auto', fontFamily: 'system-ui, sans-serif' }}>
      <h1>Manage Users</h1>
      <p>
        <Link href="/dashboard">← Back to dashboard</Link>
      </p>

      {flash.success && <p style={{ color: 'green' }}>{flash.success}</p>}

      <h2>Create account</h2>
      <form onSubmit={submit}>
        <div>
          <label htmlFor="name">Name</label>
          <br />
          <input id="name" value={form.name} onChange={(e) => update('name', e.target.value)} required style={{ padding: 6, width: '100%' }} />
        </div>
        {errors.name && <p style={{ color: 'red' }}>{errors.name}</p>}

        <div style={{ marginTop: 8 }}>
          <label htmlFor="email">Email</label>
          <br />
          <input id="email" type="email" value={form.email} onChange={(e) => update('email', e.target.value)} required style={{ padding: 6, width: '100%' }} />
        </div>
        {errors.email && <p style={{ color: 'red' }}>{errors.email}</p>}

        <div style={{ marginTop: 8 }}>
          <label htmlFor="password">Password</label>
          <br />
          <input id="password" type="password" value={form.password} onChange={(e) => update('password', e.target.value)} required style={{ padding: 6, width: '100%' }} />
        </div>
        {errors.password && <p style={{ color: 'red' }}>{errors.password}</p>}

        <div style={{ marginTop: 8 }}>
          <label htmlFor="password_confirmation">Confirm password</label>
          <br />
          <input id="password_confirmation" type="password" value={form.password_confirmation} onChange={(e) => update('password_confirmation', e.target.value)} required style={{ padding: 6, width: '100%' }} />
        </div>

        <div style={{ marginTop: 8 }}>
          <label htmlFor="role">Role</label>
          <br />
          <select id="role" value={form.role} onChange={(e) => update('role', e.target.value)} style={{ padding: 6 }}>
            <option value="staff">Staff</option>
            <option value="admin">Admin</option>
          </select>
        </div>

        <button type="submit" style={{ marginTop: 12, padding: '6px 16px' }}>
          Create account
        </button>
      </form>

      <h2 style={{ marginTop: 32 }}>Accounts ({users.length})</h2>
      <table style={{ borderCollapse: 'collapse', width: '100%' }}>
        <thead>
          <tr>
            <th style={thStyle}>Name</th>
            <th style={thStyle}>Email</th>
            <th style={thStyle}>Role</th>
            <th style={thStyle}>Created</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td style={tdStyle}>{user.name}</td>
              <td style={tdStyle}>{user.email}</td>
              <td style={tdStyle}>{user.role}</td>
              <td style={tdStyle}>{user.created_at}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

const thStyle: React.CSSProperties = { textAlign: 'left', borderBottom: '1px solid #ccc', padding: 6 }
const tdStyle: React.CSSProperties = { borderBottom: '1px solid #eee', padding: 6 }
