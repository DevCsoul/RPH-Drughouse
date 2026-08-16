import { Link, router } from '@inertiajs/react'

interface Props {
  auth: {
    user: {
      id: number
      name: string
      email: string
      role: string
    } | null
  }
}

export default function Dashboard({ auth }: Props) {
  return (
    <div style={{ maxWidth: 480, margin: '80px auto', fontFamily: 'system-ui, sans-serif' }}>
      <h1>Dashboard</h1>
      <p>
        Logged in as <strong>{auth.user?.name}</strong> ({auth.user?.email}) — role:{' '}
        {auth.user?.role}
      </p>

      {auth.user?.role === 'admin' && (
        <p>
          <Link href="/admin/users">Manage users</Link>
        </p>
      )}

      <button onClick={() => router.post('/logout')} style={{ marginTop: 12, padding: '6px 16px' }}>
        Log out
      </button>
    </div>
  )
}
