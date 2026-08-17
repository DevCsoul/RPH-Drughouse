import { router, useForm } from '@inertiajs/react'
import { useState } from 'react'

interface LoginFormProps {
  errors?: Record<string, string>
  onSwitchToRegister: () => void
}

export default function LoginForm({ errors = {}, onSwitchToRegister }: LoginFormProps) {
  const { data, setData, post, processing, reset } = useForm({
    email: '',
    password: '',
    remember: false,
  })

  function submit(e: React.FormEvent) {
    e.preventDefault()
    post('/login', {
      preserveScroll: true,
      onFinish: () => reset('password'),
    })
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      {errors.email && (
        <div className="rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-sm text-red-600">
          {errors.email}
        </div>
      )}

      <div>
        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
          Email
        </label>
        <input
          id="email"
          type="email"
          value={data.email}
          onChange={(e) => setData('email', e.target.value)}
          required
          autoFocus
          className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div>
        <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
          Password
        </label>
        <input
          id="password"
          type="password"
          value={data.password}
          onChange={(e) => setData('password', e.target.value)}
          required
          className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <label className="flex items-center gap-2 text-sm text-gray-600">
        <input
          type="checkbox"
          checked={data.remember}
          onChange={(e) => setData('remember', e.target.checked)}
        />
        Remember me
      </label>

      <button
        type="submit"
        disabled={processing}
        className="w-full rounded-lg bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-semibold py-2 transition-colors"
      >
        {processing ? 'Logging in…' : 'Log in'}
      </button>

      <p className="text-center text-sm text-gray-500">
        Don't have an account?{' '}
        <button
          type="button"
          onClick={onSwitchToRegister}
          className="text-blue-600 hover:underline font-medium"
        >
          Sign up
        </button>
      </p>
    </form>
  )
}